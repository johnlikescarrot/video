"""Command line entry point: ``python -m renderer <command>``."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from .build import BUILD, CONTENT, estimates, run_build


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="renderer", description="Ngữ văn 10 revision-video renderer")
    sub = ap.add_subparsers(dest="cmd", required=True)

    b = sub.add_parser("build", help="render the video")
    b.add_argument("--scripts", type=Path, default=CONTENT / "script")
    b.add_argument("--out", type=Path, default=BUILD)
    b.add_argument("--fps", type=int, default=12)
    b.add_argument("--crf", type=int, default=23)
    b.add_argument("--preset", default="veryfast")
    b.add_argument("--limit-seconds", type=float, default=None)
    b.add_argument("--mock", action="store_true", help="synthesise silent placeholder audio (no network)")
    b.add_argument("--voice", default="vi-VN-HoaiMyNeural")
    b.add_argument("--rate", default="-6%")
    b.add_argument("--reuse-timeline", action="store_true")
    b.add_argument("--threads", type=int, default=0)
    b.add_argument("--skip-grid", action="store_true", help="skip the poster contact sheet (CI smoke)")

    e = sub.add_parser("estimate", help="pre-flight duration estimate")
    e.add_argument("--scripts", type=Path, default=CONTENT / "script")

    s = sub.add_parser("srt", help="write SRT/VTT/chapters from an existing timeline")
    s.add_argument("--out", type=Path, default=BUILD)

    p = sub.add_parser("poster", help="export a few PNG frames for review")
    p.add_argument("--count", type=int, default=12)
    p.add_argument("--out", type=Path, default=BUILD / "posters")

    args = ap.parse_args(argv)
    if args.cmd == "build":
        stats = run_build(
            scripts_dir=args.scripts, out_dir=args.out, fps=args.fps, crf=args.crf,
            preset=args.preset, mock=args.mock, limit_seconds=args.limit_seconds,
            voice_name=args.voice, rate=args.rate, reuse_timeline=args.reuse_timeline,
            threads=args.threads,
        )
        print(json.dumps({"ok": True, **{k: stats[k] for k in ("timeline_minutes", "file_mb") if k in stats}}))
        return 0
    if args.cmd == "estimate":
        print(json.dumps(estimates(args.scripts), indent=1, ensure_ascii=False))
        return 0
    if args.cmd == "srt":
        from .subtitles import write_chapters, write_srt, write_vtt
        from .build import _load_timeline

        tl = _load_timeline(args.out / "timeline.json")
        print(write_srt(tl, args.out / "final_video.srt"))
        print(write_vtt(tl, args.out / "final_video.vtt"))
        print(write_chapters(tl, args.out / "chapters.txt"))
        return 0
    if args.cmd == "poster":
        from .poster import export_posters

        print(json.dumps(export_posters(args.count, args.out), indent=1))
        return 0
    return 2


if __name__ == "__main__":
    sys.exit(main())

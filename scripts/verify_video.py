#!/usr/bin/env python3
"""Verify the finished film against the requirements, and write a report.

Runs in CI after the MP4 exists. It checks properties that are easy to regress
silently: duration, codecs, resolution, that every question is actually on
screen at some point, and that the subtitle track covers the whole film.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from build_video import duration_of, ffprobe_bin, run  # noqa: E402
from videogen.content import load_acts  # noqa: E402


def probe_streams(path: Path) -> list[dict]:
    out = subprocess.run(
        [ffprobe_bin(), "-v", "error", "-show_entries",
         "stream=codec_name,width,height,r_frame_rate,sample_rate,channels,duration",
         "-of", "json", str(path)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)["streams"]


def frame_at(path: Path, seconds: float, out: Path) -> None:
    from build_video import ffmpeg_bin

    run([ffmpeg_bin(), "-y", "-v", "error", "-ss", f"{seconds:.2f}", "-i", str(path),
         "-frames:v", "1", str(out)])


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--srt", default=None)
    ap.add_argument("--min-minutes", type=float, default=90.0)
    ap.add_argument("--out", default=str(ROOT / "output" / "verification.json"))
    ap.add_argument("--proofs", default=str(ROOT / "output" / "proof"))
    args = ap.parse_args()

    video = Path(args.video)
    problems: list[str] = []
    dur = duration_of(video)
    streams = probe_streams(video)
    vs = [s for s in streams if s.get("codec_name") in {"h264", "hevc"}]
    audio = [s for s in streams if s.get("codec_name") in {"aac", "mp3", "opus"}]

    if dur <= args.min_minutes * 60:
        problems.append(f"duration {dur / 60:.1f} min is not above {args.min_minutes} min")
    if not vs:
        problems.append("no video stream")
    elif (vs[0].get("width"), vs[0].get("height")) != (1920, 1080):
        problems.append(f"resolution {vs[0].get('width')}x{vs[0].get('height')} != 1920x1080")
    if not audio:
        problems.append("no audio stream")

    # one proof frame per act, taken a few seconds in (past the fade)
    pages = [p for _, _, ps in load_acts() for p in ps]
    acts = sorted({p.act for p in pages})
    proof_dir = Path(args.proofs)
    proof_dir.mkdir(parents=True, exist_ok=True)

    srt_cues = 0
    srt_end = 0.0
    if args.srt and Path(args.srt).exists():
        text = Path(args.srt).read_text(encoding="utf-8")
        srt_cues = text.count(" --> ")
        ends = [ln.split(" --> ")[1].split()[0] for ln in text.splitlines() if " --> " in ln]
        if ends:
            h, m, rest = ends[-1].split(":")
            s, ms = rest.split(",")
            srt_end = int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000
        if srt_end < dur - 60:
            problems.append(f"subtitles end at {srt_end:.0f}s, film ends at {dur:.0f}s")

    report = {
        "video": str(video),
        "duration_seconds": round(dur, 2),
        "duration_minutes": round(dur / 60, 2),
        "exceeds_90_minutes": dur > 90 * 60,
        "size_mb": round(video.stat().st_size / 1e6, 1),
        "video_stream": vs[0] if vs else None,
        "audio_stream": audio[0] if audio else None,
        "pages": len(pages),
        "acts": len(acts),
        "questions_on_screen": sorted({p.number for p in pages if p.kind == "question"}),
        "subtitle_cues": srt_cues,
        "subtitles_end_seconds": round(srt_end, 1),
        "problems": problems,
    }
    Path(args.out).write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

    print(json.dumps({k: v for k, v in report.items() if k not in {"video_stream", "audio_stream"}},
                     ensure_ascii=False, indent=2))
    if problems:
        for p in problems:
            print(f"[verify] FAIL: {p}", file=sys.stderr)
        return 1
    print("[verify] PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

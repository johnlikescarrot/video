#!/usr/bin/env python3
"""Entry point.

    python -m pipeline.main --check                # parse + stats only
    python -m pipeline.main --silent --limit 8     # smoke test, no network
    python -m pipeline.main --min-minutes 90       # real build
"""
from __future__ import annotations

import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import build as build_mod  # noqa: E402
import content as content_mod  # noqa: E402
import speech  # noqa: E402
import theme  # noqa: E402
from build import stamp  # noqa: E402


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="parse and report only")
    ap.add_argument("--silent", action="store_true", help="no network: placeholder audio")
    ap.add_argument("--limit", type=int, default=0, help="only the first N slides")
    ap.add_argument("--slides-only", action="store_true", help="render frames, skip audio/video")
    ap.add_argument("--forecast", action="store_true",
                    help="synthesise a few slides and project the full duration")
    ap.add_argument("--min-minutes", type=float, default=90.0,
                    help="hard floor for the final duration")
    ap.add_argument("--target-minutes", type=float, default=105.0,
                    help="pace slides to reach this runtime when narration is short")
    ap.add_argument("--out", default=os.path.join(theme.OUTPUT_DIR, "ngu-van-10-cuoi-hki-1.mp4"))
    ap.add_argument("--workdir", default=os.path.join(theme.OUTPUT_DIR, "work"))
    args = ap.parse_args(argv)

    sections = content_mod.load_script(theme.SCRIPT_DIR)
    problems = content_mod.validate(sections)
    for p in problems:
        print(f"[content] WARN {p}")

    slides = content_mod.flatten(sections)
    if args.limit:
        slides = slides[: args.limit]
    st = content_mod.stats(slides)
    print(f"[content] {len(sections)} sections, {st['slides']} slides, "
          f"{st['narration_chars']} narration chars "
          f"(~{st['est_minutes_at_3_5_cps']} min at 3.5 chars/s)")
    if args.check:
        for sec in sections:
            chars = sum(len(s.narration) for s in sec.slides)
            print(f"  - {sec.file:<28} {len(sec.slides):>3} slides "
                  f"{chars:>6} chars  {sec.title}")
        return 1 if problems else 0

    if args.forecast:
        sample = slides[: max(3, int(os.environ.get("VIDEO_FORECAST_SLIDES", "4")))]
        workdir = os.path.join(args.workdir, "forecast")
        res = speech.synthesise(sample, workdir, silent=args.silent)
        measured = sum(len(s.narration) for s in sample)
        cps = measured / max(1e-6, res["total"])
        total_chars = st["narration_chars"]
        gaps = len(slides) * 1.2
        projected = total_chars / max(0.5, cps) + gaps
        print(f"[forecast] measured {cps:.2f} chars/s on {len(sample)} slides "
              f"(provider: {res['provider']})")
        print(f"[forecast] {total_chars} chars -> projected "
              f"{projected/60:.1f} min ({projected:.0f} s)")
        if projected < args.min_minutes * 60:
            print(f"[forecast] ERROR: projected {projected/60:.1f} min is below the "
                  f"{args.min_minutes} min floor", file=sys.stderr)
            return 2
        return 0

    if args.slides_only:
        build_mod.render_slides(slides, args.workdir)
        print(f"[slides-only] {len(slides)} frames rendered into {args.workdir}/slides")
        return 1 if problems else 0

    os.makedirs(args.workdir, exist_ok=True)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)

    narration = speech.synthesise(slides, args.workdir, silent=args.silent)
    manifest = build_mod.build(slides, narration["clips"], args.workdir, args.out,
                               target_seconds=args.target_minutes * 60)

    print("\n================ SUMMARY ================")
    print(f"duration      : {manifest['duration_minutes']} min "
          f"({stamp(manifest['duration_seconds'])})")
    print(f"slides        : {len(manifest['slides'])}")
    print(f"chapters      : {len(manifest['chapters'])}")
    print(f"tts provider  : {narration['provider']}")
    print(f"output        : {args.out}")
    for ch in manifest["chapters"]:
        print(f"  {stamp(ch['start'])}  {ch['title']}")
    print("=========================================")

    minutes = manifest["duration_minutes"]
    summary = os.path.join(theme.OUTPUT_DIR, "build-summary.json")
    with open(summary, "w", encoding="utf-8") as fh:
        json.dump({"duration_minutes": minutes, "slides": len(manifest["slides"]),
                   "provider": narration["provider"], "output": args.out,
                   "chapters": manifest["chapters"]}, fh, ensure_ascii=False, indent=2)

    if minutes + 1e-6 < args.min_minutes:
        print(f"\nERROR: video is {minutes} min, below the required "
              f"{args.min_minutes} min floor.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

# touched to trigger the pipeline paths filter

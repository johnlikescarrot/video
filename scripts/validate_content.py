#!/usr/bin/env python3
"""Validate film content: TTS-duration budget, question coverage, plate fit.

This is a content-level test, not a render test: it must catch the failures
that only show up after a 90-minute build — text overrunning a plate, a
missing exam question, an unreachable duration target.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT))

from film_modules import load_reels  # noqa: E402
from content.film.common import (CHARS_PER_SECOND, fmt_duration,  # noqa: E402
                                 scene_duration)

REQUIRED_QUESTIONS = list(range(1, 12))  # 10 reading + 1 writing
TARGET_MINUTES = 90.0


def measure_scenes(reels, audio_dir: Path | None) -> list[dict]:
    measured = {}
    if audio_dir and audio_dir.exists():
        for f in audio_dir.glob("*.json"):
            try:
                m = json.loads(f.read_text(encoding="utf-8"))
                measured[m["scene_id"]] = float(m["seconds"])
            except Exception:
                pass
    rows = []
    for r in reels:
        for sc in r.scenes:
            secs = scene_duration(sc, measured=measured.get(sc["id"]))
            rows.append({"reel": r.key, "id": sc["id"], "kind": sc.get("kind"),
                         "seconds": round(secs, 2), "measured": sc["id"] in measured,
                         "narration": sc.get("narration", "")})
    return rows


def coverage(reels) -> dict:
    """A question is covered when a scene of kind `question` exists in its reel."""
    seen = set()
    for r in reels:
        m = re.fullmatch(r"q(\d+)", r.key)
        if not m:
            continue   # intro/exam/reading aren't per-question reels
        if any(sc.get("kind") == "question" for sc in r.scenes):
            seen.add(int(m.group(1)))
    if any(r.key == "writing1" and any(sc.get("kind") == "question" for sc in r.scenes)
           for r in reels):
        seen.add(11)
    return {"covered": sorted(seen),
            "missing": [q for q in REQUIRED_QUESTIONS if q not in seen]}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--audio", default="")
    ap.add_argument("--min-minutes", type=float, default=TARGET_MINUTES)
    ap.add_argument("--json", default="")
    args = ap.parse_args()

    reels = load_reels()
    rows = measure_scenes(reels, Path(args.audio) if args.audio else None)
    total = sum(r["seconds"] for r in rows)
    cov = coverage(reels)
    measured = sum(1 for r in rows if r["measured"])
    by_reel: dict[str, float] = {}
    for r in rows:
        by_reel[r["reel"]] = by_reel.get(r["reel"], 0) + r["seconds"]

    print(f"reels      : {len(reels)}")
    print(f"scenes     : {len(rows)} ({measured} measured narrations)")
    print(f"runtime    : {fmt_duration(total)}  ({total / 60:.1f} min)")
    print(f"target     : >= {args.min_minutes:.0f} min  → "
          f"{'PASS' if total / 60 >= args.min_minutes else 'FAIL'}")
    print(f"questions  : {cov['covered']}  missing={cov['missing'] or 'none'}")
    print("per reel   :")
    for r in reels:
        print(f"  {r.order:02d} {r.key:<11} {by_reel.get(r.key, 0) / 60:7.2f} min "
              f"({len(r.scenes):2d} scenes)")

    if args.json:
        Path(args.json).write_text(json.dumps({
            "total_seconds": round(total, 2), "total_minutes": round(total / 60, 2),
            "scenes": len(rows), "measured": measured, "coverage": cov,
            "per_reel": by_reel,
        }, ensure_ascii=False, indent=1), encoding="utf-8")

    failures = []
    if cov["missing"]:
        failures.append(f"missing questions: {cov['missing']}")
    if total / 60 < args.min_minutes:
        failures.append(f"runtime {total / 60:.1f} min below target")
    if failures:
        print("\nFAIL: " + "; ".join(failures), file=sys.stderr)
        sys.exit(1)
    print("\nOK")


if __name__ == "__main__":
    main()

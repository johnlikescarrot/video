#!/usr/bin/env python3
"""Validate content/*.json and print a rough duration estimate."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from build import load_content  # noqa: E402


def main() -> int:
    meta, sections, slides = load_content()
    total_chars = sum(len(str(s.get("script", ""))) for s in slides)
    total_seconds = sum(float(s.get("duration", s.get("duration_seconds", 0)) or 0) for s in slides)
    # Piper Vietnamese typically reads 230-280 characters per minute.
    low = total_chars / 280.0
    high = total_chars / 230.0
    print(f"Slides: {len(slides)}")
    print(f"Sections: {len(sections)}")
    print(f"Narration characters: {total_chars:,}")
    if total_seconds:
        print(f"Timed duration: {total_seconds / 60:.1f} minutes")
    print(f"Estimated duration: {low:.1f}–{high:.1f} minutes")
    for section in sections:
        section_chars = sum(len(str(s.get("script", ""))) for s in section["slides"])
        print(f"  {section['label']}: {len(section['slides'])} slides, {section_chars:,} chars")
    if high < 90:
        print("WARNING: estimated duration is below 90 minutes", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

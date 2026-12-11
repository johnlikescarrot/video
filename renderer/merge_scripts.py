"""Validate every script file without rendering anything.

Runs on each PR so a broken script never reaches the long video build.
"""
from __future__ import annotations

import sys
from pathlib import Path

from .build import CONTENT, estimates, load_scripts


def main() -> int:
    scripts = CONTENT / "script"
    sections = load_scripts(scripts)
    problems: list[str] = []
    if not sections:
        problems.append("no sections parsed")
    for i, sec in enumerate(sections):
        sc = sec.scene
        if sc.kind == "chapter" and not sc.title:
            problems.append(f"[{i}] chapter card without a title")
        if sc.kind in {"exam", "quote"} and not (sc.title or sc.lines):
            problems.append(f"[{i}] {sc.kind} scene has no question/poem text")
        if sc.kind == "analysis" and not (sc.bullets or sc.lines):
            problems.append(f"[{i}] analysis scene has nothing to show")
    info = estimates(scripts)
    print(f"sections={info['sections']} chars={info['characters']} "
          f"est_minutes={info['estimated_video_minutes']} kinds={info['kinds']}")
    for p in problems:
        print("ERROR", p)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())

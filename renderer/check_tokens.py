"""Contrast audit for the design-system tokens (run in CI)."""
from __future__ import annotations

import sys

from .tokens import T, contrast_ratio

PAIRS = [
    ("fg", "bg", 4.5),
    ("fg", "surface", 4.5),
    ("fg_2", "bg", 4.5),
    ("muted", "bg", 4.5),
    ("accent", "bg", 4.5),
    ("accent_on", "accent", 4.5),
    ("board_fg", "board", 4.5),
    ("highlight", "board", 3.0),
]


def main() -> int:
    failures = 0
    for fg, bg, minimum in PAIRS:
        ratio = contrast_ratio(getattr(T, fg), getattr(T, bg))
        ok = ratio >= minimum
        failures += 0 if ok else 1
        print(f"{'PASS' if ok else 'FAIL'}  {fg:11s} on {bg:11s} = {ratio:5.2f}:1 (min {minimum})")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())

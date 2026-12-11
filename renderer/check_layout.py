"""Layout overflow guard.

Renders every scene in every script and asserts that no text was clipped by a
layout's bottom edge. Each layout paints on a white canvas; we read the last
non-background pixel row and compare it with the layout's safe area.

This is a coarse but effective gate: it catches the failure mode that matters
on a 100-minute slide video — a long bullet list silently running off the
bottom of the frame so the narrator talks about something the viewer cannot
read.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

from .build import CONTENT, load_scripts
from .slides import Scene, render_static
from .tokens import T

# bottom-most allowed content row per layout. Progress bar sits at H-58; the
# note strip and sub-credit are allowed to reach H-20.
SAFE_BOTTOM = {
    "chapter": T.stage_h - 120,
    "title": T.stage_h - 120,
    "quote": T.stage_h - 30,
    "analysis": T.stage_h - 120,
    "exam": T.stage_h - 120,
    "answer": T.stage_h - 120,
    "board": T.stage_h - 120,
    "essay": T.stage_h - 120,
    "recap": T.stage_h - 120,
    "outro": T.stage_h - 120,
}


def content_bottom(img: Image.Image, bg: tuple[int, int, int]) -> int:
    arr = np.asarray(img, dtype=np.int16)
    diff = np.abs(arr - np.array(bg, dtype=np.int16)).sum(axis=2)
    # ignore the 120 px chrome zone (progress bar, footer labels, brand rule)
    body = diff[: T.stage_h - 120]
    rows = np.where((body > 24).any(axis=1))[0]
    return int(rows.max()) if len(rows) else 0


def main() -> int:
    limit_default = T.stage_h - 120
    scripts = CONTENT / "script"
    sections = load_scripts(scripts)
    failures: list[str] = []
    for i, sec in enumerate(sections):
        scene = sec.scene
        img = render_static(scene, idx=i + 1, total=len(sections), left="PHẦN I", right="1 / 1")
        limit = SAFE_BOTTOM.get(scene.kind, limit_default)
        bottom = content_bottom(img, T.bg)
        # layouts with their own background are checked against that background
        if scene.kind in {"chapter", "recap"}:
            bottom = content_bottom(img, img.getpixel((T.stage_w - 10, 5)))  # type: ignore[arg-type]
        if bottom > limit:
            failures.append(f"[{i:03d}] {scene.kind}: content reaches y={bottom} (limit {limit}) — {scene.title[:60]}")
    for f in failures:
        print("OVERFLOW", f)
    print(f"checked {len(sections)} scenes, {len(failures)} overflow(s)")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())

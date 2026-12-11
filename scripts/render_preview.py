#!/usr/bin/env python3
"""Render a handful of representative slides to /tmp for visual review."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from scripts.videokit.timeline import build_slides
from scripts.videokit.slides import LAYOUTS

out = sys.argv[1] if len(sys.argv) > 1 else "/tmp/preview"
os.makedirs(out, exist_ok=True)
slides = build_slides()
want = {"cover", "chapter", "statement", "bullets", "compare", "matrix", "poem",
        "analysis", "question", "answer", "pitfalls", "two_col", "essay", "closing"}
seen = set()
for s in slides:
    k = s.frame["kind"]
    if k in seen:
        continue
    seen.add(k)
    ctx = {"section_title": s.section_title, "page": s.page, "total": s.total}
    img = LAYOUTS[k](s.frame, ctx)
    p = os.path.join(out, f"{k}.png")
    img.save(p)
    print("wrote", p)

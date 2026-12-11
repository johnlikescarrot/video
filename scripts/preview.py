"""Dump one PNG per slide into dist/preview for design review."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from content import script_builder  # noqa: E402
from renderer import slides  # noqa: E402

OUT = "dist/preview"
os.makedirs(OUT, exist_ok=True)
timeline = script_builder.build()
n = sum(len(s) for _, _, s in timeline)
i = 0
for _, _, scenes in timeline:
    for sc in scenes:
        i += 1
        meta = dict(sc)
        meta["index"] = i
        meta["total"] = n
        meta["chapter_title"] = sc.get("chapter_label", "")
        slides.render(meta, None, i / n).save(os.path.join(OUT, f"{i:03d}_{sc['kind']}.png"))
print(f"wrote {i} slides to {OUT}")

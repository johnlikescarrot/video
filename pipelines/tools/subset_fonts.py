"""Subset the vendored Vietnamese fonts down to the glyphs the script uses.

Lora is a 2,000+ glyph variable font; rendering one headless scene shouldn't
pay for all of it. This tool builds the character set from content/scenes plus
a safety set, then emits static per-weight instances so Pillow never has to
touch a variation axis during the render (faster + deterministic).

Output: assets/fonts/<face>-<weight>.ttf  (~30–60 KB each)
"""
from __future__ import annotations

import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "fonts")
OUT = os.path.join(ROOT, "assets", "fonts")

SAFETY = (
    "abcdefghijklmnopqrstuvwxyz"
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    "0123456789 .,;:!?'\"()[]{}-–—…“”‘’«»/&%#@*+=<>_|\\"
    "àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ"
    "ÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ"
    "đĐ→←·•§¶†‡°\n"
)


def content_chars() -> str:
    chars = set(SAFETY)
    scenes = os.path.join(ROOT, "content")
    for base, _, files in os.walk(scenes):
        for f in files:
            if f.endswith((".yaml", ".yml", ".md", ".json")):
                chars.update(open(os.path.join(base, f), encoding="utf-8").read())
    return "".join(sorted(c for c in chars if c.isprintable() or c in " \n"))


def instance(src_path: str, weight: int, out_path: str, chars: str) -> None:
    font = TTFont(src_path)
    if "fvar" in font:
        axes = {a.axisTag: a for a in font["fvar"].axes}
        tag = "wght" if "wght" in axes else list(axes)[0]
        lo, hi = axes[tag].minValue, axes[tag].maxValue
        font = instancer.instantiateVariableFont(font, {tag: max(lo, min(hi, weight))})
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.recalc_bounds = True
    opts.drop_tables += ["DSIG"]
    sub = subset.Subsetter(options=opts)
    sub.populate(text=chars)
    sub.subset(font)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    font.save(out_path)
    print(f"  {os.path.basename(out_path):<34} {os.path.getsize(out_path)//1024:>5} KB")


def main() -> int:
    chars = content_chars()
    print(f"glyph set from content: {len(chars)} chars")
    jobs = []
    for w in (300, 400, 500, 600, 700, 800, 900):
        jobs.append((os.path.join(SRC, f"BeVietnamPro-{_w(w)}.ttf"), w, "BeVietnamPro", False))
    for name, w in (("BeVietnamPro-LightItalic", 300), ("BeVietnamPro-Italic", 400)):
        jobs.append((os.path.join(SRC, f"{name}.ttf"), w, name, False))
    for w in (400, 500, 600, 700):
        jobs.append((os.path.join(SRC, "Lora-Variable.ttf"), w, "Lora", True))
    for w in (400,):
        jobs.append((os.path.join(SRC, "Lora-Italic-Variable.ttf"), w, "LoraItalic", True))
    for src, w, stem, _var in jobs:
        if not os.path.exists(src):
            print(f"  skip missing {src}")
            continue
        out = os.path.join(OUT, f"{stem}-{w}.ttf")
        instance(src, w, out, chars)
    return 0


def _w(weight: int) -> str:
    return {300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold",
            700: "Bold", 800: "ExtraBold", 900: "Black"}[weight]


if __name__ == "__main__":
    raise SystemExit(main())

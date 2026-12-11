"""Texture and print-craft helpers (grain, rules, kickers, letterspacing)."""
from __future__ import annotations

import random
from functools import lru_cache

from PIL import Image, ImageDraw, ImageFilter, ImageFont

from . import theme as t

# ---------------------------------------------------------------- fonts


@lru_cache(maxsize=64)
def font(source, size: int, weight: str | None = None):
    """Load a font, optionally a named instance of a variable font."""
    f = ImageFont.truetype(str(source), size)
    if weight and source is t.SERIF:
        names = {n.decode(): i for i, n in enumerate(f.get_variation_names())}
        if weight in names:
            f.set_variation_by_name(weight)
    return f


def sans(size: int, weight: str = "regular"):
    return font(
        {
            "regular": t.SANS_REGULAR,
            "semi": t.SANS_SEMI,
            "bold": t.SANS_BOLD,
            "black": t.SANS_BLACK,
            "italic": t.SANS_ITALIC,
        }[weight],
        size,
    )


def serif(size: int, weight: str = "Regular"):
    return font(t.SERIF, size, weight)


# ---------------------------------------------------------------- grain

_GRAIN: Image.Image | None = None


def _grain_tile() -> Image.Image:
    """Deterministic, low-contrast film grain reused on every frame.

    A flat digital surface is the most recognisable tell of a generated
    slide; a 3-4 level luminance jitter removes the plastic look without
    hurting encode efficiency (the tile is constant across frames).
    """
    global _GRAIN
    if _GRAIN is None:
        rng = random.Random(20262027)
        w, h = 960, 540
        noise = Image.new("L", (w, h))
        px = noise.load()
        for y in range(h):
            for x in range(w):
                px[x, y] = 128 + rng.randint(-4, 4)
        _GRAIN = noise.resize((t.W // 4, t.H // 4), Image.BILINEAR).resize(
            (t.W, t.H), Image.BILINEAR
        )
    return _GRAIN


def apply_grain(img: Image.Image, strength: float = 0.05) -> Image.Image:
    grain = _grain_tile()
    overlay = Image.merge(
        "RGB", (grain, grain, grain)
    )
    return Image.blend(img, overlay, strength * 0.35)


def vignette(img: Image.Image, strength: int = 46) -> Image.Image:
    """Soft edge darkening; keeps the eye on the left-aligned text column."""
    mask = Image.new("L", (t.W // 8, t.H // 8), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse(
        (-t.W // 24, -t.H // 24, t.W // 8 + t.W // 24, t.H // 8 + t.H // 24),
        fill=255,
    )
    mask = mask.resize((t.W, t.H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(60))
    dark = Image.new("RGB", (t.W, t.H), "#000000")
    from PIL import ImageChops

    inverted = ImageChops.invert(mask).point(lambda v: int(v * strength / 255))
    return Image.composite(dark, img, inverted)


# ---------------------------------------------------------------- type craft


def tracked_text(
    draw: ImageDraw.ImageDraw,
    xy,
    text: str,
    fnt,
    fill,
    tracking: float = 0.0,
    anchor: str | None = None,
):
    """Draw text with letter-spacing (PIL has no tracking support).

    ALL-CAPS kickers always need >= 0.06em tracking per craft/typography.
    """
    if not tracking:
        draw.text(xy, text, font=fnt, fill=fill, anchor=anchor)
        return
    widths = [fnt.getlength(ch) for ch in text]
    total = sum(widths) + tracking * (len(text) - 1)
    x, y = xy
    va = "a"
    if anchor:
        va = "a" if anchor.endswith("a") else ("m" if anchor.endswith("m") else "s")
        if anchor.startswith("r"):
            x -= total
        elif anchor.startswith("m"):
            x -= total / 2
    for ch, w in zip(text, widths):
        draw.text((x, y), ch, font=fnt, fill=fill, anchor="l" + va)
        x += w + tracking


def wrap(draw: ImageDraw.ImageDraw, text: str, fnt, width: float) -> list[str]:
    """Greedy wrap that also respects explicit newlines and long words."""
    lines: list[str] = []
    for para in text.split("\n"):
        if not para.strip():
            lines.append("")
            continue
        words = para.split()
        line = ""
        for word in words:
            test = f"{line} {word}".strip()
            if draw.textlength(test, font=fnt) <= width or not line:
                line = test
            else:
                lines.append(line)
                line = word
        if line:
            lines.append(line)
    return lines


def draw_paragraph(
    draw,
    text: str,
    xy,
    fnt,
    fill,
    width: float,
    leading: float = 1.45,
    max_lines: int | None = None,
) -> float:
    x, y = xy
    lines = wrap(draw, text, fnt, width)
    if max_lines is not None:
        lines = lines[:max_lines]
    step = int(fnt.size * leading)
    for i, line in enumerate(lines):
        draw.text((x, y + i * step), line, font=fnt, fill=fill)
    return y + len(lines) * step


def hairline(im: Image.Image, xy, color: str, width: int = 2, soft: bool = True):
    """1-2px rule drawn at 2x then downsampled for crisp antialiasing."""
    layer = Image.new("RGBA", (im.width * 2, im.height * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x1, y1, x2, y2 = [c * 2 for c in xy]
    d.line((x1, y1, x2, y2), fill=color, width=width * 2)
    if soft:
        layer = layer.resize(im.size, Image.LANCZOS)
    else:
        layer = layer.resize(im.size, Image.BICUBIC)
    base = im.convert("RGBA")
    base.alpha_composite(layer)
    im.paste(base.convert("RGB"))


def rounded_card(im: Image.Image, box, fill: str | None, outline: str | None = None,
                 radius: int = 26, width: int = 2, shadow: bool = False):
    base = im.convert("RGBA")
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
        ds = ImageDraw.Draw(sh)
        x1, y1, x2, y2 = box
        ds.rounded_rectangle((x1 + 4, y1 + 10, x2 + 4, y2 + 12), radius=radius,
                             fill=(0, 0, 0, 90))
        sh = sh.filter(ImageFilter.GaussianBlur(18))
        base.alpha_composite(sh)
    layer = Image.new("RGBA", im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)
    base.alpha_composite(layer)
    im.paste(base.convert("RGB"))

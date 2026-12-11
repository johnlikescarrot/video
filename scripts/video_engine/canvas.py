"""Canvas primitives: backdrops, panels, chrome, progress rails, badges.

Everything is deterministic — no random texture — so a frame can be rebuilt
byte-for-byte from its scene description.
"""
from __future__ import annotations

import math
from typing import Iterable

from PIL import Image, ImageDraw, ImageFilter

from . import tokens as T
from .typography import font, sans, serif, tracked, text_w


# ------------------------------------------------------------------ gradients
def _lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def vertical_gradient(size, top, bottom) -> Image.Image:
    w, h = size
    strip = Image.new("RGB", (1, h))
    px = strip.load()
    for y in range(h):
        px[0, y] = _lerp(top, bottom, y / max(1, h - 1))
    return strip.resize((w, h), Image.Resampling.BILINEAR)


def radial_glow(size, center, radius, color, strength=0.55) -> Image.Image:
    """Soft light bloom, rendered small then resized (fast + smooth)."""
    w, h = size
    sw, sh = w // 8, h // 8
    layer = Image.new("L", (sw, sh), 0)
    d = ImageDraw.Draw(layer)
    cx, cy = center[0] / 8, center[1] / 8
    r = max(2, radius / 8)
    steps = 26
    for i in range(steps, 0, -1):
        t = i / steps
        d.ellipse((cx - r * t, cy - r * t, cx + r * t, cy + r * t),
                  fill=int(255 * strength * (1 - t) ** 1.7))
    layer = layer.filter(ImageFilter.GaussianBlur(r / 6))
    glow = Image.new("RGB", (sw, sh), color)
    small = Image.composite(glow, Image.new("RGB", (sw, sh), (0, 0, 0)), layer)
    return small.resize((w, h), Image.Resampling.BICUBIC)


def backdrop(kind: str = "ink") -> Image.Image:
    """Full-frame backdrop used by every scene family."""
    if kind == "paper":
        im = vertical_gradient((T.W, T.H), (252, 248, 240), (240, 232, 216))
    else:
        im = vertical_gradient((T.W, T.H), (18, 31, 46), (11, 20, 31))
        glow = radial_glow((T.W, T.H), (T.W * 0.82, -T.H * 0.15), 1500, (72, 96, 110), 0.5)
        from PIL import ImageChops
        im = ImageChops.add(im, glow, scale=1.4)
        glow2 = radial_glow((T.W, T.H), (T.W * 0.1, T.H * 1.1), 1100, (60, 74, 84), 0.35)
        im = ImageChops.add(im, glow2, scale=1.8)
    return im


def paper_grain(im: Image.Image, opacity: float = 0.03) -> Image.Image:
    """Static dither so flat gradients never band on video encoders."""
    w, h = im.size
    rng = 0x5EED
    tw, th = 480, 270
    tile = Image.new("L", (tw, th))
    px = tile.load()
    for y in range(th):
        for x in range(tw):
            rng = (1103515245 * rng + 12345) & 0x7FFFFFFF
            px[x, y] = 128 + ((rng >> 16) % 9) - 4
    noise = tile.resize((w, h), Image.Resampling.BILINEAR)
    return Image.blend(im, Image.merge("RGB", (noise, noise, noise)), opacity)


# ------------------------------------------------------------------ panels
def rounded(d: ImageDraw.ImageDraw, box, radius=T.RADIUS, fill=None, outline=None, width=2):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def shadowed_card(base: Image.Image, box, radius=T.RADIUS, fill=None, shadow=0.35, offset=14):
    """Draw a card with a soft drop shadow composited onto `base`."""
    x1, y1, x2, y2 = box
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.rounded_rectangle((x1, y1 + offset, x2, y2 + offset), radius=radius,
                         fill=(0, 0, 0, int(255 * shadow)))
    layer = layer.filter(ImageFilter.GaussianBlur(18))
    base.alpha_composite(layer) if base.mode == "RGBA" else base.paste(
        Image.alpha_composite(base.convert("RGBA"), layer).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(base)
    rounded(d, (x1, y1, x2, y2), radius=radius, fill=fill)
    return ImageDraw.Draw(base)


# ------------------------------------------------------------------ chrome
def header(d, section: str, right: str = "", on_paper: bool = False, y: int = 48):
    fg = T.TEXT_SOFT if on_paper else T.TEXT_ON_INK_SOFT
    accent = T.AMBER_DEEP if on_paper else T.AMBER
    d.rectangle((T.MARGIN, y, T.MARGIN + 46, y + 5), fill=accent)
    tracked(d, (T.MARGIN + 64, y - 12), "NGỮ VĂN 10 · HỌC KÌ I · 2026–2027",
            sans(20, "semi"), fg, 0.14)
    if right:
        tracked(d, (T.W - T.MARGIN, y - 12), right.upper(), sans(20, "semi"),
                fg, 0.14, anchor_left=False)
    d.line((T.MARGIN, y + 34, T.W - T.MARGIN, y + 34),
           fill=T.PAPER_3 if on_paper else T.INK_3, width=2)


def footer_progress(d, elapsed: float, total: float, label: str = "",
                    on_paper: bool = False, timeline: bool = True):
    """Thin film-wide progress rail with elapsed / remaining."""
    y = T.H - 40
    fg = T.TEXT_SOFT if on_paper else T.TEXT_ON_INK_SOFT
    rail = T.PAPER_3 if on_paper else (44, 64, 82)
    fill = T.AMBER_DEEP if on_paper else T.AMBER
    x1, x2 = T.MARGIN, T.W - T.MARGIN
    d.rounded_rectangle((x1, y, x2, y + 5), radius=3, fill=rail)
    pct = max(0.0, min(1.0, elapsed / total)) if total else 0
    if pct > 0:
        d.rounded_rectangle((x1, y, x1 + max(6, int((x2 - x1) * pct)), y + 5), radius=3, fill=fill)
    f = sans(19, "medium")
    d.text((x1, y - 34), label, font=f, fill=fg)
    d.text((x2, y - 34), f"{clock(elapsed)} / {clock(total)}", font=f, fill=fg, anchor="ra")


def clock(seconds: float) -> str:
    seconds = int(round(seconds))
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def badge(d, xy, text: str, color, fg=None, size=22, pad_x=18, pad_y=9, radius=999,
          on_paper=True, tracking=0.1):
    f = sans(size, "bold")
    w = text_w(d, text, f) + tracking * size * len(text) + 2 * pad_x
    h = size + 2 * pad_y
    x, y = xy
    d.rounded_rectangle((x, y, x + w, y + h), radius=radius, fill=color)
    tracked(d, (x + pad_x, y + pad_y - 1), text, f, fg or (T.INK if on_paper else T.INK),
            tracking)
    return w


def pill_points(d, xy, label: str, color, on_paper=True, size=22):
    """Small score pill: 1,0 ĐIỂM."""
    return badge(d, xy, label, (T.PAPER_2 if on_paper else T.INK_2), color, size=size,
                 pad_x=20, pad_y=10, on_paper=on_paper)


def rule(d, x1, y, x2, on_paper=False, color=None, width=2):
    d.line((x1, y, x2, y), fill=color or (T.PAPER_3 if on_paper else T.INK_3), width=width)


def big_number(d, xy, n: str, size=300, color=None, anchor="la", weight=700):
    """Ghost numeral used behind chapter cards."""
    f = serif(size, weight=weight)
    d.text(xy, n, font=f, fill=color or (T.INK_3 if True else T.PAPER_3), anchor=anchor)
    return f

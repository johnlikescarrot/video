"""High-level drawing primitives for the editorial study film.

Everything here paints onto a 1920x1080 RGB frame at 2x supersampling and then
downsamples once, which is cheaper and sharper than per-shape antialiasing for
type this large.
"""
from __future__ import annotations

import math
from functools import lru_cache
from typing import Iterable, Sequence

from PIL import Image, ImageDraw, ImageFilter

from . import palette as P
from . import text as T

SS = 2  # supersample factor


def new_frame(bg=P.Palette.bg) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = Image.new("RGB", (P.STAGE_W * SS, P.STAGE_H * SS), bg)
    return img, ImageDraw.Draw(img)


def finish(img: Image.Image) -> Image.Image:
    return img.resize((P.STAGE_W, P.STAGE_H), Image.LANCZOS)


def spine(draw: ImageDraw.ImageDraw, color=None):
    c = color or P.Palette.forest
    draw.rectangle([0, 0, P.SPINE_W * SS, P.STAGE_H * SS], fill=c)


def hairline(draw, y: int, x0: int | None = None, x1: int | None = None, color=None, width: int = 1):
    c = color or P.Palette.border
    x0 = P.MARGIN_LEFT if x0 is None else x0
    x1 = P.STAGE_W - P.MARGIN_RIGHT if x1 is None else x1
    draw.rectangle([x0 * SS, y * SS, x1 * SS, (y + width) * SS - 1], fill=c)


def eyebrow(draw, x: int, y: int, label: str, color=None, size: int | None = None):
    lbl_f = T.font(T.BODY_SEMI, (size or P.px("text-label")) * SS)
    T.letterspaced(draw, (x * SS, y * SS), label.upper(), lbl_f, color or P.Palette.accent,
                   tracking=0.14 * lbl_f.size)
    return y + int(lbl_f.size * 1.5)


def folio(draw, page_no: int, right_label: str, total: int | None = None):
    f = T.font(T.BODY_MEDIUM, P.px("text-caption") * SS)
    label = f"{right_label}".upper()
    T.letterspaced(
        draw,
        ((P.STAGE_W - P.MARGIN_RIGHT) * SS, (P.STAGE_H - 78) * SS),
        label,
        f,
        P.Palette.muted,
        tracking=0.12 * f.size,
        anchor_x="right",
    )
    num = f"{page_no:03d}"
    if total:
        num = f"{page_no:03d} / {total:03d}"
    draw.text(((P.STAGE_W - P.MARGIN_RIGHT) * SS, (P.STAGE_H - 118) * SS), num,
              font=T.font(T.BODY_MEDIUM, P.px("text-caption") * SS), fill=P.Palette.muted,
              anchor="rs")
    # thin rule above the folio
    hairline(draw, P.STAGE_H - 140, P.STAGE_W - P.MARGIN_RIGHT - 300, P.STAGE_W - P.MARGIN_RIGHT,
             color=P.Palette.border_soft)


def paragraph(
    draw,
    text: str,
    x: int,
    y: int,
    f,
    fill,
    max_width: float,
    leading: float = 1.55,
    indent: int = 0,
) -> int:
    """Draw a wrapped paragraph; returns the y after the last line."""
    lines = T.wrap_text(draw, text, f, max_width)
    lh = T.line_height(f, leading)
    for line in lines:
        draw.text((x * SS + indent * SS, y * SS), line, font=f, fill=fill)
        y += lh
    return y


def optical_baseline_draw(draw, xy, text_txt, f, fill, anchor=None):
    """Draw text on its ink top rather than the font's ascent line.

    Keeps diacritics (ế, ữ, ộ) from being cropped by the box above and keeps
    optical rhythm consistent between serif and sans runs.
    """
    bbox = f.getbbox(text_txt)
    offset = bbox[1] if bbox else 0
    draw.text((xy[0], xy[1] - offset), text_txt, font=f, fill=fill, anchor=anchor)


def vertical_rule(draw, x: int, y0: int, y1: int, color=None, width: int = 1):
    c = color or P.Palette.border
    draw.rectangle([x * SS, y0 * SS, (x + width) * SS - 1, y1 * SS], fill=c)


def quote_band(img, draw, y0: int, y1: int, x0: int | None = None, x1: int | None = None):
    x0 = P.MARGIN_LEFT - 56 if x0 is None else x0
    x1 = P.STAGE_W - P.MARGIN_RIGHT + 56 if x1 is None else x1
    draw.rectangle([x0 * SS, y0 * SS, x1 * SS, y1 * SS], fill=P.Palette.surface_warm)
    vertical_rule(draw, x0 + 10, y0 + 28, y1 - 28, color=P.Palette.accent, width=3)
    return x0, x1


def chalk_line(draw, x0: int, y0: int, x1: int, y1: int, color=None, width: int = 3, dash=26, gap=18):
    """Hand-annotated underline: dashed so it reads as pencil, not chrome."""
    c = color or P.Palette.accent
    dx, dy = x1 - x0, y1 - y0
    dist = math.hypot(dx, dy)
    if dist == 0:
        return
    ux, uy = dx / dist, dy / dist
    pos = 0.0
    while pos < dist:
        end = min(pos + dash, dist)
        draw.line(
            [((x0 + ux * pos) * SS, (y0 + uy * pos) * SS), ((x0 + ux * end) * SS, (y0 + uy * end) * SS)],
            fill=c,
            width=width * SS,
        )
        pos = end + gap


def soft_shadow(img: Image.Image, box, radius: int = 26, blur: int = 26, opacity: int = 26) -> Image.Image:
    """Draw a very soft shadow under a card (editorial systems avoid hard shadow)."""
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x0, y0, x1, y1 = [v * SS for v in box]
    d.rounded_rectangle([x0, y0 + 6 * SS, x1, y1], radius=radius * SS, fill=(31, 26, 22, opacity))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    return Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")


def card(draw, box, fill=None, outline=None, radius: int = 10, width: int = 1):
    x0, y0, x1, y1 = [v * SS for v in box]
    draw.rounded_rectangle(
        [x0, y0, x1, y1],
        radius=radius * SS,
        fill=fill if fill is not None else P.Palette.surface,
        outline=outline if outline is not None else P.Palette.border_soft,
        width=width * SS,
    )


def numerals(draw, x: int, y: int, n: int, f, fill, line_gap: int) -> int:
    """Draw a hanging-indent numeral column; returns next y."""
    for i in range(1, n + 1):
        draw.text((x * SS, y * SS), f"{i}.", font=f, fill=fill)
        y += line_gap
    return y


@lru_cache(maxsize=1)
def _paper_texture() -> Image.Image:
    """A deterministic, very low-contrast paper fibre layer (alpha=~4%).

    Static for the whole film so it never shimmers across page changes; it
    exists only to stop large warm panels from looking like flat CSS grey.
    """
    noise = Image.effect_noise((P.STAGE_W // 2, P.STAGE_H // 2), 12).convert("L")
    noise = noise.resize((P.STAGE_W, P.STAGE_H), Image.BILINEAR)
    alpha = noise.point(lambda v: max(0, min(10, (v - 118) // 6)))
    layer = Image.new("RGB", (P.STAGE_W, P.STAGE_H), (120, 104, 86))
    tex = Image.new("RGBA", (P.STAGE_W, P.STAGE_H), (0, 0, 0, 0))
    tex.paste(layer, (0, 0), alpha)
    return tex


def apply_paper(img: Image.Image) -> Image.Image:
    """Overlay the static paper fibre (call *after* downsampling)."""
    if img.size != (P.STAGE_W, P.STAGE_H):
        img = img.resize((P.STAGE_W, P.STAGE_H), Image.LANCZOS)
    return Image.alpha_composite(img.convert("RGBA"), _paper_texture()).convert("RGB")


# Re-exports: page renderers talk to one module for drawing helpers.
letterspaced = T.letterspaced

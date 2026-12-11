#!/usr/bin/env python3
"""Shared theme, layout engine and slide painters for the Ngữ văn 10 exam video.

The visual language follows OpenDesign's editorial "paper + ink" craft rules:
a warm paper canvas, a serif display face for headings, a humanist sans for
body copy, one accent colour used sparingly, generous margins and a calm grid.

Everything here is deterministic so the same content always renders the same
frames (useful for previews and for the full-length build).
"""
from __future__ import annotations

import functools
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = ROOT / "assets" / "fonts"

W, H = 1920, 1080

# --- palette -------------------------------------------------------------
INK = (28, 36, 44)
INK_SOFT = (58, 71, 82)
MUTED = (121, 130, 136)
PAPER = (246, 241, 228)
PAPER_DEEP = (233, 225, 205)
CARD = (252, 249, 240)
LINE = (206, 194, 169)
ACCENT = (176, 78, 61)
ACCENT_SOFT = (233, 196, 176)
TEAL = (36, 92, 92)
TEAL_SOFT = (199, 221, 214)
NIGHT = (18, 27, 36)
NIGHT_CARD = (27, 39, 50)
NIGHT_LINE = (58, 74, 86)
CREAM = (243, 232, 208)

SERIF = FONT_DIR / "Lora.ttf"
SERIF_ITALIC = FONT_DIR / "Lora-Italic.ttf"
SANS = FONT_DIR / "BeVietnamPro-Regular.ttf"
SANS_MED = FONT_DIR / "BeVietnamPro-Medium.ttf"
SANS_SEMI = FONT_DIR / "BeVietnamPro-SemiBold.ttf"
SANS_BOLD = FONT_DIR / "BeVietnamPro-Bold.ttf"
SANS_ITALIC = FONT_DIR / "BeVietnamPro-Italic.ttf"


@functools.lru_cache(maxsize=256)
def _font(path: str, size: int, weight: int | None = None) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(path), size)
    if weight is not None:
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
    return f


def serif(size: int, weight: int = 600, italic: bool = False) -> ImageFont.FreeTypeFont:
    return _font(str(SERIF_ITALIC if italic else SERIF), size, weight)


def sans(size: int, weight: str = "regular", italic: bool = False) -> ImageFont.FreeTypeFont:
    table = {
        "light": (SANS.parent / "BeVietnamPro-Light.ttf" if False else FONT_DIR / "BeVietnamPro-Light.ttf"),
        "regular": SANS,
        "medium": SANS_MED,
        "semibold": SANS_SEMI,
        "bold": SANS_BOLD,
        "italic": SANS_ITALIC,
        "bolditalic": FONT_DIR / "BeVietnamPro-BoldItalic.ttf",
    }
    path = table["italic" if italic and weight == "regular" else weight]
    return _font(str(path), size)


# --- text measurement ----------------------------------------------------
def measure(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont) -> int:
    return int(draw.textlength(text, font=font))


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines: list[str] = []
    for para in text.split("\n"):
        if not para.strip():
            lines.append("")
            continue
        current = ""
        for word in para.split():
            candidate = (current + " " + word).strip()
            if measure(draw, candidate, font) <= width or not current:
                current = candidate
            else:
                lines.append(current)
                current = word
        if current:
            lines.append(current)
    return lines


def draw_paragraph(draw, text, xy, font, fill, width, leading=1.45, align="left", max_lines=None):
    x, y = xy
    lines = wrap(draw, text, font, width)
    if max_lines:
        lines = lines[:max_lines]
    step = int(font.size * leading)
    for line in lines:
        draw.text((x, y), line, font=font, fill=fill, anchor="la")
        y += step
    return y


def rich_tokens(text: str) -> list[tuple[str, bool]]:
    """Split text into (word, bold) tokens, honouring **bold** spans."""
    tokens: list[tuple[str, bool]] = []
    bold = False
    for chunk in text.split("**"):
        for word in chunk.split():
            tokens.append((word, bold))
        bold = not bold
    return tokens


def wrap_rich(draw, text, regular, bold_font, width) -> list[list[tuple[str, bool]]]:
    lines: list[list[tuple[str, bool]]] = []
    line: list[tuple[str, bool]] = []
    for word, is_bold in rich_tokens(text):
        trial = line + [(word, is_bold)]
        w = 0
        for i, (t, b) in enumerate(trial):
            f = bold_font if b else regular
            w += measure(draw, t, f) + (measure(draw, " ", regular) if i else 0)
        if w <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = [(word, is_bold)]
    if line:
        lines.append(line)
    return lines


def draw_rich(draw, text, xy, regular, bold_font, fill, width, leading=1.55,
              bold_fill=None, max_lines=None) -> int:
    x0, y = xy
    space = measure(draw, " ", regular)
    lines = wrap_rich(draw, text, regular, bold_font, width)
    if max_lines:
        lines = lines[:max_lines]
    step = int(regular.size * leading)
    for line in lines:
        x = x0
        for word, is_bold in line:
            f = bold_font if is_bold else regular
            draw.text((x, y), word, font=f, fill=(bold_fill or fill) if is_bold else fill)
            x += measure(draw, word, f) + space
        y += step
    return y


def rich_height(draw, text, regular, bold_font, width, leading=1.55) -> int:
    return len(wrap_rich(draw, text, regular, bold_font, width)) * int(regular.size * leading)


def paragraph_height(draw, text, font, width, leading=1.45) -> int:
    return len(wrap(draw, text, font, width)) * int(font.size * leading)


# --- surfaces ------------------------------------------------------------
def paper_texture(size=(W, H)) -> Image.Image:
    """Deterministic warm paper card, cached per size."""
    return _paper_texture(size)


@functools.lru_cache(maxsize=4)
def _paper_texture(size) -> Image.Image:
    base = Image.new("RGB", size, PAPER)
    noise = Image.effect_noise((size[0] // 3, size[1] // 3), 14).resize(size)
    base = Image.blend(base, Image.merge("RGB", (noise, noise, noise)).point(lambda v: v), 0.05)
    return base


def canvas(paper: bool = True) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    im = paper_texture().copy() if paper else Image.new("RGB", (W, H), NIGHT)
    return im, ImageDraw.Draw(im)


def soft_shadow(im: Image.Image, box, radius=26, blur=22, opacity=60) -> None:
    """Draw a diffuse shadow under a rounded card."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x1, y1, x2, y2 = box
    d.rounded_rectangle((x1 + 4, y1 + 10, x2 + 4, y2 + 14), radius=radius, fill=(30, 24, 16, opacity))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    im.paste(Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB"), (0, 0))


def card(im, draw, box, fill=CARD, radius=26, border=None, shadow=True):
    if shadow:
        soft_shadow(im, box, radius=radius)
    draw.rounded_rectangle(box, radius=radius, fill=fill)
    if border:
        draw.rounded_rectangle(box, radius=radius, outline=border, width=2)


def progress_bar(draw, x1, y1, x2, frac, color=ACCENT, track=None, height=6):
    track = track or (*PAPER_DEEP,)
    draw.rounded_rectangle((x1, y1, x2, y1 + height), radius=height // 2, fill=track)
    frac = max(0.0, min(1.0, frac))
    if frac > 0:
        draw.rounded_rectangle((x1, y1, x1 + max(height, int((x2 - x1) * frac)), y1 + height),
                               radius=height // 2, fill=color)


def hairline(draw, x1, y, x2, color=LINE, width=2):
    draw.line((x1, y, x2, y), fill=color, width=width)


def small_caps(draw, text, xy, font, fill, tracking=3, anchor="la"):
    """Letter-spaced small caps label (manual tracking, PIL has none)."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill, anchor=anchor)
        x += measure(draw, ch, font) + tracking
    return x


def chip(draw, xy, text, font, fg, bg, pad_x=18, pad_y=9, radius=100):
    x, y = xy
    w = measure(draw, text, font) + pad_x * 2
    h = font.size + pad_y * 2
    draw.rounded_rectangle((x, y, x + w, y + h), radius=radius, fill=bg)
    draw.text((x + pad_x, y + pad_y - 2), text, font=font, fill=fg)
    return x + w, y + h


def clock(seconds: float) -> str:
    seconds = max(0, int(seconds))
    return f"{seconds // 60:02d}:{seconds % 60:02d}"


def hours_clock(seconds: float) -> str:
    seconds = max(0, int(seconds))
    return f"{seconds // 3600}:{(seconds % 3600) // 60:02d}:{seconds % 60:02d}"

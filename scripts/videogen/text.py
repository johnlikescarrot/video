"""Font loading + text shaping helpers.

Vietnamese needs correct diacritic stacking, which only a shaping-aware layout
gives us. Pillow's basic layout engine is fine for Lora/Be Vietnam Pro at the
sizes we use because those fonts carry precomposed glyphs for every Vietnamese
character; the helpers below additionally guard against clipped diacritics by
measuring the real ink bbox rather than the font's nominal ascent.
"""
from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from typing import Iterable, Sequence

from PIL import ImageFont

from .palette import FONT_DIR

DISPLAY = "Lora-Variable.ttf"
DISPLAY_ITALIC = "Lora-Italic-Variable.ttf"
BODY = "BeVietnamPro-Regular.ttf"
BODY_LIGHT = "BeVietnamPro-Light.ttf"
BODY_MEDIUM = "BeVietnamPro-Medium.ttf"
BODY_SEMI = "BeVietnamPro-SemiBold.ttf"
BODY_BOLD = "BeVietnamPro-Bold.ttf"
BODY_XBOLD = "BeVietnamPro-ExtraBold.ttf"
BODY_ITALIC = "BeVietnamPro-Italic.ttf"


@lru_cache(maxsize=256)
def font(family: str, size: int) -> ImageFont.FreeTypeFont:
    path = FONT_DIR / family
    if not path.exists():
        raise FileNotFoundError(
            f"font {family} missing; run scripts/fetch_fonts.py"
        )
    f = ImageFont.truetype(str(path), size)
    # Variable fonts default to their lightest master in FreeType; ask for a
    # normalised weight so display type has the weight the design system wants.
    try:
        f.set_variation_by_axes([470])
    except Exception:  # noqa: BLE001 - static fonts raise
        pass
    return f


@lru_cache(maxsize=256)
def display_font(size: int, weight: float = 470, italic: bool = False) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(FONT_DIR / (DISPLAY_ITALIC if italic else DISPLAY)), size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:  # noqa: BLE001
        pass
    return f


def text_width(draw, text: str, f: ImageFont.FreeTypeFont) -> float:
    return draw.textlength(text, font=f)


def wrap_text(draw, text: str, f: ImageFont.FreeTypeFont, max_width: float) -> list[str]:
    """Greedy word wrap that respects Vietnamese word boundaries (spaces)."""
    words = text.split()
    if not words:
        return []
    lines: list[str] = []
    current = words[0]
    for word in words[1:]:
        candidate = f"{current} {word}"
        if draw.textlength(candidate, font=f) <= max_width:
            current = candidate
        else:
            lines.append(current)
            current = word
    lines.append(current)
    return lines


def wrap_paragraphs(
    draw, paragraphs: Iterable[str], f: ImageFont.FreeTypeFont, max_width: float
) -> list[list[str]]:
    return [wrap_text(draw, p, f, max_width) for p in paragraphs]


def line_height(f: ImageFont.FreeTypeFont, leading: float) -> int:
    return int(round(f.size * leading))


def ink_bbox(draw, text: str, f: ImageFont.FreeTypeFont) -> tuple[int, int, int, int]:
    return draw.textbbox((0, 0), text, font=f)


def fit_font_size(
    draw,
    text: str,
    family_fn,
    size: int,
    max_width: float,
    min_size: int = 14,
    step: int = 2,
):
    """Shrink until the single line fits ``max_width``."""
    while size > min_size:
        f = family_fn(size)
        if draw.textlength(text, font=f) <= max_width:
            return f
        size -= step
    return family_fn(min_size)


def letterspaced(draw, xy, text: str, f, fill, tracking: float, anchor_x: str | None = None):
    """Draw letterspaced text (used for eyebrows/labels). Returns end x."""
    x, y = xy
    if anchor_x is None:
        for ch in text:
            draw.text((x, y), ch, font=f, fill=fill)
            x += draw.textlength(ch, font=f) + tracking
        return x
    total = sum(draw.textlength(ch, font=f) for ch in text) + tracking * (len(text) - 1)
    x = xy[0] - total if anchor_x == "right" else xy[0] - total / 2
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking
    return x


def measure_lines(draw, lines: Sequence[str], f, leading: float) -> int:
    return len(lines) * line_height(f, leading)

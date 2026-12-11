"""Type-setting helpers: font cache, Vietnamese-aware wrapping, rich text runs.

The engine never uses PIL's default bitmap font: every glyph in the film is
set in Be Vietnam Pro (body/UI) or Lora (verse, quotations, numerals).
"""
from __future__ import annotations

import re
from functools import lru_cache
from pathlib import Path
from typing import Iterable, Sequence

from PIL import Image, ImageDraw, ImageFont

from . import tokens as T


@lru_cache(maxsize=256)
def font(path: str | Path, size: int, weight: int | None = None) -> ImageFont.FreeTypeFont:
    """Return a cached font. Variable fonts accept a weight axis."""
    f = ImageFont.truetype(str(path), size)
    if weight is not None:
        try:
            f.set_variation_by_axes([weight])
        except Exception:  # pragma: no cover - static font fallback
            pass
    return f


@lru_cache(maxsize=64)
def serif(size: int, italic: bool = False, weight: int = 500) -> ImageFont.FreeTypeFont:
    path = T.SERIF_ITALIC if italic else T.SERIF
    return font(path, size, weight=weight)


def sans(size: int, weight: str = "regular") -> ImageFont.FreeTypeFont:
    """Be Vietnam Pro cut by weight name."""
    path = {
        "light": T.SANS,
        "regular": T.SANS,
        "medium": T.SANS_MED,
        "semi": T.SANS_SEMI,
        "bold": T.SANS_BOLD,
        "xbold": T.SANS_XBOLD,
        "italic": T.SANS_ITALIC,
    }[weight]
    return font(path, size)


def tracked(draw: ImageDraw.ImageDraw, xy, text: str, fnt: ImageFont.FreeTypeFont,
            fill, tracking: float = 0.16, anchor_left: bool = True):
    """Draw letterspaced caps (label style used across the film)."""
    x, y = xy
    total = sum(draw.textlength(ch, font=fnt) + tracking * fnt.size for ch in text) - tracking * fnt.size
    if not anchor_left:
        x -= total
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking * fnt.size
    return total


def text_w(draw, text: str, fnt) -> float:
    return draw.textlength(text, font=fnt)


WORD_RE = re.compile(r"\S+")
GLUE_PUNCT = set(",.!?;:)]}%…’”»")


def wrap(draw, text: str, fnt, max_w: float, first_indent: float = 0.0) -> list[str]:
    """Greedy word wrap that respects explicit newlines and honours diacritics."""
    lines: list[str] = []
    for para in text.split("\n"):
        if not para.strip():
            lines.append("")
            continue
        line = ""
        width = max_w - (first_indent if not lines else 0.0)
        for word in WORD_RE.findall(para):
            trial = (line + " " + word).strip()
            if draw.textlength(trial, font=fnt) <= width or not line:
                line = trial
            else:
                lines.append(line)
                line = word
                width = max_w
        if line:
            lines.append(line)
    return lines


def paragraph(draw, xy, text: str, fnt, fill, max_w: float, leading: float = 1.5,
              align: str = "left") -> float:
    """Draw a wrapped paragraph; returns the y coordinate after the block."""
    x, y = xy
    line_h = int(fnt.size * leading)
    for line in wrap(draw, text, fnt, max_w):
        if align == "left":
            draw.text((x, y), line, font=fnt, fill=fill)
        elif align == "center":
            draw.text((x, y), line, font=fnt, fill=fill, anchor="ma")
        else:
            draw.text((x + max_w, y), line, font=fnt, fill=fill, anchor="ra")
        y += line_h
    return y


# ------------------------------------------------------------- rich runs
# Minimal inline markup shared by every lesson script:
#   *emphasis*  → amber bold
#   **strong**  → bold ink on paper / bright on ink
#   _"verse"_   → serif italic (used for quoted verse)
RUN_RE = re.compile(r"(\*\*\*.+?\*\*\*|\*\*.+?\*\*|\*[^*]+?\*|_[^_]+?_)")


def parse_runs(text: str) -> list[tuple[str, str]]:
    """Split inline markup into (style, text) runs."""
    runs: list[tuple[str, str]] = []
    for chunk in RUN_RE.split(text):
        if not chunk:
            continue
        if chunk.startswith("***") and chunk.endswith("***"):
            runs.append(("strong", chunk[3:-3]))
        elif chunk.startswith("**") and chunk.endswith("**"):
            runs.append(("strong", chunk[2:-2]))
        elif chunk.startswith("*") and chunk.endswith("*") and len(chunk) > 2:
            runs.append(("accent", chunk[1:-1]))
        elif chunk.startswith("_") and chunk.endswith("_"):
            runs.append(("verse", chunk[1:-1]))
        else:
            runs.append(("plain", chunk))
    return runs


def _run_fonts(base_size: int, weight: str, on_paper: bool):
    return {
        "plain": sans(base_size, weight),
        "strong": sans(base_size, "bold"),
        "accent": sans(base_size, "semi"),
        "verse": serif(base_size + 2, italic=True),
    }


def _run_colors(on_paper: bool):
    return {
        "plain": T.TEXT if on_paper else T.TEXT_ON_INK,
        "strong": T.TEXT if on_paper else (255, 255, 255),
        "accent": T.AMBER_DEEP if on_paper else T.AMBER,
        "verse": T.TEXT if on_paper else T.GOLD,
    }


def layout_runs(draw, text: str, fnts, max_w: float):
    """Break rich text into visual lines of (style, word, x_offset, width)."""
    lines: list[list[tuple[str, str, float, float]]] = []
    cur: list[tuple[str, str, float, float]] = []
    cur_w = 0.0
    space_w = draw.textlength(" ", font=fnts["plain"])

    for style, chunk in parse_runs(text):
        f = fnts[style]
        for word in chunk.split(" "):
            if word == "":
                continue
            w = draw.textlength(word, font=f)
            glue = word[:1] in GLUE_PUNCT
            if cur and cur_w + (0 if glue else space_w) + w > max_w:
                lines.append(cur)
                cur, cur_w = [], 0.0
            off = cur_w + (0.0 if (glue or not cur) else space_w)
            cur.append((style, word, off, w))
            cur_w = off + w
    if cur:
        lines.append(cur)
    return lines


def rich_paragraph(draw, xy, text: str, size: int, on_paper: bool, max_w: float,
                   weight: str = "regular", leading: float = 1.55,
                   align: str = "left") -> float:
    """Draw inline-markup text with wrapping; returns bottom y."""
    x, y = xy
    fnts = _run_fonts(size, weight, on_paper)
    colors = _run_colors(on_paper)
    line_h = int(size * leading)
    space_w = draw.textlength(" ", font=fnts["plain"])
    for line in layout_runs(draw, text, fnts, max_w):
        if align == "center":
            line_w = (line[-1][2] + line[-1][3]) if line else 0
            x0 = x - line_w / 2
        elif align == "right":
            line_w = (line[-1][2] + line[-1][3]) if line else 0
            x0 = x - line_w
        else:
            x0 = x
        for style, word, off, w in line:
            draw.text((x0 + off, y), word, font=fnts[style], fill=colors[style])
        y += line_h
    return y

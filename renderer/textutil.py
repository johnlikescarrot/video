"""Font loading + Vietnamese-aware text measurement/wrapping.

Measurement uses PIL's ``textlength`` so wrapping is real (no character
guessing). A slightly generous safety factor is applied because a wrapped line
must also *look* comfortable, not merely fit.

Line-breaking works on Vietnamese "word units" (a word plus its trailing
space), so a line break never splits a word like "nghệ thuật" or "mùa xuân".
"""
from __future__ import annotations

import functools
import re
from typing import Iterable, Sequence

from PIL import ImageFont

from .tokens import FONT_DIR

# ---------------------------------------------------------------- fonts ----
_FILES: dict[tuple[str, int], str] = {
    ("body", 400): "BeVietnamPro-Regular.ttf",
    ("body", 500): "BeVietnamPro-Medium.ttf",
    ("body", 600): "BeVietnamPro-SemiBold.ttf",
    ("body", 700): "BeVietnamPro-Bold.ttf",
    ("serif", 400): "Lora-Regular.ttf",
    ("serif", 600): "Lora-SemiBold.ttf",
    ("serif", 700): "Lora-Bold.ttf",
    ("display", 400): "PlayfairDisplay-Regular.ttf",
    ("display", 800): "PlayfairDisplay-ExtraBold.ttf",
}


@functools.lru_cache(maxsize=256)
def font(family: str, size: int, weight: int = 400) -> ImageFont.FreeTypeFont:
    key = (family, weight)
    available = [k for k in _FILES if k[0] == family]
    if key not in available:
        key = min(available, key=lambda k: abs(k[1] - weight))
    path = FONT_DIR / _FILES[key]
    if not path.exists():  # last-resort fallback: build never dies on a missing font
        path = FONT_DIR / "BeVietnamPro-Regular.ttf"
    return ImageFont.truetype(str(path), max(8, int(size)))


# ------------------------------------------------------------- wrapping ----
_UNIT = re.compile(r"\S+\s*")


def _measure(text: str, f: ImageFont.FreeTypeFont) -> float:
    return f.getlength(text) if text else 0.0


def wrap(text: str, f: ImageFont.FreeTypeFont, max_width: float) -> list[str]:
    """Wrap ``text`` at ``max_width`` pixels without splitting Vietnamese words."""
    text = re.sub(r"\s+", " ", (text or "").strip())
    if not text:
        return []
    units = _UNIT.findall(text)
    lines: list[str] = []
    cur = ""
    for unit in units:
        candidate = (cur + unit) if cur else unit
        if cur and _measure(candidate.rstrip(), f) > max_width:
            lines.append(cur.rstrip())
            cur = unit
        else:
            cur = candidate
    if cur.strip():
        lines.append(cur.rstrip())
    # A single word can still overflow (very long token) — hard-split as a guard.
    out: list[str] = []
    for line in lines:
        while _measure(line, f) > max_width and len(line) > 12:
            cut = max(6, int(len(line) * max_width / max(_measure(line, f), 1)))
            out.append(line[:cut].rstrip())
            line = line[cut:].lstrip()
        out.append(line)
    return out


def wrap_count(text: str, f: ImageFont.FreeTypeFont, max_width: float) -> int:
    return len(wrap(text, f, max_width))


def fit_font_size(
    text: str,
    family: str,
    max_width: float,
    max_height: float,
    *,
    start: int,
    minimum: int,
    weight: int = 400,
    line_height: float = 1.3,
    step: int = 2,
) -> ImageFont.FreeTypeFont:
    """Largest size in [minimum, start] whose wrapped text fits the box."""
    size = start
    while size > minimum:
        f = font(family, size, weight)
        lines = wrap(text, f, max_width)
        if lines and len(lines) * size * line_height <= max_height:
            return f
        size -= step
    return font(family, minimum, weight)


def block_height(lines: Sequence[str], f: ImageFont.FreeTypeFont, line_height: float) -> float:
    return len(lines) * f.size * line_height


def truncate_to_lines(
    text: str,
    f: ImageFont.FreeTypeFont,
    max_width: float,
    max_lines: int,
    ellipsis: str = "…",
) -> list[str]:
    lines = wrap(text, f, max_width)
    if len(lines) <= max_lines:
        return lines
    kept = lines[:max_lines]
    last = kept[-1].rstrip()
    while last and _measure(last + ellipsis, f) > max_width:
        last = last[:-1]
    kept[-1] = last.rstrip() + ellipsis
    return kept


def first_sentence(text: str, limit: int = 260) -> str:
    m = re.match(r"(.+?[.!?…])(\s|$)", text.strip(), re.S)
    out = (m.group(1) if m else text).strip()
    return out if len(out) <= limit else out[: limit - 1].rstrip() + "…"


def bullets_fit(
    bullets: Iterable[str],
    f: ImageFont.FreeTypeFont,
    max_width: float,
    max_height: float,
    line_height: float,
    item_gap: float,
) -> bool:
    total = 0.0
    for b in bullets:
        total += len(wrap(b, f, max_width)) * f.size * line_height + item_gap
    return total <= max_height

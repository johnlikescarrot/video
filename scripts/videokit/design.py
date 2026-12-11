"""Design tokens, typography and drawing primitives for the video slides.

Derived from nexu-io/open-design:

* `design-systems/warm-editorial/DESIGN.md` — paper/terracotta/forest palette,
  serif display + sans body, minimal elevation, one accent per screen.
* `craft/anti-ai-slop.md` — no indigo accent, no hero gradients, no emoji icons,
  1.6px monoline rules instead of clip-art, no invented metrics.
* `craft/typography-hierarchy-editorial.md` — dramatic scale jumps, whitespace
  carries hierarchy, restrained bold, wide tracking on ALL CAPS labels.
"""
from __future__ import annotations

import os
from dataclasses import dataclass

from PIL import Image, ImageDraw, ImageFont

# ---------------------------------------------------------------- canvas ----
W, H = 1920, 1080
FPS = 30
MARGIN = 132          # 12-column grid, generous gutter
CONTENT_W = W - 2 * MARGIN

# ----------------------------------------------------------------- tokens ---
PAPER = (250, 247, 242)        # #FAF7F2 warm off-white
INK = (28, 26, 23)             # #1C1A17 near-black, warm
INK_SOFT = (58, 54, 49)        # body secondary
MUTED = (138, 129, 122)        # #8A817A metadata
TERRA = (192, 81, 47)          # #C0512F accent, max 2 uses / screen
FOREST = (47, 91, 79)          # #2F5B4F secondary accent
PAPER_LINE = (228, 221, 212)   # hairline on paper
CARD = (255, 255, 255)         # elevated card only

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT_DIR = os.path.join(ROOT, "assets", "fonts")

_FONT_CACHE: dict[tuple[str, int], ImageFont.FreeTypeFont] = {}


def font(role: str, size: int) -> ImageFont.FreeTypeFont:
    """Load a bundled Vietnamese-complete font by role/size (cached)."""
    key = (role, size)
    if key in _FONT_CACHE:
        return _FONT_CACHE[key]
    weight = {
        "display": "Lora-500",
        "display-bold": "Lora-700",
        "serif-quote": "Lora-400",
        "body": "BeVietnamPro-400",
        "body-medium": "BeVietnamPro-500",
        "body-light": "BeVietnamPro-300",
        "label": "BeVietnamPro-600",
    }[role]
    path = os.path.join(FONT_DIR, weight + ".ttf")
    f = ImageFont.truetype(path, size)
    _FONT_CACHE[key] = f
    return f


# ---------------------------------------------------------------- helpers ---
def text_width(draw: ImageDraw.ImageDraw, text: str, f) -> float:
    if not text:
        return 0
    b = draw.textbbox((0, 0), text, font=f)
    return b[2] - b[0]


def wrap(draw, text: str, f, max_w: float) -> list[str]:
    """Greedy word wrap that never drops a word."""
    words = text.split()
    lines: list[str] = []
    cur = ""
    for word in words:
        trial = word if not cur else cur + " " + word
        if text_width(draw, trial, f) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def fit_text(draw, text: str, role: str, sizes: list[int], max_w: float,
             max_lines: int, line_h: float = 1.32):
    """Pick the largest size where text wraps into at most `max_lines`."""
    for size in sizes:
        f = font(role, size)
        lines = wrap(draw, text, f, max_w)
        if len(lines) <= max_lines:
            return f, lines, size, int(size * line_h)
    f = font(role, sizes[-1])
    return f, wrap(draw, text, f, max_w), sizes[-1], int(sizes[-1] * line_h)


def draw_tracked(draw, xy, text: str, role: str, size: int, fill,
                 tracking: float = 0.12, anchor: str = "la"):
    """Draw ALL-CAPS text with breathing room (craft: caps need tracking)."""
    f = font(role, size)
    total = sum(text_width(draw, ch, f) + tracking * size for ch in text) - tracking * size
    x, y = xy
    if anchor.startswith("m"):
        x -= total / 2
    elif anchor.startswith("r"):
        x -= total
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += text_width(draw, ch, f) + tracking * size
    return total


def rule(draw, x1, y1, x2, y2, fill=PAPER_LINE, width=2):
    draw.line((x1, y1, x2, y2), fill=fill, width=width)


_NOISE: Image.Image | None = None


def paper_base() -> Image.Image:
    """Flat paper + one cached fine-grain layer. No gradients, no blobs."""
    global _NOISE
    img = Image.new("RGB", (W, H), PAPER)
    if _NOISE is None:
        _NOISE = Image.effect_noise((W, H), 9).convert("L")
    grain = Image.merge("RGB", (_NOISE, _NOISE, _NOISE))
    img = Image.blend(img, grain, 0.055)
    # warm it back up after blending toward neutral grey
    warm = Image.new("RGB", (W, H), (252, 246, 236))
    return Image.blend(img, warm, 0.30)


def new_slide() -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = paper_base()
    return img, ImageDraw.Draw(img)


@dataclass
class RunningHead:
    left: str = "NGỮ VĂN 10 · HỌC KÌ I · 2026–2027"
    right: str = ""


def draw_running_head(draw, right: str, accent: tuple[int, int, int] = MUTED):
    draw_tracked(draw, (MARGIN, 62), "NGỮ VĂN 10 · HỌC KÌ I", "label", 21, MUTED, 0.14)
    if right:
        draw_tracked(draw, (W - MARGIN, 62), right.upper(), "label", 21, accent, 0.14,
                     anchor="ra")


def draw_footer(draw, section: str, page: int, total: int):
    rule(draw, MARGIN, H - 96, W - MARGIN, H - 96, PAPER_LINE, 2)
    draw_tracked(draw, (MARGIN, H - 74), section.upper()[:64], "label", 19, MUTED, 0.12)
    # folio — serif numerals, per Warm Editorial ("serif for numbers")
    page_f = font("serif-quote", 22)
    label = f"{page:03d} / {total:03d}"
    w = text_width(draw, label, page_f)
    draw.text((W - MARGIN - w, H - 78), label, font=page_f, fill=MUTED)


def draw_number_badge(draw, x, y, n: int, size=96, color=TERRA):
    """Big editorial numeral used as the single accent of a divider slide."""
    f = font("display-bold", size)
    draw.text((x, y), str(n), font=f, fill=color)


def draw_ticks(draw, x, y, items, max_w, size=38, gap=26, row_h=None):
    f = font("body", size)
    row_h = row_h or int(size * 2.0)
    for i, item in enumerate(items):
        cy = y + i * row_h
        # monoline tick, currentColor-style: 1.6px strokes, no emoji
        draw.line((x + 6, cy + size * 0.55, x + size * 0.34, cy + size * 0.86),
                  fill=FOREST, width=3)
        draw.line((x + size * 0.34, cy + size * 0.86, x + size * 0.92, cy + size * 0.16),
                  fill=FOREST, width=3)
        lines = wrap(draw, item, f, max_w - size * 1.6)
        for j, ln in enumerate(lines):
            draw.text((x + size * 1.5, cy + j * int(size * 1.34)), ln, font=f, fill=INK_SOFT)
    return y + len(items) * row_h

"""Design tokens for the "Ink & Amber" editorial classroom system.

One palette, one type pairing, one 12-column grid. Every scene composes from
these tokens so the 3-hour film reads as a single designed object.
"""
from __future__ import annotations

from pathlib import Path

# ---------------------------------------------------------------- canvas
W, H = 1920, 1080
FPS = 30
MARGIN = 96
CONTENT_W = W - 2 * MARGIN

# ---------------------------------------------------------------- palette
INK = (15, 27, 40)            # deep night ink
INK_2 = (23, 40, 58)          # panel ink
INK_3 = (34, 55, 76)          # hairline on ink
PAPER = (247, 242, 231)       # warm paper
PAPER_2 = (238, 231, 215)     # paper shade
PAPER_3 = (219, 210, 190)     # rule on paper
TEXT = (24, 35, 46)           # body on paper
TEXT_SOFT = (86, 100, 110)    # muted on paper
TEXT_ON_INK = (236, 240, 241)
TEXT_ON_INK_SOFT = (150, 168, 180)
AMBER = (227, 168, 87)
AMBER_DEEP = (176, 116, 47)
TEAL = (127, 200, 176)
ROSE = (217, 140, 122)
PLUM = (168, 140, 190)
GOLD = (238, 205, 138)

LEVEL_COLORS = {
    "Nhận biết": TEAL,
    "Biết": TEAL,
    "Thông hiểu": AMBER,
    "Hiểu": AMBER,
    "Vận dụng": ROSE,
}

# ---------------------------------------------------------------- type
FONT_DIR = Path(__file__).resolve().parents[2] / "assets" / "fonts"
SANS = FONT_DIR / "BeVietnamPro-Regular.ttf"
SANS_MED = FONT_DIR / "BeVietnamPro-Medium.ttf"
SANS_SEMI = FONT_DIR / "BeVietnamPro-SemiBold.ttf"
SANS_BOLD = FONT_DIR / "BeVietnamPro-Bold.ttf"
SANS_XBOLD = FONT_DIR / "BeVietnamPro-ExtraBold.ttf"
SANS_ITALIC = FONT_DIR / "BeVietnamPro-Italic.ttf"
SERIF = FONT_DIR / "Lora-Variable.ttf"
SERIF_ITALIC = FONT_DIR / "Lora-Italic-Variable.ttf"

# type scale (px on a 1920x1080 canvas)
T_DISPLAY = 132
T_H1 = 92
T_H2 = 66
T_H3 = 48
T_LEAD = 40
T_BODY = 34
T_SMALL = 27
T_MICRO = 21

# ---------------------------------------------------------------- rhythm
RADIUS = 26
TRACK_TIGHT = 0.0
TRACK_NORMAL = 0.01
TRACK_WIDE = 0.16   # letterspaced caps labels

# pacing, seconds
SCENE_PAD = 0.75      # breath after narration
SILENT = {
    "cover": 11.0,
    "chapter": 8.0,
    "poem_read": 240.0,
    "question_hold": 42.0,
    "exam_cover": 14.0,
    "countdown": 300.0,
    "recap": 9.0,
}

WORDS_PER_MINUTE = 168  # measured pace target for vi-VN narration at -6%

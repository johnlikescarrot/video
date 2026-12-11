"""
Design tokens for the "Ngữ văn 10" lecture video.

Design references (nexu-io/open-design):
  * craft/typography-hierarchy.md  -> one dominant entry point per slide, hierarchy
    built from *contrast* between levels (scale + weight + spacing + tracking),
    never from a flat list of sizes.
  * craft/typography.md            -> generous line-height for long-form reading,
    tracking widens as size shrinks (labels are ceremonial, not decorative).
  * skills/review-animations/STANDARDS.md -> motion is purposeful: strong ease-out
    on entry, short durations (<= 300 ms), never scale(0).
  * skills/video-hyperframes/SKILL.md -> one idea per frame, 1920x1080 frames,
    cinematic single-accent palette.

The palette is an "editorial paper" system: warm paper ground, ink text, a single
terracotta accent used only for hierarchy signals (kicker, rule, progress).
"""
from __future__ import annotations

import os

# ---------------------------------------------------------------- canvas ----
WIDTH, HEIGHT = 1920, 1080
FPS = 12  # still frames; keeps a 2 hour render small and fast

# ---------------------------------------------------------------- palette ---
PAPER = (246, 241, 231)       # warm paper
PAPER_DEEP = (238, 231, 217)  # gradient foot / panels
CARD = (255, 252, 244)        # raised card
INK = (23, 22, 26)            # primary text
INK_SOFT = (58, 54, 48)       # secondary text
MUTED = (122, 113, 99)        # labels, footers
RULE = (214, 204, 187)        # hairlines
ACCENT = (180, 68, 42)        # terracotta — hierarchy signal
ACCENT_SOFT = (226, 186, 168)
DEEP = (31, 58, 95)           # deep blue — used for quoted verse only

# ------------------------------------------------------------ typography ---
# Type scale: 1 dominant entry point, then a decisive drop (>= 2x) to body.
T_TITLE = 66
T_TITLE_SMALL = 56
T_COVER = 104
T_DIVIDER = 132
T_BODY = 36
T_BODY_SMALL = 32
T_LABEL = 23
T_FOOT = 21
T_QUOTE = 34

LINE_HEIGHT = 1.42   # long-form reading rhythm
QUOTE_LEADING = 1.5

# --------------------------------------------------------------- layout ----
MARGIN_X = 132
MARGIN_TOP = 96
CONTENT_TOP = 330
CONTENT_BOTTOM = HEIGHT - 132
FOOTER_Y = HEIGHT - 84
PROGRESS_H = 6

# ---------------------------------------------------------------- fonts -----
FONT_SEARCH = {
    "serif": [
        "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf",
        "/usr/share/fonts/truetype/noto/NotoSerif-Medium.ttf",
        "/usr/share/fonts/truetype/noto-serif/NotoSerif-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
    ],
    "serif-bold": [
        "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf",
        "/usr/share/fonts/truetype/noto-serif/NotoSerif-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
    ],
    "serif-italic": [
        "/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf",
        "/usr/share/fonts/truetype/noto-serif/NotoSerif-Italic.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf",
    ],
    "sans": [
        "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
        "/usr/share/fonts/truetype/noto-sans/NotoSans-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ],
    "sans-bold": [
        "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
        "/usr/share/fonts/truetype/noto-sans/NotoSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ],
    "sans-italic": [
        "/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf",
    ],
}

# Vietnamese glyph coverage probe — used once at build time to warn about tofu.
VIETNAMESE_PROBE = "ếứửữệộầẩẫậằẳẵặẻẽẹỉĩịỏõọơưđĐƠƯ"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT_DIR = os.path.join(ROOT, "content")
SCRIPT_DIR = os.path.join(CONTENT_DIR, "script")
OUTPUT_DIR = os.environ.get("VIDEO_OUTPUT_DIR", os.path.join(ROOT, "output"))

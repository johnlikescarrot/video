"""Design tokens (OpenDesign-compatible packaging in /design-system)."""
import os
from PIL import ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_DIR = os.path.join(ROOT, "assets", "fonts")
STILL_DIR = os.path.join(ROOT, "assets", "stills")

W, H = 1920, 1080
FPS = 24
XFADE = 0.7  # seconds of crossfade between slides

INK_0 = (9, 15, 26)
INK_1 = (16, 27, 44)
INK_2 = (24, 38, 58)
CREAM = (245, 239, 226)
CREAM_DIM = (214, 221, 231)
MUTED = (150, 166, 186)
GOLD = (201, 162, 39)
GOLD_SOFT = (226, 190, 110)
SAGE = (127, 176, 105)
AMBER = (217, 164, 65)
TERRA = (201, 112, 90)
BLUE = (126, 166, 214)

TAG_COLORS = {
    "Biết": SAGE,
    "Hiểu": AMBER,
    "Vận dụng": TERRA,
    "Vận dụng cao": TERRA,
    "Phân tích": BLUE,
    "Ghi nhớ": SAGE,
    "Mẹo": AMBER,
    "Luyện tập": BLUE,
}

_FONTS = {
    # family -> file
    "sans": "be-vietnam-pro-400.ttf",
    "sans-medium": "be-vietnam-pro-500.ttf",
    "sans-semibold": "be-vietnam-pro-600.ttf",
    "sans-bold": "be-vietnam-pro-700.ttf",
    "serif": "noto-serif-400.ttf",
    "serif-semibold": "noto-serif-600.ttf",
    "serif-bold": "noto-serif-700.ttf",
    "serif-italic": "noto-serif-400-italic.ttf",
    "display": "NotoSerifJPX-Regular.ttf",
    "display-bold": "NotoSerifJPX-Bold.ttf",
}

_cache = {}


def font(family, size):
    key = (family, int(size))
    if key not in _cache:
        _cache[key] = ImageFont.truetype(os.path.join(FONT_DIR, _FONTS[family]), int(size))
    return _cache[key]

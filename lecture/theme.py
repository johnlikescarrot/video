"""Design tokens for the Vietnamese literature revision video.

The palette and type scale follow the craft rules distilled in
nexu-io/open-design (``craft/color.md``, ``craft/typography.md``,
``craft/anti-ai-slop.md`` and the hyperframes motion templates):

* one warm accent on a near-black "ink" canvas, never Tailwind indigo;
* a second, quieter "paper" surface for primary sources (poems, essays);
* a display face for structure, a serif for literary text;
* accents capped at two visible uses per frame.
"""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "fixtures" / "corpus" / "bevietnampro"
LORA = Path(__file__).resolve().parent.parent / "fixtures" / "corpus" / "lora" / "Lora-Variable.ttf"

W, H = 1920, 1080
FPS = 20

# --- palette -------------------------------------------------------------
INK = "#101418"          # background (never pure #000)
INK_2 = "#161C22"        # raised surface
INK_3 = "#1E262E"        # card / rule
PAPER = "#F4EFE2"        # primary-source surface (never pure #fff)
PAPER_2 = "#E9E2D0"      # paper rule
TEXT = "#F2EDE3"         # foreground on ink
TEXT_MUTED = "#A9B2BA"   # secondary text on ink
TEXT_DIM = "#7C858D"     # tertiary text on ink
INK_TEXT = "#1B2127"     # foreground on paper
INK_MUTED = "#5D666C"    # secondary on paper
ACCENT = "#C9A227"       # warm brass, the single accent
ACCENT_SOFT = "#7A6114"
TEAL = "#7FB3A3"         # semantic use: "correct / done" only
DANGER = "#C2655A"       # semantic use: "warning" only

# --- type ----------------------------------------------------------------
SANS_REGULAR = ASSETS / "BeVietnamPro-Regular.ttf"
SANS_SEMI = ASSETS / "BeVietnamPro-SemiBold.ttf"
SANS_BOLD = ASSETS / "BeVietnamPro-Bold.ttf"
SANS_BLACK = ASSETS / "BeVietnamPro-ExtraBold.ttf"
SANS_ITALIC = ASSETS / "BeVietnamPro-Italic.ttf"
SERIF = LORA

MARGIN_X = 132
SAFE_TOP = 108
SAFE_BOTTOM = 96


@dataclass(frozen=True)
class Scale:
    """Type scale in px at 1920x1080 (16:9 presentation)."""

    display: int = 104
    h1: int = 76
    h2: int = 54
    h3: int = 40
    lead: int = 40
    body: int = 33
    small: int = 26
    caption: int = 23
    kicker: int = 24


SCALE = Scale()

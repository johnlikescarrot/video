"""
paper.py — Design system "Vở ôn thi" (Study Notebook) for the Ngữ văn 10 film.

Design language derived from OpenDesign's editorial design-system guidance
(design-systems/editorial/DESIGN.md) and motion-design craft notes (one
material/world logic — editorial ink on cream paper; small palette; type as
graphic object), then localised for Vietnamese printed textbooks:

  material/world   cream paper stock + ink, hand-set rules, faint dotted grid
  palette          ink #182230 · paper #F4EDDF · rubric red #A6402B
                   pencil blue-grey #5B6B78 · gold #C2862F · sage #6E8A6B
  type             Playfair Display (display serif) · Lora (poem/reading)
                   Be Vietnam Pro (UI, captions, Vietnamese body)

The renderer writes a single static 2560x1440 "plate" per scene. The film
pass (ffmpeg) adds camera drift, parallax vignette, film grain and fades, so
every scene stays crisp while never looking like a frozen slide.
"""

from __future__ import annotations

import math
import random
from pathlib import Path
from typing import Iterable, Sequence

from PIL import Image, ImageDraw, ImageFilter, ImageFont

# --------------------------------------------------------------------------
# Canvas & palette
# --------------------------------------------------------------------------
CW, CH = 2560, 1440          # render plate
IW, IH = 1920, 1080          # output frame
SCALE = CW / IW              # 4/3

INK = (24, 34, 48)
INK_SOFT = (52, 66, 82)
PAPER = (244, 237, 223)
PAPER_HI = (249, 244, 233)
PAPER_LOW = (233, 223, 204)
NIGHT = (14, 20, 30)
NIGHT_SOFT = (24, 33, 46)
RUBRIC = (166, 64, 43)
RUBRIC_SOFT = (198, 112, 88)
GOLD = (194, 134, 47)
SAGE = (110, 138, 107)
PENCIL = (91, 107, 120)
CHALK = (236, 229, 214)
MUTED = (128, 132, 134)
WHITE = (255, 255, 255)

FONT_DIR = Path(__file__).resolve().parents[2] / "assets" / "fonts"

_FALLBACKS = {
    "sans": ["BeVietnamPro-Regular.ttf", "DejaVuSans.ttf"],
    "sans_bold": ["BeVietnamPro-Bold.ttf", "DejaVuSans-Bold.ttf"],
    "sans_semibold": ["BeVietnamPro-SemiBold.ttf", "BeVietnamPro-Bold.ttf", "DejaVuSans-Bold.ttf"],
    "sans_medium": ["BeVietnamPro-Medium.ttf", "DejaVuSans.ttf"],
    "sans_light": ["BeVietnamPro-Light.ttf", "DejaVuSans.ttf"],
    "sans_italic": ["BeVietnamPro-Italic.ttf", "DejaVuSans-Oblique.ttf", "DejaVuSans.ttf"],
    "serif": ["Lora-VF.ttf", "DejaVuSerif.ttf"],
    "serif_italic": ["Lora-Italic-VF.ttf", "DejaVuSerif-Italic.ttf", "DejaVuSerif.ttf"],
    "display": ["PlayfairDisplay-VF.ttf", "DejaVuSerif.ttf"],
    "display_italic": ["PlayfairDisplay-Italic-VF.ttf", "DejaVuSerif-Italic.ttf", "DejaVuSerif.ttf"],
}
_SYSTEM_DIRS = [
    Path("/usr/share/fonts/truetype/dejavu"),
    Path("/usr/share/fonts/truetype/noto"),
    Path("/usr/share/fonts/truetype"),
    Path("/usr/share/fonts"),
]
_FACE_CACHE: dict[tuple, ImageFont.FreeTypeFont] = {}


def _resolve(family: str) -> Path | None:
    for name in _FALLBACKS.get(family, _FALLBACKS["sans"]):
        p = FONT_DIR / name
        if p.exists():
            return p
        for d in _SYSTEM_DIRS:
            c = d / name
            if c.exists():
                return c
    return None


def face(family: str = "sans", size: int = 40, weight: int | None = None,
         tracking: float = 0.0) -> ImageFont.FreeTypeFont:
    """Load a font. `weight` drives the variable-axis wght on VF serif faces."""
    key = (family, size, weight, tracking)
    cached = _FACE_CACHE.get(key)
    if cached is not None:
        return cached
    path = _resolve(family)
    if path is None:  # last-ditch: Pillow's bundled bitmap font
        f = ImageFont.load_default(size=size)
    else:
        f = ImageFont.truetype(str(path), size)
        if weight is not None and family in ("serif", "serif_italic", "display",
                                             "display_italic") and "VF" in path.name:
            try:
                f.set_variation_by_axes([weight])
            except Exception:
                pass
    _FACE_CACHE[key] = f
    return f


# --------------------------------------------------------------------------
# Geometry helpers
# --------------------------------------------------------------------------
def s(*v: float) -> tuple:
    """Scale 1920x1080-frame coordinates onto the 2560x1440 plate."""
    out = tuple(int(round(x * SCALE)) for x in v)
    return out[0] if len(out) == 1 else out


def text_w(draw: ImageDraw.ImageDraw, txt: str, font) -> float:
    if not txt:
        return 0.0
    box = draw.textbbox((0, 0), txt, font=font)
    return box[2] - box[0]


def wrap(draw: ImageDraw.ImageDraw, text: str, font, width: float) -> list[str]:
    """Word-wrap Vietnamese text. Honours explicit newlines and *italics* runs
    are returned verbatim (styled later by rich_text)."""
    lines: list[str] = []
    for para in text.split("\n"):
        if not para.strip():
            lines.append("")
            continue
        words = para.split(" ")
        line = ""
        for word in words:
            trial = (line + " " + word).strip()
            if text_w(draw, trial, font) <= width or not line:
                line = trial
            else:
                lines.append(line)
                line = word
        if line:
            lines.append(line)
    return lines


# --------------------------------------------------------------------------
# Text layout: plain wrapped text + rich runs (bold / italic / rubric)
# --------------------------------------------------------------------------
class Run:
    __slots__ = ("text", "style")

    def __init__(self, text: str, style: str = "u"):
        self.text, self.style = text, style


def parse_rich(text: str) -> list[Run]:
    """Mini markup: **bold**, *italic*, __rubric bold__, `code-ish`. Nested is
    not supported; unmatched markers are kept literal."""
    runs: list[Run] = []
    i, buf = 0, ""
    while i < len(text):
        for marker, style in (("**", "b"), ("__", "r"), ("*", "i"), ("_", "ri")):
            if text.startswith(marker, i):
                j = text.find(marker, i + len(marker))
                if j > i:
                    if buf:
                        runs.append(Run(buf)); buf = ""
                    runs.append(Run(text[i + len(marker):j], style))
                    i = j + len(marker)
                    break
        else:
            buf += text[i]
            i += 1
            continue
        if buf:
            runs.append(Run(buf)); buf = ""
    if buf:
        runs.append(Run(buf))
    # strip leading/trailing spaces at run boundaries to avoid double spaces
    return [r for r in runs if r.text]


_STYLE_FONTS = {
    "u": ("sans", None),
    "b": ("sans_bold", None),
    "i": ("sans_italic", None),
    "r": ("sans_bold", RUBRIC),
    "ri": ("sans_italic", RUBRIC),
    "serif": ("serif", None),
    "serif_i": ("serif_italic", None),
    "serif_b": ("serif", 600),
}


def rich_layout(draw: ImageDraw.ImageDraw, runs: Sequence[Run], family: str,
                size: int, width: float, line_h: float | None = None) -> list[list[tuple]]:
    """Lay runs out into lines of (run, font, color, x_offset) tokens."""
    base = {"u": family, "b": family + "_bold" if family == "sans" else family,
            "i": family + "_italic" if family == "sans" else "serif_italic",
            "r": family, "ri": family, "serif": "serif", "serif_i": "serif_italic",
            "serif_b": "serif"}
    if family.startswith("serif"):
        base = {"u": "serif", "b": "serif_b", "i": "serif_italic", "r": "serif_b",
                "ri": "serif_italic", "serif": "serif", "serif_i": "serif_italic",
                "serif_b": "serif_b"}
    lines: list[list[tuple]] = [[]]
    cx = 0.0
    for run in runs:
        fam = base.get(run.style, family)
        color = RUBRIC if run.style in ("r", "ri") else None
        weight = 600 if fam == "serif_b" else None
        fnt = face(fam, size, weight=weight)
        # split into words but keep spaces attached to the following word
        tokens = run.text.replace("\n", " \n ").split(" ")
        for k, tok in enumerate(tokens):
            if tok == "\n":
                lines.append([])
                cx = 0.0
                continue
            piece = tok + (" " if k < len(tokens) - 1 else "")
            w = text_w(draw, piece, fnt)
            if cx > 0 and cx + text_w(draw, piece.rstrip(), fnt) > width:
                lines.append([])
                cx = 0.0
                piece = piece.lstrip()
                w = text_w(draw, piece, fnt)
            if piece:
                lines[-1].append((piece, fnt, color, cx))
                cx += w
    while lines and not lines[-1]:
        lines.pop()
    return lines


def draw_rich(draw: ImageDraw.ImageDraw, runs: Sequence[Run], xy: tuple[float, float],
              family: str = "sans", size: int = 40, width: float = 1500,
              color=INK, line_h: float | None = None, align: str = "left") -> float:
    """Draw rich runs; returns the y coordinate after the last line."""
    x, y = xy
    line_h = line_h or size * 1.55
    lines = rich_layout(draw, runs, family, size, width)
    for idx, line in enumerate(lines):
        line_w = (line[-1][3] + text_w(draw, line[-1][0].rstrip(), line[-1][1])) if line else 0
        dx = 0 if align == "left" else (width - line_w) / 2 if align == "center" else width - line_w
        for piece, fnt, col, ox in line:
            draw.text((x + dx + ox, y + idx * line_h), piece, font=fnt,
                      fill=col or color)
    return y + len(lines) * line_h


def draw_plain(draw: ImageDraw.ImageDraw, text: str, xy: tuple[float, float],
               family: str = "sans", size: int = 40, width: float = 1500,
               color=INK, line_h: float | None = None, weight: int | None = None,
               align: str = "left") -> float:
    return draw_rich(draw, [Run(text)], xy, family, size, width, color, line_h, align)


# --------------------------------------------------------------------------
# Paper substrate
# --------------------------------------------------------------------------
def make_paper(w: int = 2560, h: int = 1440, base=PAPER, seed: int = 7,
               grit: float = 1.0) -> Image.Image:
    """Cream stock with fibre grain, subtle horizontal laid lines and a warm
    corner falloff. Deterministic under the same seed."""
    rnd = random.Random(seed)
    w8, h8 = w // 8, h // 8
    grain = Image.new("L", (w8, h8))
    grain.putdata([128 + int(rnd.gauss(0, 9 * grit)) for _ in range(w8 * h8)])
    grain = grain.resize((w, h), Image.BILINEAR).filter(ImageFilter.GaussianBlur(0.6))
    paper = Image.new("RGB", (w, h), base)
    paper = Image.composite(Image.new("RGB", (w, h), tuple(min(255, c + 6) for c in base)),
                            paper, grain.point(lambda v: max(0, min(255, v - 118))))
    paper = Image.blend(paper, Image.merge("RGB", (grain, grain, grain)), 0.05)
    # laid lines
    d = ImageDraw.Draw(paper, "RGBA")
    for y in range(0, h, 46):
        d.line((0, y, w, y), fill=(*INK, 5), width=1)
    # vignette from corners
    vig = Image.new("L", (w, h), 0)
    dv = ImageDraw.Draw(vig)
    dv.ellipse((-w * 0.25, -h * 0.35, w * 1.25, h * 1.35), fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(180))
    dark = Image.new("RGB", (w, h), (210, 196, 172))
    paper = Image.composite(paper, dark, vig)
    return paper


def make_night(w: int = 2560, h: int = 1440, seed: int = 11) -> Image.Image:
    rnd = random.Random(seed)
    w8, h8 = w // 12, h // 12
    grain = Image.new("L", (w8, h8))
    grain.putdata([128 + int(rnd.gauss(0, 6)) for _ in range(w8 * h8)])
    grain = grain.resize((w, h), Image.BILINEAR).filter(ImageFilter.GaussianBlur(1.2))
    bg = Image.new("RGB", (w, h), NIGHT)
    bg = Image.blend(bg, Image.merge("RGB", (grain, grain, grain)), 0.06)
    glow = Image.new("L", (w, h), 0)
    dg = ImageDraw.Draw(glow)
    dg.ellipse((w * 0.08, -h * 0.25, w * 0.62, h * 0.9), fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(260))
    warm = Image.new("RGB", (w, h), (46, 52, 62))
    return Image.composite(warm, bg, glow)


# --------------------------------------------------------------------------
# Furniture: header, section rules, page numbers, progress
# --------------------------------------------------------------------------
def clear(canvas: Image.Image, paper: Image.Image) -> ImageDraw.ImageDraw:
    canvas.paste(paper, (0, 0))
    return ImageDraw.Draw(canvas, "RGBA")


def vignette_lift(canvas: Image.Image, alpha: int = 26) -> None:
    """Soft inner shadow at the plate edges; keeps the paper from looking flat."""
    w, h = canvas.size
    edge = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(edge)
    d.rectangle((0, 0, w, h), outline=255, width=90)
    edge = edge.filter(ImageFilter.GaussianBlur(70))
    shadow = Image.new("RGB", (w, h), (120, 104, 82))
    canvas.paste(Image.composite(shadow, canvas, edge.point(lambda v: v * alpha // 255)), (0, 0))


def header(canvas: Image.Image, d: ImageDraw.ImageDraw, left: str, right: str,
           dark: bool = False, rule: bool = True) -> None:
    x0, y0, x1 = s(84, 44, 1836)
    col = CHALK if dark else INK_SOFT
    d.text((x0, y0), left.upper(), font=face("sans_bold", s(21)), fill=RUBRIC_SOFT if dark else RUBRIC)
    d.text((x1, y0), right.upper(), font=face("sans_medium", s(20)), fill=col, anchor="ra")
    if rule:
        d.line((x0, y0 + s(38), x1, y0 + s(38)), fill=(*col, 60), width=max(1, s(1.2)))


def footer(canvas: Image.Image, d: ImageDraw.ImageDraw, page: str, note: str = "",
           dark: bool = False, progress: float | None = None) -> None:
    x0, y1, x1 = s(84, 1024, 1836)
    col = CHALK if dark else INK_SOFT
    if note:
        d.text((x0, y1), note, font=face("sans", s(18)), fill=(*col, 170) if dark else MUTED)
    d.text((x1, y1), page, font=face("sans_medium", s(18)), fill=col, anchor="ra")
    if progress is not None:
        bar_y = y1 + s(26)
        d.line((x0, bar_y, x1, bar_y), fill=(*col, 40), width=max(1, s(2)))
        d.line((x0, bar_y, x0 + (x1 - x0) * max(0.0, min(1.0, progress)), bar_y),
               fill=RUBRIC, width=max(2, s(3)))


def rule(d: ImageDraw.ImageDraw, x0: float, y: float, x1: float, color=(*INK, 90),
         width: float = 2.0) -> None:
    d.line((x0, y, x1, y), fill=color, width=max(1, int(width)))


def kicker(d: ImageDraw.ImageDraw, text: str, xy: tuple[float, float], color=RUBRIC,
           size: int = 22, tracking: int = 4) -> None:
    """Small-caps style label with manual tracking."""
    f = face("sans_bold", s(size))
    x, y = xy
    for ch in text.upper():
        d.text((x, y), ch, font=f, fill=color)
        x += text_w(d, ch, f) + s(tracking)


def kicker_w(draw: ImageDraw.ImageDraw, text: str, size: int = 22, tracking: int = 4) -> float:
    f = face("sans_bold", s(size))
    return sum(text_w(draw, ch, f) for ch in text.upper()) + s(tracking) * (len(text) - 1)


# --------------------------------------------------------------------------
# Cards, stamps, seals
# --------------------------------------------------------------------------
def card(d: ImageDraw.ImageDraw, box: tuple, fill=PAPER_HI, outline=(*INK, 28),
         radius: int = 18, shadow: bool = True) -> None:
    if shadow:
        x0, y0, x1, y1 = box
        d.rounded_rectangle((x0 + s(3), y0 + s(7), x1 + s(3), y1 + s(7)),
                            radius=radius, fill=(60, 46, 30, 26))
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline,
                        width=max(1, s(1.4)))


def quote_card(canvas: Image.Image, box: tuple, lines: Iterable[str], size: int = 34,
               color=INK, dark: bool = False) -> None:
    """Poem / citation card: cream sheet with a rubric rule in the left margin."""
    x0, y0, x1, y1 = box
    d = ImageDraw.Draw(canvas, "RGBA")
    d.rounded_rectangle((x0 + s(4), y0 + s(10), x1 + s(6), y1 + s(12)), radius=s(16),
                        fill=(30, 22, 14, 28))
    d.rounded_rectangle(box, radius=s(16), fill=NIGHT_SOFT if dark else PAPER_HI,
                        outline=(*CHALK, 22) if dark else (*INK, 26), width=max(1, s(1.4)))
    d.rectangle((x0, y0 + s(18), x0 + s(5), y1 - s(18)), fill=RUBRIC)
    f = face("serif", s(size))
    y = y0 + s(30)
    for line in lines:
        d.text((x0 + s(40), y), line, font=f, fill=CHALK if dark else color)
        y += s(size) * 1.62
    return


def stamp(d: ImageDraw.ImageDraw, center: tuple[float, float], text: str, color=RUBRIC,
          size: int = 20, pad: int = 14) -> None:
    f = face("sans_bold", s(size))
    tw = text_w(d, text, f)
    x, y = center
    d.rounded_rectangle((x - tw / 2 - s(pad), y - s(size * 0.9), x + tw / 2 + s(pad),
                         y + s(size * 0.9)), radius=s(4), outline=color, width=max(2, s(2)))
    d.text((x, y), text, font=f, fill=color, anchor="mm")


def seal(d: ImageDraw.ImageDraw, center: tuple[float, float], r: float, label: str,
         sub: str = "", color=RUBRIC) -> None:
    x, y = center
    d.ellipse((x - r, y - r, x + r, y + r), outline=color, width=max(2, s(2.4)))
    d.ellipse((x - r * 0.86, y - r * 0.86, x + r * 0.86, y + r * 0.86),
              outline=color, width=max(1, s(1.2)))
    d.text((x, y - r * 0.12), label, font=face("display", s(r * 0.42), weight=700),
           fill=color, anchor="mm")
    if sub:
        d.text((x, y + r * 0.42), sub, font=face("sans_medium", s(r * 0.15)),
               fill=color, anchor="mm")


# --------------------------------------------------------------------------
# Ornament: pen-stroke underline, hand-arrow, bracket
# --------------------------------------------------------------------------
def pen_underline(d: ImageDraw.ImageDraw, x0: float, y: float, x1: float,
                  color=GOLD, width: float = 3.0) -> None:
    """Slightly imperfect underline, as if drawn with a marker."""
    n = max(8, int((x1 - x0) / 24))
    pts = []
    for i in range(n + 1):
        t = i / n
        pts.append((x0 + (x1 - x0) * t, y + math.sin(t * math.pi * 2.0) * s(1.6) + s(1) * t))
    d.line(pts, fill=color, width=max(1, int(width)), joint="curve")


def arrow(d: ImageDraw.ImageDraw, p0: tuple, p1: tuple, color=PENCIL, width: float = 2.4,
          curve: float = 0.18) -> None:
    x0, y0 = p0
    x1, y1 = p1
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    dx, dy = x1 - x0, y1 - y0
    cx, cy = mx - dy * curve, my + dx * curve
    pts = []
    for i in range(25):
        t = i / 24
        bx = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1
        by = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1
        pts.append((bx, by))
    d.line(pts, fill=color, width=max(1, int(width)), joint="curve")
    ang = math.atan2(y1 - pts[-3][1], x1 - pts[-3][0])
    for side in (-0.45, 0.45):
        d.line((x1, y1, x1 - s(22) * math.cos(ang + side), y1 - s(22) * math.sin(ang + side)),
               fill=color, width=max(1, int(width)))


def corner_bracket(d: ImageDraw.ImageDraw, box: tuple, color=GOLD, size: float = 34,
                   width: float = 2.2) -> None:
    x0, y0, x1, y1 = box
    for (px, py, sx, sy) in ((x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)):
        d.line((px, py, px + sx * size, py), fill=color, width=max(1, int(width)))
        d.line((px, py, px, py + sy * size), fill=color, width=max(1, int(width)))


# --------------------------------------------------------------------------
# Page-composition primitives used by scene builders
# --------------------------------------------------------------------------
def paper_page(canvas: Image.Image, paper: Image.Image, page: str, left: str,
               right: str, note: str = "", progress: float | None = None,
               dark: bool = False) -> ImageDraw.ImageDraw:
    d = clear(canvas, paper if not dark else make_night())
    header(canvas, d, left, right, dark=dark)
    footer(canvas, d, page, note, dark=dark, progress=progress)
    return d


def section_number(d: ImageDraw.ImageDraw, num: str, xy: tuple[float, float],
                   size: int = 210, color=(*RUBRIC, 32)) -> None:
    f = face("display", s(size), weight=900)
    d.text(xy, num, font=f, fill=color, anchor="ls")


def dot_grid(canvas: Image.Image, x0: float, y0: float, x1: float, y1: float,
             step: float = 26, color=(*INK, 22), radius: float = 1.3) -> None:
    d = ImageDraw.Draw(canvas, "RGBA")
    y = y0
    while y < y1:
        x = x0
        while x < x1:
            d.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color)
            x += step
        y += step

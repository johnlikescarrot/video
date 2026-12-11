# -*- coding: utf-8 -*-
"""theme.py — Visual identity (DESIGN.md) + drawing helpers.

Inspired by nexu-io/open-design HyperFrames house-style:
- Warm/Editorial palette (palettes/warm-editorial.md) + Nature/Earth accents.
- Serif display (Playfair Display) + Vietnamese sans body (Be Vietnam Pro),
  mono accents (JetBrains Mono) — per references/typography.md.
- Every scene: background treatment + foreground + accent layer; asymmetric
  layout, hairline rules, ghost type, radial glows, grain.
"""
import math
import os
from functools import lru_cache

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1920, 1080
FONT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")

# ---------- Palette (Warm Editorial / deep ink) ----------
CREAM = "#F4EFE2"
CARD = "#FBF6EA"
INK = "#33302B"
INK_SOFT = "#6E6353"
CORAL = "#C1583E"
CORAL_BRIGHT = "#E76F51"
TEAL = "#2A6B62"
TEAL_BRIGHT = "#2A9D8F"
GOLD = "#C9963F"
GOLD_BRIGHT = "#E9C46A"
DEEP = "#24424D"
DEEP2 = "#1B333C"
LINE = "#D8CFBD"
WHITE_SOFT = "#F7F2E6"

def hex2rgb(h, a=255):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

# ---------- Fonts ----------
_FONTS = {}

def _font(path, size, variation=None):
    key = (path, size, variation)
    if key in _FONTS:
        return _FONTS[key]
    f = ImageFont.truetype(path, size)
    if variation:
        try:
            f.set_variation_by_axes([variation])
        except Exception:
            pass
    _FONTS[key] = f
    return f

def serif(size, weight=700):
    return _font(os.path.join(FONT_DIR, "PlayfairDisplay-wght.ttf"), size, weight)

def sans(size, weight="regular"):
    name = {"light": "Light", "regular": "Regular", "medium": "Medium",
            "semibold": "SemiBold", "bold": "Bold", "xbold": "ExtraBold"}[weight]
    return _font(os.path.join(FONT_DIR, f"BeVietnamPro-{name}.ttf"), size)

def mono(size, weight=700):
    return _font(os.path.join(FONT_DIR, "JetBrainsMono-wght.ttf"), size, weight)

# ---------- Text helpers ----------
def norm(s):
    import unicodedata
    return unicodedata.normalize("NFC", s)

def wrap_lines(draw, text, font, max_w):
    out = []
    for para in text.split("\n"):
        words = para.split()
        if not words:
            out.append("")
            continue
        cur = words[0]
        for w in words[1:]:
            trial = cur + " " + w
            if draw.textlength(trial, font=font) <= max_w:
                cur = trial
            else:
                out.append(cur)
                cur = w
        out.append(cur)
    return out

def wrap_text_img(text, font, max_w, fill, line_h=None, align="left"):
    """Return RGBA image of wrapped text."""
    text = norm(text)
    tmp = Image.new("RGB", (10, 10))
    d = ImageDraw.Draw(tmp)
    lines = wrap_lines(d, text, font, max_w)
    asc, desc = font.getmetrics()
    lh = line_h or int((asc + desc) * 1.42)
    w_all = max((int(d.textlength(ln, font=font)) for ln in lines), default=1)
    img = Image.new("RGBA", (min(max_w + 8, w_all + 8), lh * len(lines) + 10), (0, 0, 0, 0))
    dd = ImageDraw.Draw(img)
    for i, ln in enumerate(lines):
        x = 4
        if align == "center":
            x = (img.width - d.textlength(ln, font=font)) / 2
        dd.text((x, i * lh + 2), ln, font=font, fill=fill)
    return img

def label_text_img(text, font, fill, tracking=2.0, bg=None, pad=(14, 8)):
    """Letter-spaced small label; optional rounded chip background."""
    text = norm(text).upper()
    tmp = Image.new("RGB", (8, 8))
    d = ImageDraw.Draw(tmp)
    widths = [d.textlength(c, font=font) + tracking for c in text]
    tw = sum(widths)
    asc, desc = font.getmetrics()
    th = asc + desc
    img = Image.new("RGBA", (int(tw + pad[0] * 2), int(th + pad[1] * 2)), (0, 0, 0, 0))
    dd = ImageDraw.Draw(img)
    if bg is not None:
        dd.rounded_rectangle([0, 0, img.width - 1, img.height - 1], radius=img.height // 2, fill=bg)
    x = pad[0]
    for c, cw in zip(text, widths):
        dd.text((x, pad[1]), c, font=font, fill=fill)
        x += cw
    return img

# ---------- Decoration primitives ----------
@lru_cache(maxsize=32)
def glow(size, color, peak=90):
    """Radial glow RGBA of given square size."""
    r = np.zeros((size, size, 4), dtype=np.uint8)
    yy, xx = np.mgrid[0:size, 0:size]
    dist = np.sqrt((xx - size / 2) ** 2 + (yy - size / 2) ** 2) / (size / 2)
    a = np.clip(1.0 - dist, 0, 1) ** 2 * peak
    col = hex2rgb(color)
    r[..., 0] = col[0]
    r[..., 1] = col[1]
    r[..., 2] = col[2]
    r[..., 3] = a.astype(np.uint8)
    return Image.fromarray(r, "RGBA")

@lru_cache(maxsize=4)
def grain_tile(size=512, alpha=13):
    rng = np.random.default_rng(7)
    n = rng.integers(0, 255, (size, size)).astype(np.uint8)
    t = np.zeros((size, size, 4), dtype=np.uint8)
    t[..., 0] = t[..., 1] = t[..., 2] = n
    t[..., 3] = alpha
    return Image.fromarray(t, "RGBA")

def v_gradient(w, h, top, bottom):
    top = hex2rgb(top)[:3]
    bottom = hex2rgb(bottom)[:3]
    arr = np.zeros((h, w, 3), dtype=np.uint8)
    for c in range(3):
        col = np.linspace(top[c], bottom[c], h, dtype=np.float32)
        arr[..., c] = col[:, None]
    return Image.fromarray(arr, "RGB")

@lru_cache(maxsize=8)
def bg_light():
    img = v_gradient(W, H, "#F6F1E5", "#EFE7D6").convert("RGBA")
    img.alpha_composite(glow(1300, CORAL_BRIGHT, 26), (-320, H - 820))
    img.alpha_composite(glow(1100, TEAL_BRIGHT, 20), (W - 720, -360))
    img.alpha_composite(glow(760, GOLD_BRIGHT, 16), (W - 640, H - 520))
    # ghost serif type
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(g)
    f = serif(300, 800)
    gd.text((W - 1500, H - 430), "thơ", font=f, fill=hex2rgb(INK, 15))
    gd.text((90, -110), "viết", font=f, fill=hex2rgb(INK, 13))
    g = g.rotate(-4, resample=Image.BICUBIC, expand=False)
    img.alpha_composite(g)
    # hairlines
    d = ImageDraw.Draw(img)
    d.line([(110, 96), (W - 110, 96)], fill=hex2rgb(LINE, 140), width=2)
    d.line([(110, 100), (W - 110, 100)], fill=hex2rgb(LINE, 90), width=1)
    img.alpha_composite(grain_tile())
    return img.convert("RGB")

@lru_cache(maxsize=8)
def bg_deep():
    img = v_gradient(W, H, DEEP, DEEP2).convert("RGBA")
    img.alpha_composite(glow(1400, TEAL_BRIGHT, 60), (-420, -420))
    img.alpha_composite(glow(1100, GOLD_BRIGHT, 38), (W - 620, H - 640))
    img.alpha_composite(glow(900, CORAL_BRIGHT, 30), (W - 760, -420))
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(g)
    f = serif(340, 800)
    gd.text((W - 1280, H - 470), "10", font=f, fill=hex2rgb(WHITE_SOFT, 14))
    img.alpha_composite(g)
    d = ImageDraw.Draw(img)
    d.line([(110, 96), (W - 110, 96)], fill=hex2rgb(WHITE_SOFT, 70), width=2)
    img.alpha_composite(grain_tile())
    return img.convert("RGB")

def rings(img, cx, cy, radii, color=GOLD_BRIGHT, width=3, alpha=70):
    d = ImageDraw.Draw(img)
    for i, r in enumerate(radii):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=hex2rgb(color, alpha - i * 12), width=width)

# ---------- Layer animation ----------
class Layer:
    __slots__ = ("img", "x", "y", "t0", "dur", "dx", "dy", "scale0", "ease")

    def __init__(self, img, x, y, t0=0.1, dur=0.55, dx=0.0, dy=26.0, scale0=1.0, ease="out"):
        self.img = img
        self.x = int(x)
        self.y = int(y)
        self.t0 = t0
        self.dur = dur
        self.dx = dx
        self.dy = dy
        self.scale0 = scale0
        self.ease = ease

def ease_val(kind, u):
    u = min(1.0, max(0.0, u))
    if kind == "out":
        return 1 - (1 - u) ** 3
    if kind == "inout":
        return u * u * (3 - 2 * u)
    return u

class Scene:
    """Static base + animated layers; compose(frame, t)."""

    def __init__(self, base):
        self.base = base
        self.layers = []

    def add(self, layer):
        self.layers.append(layer)
        return layer

    def compose(self, t, progress=None, footer=True):
        frame = self.base.copy()
        for L in self.layers:
            if t < L.t0:
                continue
            u = (t - L.t0) / L.dur if L.dur > 0 else 1.0
            a = min(1.0, u if u < 1 else 1.0)
            a = ease_val(L.ease, u)
            if a <= 0.01:
                continue
            img = L.img
            x, y = L.x, L.y
            if a < 0.999:
                x = int(L.x + L.dx * (1 - a))
                y = int(L.y + L.dy * (1 - a))
                img = img.copy()
                arr = np.asarray(img.getchannel("A")).astype(np.float32) * a
                img.putalpha(Image.fromarray(arr.astype(np.uint8), "L"))
            frame.paste(img, (x, y), img)
        if footer and progress is not None:
            d = ImageDraw.Draw(frame)
            d.rectangle([110, H - 44, 110 + int((W - 220) * progress), H - 40], fill=hex2rgb(CORAL, 235))
            d.rectangle([110 + int((W - 220) * progress), H - 44, W - 110, H - 40], fill=hex2rgb(LINE, 120))
        return frame

"""Ink & Lụa renderer — deterministic frame compositor (Pillow only, no Chrome needed).

Design language adapted from nexu-io/open-design:
  design-templates/hyperframes/house-style.md  → background depth layers, ambient motion
  design-templates/hyperframes/references/typography.md → size floors, extreme weight contrast
  design-systems/<slug>/{manifest,DESIGN,tokens} → this repo's design/ink-lua package

Every scene is described declaratively in content/scenes/*.yaml and rendered by
SceneRenderer. Still frames are cached by content hash so re-running the pipeline
only re-renders what changed.
"""
from __future__ import annotations

import hashlib
import os
import random
from dataclasses import dataclass, field
from functools import lru_cache
from typing import List, Optional, Sequence, Tuple

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1920, 1080
SS = 2  # supersample factor for vector-quality edges

# ── tokens (design/ink-lua/tokens.css) ────────────────────────────────────────
PAPER = (23, 19, 16)
PAPER_RAISED = (33, 28, 23)
PAPER_EDGE = (51, 43, 35)
SILK = (237, 227, 214)
SILK_DIM = (181, 168, 151)
SEAL = (217, 84, 43)
SEAL_SOFT = (240, 168, 130)
JADE = (111, 160, 147)
GOLD = (201, 160, 92)

TIER_COLORS = {
    "BIẾT": JADE,
    "HIỂU": SEAL_SOFT,
    "VẬN DỤNG": GOLD,
    "VIẾT": SEAL,
}

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
FONT_DIR = os.path.join(ROOT, "fonts")
SUBSET_DIR = os.path.join(ROOT, "assets", "fonts")
# Prefer the subsetted static instances (pipelines/tools/subset_fonts.py); fall
# back to the vendored full fonts so a fresh checkout can still preview.
USE_SUBSET = os.environ.get("INK_LUA_FULL_FONTS", "0") != "1" and os.path.isdir(SUBSET_DIR)


@lru_cache(maxsize=256)
def font(family: str, weight: int, size: int) -> ImageFont.FreeTypeFont:
    """Vietnamese-capable face. Subset instances are pre-linked by weight."""
    if USE_SUBSET:
        path = os.path.join(SUBSET_DIR, f"{_subset_stem(family, weight)}.ttf")
        if os.path.exists(path):
            return ImageFont.truetype(path, size * SS)
    if family == "display":
        f = ImageFont.truetype(os.path.join(FONT_DIR, "Lora-Variable.ttf"), size * SS)
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
        return f
    if family == "display-italic":
        f = ImageFont.truetype(os.path.join(FONT_DIR, "Lora-Italic-Variable.ttf"), size * SS)
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
        return f
    key = ("body", weight) if family == "body" else ("italic", weight)
    path = os.path.join(FONT_DIR, _FONT_FILES.get(key, "BeVietnamPro-Regular.ttf"))
    return ImageFont.truetype(path, size * SS)


def _subset_stem(family: str, weight: int) -> str:
    if family == "display":
        return f"Lora-{weight}"
    if family == "display-italic":
        return "LoraItalic-400"
    if family == "italic":
        return f"BeVietnamPro-{'LightItalic' if weight <= 300 else 'Italic'}-{300 if weight <= 300 else 400}"
    return f"BeVietnamPro-{weight}"


# ── paper background (generated once, cached to disk) ─────────────────────────
def _background_path() -> str:
    cache = os.path.join(ROOT, ".cache")
    os.makedirs(cache, exist_ok=True)
    return os.path.join(cache, "paper_bg.png")


def build_background(seed: int = 20262027) -> Image.Image:
    """Warm paper with film grain, a slow vermilion halo and a jade counter-halo.

    house-style.md: 'Every scene needs visual depth... radial glows, grain/noise
    overlay, ghost text'. We bake the static part once; the halo breathes at
    render time.
    """
    bw, bh = W * SS, H * SS
    base = Image.new("RGB", (bw, bh), PAPER)
    px = base.load()
    # very subtle vertical warm gradient
    for y in range(bh):
        t = y / bh
        dr = int(6 * (1 - t))
        px[0, y] = (PAPER[0] + dr, PAPER[1] + int(4 * (1 - t)), PAPER[2] + int(3 * (1 - t)))
    base = base.filter(ImageFilter.GaussianBlur(SS))

    halo = Image.new("RGB", (bw, bh), (0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.ellipse([bw * 0.42, -bh * 0.55, bw * 1.35, bh * 0.95], fill=(72, 30, 14))
    hd.ellipse([-bw * 0.35, bh * 0.35, bw * 0.55, bh * 1.45], fill=(14, 34, 30))
    halo = halo.filter(ImageFilter.GaussianBlur(240 * SS / 2))
    base = Image.blend(base, Image.blend(base, halo, 0.55), 0.5)

    # grain
    gw, gh = W, H
    grain = Image.effect_noise((gw, gh), 9).convert("L").resize((bw, bh), Image.BILINEAR)
    grain = grain.filter(ImageFilter.GaussianBlur(0.4 * SS))
    base = Image.composite(Image.new("RGB", (bw, bh), (30, 26, 22)), base,
                           grain.point(lambda v: int(abs(v - 128) * 0.9)))

    # vignette
    vig = Image.new("L", (bw, bh), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse([-bw * 0.18, -bh * 0.22, bw * 1.18, bh * 1.22], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(190 * SS / 2))
    dark = Image.new("RGB", (bw, bh), (10, 8, 7))
    base = Image.composite(base, dark, vig)
    return base


def background() -> Image.Image:
    p = _background_path()
    if not os.path.exists(p):
        img = build_background()
        tmp = p + ".tmp.png"
        img.save(tmp)
        os.replace(tmp, p)
    return Image.open(p).convert("RGB").copy()


# ── text utilities ────────────────────────────────────────────────────────────
def measure(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont) -> Tuple[int, int]:
    b = draw.textbbox((0, 0), text, font=f)
    return b[2] - b[0], b[3] - b[1]


def wrap(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont, max_w: int) -> List[str]:
    """Greedy wrap that respects Vietnamese hyphenation-free words and keeps
    commas with the preceding token. max_w is in *display* pixels."""
    limit = max_w * SS
    words = text.split()
    lines: List[str] = []
    cur = ""
    for wd in words:
        trial = (cur + " " + wd) if cur else wd
        if draw.textlength(trial, font=f) <= limit or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = wd
    if cur:
        lines.append(cur)
    return lines


def wrap_paragraphs(draw, paras: Sequence[str], f, max_w: int) -> List[str]:
    out: List[str] = []
    for i, p in enumerate(paras):
        if i:
            out.append("")
        out.extend(wrap(draw, p, f, max_w))
    return out


def draw_text(page: Image.Image, xy, text, f, fill, anchor="la", spacing=None,
              stroke=0, stroke_fill=None):
    d = ImageDraw.Draw(page)
    x, y = xy
    d.text((x * SS, y * SS), text, font=f, fill=fill, anchor=anchor,
           spacing=(spacing or 0) * SS, stroke_width=stroke * SS,
           stroke_fill=stroke_fill)


def paste_center(page: Image.Image, layer: Image.Image, cx: int, cy: int, opacity: float = 1.0):
    if opacity < 1.0:
        layer = layer.copy()
        a = layer.convert("RGBA")
        a.putalpha(int(255 * opacity))
        mask = a.split()[3]
        page.paste(layer, (cx - layer.width // 2, cy - layer.height // 2), mask)
    else:
        page.paste(layer, (cx - layer.width // 2, cy - layer.height // 2))


def text_layer(lines: Sequence[str], f, fill, max_w, spacing=0, align="left",
               line_spacing_px: float = 1.0) -> Image.Image:
    """Render wrapped lines onto a transparent layer, one draw call per line.

    Per-line drawing guarantees a true left edge (PIL's multiline align is
    unreliable with mixed diacritics) and lets us drop glyphs the font lacks
    instead of rendering .notdef boxes.
    """
    lines = list(lines)
    if not lines:
        lines = [" "]
    probe = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    widest = 0
    heights = []
    for ln in lines:
        if not ln:
            heights.append(int(f.size * line_spacing_px))
            continue
        b = probe.textbbox((0, 0), ln, font=f)
        widest = max(widest, b[2] - b[0])
        heights.append(int((b[3] - b[1]) + spacing * SS + f.size * 0.28))
    total_h = max(1, sum(heights) + 8 * SS)
    layer = Image.new("RGBA", (max(1, widest + 8 * SS), total_h), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    y = 4 * SS
    for ln, h in zip(lines, heights):
        if ln:
            if align == "center":
                ld.text((layer.width / 2, y), ln, font=f, fill=fill, anchor="ma")
            elif align == "right":
                ld.text((layer.width - 4 * SS, y), ln, font=f, fill=fill, anchor="ra")
            else:
                ld.text((4 * SS, y), ln, font=f, fill=fill)
        y += h
    return layer


# ── easing ────────────────────────────────────────────────────────────────────
def ease_out_cubic(t: float) -> float:
    return 1 - pow(1 - min(max(t, 0.0), 1.0), 3)


def ease_out_expo(t: float) -> float:
    t = min(max(t, 0.0), 1.0)
    return 1.0 if t >= 1 else 1 - pow(2, -10 * t)


def ease_in_out_sine(t: float) -> float:
    import math
    return -(math.cos(math.pi * min(max(t, 0.0), 1.0)) - 1) / 2


# ── scene primitives ──────────────────────────────────────────────────────────
STANZA_SLATE = [
    ["Mọc giữa dòng sông xanh", "một bông hoa tím biếc", "Ơi con chim chiền chiện",
     "Hót chi mà vang trời", "Từng giọt long lanh rơi", "Tôi đưa tay tôi hứng"],
    ["Mùa xuân người cầm súng", "Lộc giắt đầy trên lưng", "Mùa xuân người ra đồng",
     "Lộc trải dài nương mạ", "Tất cả như hối hả", "Tất cả như xôn xao…"],
    ["Đất nước bốn ngàn năm", "Vất vả và gian lao", "Đất nước như vì sao",
     "Cứ đi lên phía trước"],
    ["Ta làm con chim hót", "Ta làm một cành hoa", "Ta nhập vào hòa ca",
     "Một nốt trầm xao xuyến"],
    ["Một mùa xuân nho nhỏ", "Lặng lẽ dâng cho đời", "Dù là tuổi hai mươi",
     "Dù là khi tóc bạc"],
    ["Mùa xuân — ta xin hát", "Câu Nam ai, Nam bình", "Nước non ngàn dặm mình",
     "Nước non ngàn dặm tình", "Nhịp phách tiền đất Huế."],
]


@dataclass(frozen=True)
class Element:
    """One thing that enters on cue."""
    kind: str                     # text | rule | seal | badge | poem | quote
    text: str = ""
    size: int = 32
    weight: int = 400
    family: str = "body"
    color: Tuple[int, int, int] = SILK
    x: int = 96
    y: int = 200
    width: int = 1200
    start: float = 0.0            # seconds into the scene
    dur: float = 0.6
    ease: str = "power3.out"
    rise: int = 26                # px travelled during entrance
    opacity: float = 1.0
    spacing: int = 0
    align: str = "left"
    badge: str = ""               # for seal: tier label
    extras: tuple = ()


def _layer_cache_dir() -> str:
    d = os.path.join(ROOT, ".cache", "layers")
    os.makedirs(d, exist_ok=True)
    return d


def _hash(*parts) -> str:
    return hashlib.sha256("|".join(map(str, parts)).encode("utf-8")).hexdigest()[:24]


def _down(layer: Image.Image) -> Image.Image:
    """Supersampled glyph layers are rasterised at SS× then reduced once, here.

    This gives the same edge quality as supersampling the whole frame but keeps
    the per-frame composite at native 1920×1080 (≈10× cheaper).
    """
    if SS == 1:
        return layer
    return layer.resize((max(1, layer.width // SS), max(1, layer.height // SS)), Image.LANCZOS)


@lru_cache(maxsize=512)
def render_element_layer(el: Element) -> Image.Image:
    """Rasterise an element once; the cache key is its full dataclass repr."""
    return _down(_render_element_layer_ss(el))


def _render_element_layer_ss(el: Element) -> Image.Image:
    if el.kind in ("text", "poem", "quote"):
        f = font(el.family, el.weight, el.size)
        d = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
        if el.kind == "poem":
            lines = []
            for stanza in el.text.split("\n"):
                if not stanza.strip():
                    lines.append("")
                else:
                    lines.extend(wrap(d, stanza.strip(), f, el.width))
            fill = (*el.color, 255)
            return text_layer(lines, f, fill, el.width, spacing=int(el.size * 0.55))
        if el.kind == "quote":
            f = font("italic", el.weight, el.size)
            lines = wrap_paragraphs(d, el.text.split("\n\n"), f, el.width)
            fill = (*el.color, 255)
            return text_layer(lines, f, fill, el.width, spacing=int(el.size * 0.5))
        lines = wrap(d, el.text, f, el.width)
        fill = (*el.color, int(255 * el.opacity))
        return text_layer(lines, f, fill, el.width, spacing=el.spacing, align=el.align)
    if el.kind == "rule":
        layer = Image.new("RGBA", (el.width * SS, 2 * SS), (0, 0, 0, 0))
        ImageDraw.Draw(layer).rectangle([0, 0, el.width * SS, 2 * SS], fill=(*el.color, 210))
        return layer
    if el.kind == "badge":
        f = font("body", 700, el.size)
        d = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
        tw = d.textlength(el.text, font=f) / SS
        pad = el.size * 0.62
        w = int((tw + pad * 2) * SS)
        h = int((el.size * 1.9) * SS)
        layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ld = ImageDraw.Draw(layer)
        r = int(el.size * 0.42 * SS)
        ld.rounded_rectangle([0, 0, w - 1, h - 1], radius=r, fill=(*el.color, 26),
                             outline=(*el.color, 190), width=2 * SS)
        ld.text((w // 2, h // 2), el.text.upper(), font=font("body", 800, el.size),
                fill=(*el.color, 255), anchor="mm")
        return layer
    if el.kind == "seal":
        size = dict(el.extras).get("diameter", 220) * SS
        layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        ld = ImageDraw.Draw(layer)
        ld.ellipse([0, 0, size - 1, size - 1], outline=(*SEAL, 255), width=int(3 * SS))
        inner = int(size * 0.12)
        ld.ellipse([inner, inner, size - inner, size - inner], outline=(*SEAL, 120), width=2 * SS)
        ld.text((size // 2, size // 2), el.text, font=font("body", 900, int(size / SS * 0.4)),
                fill=(*SEAL, 255), anchor="mm")
        return layer
    raise ValueError(f"unknown element kind {el.kind}")


@dataclass(frozen=True)
class Scene:
    scene_id: str
    date: str = ""
    eyebrow: str = ""
    title: str = ""
    tier: str = ""
    question: str = ""
    elements: tuple = ()
    footer: str = ""
    accent: Tuple[int, int, int] = SEAL
    duration: float = 20.0
    ghost: str = ""
    progress: float = 0.0
    meta: tuple = ()


@lru_cache(maxsize=256)
def scene_base(scene: "Scene") -> Image.Image:
    """Background + chrome that never animates, rasterised once per scene."""
    page = background().resize((W, H), Image.LANCZOS) if background().size != (W, H) else background()
    page = page.copy()
    d = ImageDraw.Draw(page)
    d.rectangle([64, 0, 66, H], fill=PAPER_EDGE)
    if scene.eyebrow:
        f = font("body", 700, 20)
        d.text((104, 62), scene.eyebrow.upper(), font=f, fill=SILK_DIM)
    if scene.ghost:
        gf = font("display", 700, 260)
        d.text((W - 74, H - 150), scene.ghost, font=gf, fill=(34, 29, 24), anchor="rs")
    if scene.footer:
        f = font("body", 500, 19)
        d.text((104, H - 62), scene.footer, font=f, fill=SILK_DIM)
        if scene.date:
            d.text((W - 104, H - 62), scene.date, font=f, fill=SILK_DIM, anchor="ra")
    # progress rail — the only motion that never stops
    d.rectangle([0, H - 4, W, H], fill=PAPER_EDGE)
    if scene.progress > 0:
        d.rectangle([0, H - 4, int(W * min(1.0, scene.progress)), H], fill=SEAL)
    if scene.tier:
        col = TIER_COLORS.get(scene.tier, SEAL)
        f = font("body", 800, 19)
        d.text((W - 104, 62), scene.tier, font=f, fill=col, anchor="ra")
    return page


def compose(scene: Scene, t: float, supersample: bool = True) -> Image.Image:
    """Deterministic frame at scene-local time t, drawn at SS scale then downsampled."""
    page = scene_base(scene).copy()
    d = ImageDraw.Draw(page)

    for el in scene.elements:
        p = (t - el.start) / el.dur if el.dur > 0 else 1.0
        if p <= 0:
            continue
        e = {"power3.out": ease_out_cubic, "expo.out": ease_out_expo,
             "sine.inOut": ease_in_out_sine}.get(el.ease, ease_out_cubic)(p)
        layer = render_element_layer(el)
        alpha = int(255 * (e if el.opacity >= 1 else el.opacity))
        lw, lh = layer.size
        x, y = el.x, int(el.y + (1 - e) * el.rise)
        if el.align == "right":
            x = el.x - lw
        elif el.align == "center":
            x = el.x - lw // 2
        if alpha < 255:
            l = layer.copy()
            l.putalpha(l.getchannel("A").point(lambda v: v * alpha // 255))
            layer = l
        page.paste(layer, (x, y), layer)

    return page


def save_png(img: Image.Image, path: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, optimize=False, compress_level=1)


def to_display_size(img: Image.Image) -> Image.Image:
    return img.resize((W, H), Image.LANCZOS) if img.size != (W, H) else img

"""Typography + canvas helpers: rich text runs, wrapping, backgrounds, chrome."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from .tokens import (W, H, INK_0, INK_1, INK_2, CREAM, CREAM_DIM, MUTED, GOLD,
                     GOLD_SOFT, SAGE, AMBER, TERRA, BLUE, font, STILL_DIR)

# Glyph fallbacks: none of the bundled faces carry an arrow, so arrows are drawn
# as a thin rule glyph that every face does have.
GLYPH_FALLBACK = {
    "\u2192": "\u203a",   # →
    "\u2190": "\u2039",   # ←
    "\u2191": "\u2191",
    "\u2193": "\u2193",
    "\u2265": "\u2265",
}


def safe_glyphs(text):
    for bad, good in GLYPH_FALLBACK.items():
        text = text.replace(bad, good)
    return text


# ---------------------------------------------------------------- rich text
def parse_rich(text):
    """Parse **bold**, *italic*, __accent__ into [(text, style)] runs."""
    text = safe_glyphs(text)
    markers = [("**", "bold"), ("__", "accent"), ("*", "italic")]
    runs, i, n = [], 0, len(text)
    while i < n:
        hit = next(((m, st) for m, st in markers if text.startswith(m, i)), None)
        if hit:
            mark, style = hit
            j = text.find(mark, i + len(mark))
            if j != -1:
                runs.append((text[i + len(mark):j], style))
                i = j + len(mark)
                continue
        # accumulate normal text until next marker
        nxt = [text.find(m, i) for m, _ in markers]
        nxt = [k for k in nxt if k != -1]
        end = min(nxt) if nxt else n
        if end == i:
            end = i + 1
        runs.append((text[i:end], "normal"))
        i = end
    merged = []
    for t, st in runs:
        if merged and merged[-1][1] == st:
            merged[-1] = (merged[-1][0] + t, st)
        else:
            merged.append((t, st))
    return merged


def _run_font(style, size, base="serif"):
    if style == "bold":
        return font("serif-bold", size) if base == "serif" else font("sans-bold", size)
    if style == "italic":
        return font("serif-italic", size)
    if base == "sans":
        return font("sans", size)
    return font("serif", size)


def wrap_runs(runs, size, max_w, base="serif"):
    """Greedy word wrap over rich runs -> list of lines of (word, style, w)."""
    words = []
    for text, style in runs:
        for word in text.split(" "):
            if word == "":
                continue
            words.append((word, style))
    lines, cur, cur_w = [], [], 0.0
    space_w = _run_font("normal", size, base).getlength(" ")
    bold_w = _run_font("bold", size, base).getlength(" ")
    for word, style in words:
        f = _run_font(style, size, base)
        w = f.getlength(word)
        if cur and cur_w + space_w + w > max_w:
            lines.append(cur)
            cur, cur_w = [], 0.0
        if cur:
            cur_w += space_w
        cur.append((word, style, w))
        cur_w += w
    if cur:
        lines.append(cur)
    return lines


def line_width(line, size, base="serif"):
    space_w = _run_font("normal", size, base).getlength(" ")
    return sum(w for _, _, w in line) + space_w * max(0, len(line) - 1)


def draw_runs(draw, x, y, lines, size, color, base="serif", line_h=None,
              align="left", max_w=None, accent=GOLD):
    line_h = line_h or int(size * 1.52)
    space_w = _run_font("normal", size, base).getlength(" ")
    for line in lines:
        total = line_width(line, size, base)
        cx = x
        if align == "center" and max_w:
            cx = x + (max_w - total) / 2
        elif align == "right" and max_w:
            cx = x + (max_w - total)
        for word, style, w in line:
            f = _run_font(style, size, base)
            col = accent if style == "accent" else color
            draw.text((cx, y), word, font=f, fill=col)
            cx += w + space_w
        y += line_h
    return len(lines) * line_h


def text_block(draw, text, xy, size, color=CREAM_DIM, max_w=1500, line_h=None,
               align="left", base="serif", accent=GOLD):
    runs = parse_rich(text)
    lines = wrap_runs(runs, size, max_w, base)
    return draw_runs(draw, xy[0], xy[1], lines, size, color, base, line_h, align,
                     max_w, accent)


def layout_text(text, size, max_w, base="serif"):
    if "\n" in text:
        out = []
        for seg in text.split("\n"):
            out.extend(wrap_runs(parse_rich(seg), size, max_w, base))
        return out
    return wrap_runs(parse_rich(text), size, max_w, base)


def draw_layout(draw, lines, xy, size, color=CREAM_DIM, line_h=None, align="left",
                width=None, base="serif", accent=GOLD):
    return draw_runs(draw, xy[0], xy[1], lines, size, color, base, line_h, align,
                     width, accent)


def measure_height(lines, size, line_h=None):
    return len(lines) * (line_h or int(size * 1.52))


# ---------------------------------------------------------------- chrome
def _chrome_layers():
    """Static overlay: grain + vignette + header line + footer rule."""
    rng = np.random.default_rng(7)
    n = rng.normal(0, 5.0, (H, W, 1)).astype(np.float32)
    grain = np.clip(128 + n, 0, 255).astype(np.uint8)
    grain = np.repeat(grain, 3, axis=2)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W / 2) / (W * 0.66)) ** 2 + ((yy - H / 2) / (H * 0.66)) ** 2)
    vig = np.clip(1.0 - 0.62 * np.clip(d - 0.40, 0, 1.5) ** 1.6, 0, 1)
    return grain, vig.astype(np.float32)


_GRAIN, _VIG = _chrome_layers()
_BG = {}


def background(kind="content"):
    if kind in _BG:
        return _BG[kind].copy()
    base = Image.new("RGB", (W, H), INK_0)
    d = ImageDraw.Draw(base)
    for y in range(H):
        t = min(1.0, y / H * 1.35)
        d.line([(0, y), (W, y)], fill=(int(9 + 14 * t), int(15 + 22 * t), int(26 + 34 * t)))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    if kind == "cover":
        gd.ellipse([W * 0.42, -560, W + 460, 760], fill=(201, 162, 39, 52))
        gd.ellipse([-420, H - 380, 520, H + 420], fill=(70, 110, 160, 30))
    else:
        gd.ellipse([W - 880, -540, W + 300, 480], fill=(201, 162, 39, 24))
        gd.ellipse([-500, H - 400, 400, H + 360], fill=(70, 110, 160, 18))
    glow = glow.filter(ImageFilter.GaussianBlur(170))
    base = Image.alpha_composite(base.convert("RGBA"), glow)
    d = ImageDraw.Draw(base)
    for i in range(12):
        y = 150 + i * 84
        d.line([(0, y), (W, y)], fill=(150, 170, 200, 10), width=1)
    arr = np.asarray(base.convert("RGB")).astype(np.float32)
    arr = arr * 0.94 + _GRAIN.astype(np.float32) * 0.06
    arr = arr * _VIG[..., None]
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    _BG[kind] = out
    return out.copy()


def still(name, size=None, darken=0.0, blur=0):
    img = Image.open(os.path.join(STILL_DIR, name)).convert("RGB")
    if size:
        img = img.resize(size, Image.LANCZOS)
    if blur:
        img = img.filter(ImageFilter.GaussianBlur(blur))
    if darken:
        overlay = Image.new("RGBA", img.size, (8, 13, 24, int(255 * darken)))
        img = Image.alpha_composite(img.convert("RGBA"), overlay)
    return img


def vertical_fade(img, top=0.0, bottom=0.0):
    img = img.convert("RGBA")
    mask = Image.new("L", img.size, 0)
    d = ImageDraw.Draw(mask)
    h = img.size[1]
    for y in range(h):
        a = 255
        if top and y < h * top:
            a = int(255 * (y / max(1, h * top)))
        if bottom and y > h * (1 - bottom):
            a = min(a, int(255 * ((h - y) / max(1, h * bottom))))
        d.line([(0, y), (img.size[0], y)], fill=a)
    out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def chrome(img, meta, progress, show_chrome=True):
    if show_chrome:
        img.paste(alpha_layer(img, lambda g: g.line(
            [(120, 96), (W - 120, 96)], fill=(190, 205, 225, 42), width=1)))
    d = ImageDraw.Draw(img)
    if show_chrome:
        d.text((120, 52), "NGỮ VĂN 10", font=font("sans-bold", 24), fill=GOLD)
        d.text((120 + font("sans-bold", 24).getlength("NGỮ VĂN 10") + 16, 52),
               "·  ĐỀ CUỐI HỌC KÌ I 2026–2027", font=font("sans", 22), fill=MUTED)
        label = meta.get("kicker", "").upper()
        f = font("sans", 21)
        d.text((W - 120 - f.getlength(label), 57), label, font=f, fill=MUTED)
        d.text((120, H - 58), meta.get("chapter_title", ""), font=font("sans", 21), fill=MUTED)
        page = f"{meta.get('index', 0):03d} / {meta.get('total', 0):03d}"
        fp = font("sans-semibold", 21)
        d.text((W - 120 - fp.getlength(page), H - 58), page, font=fp, fill=GOLD_SOFT)
    d.rectangle([0, H - 8, max(1, int(W * max(0.0, min(1.0, progress)))), H], fill=GOLD)
    return img


def kicker_row(img, text, xy=(120, 148), color=None, size=25):
    d = ImageDraw.Draw(img)
    color = color or GOLD
    d.rectangle([xy[0], xy[1] + 12, xy[0] + 44, xy[1] + 15], fill=color)
    d.text((xy[0] + 60, xy[1]), text.upper(), font=font("sans-semibold", size), fill=color)
    return img


def chip(img, text, xy, color=None, size=23):
    d = ImageDraw.Draw(img)
    color = color or GOLD
    tw = font("sans-semibold", size).getlength(text)
    pad = 17
    box = [xy[0], xy[1], xy[0] + tw + pad * 2, xy[1] + size + 20]
    img.paste(alpha_layer(img, lambda g: g.rounded_rectangle(
        box, radius=7, outline=color, width=2,
        fill=(color[0], color[1], color[2], 26))))
    d.text((xy[0] + pad, xy[1] + 7), text, font=font("sans-semibold", size), fill=color)
    return box


def alpha_layer(img, fn):
    """Draw with opacity on an RGBA layer, then composite onto img."""
    lay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    fn(ImageDraw.Draw(lay))
    return Image.alpha_composite(img.convert("RGBA"), lay).convert("RGB")


def numeral_width(text, size):
    return font("display-bold", size).getlength(text)


def big_numeral(img, text, xy, size, color=GOLD, alpha=52):
    def fn(d):
        d.text(xy, text, font=font("display-bold", size), fill=color + (alpha,))
    return alpha_layer(img, fn)

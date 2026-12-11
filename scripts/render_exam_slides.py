#!/usr/bin/env python3
"""Render 1920x1080 slides for the Ngữ văn 10 cuối HKI exam video.

Design language (inspired by modern deck tooling): deep indigo gradient,
gold accent, card panels, Be Vietnam Pro typography, progress footer.
"""
from __future__ import annotations

import os
import sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080
HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.path.normpath(os.path.join(HERE, "..", "assets", "fonts"))

# ---------------------------------------------------------------- palette
BG_TOP = (10, 16, 34)
BG_BOT = (20, 30, 55)
CARD_BG = (23, 33, 58)
CARD_BORDER = (44, 61, 98)
ACCENT = (248, 178, 58)       # gold
ACCENT_DIM = (176, 126, 34)
ACCENT2 = (91, 192, 235)      # cyan
TITLE_C = (243, 247, 251)
BODY_C = (214, 222, 235)
MUTED_C = (145, 161, 182)
GOOD_C = (122, 216, 143)

_FONT_CACHE: dict[tuple[str, int], ImageFont.FreeTypeFont] = {}


def font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    key = (weight, size)
    if key not in _FONT_CACHE:
        path = os.path.join(FONT_DIR, f"BeVietnamPro-{weight}.ttf")
        _FONT_CACHE[key] = ImageFont.truetype(path, size)
    return _FONT_CACHE[key]


# ---------------------------------------------------------------- helpers
def vertical_gradient(w: int, h: int, top: tuple, bottom: tuple) -> Image.Image:
    img = Image.new("RGB", (w, h))
    px = img.load()
    for y in range(h):
        t = y / (h - 1)
        c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        for x in range(w):
            px[x, y] = c
    return img


def decorate(img: Image.Image) -> Image.Image:
    """Soft glow circles for depth."""
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.ellipse([W - 520, -260, W + 180, 440], fill=(91, 192, 235, 26))
    d.ellipse([-260, H - 420, 340, H + 200], fill=(248, 178, 58, 22))
    overlay = overlay.filter(__import__("PIL.ImageFilter", fromlist=["GaussianBlur"]).GaussianBlur(90))
    img = img.convert("RGBA")
    img.alpha_composite(overlay)
    return img.convert("RGB")


def wrap(text: str, fnt: ImageFont.FreeTypeFont, max_w: int) -> list[str]:
    lines: list[str] = []
    for raw in text.split("\n"):
        words = raw.split()
        if not words:
            lines.append("")
            continue
        cur = words[0]
        for w in words[1:]:
            trial = cur + " " + w
            if fnt.getlength(trial) <= max_w:
                cur = trial
            else:
                lines.append(cur)
                cur = w
        lines.append(cur)
    return lines


def pill(draw: ImageDraw.ImageDraw, x: int, y: int, text: str, fnt: ImageFont.FreeTypeFont,
         fg: tuple, bg: tuple, pad_x: int = 26, pad_y: int = 12) -> tuple[int, int]:
    tw = fnt.getlength(text)
    bbox = fnt.getbbox("Ag")
    th = bbox[3] - bbox[1]
    rx0, ry0 = x, y
    rx1, ry1 = x + int(tw) + 2 * pad_x, y + th + 2 * pad_y
    draw.rounded_rectangle([rx0, ry0, rx1, ry1], radius=(ry1 - ry0) // 2, fill=bg)
    draw.text((x + pad_x, y + pad_y - bbox[1]), text, font=fnt, fill=fg)
    return rx1, ry1


def footer(draw: ImageDraw.ImageDraw, index: int, total: int) -> None:
    f = font("Regular", 24)
    left = "Đề kiểm tra cuối học kỳ I · Ngữ văn 10 · Năm học 2026–2027"
    draw.text((90, H - 66), left, font=f, fill=MUTED_C)
    right = f"{index} / {total}"
    rw = f.getlength(right)
    draw.text((W - 90 - rw, H - 66), right, font=f, fill=MUTED_C)
    # progress bar
    draw.rectangle([0, H - 8, W, H], fill=(14, 21, 42))
    fill_w = int(W * index / max(total, 1))
    for x in range(0, fill_w, 4):
        t = x / max(fill_w, 1)
        c = (int(ACCENT2[0] + (ACCENT[0] - ACCENT2[0]) * t),
             int(ACCENT2[1] + (ACCENT[1] - ACCENT2[1]) * t),
             int(ACCENT2[2] + (ACCENT[2] - ACCENT2[2]) * t))
        draw.rectangle([x, H - 8, min(x + 4, fill_w), H], fill=c)


def draw_bullets(draw: ImageDraw.ImageDraw, x: int, y: int, bullets: list, max_w: int,
                 size: int = 34, gap: int = 16) -> int:
    """bullets: list of dicts {t, lvl} or plain strings. Returns end y."""
    lh = int(size * 1.52)
    for b in bullets:
        if isinstance(b, str):
            b = {"t": b, "lvl": 0}
        lvl = b.get("lvl", 0)
        text = b["t"]
        indent = 0 if lvl == 0 else 54 * lvl
        fnt = font("Regular", size) if lvl == 0 else font("Regular", size - 2)
        col = BODY_C if lvl == 0 else MUTED_C
        tx = x + indent
        marker_r = 7 if lvl == 0 else 5
        lines = wrap(text, fnt, max_w - indent - 44)
        my = y + (lh - size) // 2 + 5
        if lvl == 0:
            draw.ellipse([x + 4, my - marker_r, x + 4 + 2 * marker_r, my + marker_r], fill=ACCENT)
        else:
            draw.ellipse([x + 10, my - marker_r, x + 10 + 2 * marker_r, my + marker_r], fill=ACCENT_DIM)
        for i, ln in enumerate(lines):
            draw.text((tx + 34, y + i * lh), ln, font=fnt, fill=col)
        y += len(lines) * lh + gap
    return y


def header(draw: ImageDraw.ImageDraw, kicker: str | None, title: str, badge: str | None = None) -> int:
    y = 78
    if kicker:
        kf = font("SemiBold", 26)
        # letter-spaced kicker
        kx = 90
        for ch in kicker.upper():
            draw.text((kx, y), ch, font=kf, fill=ACCENT2)
            kx += kf.getlength(ch) + 3
        y += 44
    tf = font("Bold", 54)
    lines = wrap(title, tf, W - 180 - (340 if badge else 0))
    for ln in lines:
        draw.text((90, y), ln, font=tf, fill=TITLE_C)
        y += 68
    if badge:
        bf = font("SemiBold", 28)
        bw = bf.getlength(badge) + 52
        bx = W - 90 - bw
        by = 78 if not kicker else 76
        draw.rounded_rectangle([bx, by, bx + bw + 0, by + 56], radius=14, fill=(38, 54, 92), outline=ACCENT, width=2)
        draw.text((bx + 26, by + 12), badge, font=bf, fill=ACCENT)
    y += 10
    draw.line([90, y, 90 + 260, y], fill=ACCENT, width=4)
    return y + 40


def fit_font_size(texts: list[str], weights: list[str], start: int, min_size: int,
                  max_w: int, max_h: int, gap: int) -> tuple[int, int]:
    """Find largest size <= start such that wrapped height fits. Returns (size, line_height)."""
    size = start
    while size > min_size:
        fnt = font("Regular", size)
        lh = int(size * 1.52)
        total = 0
        ok = True
        for t in texts:
            n = len(wrap(t, fnt, max_w))
            total += n * lh + gap
            if total > max_h:
                ok = False
                break
        if ok:
            return size, lh
        size -= 2
    return min_size, int(min_size * 1.52)


# ---------------------------------------------------------------- slide types
def base(index: int, total: int) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = vertical_gradient(W, H, BG_TOP, BG_BOT)
    img = decorate(img)
    return img, ImageDraw.Draw(img)


def slide_cover(spec: dict, index: int, total: int) -> Image.Image:
    img, d = base(index, total)
    d.rectangle([0, 0, 18, H], fill=ACCENT)
    y = 250
    kicker = spec.get("kicker", "")
    if kicker:
        kf = font("SemiBold", 32)
        kx = 130
        for ch in kicker.upper():
            d.text((kx, y), ch, font=kf, fill=ACCENT2)
            kx += kf.getlength(ch) + 4
        y += 76
    title = spec.get("title", "")
    tf = font("Bold", 92)
    for ln in wrap(title, tf, W - 300):
        d.text((130, y), ln, font=tf, fill=TITLE_C)
        y += 112
    y += 26
    d.line([130, y, 130 + 340, y], fill=ACCENT, width=6)
    y += 44
    sub = spec.get("subtitle", "")
    if sub:
        sf = font("Regular", 40)
        for ln in wrap(sub, sf, W - 320):
            d.text((130, y), ln, font=sf, fill=BODY_C)
            y += 62
    y += 34
    for meta in spec.get("meta", []):
        mf = font("Medium", 30)
        pill(d, 130, y, meta, mf, fg=TITLE_C, bg=(30, 43, 76), pad_x=28, pad_y=14)
        y += 74
    footer(d, index, total)
    return img


def slide_section(spec: dict, index: int, total: int) -> Image.Image:
    img, d = base(index, total)
    y = 200
    kf = font("SemiBold", 30)
    kicker = spec.get("kicker", "")
    if kicker:
        kx = 110
        for ch in kicker.upper():
            d.text((kx, y), ch, font=kf, fill=ACCENT)
            kx += kf.getlength(ch) + 4
        y += 70
    tf = font("Bold", 84)
    for ln in wrap(spec.get("title", ""), tf, W - 240):
        d.text((110, y), ln, font=tf, fill=TITLE_C)
        y += 102
    y += 20
    d.line([110, y, 110 + 300, y], fill=ACCENT2, width=5)
    y += 46
    sub = spec.get("subtitle", "")
    if sub:
        sf = font("Regular", 38)
        for ln in wrap(sub, sf, W - 300):
            d.text((110, y), ln, font=sf, fill=BODY_C)
            y += 58
    items = spec.get("items") or []
    if items:
        y += 30
        y = draw_bullets(d, 130, y, items, W - 300, size=34, gap=18)
    footer(d, index, total)
    return img


def _card(d: ImageDraw.ImageDraw, box: list[int]) -> None:
    d.rounded_rectangle(box, radius=26, fill=CARD_BG, outline=CARD_BORDER, width=2)


def slide_bullets(spec: dict, index: int, total: int) -> Image.Image:
    img, d = base(index, total)
    y = header(d, spec.get("kicker"), spec.get("title", ""), spec.get("badge"))
    bullets = spec.get("bullets", [])
    card_top = y - 6
    # estimate card height
    probe = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    tmp_y = draw_bullets(probe, 140, 40, bullets, W - 280, size=34, gap=16)
    card_h = tmp_y - 40 + 70
    card_bottom = min(card_top + card_h, H - 110)
    _card(d, [90, card_top, W - 90, card_bottom])
    body_y = draw_bullets(d, 140, card_top + 36, bullets, W - 280, size=34, gap=16)
    note = spec.get("note")
    if note and body_y < H - 150:
        nf = font("Italic", 28)
        for ln in wrap(note, nf, W - 300):
            d.text((140, body_y + 8), ln, font=nf, fill=MUTED_C)
            body_y += 42
    footer(d, index, total)
    return img


def slide_paragraphs(spec: dict, index: int, total: int) -> Image.Image:
    img, d = base(index, total)
    y = header(d, spec.get("kicker"), spec.get("title", ""), spec.get("badge"))
    paras = spec.get("paragraphs", [])
    max_w = W - 300
    max_h = H - 160 - y
    size, lh = fit_font_size(paras, ["Regular"] * len(paras), 34, 24, max_w, max_h - 60, 22)
    fnt = font("Regular", size)
    total_h = sum(len(wrap(p, fnt, max_w)) * lh + 22 for p in paras) + 70
    _card(d, [90, y - 6, W - 90, min(y - 6 + total_h, H - 100)])
    ty = y + 30
    for p in paras:
        for ln in wrap(p, fnt, max_w):
            d.text((150, ty), ln, font=fnt, fill=BODY_C)
            ty += lh
        ty += 22
    footer(d, index, total)
    return img


def slide_table(spec: dict, index: int, total: int) -> Image.Image:
    img, d = base(index, total)
    y = header(d, spec.get("kicker"), spec.get("title", ""), spec.get("badge"))
    table = spec.get("table", {})
    headers = table.get("headers", [])
    rows = table.get("rows", [])
    x0, x1 = 90, W - 90
    avail_w = x1 - x0
    # column widths from content
    n_cols = len(headers)
    weights = []
    for c in range(n_cols):
        m = len(str(headers[c])) if c < len(headers) else 0
        for r in rows:
            if c < len(r):
                m = max(m, min(len(str(r[c])), 46))
        weights.append(max(m, 6))
    tot = sum(weights)
    col_w = [int(avail_w * w / tot) for w in weights]
    # fix rounding
    col_w[-1] += avail_w - sum(col_w)

    # shrink typography until every row fits above the footer
    bottom = H - 110
    chosen = None
    for size in (27, 25, 23, 21):
        lh = max(int(size * 1.34), 26)
        pad = 14 if size >= 25 else 10
        f_head = font("SemiBold", size)
        f_cell = font("Regular", size)

        def cell_lines(text: str, fnt, w: int) -> list[str]:
            return wrap(str(text), fnt, w - 2 * pad)

        hh = max(len(cell_lines(h, f_head, col_w[i])) for i, h in enumerate(headers)) * lh + 2 * pad
        ry = y + hh + 20
        fits = True
        for row in rows:
            cells = [cell_lines(c, f_cell, col_w[i]) for i, c in enumerate(row)]
            rh = max(len(c) for c in cells) * lh + 2 * pad
            if ry + rh > bottom:
                fits = False
                break
            ry += rh
        if fits:
            chosen = (size, lh, pad, f_head, f_cell, hh, cell_lines)
            break
    if chosen is None:
        chosen = (21, 28, 10, font("SemiBold", 21), font("Regular", 21),
                  max(len(wrap(str(h), font("SemiBold", 21), col_w[i] - 20))
                      for i, h in enumerate(headers)) * 28 + 20,
                  lambda t, f, w: wrap(str(t), f, w - 20))
    size, lh, pad, f_head, f_cell, hh, cell_lines = chosen

    # header
    d.rounded_rectangle([x0, y, x1, y + hh + 14], radius=14, fill=(36, 52, 88))
    cx = x0
    for i, h in enumerate(headers):
        ty = y + pad
        for ln in cell_lines(h, f_head, col_w[i]):
            d.text((cx + pad, ty), ln, font=f_head, fill=ACCENT)
            ty += lh
        cx += col_w[i]
    ry = y + hh + 20
    fnt = f_cell
    for r_i, row in enumerate(rows):
        cells = [cell_lines(c, fnt, col_w[i]) for i, c in enumerate(row)]
        rh = max(len(c) for c in cells) * lh + 2 * pad
        if ry + rh > bottom:
            break
        bg = (23, 33, 58) if r_i % 2 == 0 else (27, 39, 68)
        d.rectangle([x0, ry, x1, ry + rh], fill=bg)
        cx = x0
        for i, lines in enumerate(cells):
            ty = ry + pad
            for ln in lines:
                d.text((cx + pad, ty), ln, font=fnt, fill=BODY_C if i else TITLE_C)
                ty += lh
            cx += col_w[i]
        ry += rh
    d.rectangle([x0, y, x1, ry], outline=CARD_BORDER, width=2)
    note = spec.get("note")
    if note and ry + 70 < H - 100:
        nf = font("Italic", 27)
        ny = ry + 24
        for ln in wrap(note, nf, W - 200):
            d.text((x0 + 6, ny), ln, font=nf, fill=MUTED_C)
            ny += 40
    footer(d, index, total)
    return img


def slide_qa(spec: dict, index: int, total: int) -> Image.Image:
    """Question slide: badge + question card + requirement bullets."""
    img, d = base(index, total)
    y = header(d, spec.get("kicker"), spec.get("title", ""), spec.get("badge"))
    qtext = spec.get("question", "")
    qf = font("Medium", 36)
    qlines = wrap(qtext, qf, W - 320)
    qh = len(qlines) * 54 + 64
    _card(d, [90, y - 6, W - 90, y - 6 + qh])
    qy = y + 24
    for ln in qlines:
        d.text((150, qy), ln, font=qf, fill=TITLE_C)
        qy += 54
    ty = y - 6 + qh + 34
    sub = spec.get("subheading")
    if sub:
        sf = font("SemiBold", 32)
        d.text((110, ty), sub, font=sf, fill=ACCENT2)
        ty += 54
    ty = draw_bullets(d, 130, ty, spec.get("bullets", []), W - 280, size=33, gap=14)
    footer(d, index, total)
    return img


def slide_closing(spec: dict, index: int, total: int) -> Image.Image:
    img, d = base(index, total)
    d.rectangle([0, 0, 18, H], fill=ACCENT)
    y = 300
    tf = font("Bold", 84)
    for ln in wrap(spec.get("title", ""), tf, W - 300):
        d.text((130, y), ln, font=tf, fill=TITLE_C)
        y += 102
    y += 24
    d.line([130, y, 130 + 300, y], fill=ACCENT, width=6)
    y += 44
    sf = font("Regular", 38)
    for ln in wrap(spec.get("subtitle", ""), sf, W - 340):
        d.text((130, y), ln, font=sf, fill=BODY_C)
        y += 58
    footer(d, index, total)
    return img


RENDERERS = {
    "cover": slide_cover,
    "section": slide_section,
    "bullets": slide_bullets,
    "paragraphs": slide_paragraphs,
    "table": slide_table,
    "question": slide_qa,
    "closing": slide_closing,
}


def render_slide(spec: dict, index: int, total: int) -> Image.Image:
    kind = spec.get("type", "bullets")
    fn = RENDERERS.get(kind, slide_bullets)
    return fn(spec, index, total)


def render_deck(deck: list[dict], out_dir: str) -> list[str]:
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    total = len(deck)
    for i, spec in enumerate(deck, start=1):
        img = render_slide(spec, i, total)
        p = os.path.join(out_dir, f"slide_{i:03d}.png")
        img.save(p, optimize=True)
        paths.append(p)
    return paths


if __name__ == "__main__":
    import json
    deck_path = sys.argv[1] if len(sys.argv) > 1 else "build/deck.json"
    out_dir = sys.argv[2] if len(sys.argv) > 2 else "build/slides"
    with open(deck_path, encoding="utf-8") as f:
        deck = json.load(f)
    ps = render_deck(deck, out_dir)
    print(f"rendered {len(ps)} slides -> {out_dir}")

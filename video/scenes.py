# -*- coding: utf-8 -*-
"""scenes.py — block → animated scene (open-design house-style).

Layout-before-animation: each scene builds its end-state layers first, then
stamps entrance animations (build 0-30%, breathe ambient drift, resolve at
block end via hard cut). Varied eases/directions per motion-principles.md.
"""
from PIL import Image, ImageDraw

from theme import (W, H, CREAM, CARD, INK, INK_SOFT, CORAL, CORAL_BRIGHT, TEAL,
                   TEAL_BRIGHT, GOLD, GOLD_BRIGHT, DEEP, DEEP2, LINE, WHITE_SOFT,
                   hex2rgb, serif, sans, mono, wrap_text_img, label_text_img,
                   bg_light, bg_deep, rings, Layer, Scene, norm)

FOOTER_TXT = "NGỮ VĂN 10 · KIỂM TRA CUỐI HK I · NĂM HỌC 2026 – 2027"

def _footer(base, seg_no, blk_no, dark=False):
    d = ImageDraw.Draw(base)
    col = hex2rgb(WHITE_SOFT, 120) if dark else hex2rgb(INK_SOFT, 170)
    f = mono(19, 500)
    d.text((110, 986), FOOTER_TXT, font=f, fill=col)
    right = f"SEG {seg_no}/6"
    if blk_no is not None:
        right += f"  ·  {blk_no}"
    wtxt = d.textlength(right, font=f)
    d.text((W - 110 - wtxt, 986), right, font=f, fill=col)

def _chip(label, fg, bg, t0=0.05):
    img = label_text_img(label, mono(23, 700), fg, tracking=2.4, bg=bg)
    return img

def _header_layers(scene, label, title, title_size=64, dark=False,
                   title_font="serif", wrap_w=1520, y0=126):
    """label chip + big title on light/deep slide; returns y after header."""
    fg_chip = hex2rgb(WHITE_SOFT) if dark else hex2rgb(CREAM)
    bg_chip = hex2rgb(GOLD if dark else CORAL, 255)
    chip = _chip(label, fg_chip, bg_chip)
    scene.add(Layer(chip, 110, y0, t0=0.05, dur=0.5, dy=12, ease="out"))
    tf = serif(title_size, 800) if title_font == "serif" else sans(title_size, "xbold")
    tcol = hex2rgb(WHITE_SOFT) if dark else hex2rgb(INK)
    timg = wrap_text_img(title, tf, wrap_w, tcol, align="left")
    scene.add(Layer(timg, 110, y0 + chip.height + 22, t0=0.16, dur=0.6, dy=30, ease="out"))
    return y0 + chip.height + 22 + timg.height + 26

def _rule(scene, y, color=CORAL, width=520, t0=0.34):
    rule = Image.new("RGBA", (width, 6), hex2rgb(color, 230))
    scene.add(Layer(rule, 110, y, t0=t0, dur=0.5, dx=-46, dy=0, ease="out"))
    rule2 = Image.new("RGBA", (int(width * 0.32), 3), hex2rgb(GOLD, 190))
    scene.add(Layer(rule2, 110 + width + 22, y + 1, t0=t0 + 0.12, dur=0.5, dx=20, dy=0, ease="out"))

def _check_icon(size=44, fg=None, bg=None):
    fg = fg or hex2rgb(CREAM)
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if bg:
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=10, fill=bg)
    s = size
    d.line([(s * 0.26, s * 0.52), (s * 0.44, s * 0.70)], fill=fg, width=max(3, s // 12))
    d.line([(s * 0.44, s * 0.70), (s * 0.76, s * 0.32)], fill=fg, width=max(3, s // 12))
    return img

def _dot(color, r=13):
    img = Image.new("RGBA", (r * 2, r * 2), (0, 0, 0, 0))
    ImageDraw.Draw(img).ellipse([0, 0, r * 2 - 1, r * 2 - 1], fill=hex2rgb(color))
    return img

# ============================== scene types ==============================

def sc_cover(b, ctx):
    base = bg_deep()
    _footer(base, ctx["seg_no"], None, dark=True)
    s = Scene(base)
    chip = _chip(b.get("label", ""), hex2rgb(DEEP2), hex2rgb(GOLD_BRIGHT))
    s.add(Layer(chip, 110, 150, t0=0.1, dur=0.55, dy=16))
    title = wrap_text_img(b.get("title", ""), serif(92, 800), 1180, hex2rgb(WHITE_SOFT))
    s.add(Layer(title, 110, 300, t0=0.35, dur=0.8, dy=44, ease="out"))
    _rule(s, 300 + title.height + 40, color=GOLD_BRIGHT, width=620, t0=0.8)
    sub = wrap_text_img(b.get("subtitle", ""), sans(38, "medium"), 1320, hex2rgb(WHITE_SOFT, 216))
    s.add(Layer(sub, 110, 300 + title.height + 82, t0=1.0, dur=0.7, dy=30, ease="out"))
    rings(base, 1560, 560, [250, 195, 140], GOLD_BRIGHT, 3, 70)
    rings(base, 1560, 560, [95], CORAL_BRIGHT, 3, 90)
    return s

def sc_section(b, ctx):
    base = bg_deep()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"), dark=True)
    s = Scene(base)
    chip = _chip(b.get("label", ""), hex2rgb(DEEP2), hex2rgb(GOLD_BRIGHT))
    s.add(Layer(chip, 110, 200, t0=0.08, dur=0.5, dy=14))
    title = wrap_text_img(b.get("title", ""), serif(80, 800), 1420, hex2rgb(WHITE_SOFT))
    s.add(Layer(title, 110, 320, t0=0.3, dur=0.75, dy=38))
    _rule(s, 320 + title.height + 36, color=CORAL_BRIGHT, width=520, t0=0.72)
    sub = wrap_text_img(b.get("subtitle", ""), sans(36, "medium"), 1300, hex2rgb(GOLD_BRIGHT, 235))
    s.add(Layer(sub, 110, 320 + title.height + 76, t0=0.9, dur=0.65, dy=26))
    rings(base, 1580, 700, [230, 170, 118], TEAL_BRIGHT, 3, 60)
    return s

def _stack_cards(s, items, y0, font_size=33, gap=16, wrap_w=1360, icon="dot",
                 accent=CORAL, card=True, max_h=560):
    """Bulleted/checklist/step cards with auto-fit font size."""
    fs = font_size
    while fs > 23:
        f = sans(fs, "medium")
        heights, imgs = [], []
        for it in items:
            timg = wrap_text_img(it, f, wrap_w, hex2rgb(INK))
            heights.append(timg.height + 30)
            imgs.append(timg)
        total = sum(heights) + gap * (len(items) - 1)
        if total <= max_h:
            break
        fs -= 2
    y = y0
    for i, (it, timg) in enumerate(zip(items, imgs)):
        h = timg.height + 30
        if card:
            card_img = Image.new("RGBA", (1560, h), hex2rgb(CARD, 235))
            d = ImageDraw.Draw(card_img)
            d.rounded_rectangle([0, 0, 1559, h - 1], radius=18, fill=hex2rgb(CARD, 235),
                                outline=hex2rgb(LINE, 160), width=2)
            d.rounded_rectangle([0, 0, 10, h - 1], radius=5, fill=hex2rgb(accent, 235))
            s.add(Layer(card_img, 110, y, t0=0.45 + i * 0.21, dur=0.5, dx=-36, dy=0, ease="out"))
        if icon == "dot":
            s.add(Layer(_dot(accent), 152, y + h // 2 - 13, t0=0.52 + i * 0.21, dur=0.4, dy=0))
        elif icon == "check":
            s.add(Layer(_check_icon(40, bg=hex2rgb(TEAL)), 150, y + h // 2 - 20,
                        t0=0.52 + i * 0.21, dur=0.4, dy=0))
        s.add(Layer(timg, 220, y + 15, t0=0.55 + i * 0.21, dur=0.5, dy=18, ease="out"))
        y += h + gap
    return y

def sc_bullets(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    y = _header_layers(s, b.get("label", ""), b.get("title", ""), title_size=58)
    _rule(s, y - 8)
    _stack_cards(s, b["bullets"], y + 26, icon="dot", accent=CORAL)
    return s

def sc_checklist(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    y = _header_layers(s, b.get("label", ""), b.get("title", ""), title_size=56)
    _rule(s, y - 8, color=TEAL)
    _stack_cards(s, b["items"], y + 26, icon="check", accent=TEAL, gap=13)
    return s

def sc_steps(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    y = _header_layers(s, b.get("label", ""), b.get("title", ""), title_size=56)
    _rule(s, y - 8, color=GOLD)
    fs = 32
    items = b["steps"]
    while fs > 23:
        f = sans(fs, "medium")
        imgs = [wrap_text_img(it, f, 1240, hex2rgb(INK)) for it in items]
        hs = [im.height + 30 for im in imgs]
        if sum(hs) + 22 * (len(items) - 1) <= 540:
            break
        fs -= 2
    yy = y + 24
    for i, (it, timg) in enumerate(zip(items, imgs)):
        h = max(timg.height + 30, 88)
        circ = Image.new("RGBA", (84, 84), (0, 0, 0, 0))
        dd = ImageDraw.Draw(circ)
        dd.ellipse([0, 0, 83, 83], fill=hex2rgb(DEEP if i % 2 else CORAL))
        nf = mono(36, 800)
        num = str(i + 1)
        nw = dd.textlength(num, font=nf)
        dd.text(((84 - nw) / 2, 18), num, font=nf, fill=hex2rgb(CREAM))
        s.add(Layer(circ, 128, yy + h // 2 - 42, t0=0.45 + i * 0.22, dur=0.45, dy=0))
        s.add(Layer(timg, 250, yy + 15, t0=0.5 + i * 0.22, dur=0.5, dy=18))
        d = ImageDraw.Draw(base)
        if i < len(items) - 1:
            d.line([(170, yy + h // 2 + 48), (170, yy + h + 22 + h // 2 - 40)],
                   fill=hex2rgb(LINE, 200), width=3)
        yy += h + 22
    return s

def sc_question(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    # big badge
    qid = b.get("qid", "CÂU ?")
    bf = mono(42, 800)
    tmp = Image.new("RGB", (8, 8))
    bw = ImageDraw.Draw(tmp).textlength(qid, font=bf)
    badge = Image.new("RGBA", (int(bw) + 64, 92), hex2rgb(CORAL))
    ImageDraw.Draw(badge).rounded_rectangle([0, 0, badge.width - 1, 91], radius=20, fill=hex2rgb(CORAL))
    ImageDraw.Draw(badge).text((32, 17), qid, font=bf, fill=hex2rgb(CREAM))
    s.add(Layer(badge, 110, 150, t0=0.08, dur=0.5, dy=16, ease="out"))
    chip = _chip(b.get("label", ""), hex2rgb(CORAL), hex2rgb(CARD))
    s.add(Layer(chip, 110 + badge.width + 28, 150 + (92 - chip.height) // 2,
                t0=0.2, dur=0.5, dy=16))
    qf = serif(52, 700)
    fs = 52
    while fs > 30:
        qimg = wrap_text_img(b.get("text", ""), serif(fs, 700), 1560, hex2rgb(INK))
        if qimg.height <= 420:
            break
        fs -= 3
    s.add(Layer(qimg, 110, 330, t0=0.45, dur=0.75, dy=36, ease="out"))
    # decorative quote marks
    qm = Image.new("RGBA", (330, 330), (0, 0, 0, 0))
    ImageDraw.Draw(qm).text((0, -60), "”", font=serif(360, 800), fill=hex2rgb(GOLD, 70))
    s.add(Layer(qm, W - 480, 620, t0=0.9, dur=0.9, dx=26, dy=26, ease="out"))
    return s

def sc_answer(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    y = _header_layers(s, b.get("label", ""), b.get("title", ""), title_size=54)
    _rule(s, y - 8, color=TEAL)
    _stack_cards(s, b["lines"], y + 24, icon="check", accent=TEAL, gap=14)
    return s

def sc_quote(b, ctx):
    base = bg_deep()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"), dark=True)
    s = Scene(base)
    chip = _chip(b.get("label", ""), hex2rgb(DEEP2), hex2rgb(GOLD_BRIGHT))
    s.add(Layer(chip, 110, 170, t0=0.08, dur=0.5, dy=14))
    y = 260
    for i, ln in enumerate(b["lines"]):
        img = wrap_text_img(ln, serif(54, 600), 1420, hex2rgb(WHITE_SOFT))
        s.add(Layer(img, 190, y, t0=0.35 + i * 0.4, dur=0.7, dy=26, ease="out"))
        y += img.height + 22
    if b.get("author"):
        au = label_text_img(b["author"], mono(23, 600), hex2rgb(GOLD_BRIGHT, 235), tracking=1.6)
        s.add(Layer(au, 190, y + 16, t0=0.4 + 0.4 * len(b["lines"]), dur=0.6, dy=18))
    qm = Image.new("RGBA", (330, 330), (0, 0, 0, 0))
    ImageDraw.Draw(qm).text((0, -60), "“", font=serif(360, 800), fill=hex2rgb(GOLD_BRIGHT, 60))
    s.add(Layer(qm, 120, 560, t0=0.5, dur=0.9, dx=-18, dy=18))
    return s

def sc_tip(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    panel = Image.new("RGBA", (1560, 470), hex2rgb("#F7E9C6", 245))
    d = ImageDraw.Draw(panel)
    d.rounded_rectangle([0, 0, 1559, 469], radius=26, fill=hex2rgb("#F7E9C6", 245),
                        outline=hex2rgb(GOLD, 200), width=3)
    d.rounded_rectangle([0, 0, 14, 469], radius=7, fill=hex2rgb(CORAL))
    s.add(Layer(panel, 180, 300, t0=0.12, dur=0.55, dx=0, dy=30, ease="out"))
    chip = _chip(b.get("label", ""), hex2rgb(CREAM), hex2rgb(CORAL))
    s.add(Layer(chip, 240, 250, t0=0.05, dur=0.45, dy=12))
    timg = wrap_text_img(b.get("title", ""), sans(44, "xbold"), 1380, hex2rgb(CORAL))
    s.add(Layer(timg, 240, 350, t0=0.3, dur=0.55, dy=22))
    bimg = wrap_text_img(b.get("text", ""), sans(33, "medium"), 1360, hex2rgb(INK))
    s.add(Layer(bimg, 240, 350 + timg.height + 26, t0=0.5, dur=0.6, dy=22))
    return s

def sc_table(b, ctx):
    base = bg_light()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"))
    s = Scene(base)
    y = _header_layers(s, b.get("label", ""), b.get("title", ""), title_size=54)
    _rule(s, y - 8, color=GOLD)
    rows = [[c.strip() for c in r.split("|") if c.strip() != ""] for r in b["rows"]]
    if not rows:
        return s
    ncols = max(len(r) for r in rows)
    total_w = 1560
    colw = total_w // ncols
    yy = y + 30
    fs = 29
    for ri, row in enumerate(rows):
        f = sans(fs, "bold" if ri == 0 else "medium")
        cell_imgs = []
        row_h = 88
        for ci in range(ncols):
            txt = row[ci] if ci < len(row) else ""
            im = wrap_text_img(txt, f, colw - 36, hex2rgb(CREAM if ri == 0 else INK))
            cell_imgs.append(im)
            row_h = max(row_h, im.height + 30)
        if yy + row_h > 950:
            break
        bgc = hex2rgb(DEEP) if ri == 0 else (hex2rgb(CARD, 235) if ri % 2 else hex2rgb("#EFE7D3", 215))
        band = Image.new("RGBA", (total_w, row_h), bgc)
        d = ImageDraw.Draw(band)
        d.rounded_rectangle([0, 0, total_w - 1, row_h - 1], radius=12 if ri == 0 else 8, fill=bgc)
        for ci in range(ncols):
            if ci > 0:
                d.line([(ci * colw, 12), (ci * colw, row_h - 12)], fill=hex2rgb(LINE, 150), width=2)
        s.add(Layer(band, 180, yy, t0=0.4 + ri * 0.18, dur=0.5, dx=0, dy=20, ease="out"))
        for ci, im in enumerate(cell_imgs):
            s.add(Layer(im, 180 + ci * colw + 18, yy + (row_h - im.height) // 2,
                        t0=0.48 + ri * 0.18, dur=0.5, dy=14))
        yy += row_h + 10
    return s

def sc_outro(b, ctx):
    base = bg_deep()
    _footer(base, ctx["seg_no"], ctx.get("blk_no"), dark=True)
    s = Scene(base)
    chip = _chip(b.get("label", ""), hex2rgb(DEEP2), hex2rgb(GOLD_BRIGHT))
    s.add(Layer(chip, (W - chip.width) // 2, 240, t0=0.1, dur=0.55, dy=16))
    title = wrap_text_img(b.get("title", ""), serif(88, 800), 1500, hex2rgb(WHITE_SOFT), align="center")
    s.add(Layer(title, (W - title.width) // 2, 360, t0=0.35, dur=0.8, dy=40))
    _rule(s, 360 + title.height + 34, color=GOLD_BRIGHT, width=520, t0=0.8)
    # centered rule
    sub = wrap_text_img(b.get("subtitle", ""), sans(36, "medium"), 1300,
                        hex2rgb(GOLD_BRIGHT, 235), align="center")
    s.add(Layer(sub, (W - sub.width) // 2, 360 + title.height + 76, t0=1.0, dur=0.7, dy=28))
    rings(base, 260, 760, [210, 158, 108], CORAL_BRIGHT, 3, 65)
    rings(base, 1660, 300, [180, 132, 88], TEAL_BRIGHT, 3, 65)
    return s

RENDERERS = {
    "cover": sc_cover, "section": sc_section, "bullets": sc_bullets,
    "checklist": sc_checklist, "steps": sc_steps, "question": sc_question,
    "answer": sc_answer, "quote": sc_quote, "tip": sc_tip, "table": sc_table,
    "outro": sc_outro,
}


def build_scene(block, ctx):
    fn = RENDERERS.get(block["type"])
    if fn is None:
        raise ValueError(f"unknown block type: {block['type']}")
    return fn(block, ctx)

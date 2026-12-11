#!/usr/bin/env python3
"""Slide painters for the Ngữ văn 10 exam video.

Each segment in the deck becomes one 1920x1080 still frame. Motion (slow
Ken Burns, progress bar, countdown) is added later by ffmpeg so every frame
is deterministic and re-renderable.
"""
from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw

from theme import (
    ACCENT, ACCENT_SOFT, CARD, CREAM, H, INK, INK_SOFT, LINE, MUTED, NIGHT,
    NIGHT_CARD, NIGHT_LINE, PAPER, PAPER_DEEP, TEAL, TEAL_SOFT, W,
    canvas, card, chip, clock, draw_paragraph, draw_rich, hairline, hours_clock, measure,
    paragraph_height, rich_height, sans, serif, small_caps, wrap, progress_bar,
)

MARGIN = 128
CONTENT_W = W - MARGIN * 2
HEADER_Y = 58
RULE_Y = 104
FOOT_RULE = 986


# ── shared chrome ────────────────────────────────────────────────────────
def rings(im: Image.Image, cx: int, cy: int, radii=(260, 380, 520, 680), color=(255, 255, 255), alpha=16, dots=True):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for r in radii:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(*color, alpha), width=2)
    if dots:
        r = radii[0] - 60
        for k in range(72):
            a = k * math.pi / 36
            x, y = cx + r * math.cos(a), cy + r * math.sin(a)
            d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=(*color, alpha + 24))
    im.paste(Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB"), (0, 0))


def dot_grid(im: Image.Image, dark=False, spacing=44, alpha=12):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    col = (255, 255, 255, alpha) if dark else (90, 78, 58, alpha)
    for x in range(0, W, spacing):
        for y in range(0, H, spacing):
            d.ellipse((x, y, x + 2, y + 2), fill=col)
    im.paste(Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB"), (0, 0))


def vignette(im: Image.Image, strength=18):
    from PIL import ImageFilter
    mask = Image.new("L", (W // 4, H // 4), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse((-W // 14, -H // 14, W // 4 + W // 14, H // 4 + H // 14), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(38)).resize((W, H))
    dark = Image.new("RGB", (W, H), (20, 16, 12))
    return Image.composite(im, Image.blend(im, dark, strength / 255), mask)


def chrome(im, draw, seg, deck, dark=False):
    fg = (150, 163, 172) if dark else MUTED
    hairline(draw, MARGIN, RULE_Y, W - MARGIN, NIGHT_LINE if dark else LINE, 2)
    hairline(draw, MARGIN, FOOT_RULE, W - MARGIN, NIGHT_LINE if dark else LINE, 2)
    small_caps(draw, "NGỮ VĂN 10 · HỌC KÌ I · 2026–2027", (MARGIN, HEADER_Y - 12), sans(19, "medium"), fg, tracking=3)
    label = "LỘ TRÌNH" if seg.get("layout") == "chapter" else (seg.get("chapter") or "")
    if label:
        w = measure(draw, label, sans(19, "semibold")) + 3 * len(label)
        small_caps(draw, label.upper(), (W - MARGIN - w, HEADER_Y - 12), sans(19, "semibold"),
                   ACCENT_SOFT if dark else ACCENT, tracking=3)
    idx = seg["index"]
    small_caps(draw, f"{idx + 1:02d} / {len(deck['segments']):02d}", (MARGIN, 1002), sans(17, "medium"), fg, tracking=2)
    small_caps(draw, seg.get("footer", "ĐỀ LUYỆN TẬP THEO MA TRẬN"), (W - MARGIN - 320, 1002), sans(17, "medium"), fg, tracking=2)


def title_block(draw, kicker, title, y=170, width=CONTENT_W, size=66, dark=False, accent=ACCENT):
    ink = CREAM if dark else INK
    if kicker:
        small_caps(draw, kicker.upper(), (MARGIN, y), sans(21, "semibold"), accent, tracking=4)
        y += 46
    for line in wrap(draw, title, serif(size, 600), width)[:3]:
        draw.text((MARGIN, y), line, font=serif(size, 600), fill=ink)
        y += int(size * 1.16)
    return y + 10


def layout_cover(im, d, seg, deck):
    im, d = canvas()
    dot_grid(im, spacing=48, alpha=10)
    d = ImageDraw.Draw(im)
    rings(im, W - 300, 250, (230, 340, 470, 610), (255, 255, 255), 22)
    d = ImageDraw.Draw(im)
    chrome(im, d, seg, deck)
    d.rectangle((MARGIN, 150, MARGIN + 92, 158), fill=ACCENT)
    small_caps(d, (seg.get("kicker") or "").upper(), (MARGIN, 186), sans(21, "semibold"), ACCENT, tracking=5)
    y = 246
    for line in wrap(d, seg["title"], serif(96, 600), 1180)[:3]:
        d.text((MARGIN, y), line, font=serif(96, 600), fill=INK)
        y += 104
    y += 18
    d.text((MARGIN, y), seg["subtitle"], font=serif(44, 400, italic=True), fill=INK_SOFT)
    y += 92
    x = MARGIN
    for text in seg.get("chips", []):
        f = sans(24, "medium")
        w = measure(d, text, f) + 40
        d.rounded_rectangle((x, y, x + w, y + 54), radius=27, outline=LINE, width=2, fill=(255, 255, 255, 0))
        d.text((x + 20, y + 13), text, font=f, fill=INK_SOFT)
        x += w + 16
    hairline(d, MARGIN, y + 96, W - MARGIN, LINE, 2)
    small_caps(d, seg.get("footer_note", ""), (MARGIN, y + 118), sans(20, "medium"), MUTED, tracking=2)
    return im


def layout_chapter(im, d, seg, deck):
    im, d = canvas(paper=False)
    dot_grid(im, dark=True, spacing=52, alpha=12)
    rings(im, W - 240, H - 120, (300, 440, 600, 760), (255, 255, 255), 18)
    d = ImageDraw.Draw(im)
    chrome(im, d, seg, deck, dark=True)
    big = seg.get("number", "")
    if big:
        d.text((MARGIN - 6, 150), big, font=serif(200, 700), fill=(44, 58, 70))
    y = 400
    small_caps(d, (seg.get("kicker") or "CHƯƠNG").upper(), (MARGIN, y), sans(22, "semibold"), ACCENT_SOFT, tracking=6)
    y += 54
    for line in wrap(d, seg["title"], serif(88, 600), 1360)[:3]:
        d.text((MARGIN, y), line, font=serif(88, 600), fill=CREAM)
        y += 96
    y += 22
    d.rectangle((MARGIN, y, MARGIN + 120, y + 5), fill=ACCENT)
    y += 34
    if seg.get("subtitle"):
        y = draw_paragraph(d, seg["subtitle"], (MARGIN, y), serif(38, 400, italic=True), (196, 206, 210), 1220, 1.5)
    if seg.get("bullets"):
        y += 24
        for b in seg["bullets"]:
            d.ellipse((MARGIN + 4, y + 16, MARGIN + 12, y + 24), fill=ACCENT_SOFT)
            d.text((MARGIN + 30, y), b, font=sans(30, "regular"), fill=(206, 214, 216))
            y += 56
    return im


def layout_prose(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    y = 150
    if seg.get("kicker"):
        small_caps(d, seg["kicker"].upper(), (MARGIN, y), sans(21, "semibold"), ACCENT, tracking=4)
        y += 44
    if seg.get("title"):
        for line in wrap(d, seg["title"], serif(58, 600), CONTENT_W)[:2]:
            d.text((MARGIN, y), line, font=serif(58, 600), fill=INK)
            y += 68
        y += 18
        hairline(d, MARGIN, y, MARGIN + 96, ACCENT, 4)
        y += 40
    body = [b for b in seg.get("body", []) if b]
    # the headline already carries the bold lead, so drop the duplicate prefix in the body
    if body and seg.get("title"):
        lead = f"**{seg['title']}.**"
        alt = f"**{seg['title']}**"
        if body[0].startswith(lead):
            body[0] = body[0][len(lead):].strip()
        elif body[0].startswith(alt):
            body[0] = body[0][len(alt):].strip(" .")
        body = [b for b in body if b]
    total_chars = sum(len(b) for b in body)
    size = 45 if total_chars < 260 else 40 if total_chars < 470 else 35 if total_chars < 700 else 31
    leading = 1.6 if size >= 45 else 1.56
    bold_font = sans(size, "semibold")
    used = sum(rich_height(d, b, sans(size, "regular"), bold_font, CONTENT_W - 30, leading) + 30 for b in body)
    space = FOOT_RULE - 44 - y
    if body and used < space and not seg.get("two_columns"):
        y += min(190, int((space - used) * 0.42))
    if seg.get("two_columns") and len(body) == 2:
        colw = (CONTENT_W - 72) // 2
        for i, para in enumerate(body):
            x = MARGIN + i * (colw + 72)
            d.rounded_rectangle((x - 26, y - 8, x - 20, y + 8), radius=3, fill=LINE)
            draw_paragraph(d, para, (x, y), sans(33, "regular"), INK_SOFT, colw, 1.62)
    else:
        for para in body:
            y = draw_rich(d, para, (MARGIN, y), sans(size, "regular"), bold_font, INK_SOFT,
                          CONTENT_W - 30, leading, bold_fill=INK)
            y += 30
    if seg.get("note"):
        nh = 78
        card(im, d, (MARGIN, FOOT_RULE - nh - 26, MARGIN + 900, FOOT_RULE - 26), fill=PAPER_DEEP, radius=18, shadow=False)
        d.rectangle((MARGIN, FOOT_RULE - nh - 26, MARGIN + 6, FOOT_RULE - 26), fill=ACCENT)
        draw_paragraph(d, seg["note"], (MARGIN + 30, FOOT_RULE - nh + 6), sans(24, "medium"), INK_SOFT, 830, 1.4)
    return im


def layout_numbered(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    y = title_block(d, seg.get("kicker"), seg.get("title", ""), 148, CONTENT_W - 80, 56)
    items = seg.get("bullets", [])
    col_gap = 0
    row_h = min(150, max(92, (FOOT_RULE - y - 40) // max(1, len(items)) - 12))
    for i, b in enumerate(items):
        label = b.get("label", "")
        text = b.get("text", "")
        top = y + i * (row_h + 8)
        cy = top + min(38, row_h // 2)
        d.ellipse((MARGIN, cy - 26, MARGIN + 52, cy + 26), fill=ACCENT)
        num = str(i + 1)
        d.text((MARGIN + 26, cy), num, font=sans(25, "bold"), fill=PAPER, anchor="mm")
        tx = MARGIN + 78
        if label:
            tight = row_h < 124
            d.text((tx, top), label, font=sans(29 if not tight else 26, "semibold"), fill=INK)
            draw_paragraph(d, text, (tx, top + (42 if not tight else 34)), sans(27 if not tight else 24, "regular"),
                           INK_SOFT, CONTENT_W - 110, 1.42, max_lines=3 if tight else 2)
        else:
            draw_paragraph(d, text, (tx, top), sans(29, "regular"), INK_SOFT, CONTENT_W - 110, 1.45, max_lines=2)
        if i < len(items) - 1:
            hairline(d, tx, top + row_h - 6, W - MARGIN, (224, 216, 197), 1)
    return im


def layout_bullets(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    y = title_block(d, seg.get("kicker"), seg.get("title", ""), 150, CONTENT_W - 120, 58)
    y += 16
    for b in seg.get("bullets", []):
        label = b.get("label", "") if isinstance(b, dict) else ""
        text = b.get("text", "") if isinstance(b, dict) else b
        d.rounded_rectangle((MARGIN, y + 12, MARGIN + 14, y + 18), radius=3, fill=ACCENT)
        tx = MARGIN + 44
        if label:
            d.text((tx, y), label, font=sans(31, "semibold"), fill=INK)
            y2 = draw_paragraph(d, text, (tx, y + 44), sans(28, "regular"), INK_SOFT, CONTENT_W - 90, 1.5)
            y = y2 + 26
        else:
            y = draw_paragraph(d, text, (tx, y), sans(31, "regular"), INK_SOFT, CONTENT_W - 90, 1.5) + 24
    return im


def layout_question(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    q = seg["question"]
    # left rail: number block
    d.rectangle((MARGIN, 160, MARGIN + 4, 700), fill=ACCENT)
    d.text((MARGIN + 34, 152), "CÂU", font=sans(26, "semibold"), fill=MUTED)
    d.text((MARGIN + 30, 182), f"{q['id']:02d}", font=serif(132, 700), fill=ACCENT)
    yb = 358
    f = sans(22, "semibold")
    for text, fg, bg in ((q["level"].upper(), TEAL, TEAL_SOFT), (f"{q['points']:g} ĐIỂM", ACCENT, ACCENT_SOFT)):
        w = measure(d, text, f) + 32
        d.rounded_rectangle((MARGIN + 34, yb, MARGIN + 34 + w, yb + 42), radius=10, fill=bg)
        d.text((MARGIN + 50, yb + 9), text, font=f, fill=fg)
        yb += 56
    # prompt
    x = MARGIN + 320
    tw = W - MARGIN - x
    y = 168
    small_caps(d, "YÊU CẦU CỦA ĐỀ", (x, y), sans(21, "semibold"), ACCENT, tracking=4)
    y += 48
    size = 52 if len(q["prompt"]) < 150 else 46 if len(q["prompt"]) < 240 else 40
    for line in wrap(d, q["prompt"], serif(size, 600), tw):
        d.text((x, y), line, font=serif(size, 600), fill=INK)
        y += int(size * 1.24)
    y += 26
    hairline(d, x, y, x + 140, ACCENT, 4)
    y += 34
    # key ideas panel: fills the QR-ish hole and gives students a scaffold before they write
    kp = (q.get("recap") or [])[:4]
    panel_top = max(y, 400)
    panel_h = 96 + len(kp) * 74
    if kp and panel_top + panel_h < FOOT_RULE - 30:
        d.rounded_rectangle((x, panel_top, W - MARGIN, panel_top + panel_h), radius=18, fill=PAPER_DEEP)
        d.rectangle((x, panel_top + 26, x + 5, panel_top + 60), fill=ACCENT)
        small_caps(d, "KHI VIẾT, CẦN CÓ", (x + 34, panel_top + 26), sans(19, "semibold"), ACCENT, tracking=3)
        yy = panel_top + 52
        for i, point in enumerate(kp):
            d.text((x + 36, yy), f"{i+1}.", font=serif(34, 600), fill=ACCENT)
            yy = draw_paragraph(d, point, (x + 84, yy + 2), sans(28, "medium"), INK, 
                                W - MARGIN - x - 130, 1.45, max_lines=2) + 22
    return im


def layout_poem(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    poem = seg["poem"]
    d.rectangle((0, RULE_Y, 12, H), fill=ACCENT)
    x = MARGIN
    d.text((x, 146), poem["title"], font=serif(60, 600), fill=INK)
    d.text((x, 216), poem["byline"], font=serif(28, 400, italic=True), fill=MUTED)
    y = 330
    start = x
    for i, stanza in enumerate(poem["stanzas"]):
        if i == 3:
            start = x + 880
            y = 330
        yy = y
        for line in stanza:
            cl = seg.get("highlight")
            color = ACCENT if cl and cl in line else INK
            d.text((start, yy), line, font=serif(40, 500), fill=color)
            yy += 58
        y = yy + 40
    if seg.get("note"):
        ybottom = FOOT_RULE - 110
        card(im, d, (MARGIN, ybottom, W - MARGIN, FOOT_RULE - 26), fill=PAPER_DEEP, radius=16, shadow=False)
        draw_paragraph(d, seg["note"], (MARGIN + 28, ybottom + 18), sans(25, "regular"), INK_SOFT, CONTENT_W - 80, 1.4, max_lines=2)
    return im


def layout_table(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    y = title_block(d, seg.get("kicker"), seg.get("title", ""), 146, CONTENT_W - 80, 54) + 18
    table = seg["table"]
    head = table["head"]
    rows = table["rows"]
    weights = table.get("weights") or [1] * len(head)
    total = sum(weights)
    avail = CONTENT_W
    widths = [int(avail * w / total) for w in weights]
    x = MARGIN
    col_x = []
    for w in widths:
        col_x.append(x)
        x += w
    # header band
    d.rounded_rectangle((MARGIN, y, W - MARGIN, y + 62), radius=12, fill=(232, 224, 205))
    for i, h in enumerate(head):
        d.text((col_x[i] + 18, y + 18), h, font=sans(22, "semibold"), fill=INK)
    y += 62
    avail = FOOT_RULE - 90 - y
    row_h = table.get("row_height") or max(52, min(150, avail // max(1, len(rows))))
    for r_i, row in enumerate(rows):
        if r_i % 2 == 1:
            d.rectangle((MARGIN, y, W - MARGIN, y + row_h), fill=(250, 246, 236))
        for i, cell in enumerate(row):
            f = sans(24, "medium" if i == 0 else "regular")
            lines = wrap(d, str(cell), f, widths[i] - 36)[:3]
            yy = y + (row_h - len(lines) * 32) // 2 + 2
            for ln in lines:
                d.text((col_x[i] + 18, yy), ln, font=f, fill=INK if i == 0 else INK_SOFT)
                yy += 32
        hairline(d, MARGIN, y + row_h, W - MARGIN, (226, 217, 197), 1)
        y += row_h
    if seg.get("note"):
        d.text((MARGIN, y + 18), seg["note"], font=sans(23, "regular"), fill=MUTED)
    return im


def layout_quote(im, d, seg, deck):
    im, d = canvas(paper=False)
    dot_grid(im, dark=True, spacing=46, alpha=10)
    rings(im, 180, H - 60, (320, 470, 640), (255, 255, 255), 14)
    d = ImageDraw.Draw(im)
    chrome(im, d, seg, deck, dark=True)
    d.text((MARGIN, 180), "“", font=serif(160, 700), fill=ACCENT)
    y = 300
    size = 60 if len(seg.get("quote", "")) < 150 else 48
    for line in wrap(d, seg.get("quote", ""), serif(size, 500, italic=True), CONTENT_W - 120)[:6]:
        d.text((MARGIN + 60, y), line, font=serif(size, 500, italic=True), fill=CREAM)
        y += int(size * 1.34)
    y += 30
    d.rectangle((MARGIN + 60, y, MARGIN + 160, y + 4), fill=ACCENT)
    if seg.get("attribution"):
        d.text((MARGIN + 60, y + 22), seg["attribution"], font=sans(27, "medium"), fill=(168, 182, 190))
    if seg.get("body"):
        draw_paragraph(d, seg["body"][0], (MARGIN + 60, y + 84), sans(28, "regular"), (200, 210, 214), CONTENT_W - 240, 1.5, max_lines=3)
    return im


def layout_practice(im, d, seg, deck):
    im, d = canvas(paper=False)
    dot_grid(im, dark=True, spacing=48, alpha=12)
    rings(im, W - 180, H - 80, (300, 440, 600), (255, 255, 255), 14)
    d = ImageDraw.Draw(im)
    chrome(im, d, seg, deck, dark=True)
    plate = (W - 540, 296, W - MARGIN, 640)
    d.rounded_rectangle(plate, radius=28, fill=NIGHT_CARD, outline=NIGHT_LINE, width=2)
    d.text((plate[0] + 44, plate[1] + 30), "THỜI GIAN CÒN LẠI", font=sans(20, "semibold"), fill=(140, 155, 164))
    d.text((plate[0] + 44, plate[3] - 52), "phút  ·  giây", font=sans(22, "medium"), fill=(120, 136, 146))
    small_caps(d, "PHÒNG LUYỆN TẬP", (MARGIN, 148), sans(22, "semibold"), ACCENT_SOFT, tracking=6)
    title = seg.get("title", "Tự viết câu trả lời")
    y = 200
    for line in wrap(d, title, serif(66, 600), W - MARGIN - 620)[:3]:
        d.text((MARGIN, y), line, font=serif(66, 600), fill=CREAM)
        y += 78
    y += 26
    d.rectangle((MARGIN, y, MARGIN + 120, y + 4), fill=ACCENT)
    y += 36
    for para in (seg.get("body") or []):
        y = draw_paragraph(d, para, (MARGIN, y), sans(31, "regular"), (198, 208, 212), W - MARGIN - 620, 1.6, max_lines=5)
        y += 24
    if seg.get("hint"):
        d.text((MARGIN, 878), "Gợi ý", font=sans(20, "semibold"), fill=ACCENT_SOFT)
        draw_paragraph(d, seg["hint"], (MARGIN, 912), sans(26, "regular"), (168, 182, 190), W - MARGIN - 620, 1.45, max_lines=2)
    return im


def layout_checklist(im, d, seg, deck):
    im, d = canvas()
    chrome(im, d, seg, deck)
    y = title_block(d, seg.get("kicker"), seg.get("title", ""), 148, CONTENT_W - 120, 58)
    y += 22
    for b in seg.get("bullets", []):
        label = b.get("label", "") if isinstance(b, dict) else ""
        text = b.get("text", "") if isinstance(b, dict) else b
        d.rounded_rectangle((MARGIN, y + 6, MARGIN + 34, y + 40), radius=7, outline=ACCENT, width=3)
        tx = MARGIN + 60
        if label:
            d.text((tx, y), label, font=sans(30, "semibold"), fill=INK)
            y = draw_paragraph(d, text, (tx, y + 42), sans(26, "regular"), INK_SOFT, CONTENT_W - 120, 1.45, max_lines=2) + 26
        else:
            y = draw_paragraph(d, text, (tx, y), sans(29, "regular"), INK_SOFT, CONTENT_W - 120, 1.45, max_lines=2) + 24
    return im


def layout_outro(im, d, seg, deck):
    im, d = canvas()
    rings(im, 190, 210, (200, 300, 420), (255, 255, 255), 30)
    d = ImageDraw.Draw(im)
    chrome(im, d, seg, deck)
    y = 180
    small_caps(d, (seg.get("kicker") or "").upper(), (MARGIN, y), sans(22, "semibold"), ACCENT, tracking=5)
    y += 52
    for line in wrap(d, seg["title"], serif(84, 600), 1300)[:3]:
        d.text((MARGIN, y), line, font=serif(84, 600), fill=INK)
        y += 94
    y += 10
    if seg.get("subtitle"):
        d.text((MARGIN, y), seg["subtitle"], font=serif(38, 400, italic=True), fill=INK_SOFT)
        y += 70
    for b in seg.get("bullets", []):
        d.rectangle((MARGIN, y + 14, MARGIN + 16, y + 20), fill=ACCENT)
        d.text((MARGIN + 34, y), b, font=sans(29, "regular"), fill=INK_SOFT)
        y += 52
    return im


LAYOUTS = {
    "cover": layout_cover,
    "chapter": layout_chapter,
    "prose": layout_prose,
    "numbered": layout_numbered,
    "bullets": layout_bullets,
    "question": layout_question,
    "poem": layout_poem,
    "table": layout_table,
    "quote": layout_quote,
    "practice": layout_practice,
    "checklist": layout_checklist,
    "outro": layout_outro,
}


def render(seg: dict, deck: dict, out: Path) -> Path:
    fn = LAYOUTS[seg["layout"]]
    im = fn(None, None, seg, deck)
    im = vignette(im, 18)
    out.parent.mkdir(parents=True, exist_ok=True)
    # fast compression: the frame is re-encoded to H.264 right after this
    im.save(out, compress_level=1)
    return out

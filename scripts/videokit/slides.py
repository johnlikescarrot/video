"""Frame layouts. One function per `kind`; each returns a PIL RGB image.

Layout vocabulary follows open-design's editorial craft rules: a dramatic
display/body scale jump, whitespace carrying hierarchy, one accent per screen,
no rounded-corner AI-dashboard tiles, no emoji, real content only.
"""
from __future__ import annotations

from PIL import ImageDraw

from content import exam

from .design import (
    CONTENT_W, FOREST, H, INK, INK_SOFT, MARGIN, MUTED, PAPER, PAPER_LINE, TERRA,
    W, draw_footer, draw_running_head, draw_ticks, draw_tracked, fit_text, font,
    new_slide, rule, text_width, wrap,
)


def _eyebrow(draw, text: str, y: int = 176, color=TERRA):
    draw_tracked(draw, (MARGIN, y), text.upper(), "label", 24, color, 0.16)


def _title(draw, text: str, y: int, max_w=CONTENT_W - 20, sizes=(96, 88, 80, 72, 66, 60, 54),
           max_lines=3, role="display", color=INK):
    f, lines, size, lh = fit_text(draw, text, role, list(sizes), max_w, max_lines, 1.24)
    for i, ln in enumerate(lines):
        draw.text((MARGIN, y + i * lh), ln, font=f, fill=color)
    return y + len(lines) * lh


# ------------------------------------------------------------------ cover ---
def cover(f, ctx):
    img, draw = new_slide()
    # masthead rule: the single structural device of the cover
    rule(draw, MARGIN, 132, W - MARGIN, 132, INK, 4)
    draw_tracked(draw, (MARGIN, 86), f["eyebrow"], "label", 24, TERRA, 0.20)
    draw_tracked(draw, (W - MARGIN, 86), "BÀI GIẢNG ĐIỆN TỬ", "label", 20, MUTED, 0.14, anchor="ra")

    y = 248
    f1, lines, size, lh = fit_text(draw, f["title"], "display-bold",
                                   [132, 120, 110, 100, 92], CONTENT_W - 40, 3, 1.16)
    for i, ln in enumerate(lines):
        draw.text((MARGIN, y + i * lh), ln, font=f1, fill=INK)
    y += len(lines) * lh + 28

    fs = font("body-light", 34)
    for ln in wrap(draw, f["subtitle"], fs, CONTENT_W - 260):
        draw.text((MARGIN, y), ln, font=fs, fill=INK_SOFT)
        y += 48

    # meta strip — three facts, hairline separated, no cards
    y = max(y + 56, 760)
    rule(draw, MARGIN, y, W - MARGIN, y, PAPER_LINE, 2)
    col_w = CONTENT_W // 3
    for i, item in enumerate(f["meta"][:3]):
        x = MARGIN + i * col_w
        if i:
            rule(draw, x - 34, y + 26, x - 34, y + 104, PAPER_LINE, 2)
        fm = font("body-medium", 25)
        for j, ln in enumerate(wrap(draw, item, fm, col_w - 60)):
            draw.text((x, y + 40 + j * 34), ln, font=fm, fill=INK_SOFT)
    _footer_cover(draw)
    return img


def _footer_cover(draw):
    rule(draw, MARGIN, H - 108, W - MARGIN, H - 108, INK, 2)
    draw_tracked(draw, (MARGIN, H - 86), "MÙA XUÂN NHO NHỎ · THANH HẢI", "label", 21, MUTED, 0.14)
    draw_tracked(draw, (W - MARGIN, H - 86), "11 CÂU HỎI · ĐÁP ÁN CHI TIẾT", "label", 21, TERRA, 0.14,
                 anchor="ra")


def chapter(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, f"CHẶNG {f['number']} / 7")
    # oversized folio numeral = the one accent element
    nf = font("display-bold", 300)
    draw.text((MARGIN - 16, 300), str(f["number"]), font=nf, fill=(236, 228, 218))
    draw.text((MARGIN - 14, 298), str(f["number"]), font=nf, fill=TERRA)

    x = MARGIN + 330
    draw_tracked(draw, (x, 372), f["eyebrow"], "label", 24, FOREST, 0.18)
    y = 424
    f1, lines, size, lh = fit_text(draw, f["title"], "display-bold", [96, 88, 80, 72, 64],
                                   W - x - MARGIN, 3, 1.18)
    for i, ln in enumerate(lines):
        draw.text((x, y + i * lh), ln, font=f1, fill=INK)
    y += len(lines) * lh + 34
    rule(draw, x, y + 6, x + 120, y + 6, TERRA, 5)
    y += 48
    fl = font("body-light", 36)
    for ln in wrap(draw, f["lede"], fl, W - x - MARGIN - 40):
        draw.text((x, y), ln, font=fl, fill=INK_SOFT)
        y += 52
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def statement(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 236)
    y = 300
    f1, lines, size, lh = fit_text(draw, f["title"], "display", [100, 92, 84, 76, 68, 62],
                                   CONTENT_W - 60, 4, 1.26)
    for i, ln in enumerate(lines):
        draw.text((MARGIN, y + i * lh), ln, font=f1, fill=INK)
    y += len(lines) * lh + 60
    rule(draw, MARGIN, y, MARGIN + 96, y, TERRA, 5)
    if f.get("support"):
        fs = font("body-light", 38)
        for ln in wrap(draw, f["support"], fs, CONTENT_W - 200):
            draw.text((MARGIN, y + 44), ln, font=fs, fill=INK_SOFT)
            y += 56
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def bullets(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 176)
    y = _title(draw, f["title"], 224, max_w=CONTENT_W - 80, sizes=(78, 70, 64, 58, 52), max_lines=2)
    y += 56
    items = f["items"]
    n = len(items)
    size = 40 if n <= 4 else (36 if n <= 5 else (32 if n <= 6 else 29))
    row_h = min(int((H - 150 - y) / max(n, 1)), int(size * 3.0))
    fnum = font("label", max(20, size - 14))
    for i, item in enumerate(items):
        cy = y + i * row_h
        num = f"{i + 1:02d}"
        draw.text((MARGIN, cy + 2), num, font=fnum, fill=TERRA)
        rule(draw, MARGIN + 52, cy + 2, MARGIN + 52, cy + int(size * 1.7), PAPER_LINE, 2)
        fi = font("body", size)
        for j, ln in enumerate(wrap(draw, item, fi, CONTENT_W - 110)):
            draw.text((MARGIN + 84, cy + j * int(size * 1.36)), ln, font=fi, fill=INK_SOFT)
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def two_col(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 176)
    y = _title(draw, f["title"], 224, max_w=CONTENT_W - 80, sizes=(72, 64, 58, 52), max_lines=2)
    y += 64
    col_w = (CONTENT_W - 80) // 2
    for k, (head, items) in enumerate(
            [(f["left_title"], f["left_items"]), (f["right_title"], f["right_items"])]):
        x = MARGIN + k * (col_w + 80)
        draw_tracked(draw, (x, y), head.upper(), "label", 23, FOREST if k == 0 else TERRA, 0.16)
        rule(draw, x, y + 40, x + col_w, y + 40, PAPER_LINE, 2)
        yy = y + 64
        size = 30 if len(items) <= 4 else 27
        for item in items:
            fi = font("body", size)
            lines = wrap(draw, item, fi, col_w - 26)
            draw.ellipse((x + 2, yy + size // 2 - 4, x + 10, yy + size // 2 + 4), fill=PAPER_LINE)
            for j, ln in enumerate(lines):
                draw.text((x + 26, yy + j * int(size * 1.38)), ln, font=fi, fill=INK_SOFT)
            yy += len(lines) * int(size * 1.38) + 20
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def compare(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 176)
    y = _title(draw, f["title"], 224, max_w=CONTENT_W - 80, sizes=(72, 64, 58, 52), max_lines=2)
    y += 60
    col_w = (CONTENT_W - 100) // 2
    for k, (head, items) in enumerate(
            [(f["left_title"], f["left_items"]), (f["right_title"], f["right_items"])]):
        x = MARGIN + k * (col_w + 100)
        accent = FOREST if k == 0 else TERRA
        rule(draw, x, y - 18, x, y + 380, accent, 4)
        draw_tracked(draw, (x + 28, y), head.upper(), "label", 24, accent, 0.14)
        yy = y + 56
        size = 30 if max(len(i) for i in items) < 92 else 27
        for item in items:
            fi = font("body", size)
            for j, ln in enumerate(wrap(draw, item, fi, col_w - 48)):
                draw.text((x + 28, yy + j * int(size * 1.36)), ln, font=fi, fill=INK_SOFT)
            yy += len(wrap(draw, item, fi, col_w - 48)) * int(size * 1.36) + 28
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def matrix(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 176)
    y = _title(draw, f["title"], 224, max_w=CONTENT_W - 80, sizes=(72, 64, 58), max_lines=2)
    y += 76
    heads = ["KĨ NĂNG", "BIẾT · 40%", "HIỂU · 30%", "VẬN DỤNG · 30%", "TỔNG"]
    widths = [300, 300, 300, 300, CONTENT_W - 1200]
    x = MARGIN
    for hd, w in zip(heads, widths):
        draw_tracked(draw, (x, y), hd, "label", 20, MUTED, 0.10)
        x += w
    rule(draw, MARGIN, y + 40, W - MARGIN, y + 40, INK, 3)
    y += 58
    for row in exam.MATRIX:
        x = MARGIN
        for j, (cell, w) in enumerate(zip(row, widths)):
            role = "body-medium" if j == 0 else "body"
            size = 27 if j else 32
            fi = font(role, size)
            for k, ln in enumerate(wrap(draw, cell, fi, w - 26)):
                draw.text((x, y + k * int(size * 1.34)), ln,
                          font=fi, fill=INK if j == 0 else INK_SOFT)
            x += w
        y += 74
        rule(draw, MARGIN, y, W - MARGIN, y, PAPER_LINE, 2)
        y += 26
    # total band with the single strong accent
    y += 14
    rule(draw, MARGIN, y, W - MARGIN, y, PAPER_LINE, 2)
    totals = [("40%", "4,0 điểm · Biết"), ("30%", "3,0 điểm · Hiểu"), ("30%", "3,0 điểm · Vận dụng")]
    bw = CONTENT_W // 3
    for i, (big, label) in enumerate(totals):
        x = MARGIN + i * bw
        fb = font("display-bold", 64)
        draw.text((x, y + 26), big, font=fb, fill=TERRA if i == 0 else INK)
        draw_tracked(draw, (x, y + 108), label.upper(), "label", 19, MUTED, 0.10)
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def poem(f, ctx):
    """The stanza as a reading surface — serif, generous leading, no chrome."""
    img, draw = new_slide()
    draw_running_head(draw, "MÙA XUÂN NHO NHỎ · THANH HẢI")
    draw_tracked(draw, (MARGIN, 180), f["eyebrow"], "label", 24, TERRA, 0.18)
    draw_tracked(draw, (W - MARGIN, 180), "LỜI THƠ", "label", 20, MUTED, 0.14, anchor="ra")

    lines = f["lines"]
    n = len(lines)
    size = 62 if n <= 4 else (56 if n <= 5 else 50)
    lh = int(size * 1.62)          # editorial long-form leading
    block_h = n * lh
    y = max(250, int((H - block_h) / 2) - 10)
    fq = font("serif-quote", size)
    # full-height hairline: the poem gutter
    rule(draw, MARGIN + 22, y - 40, MARGIN + 22, y + block_h + 10, TERRA, 4)
    for i, ln in enumerate(lines):
        draw.text((MARGIN + 74, y + i * lh), ln, font=fq, fill=INK)
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def analysis(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    draw_tracked(draw, (MARGIN, 168), f["eyebrow"], "label", 23, FOREST, 0.18)
    y = 216
    fh = font("display", 60)
    for ln in wrap(draw, f["title"], fh, CONTENT_W - 80):
        draw.text((MARGIN, y), ln, font=fh, fill=INK)
        y += 78
    y += 26
    rule(draw, MARGIN, y, MARGIN + 96, y, TERRA, 4)
    y += 44
    items = f["bullets"]
    row = min(int((H - 130 - y) / max(len(items), 1)), 128)
    for i, item in enumerate(items):
        cy = y + i * row
        draw_tracked(draw, (MARGIN, cy + 6), f"{i + 1:02d}", "label", 23, TERRA, 0.08)
        fi = font("body", 32)
        for j, ln in enumerate(wrap(draw, item, fi, CONTENT_W - 130)):
            draw.text((MARGIN + 62, cy + j * 42), ln, font=fi, fill=INK_SOFT)
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def question(f, ctx):
    """The exam question, quoted as a card-less editorial pull quote."""
    img, draw = new_slide()
    q = next(x for x in exam.QUESTIONS if x["id"] == f["qid"])
    draw_running_head(draw, f"CÂU {q['id']} / 11 · {q['level'].upper()}")

    # big numeral, the single accent
    fb = font("display-bold", 168)
    num = f"{q['id']:02d}"
    draw.text((MARGIN - 8, 196), num, font=fb, fill=TERRA)
    draw_tracked(draw, (MARGIN + 200, 236), q["skill"].upper(), "label", 22, MUTED, 0.14)
    draw_tracked(draw, (MARGIN + 200, 272), f"MỨC {q['level'].upper()}", "label", 22, FOREST, 0.14)
    draw.text((MARGIN + 200, 312), f"{q['points']:.1f}".replace(".", ",") + " điểm",
              font=font("body-medium", 30), fill=INK_SOFT)

    y = 430
    rule(draw, MARGIN, y - 40, W - MARGIN, y - 40, PAPER_LINE, 2)
    fq = font("serif-quote", 44 if len(q["text"]) < 230 else 38)
    lh = int(fq.size * 1.5)
    for ln in wrap(draw, q["text"], fq, CONTENT_W - 40):
        draw.text((MARGIN, y), ln, font=fq, fill=INK)
        y += lh
    y += 44
    if f.get("outline"):
        draw_tracked(draw, (MARGIN, y), "DÀN Ý BẮT BUỘC", "label", 21, TERRA, 0.14)
        y += 40
        size = 27 if len(f["outline"]) > 4 else 30
        for item in f["outline"]:
            fi = font("body", size)
            lines = wrap(draw, "— " + item, fi, CONTENT_W - 40)
            if y + len(lines) * int(size * 1.34) > H - 120:
                break
            for ln in lines:
                draw.text((MARGIN, y), ln, font=fi, fill=INK_SOFT)
                y += int(size * 1.34)
            y += 6
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def answer(f, ctx):
    """Model answer on a raised sheet — the one 'card' allowed on screen."""
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    fq = next(x for x in exam.QUESTIONS if x["id"] == f["qid"])
    draw_tracked(draw, (MARGIN, 150), f"CÂU {fq['id']} · CÂU TRẢ LỜI MẪU", "label", 23, TERRA, 0.16)
    draw_tracked(draw, (W - MARGIN, 150), f"{fq['points']:.1f}".replace(".", ",") + " ĐIỂM",
                 "label", 23, MUTED, 0.12, anchor="ra")

    box_top = 216
    box = (MARGIN, box_top, W - MARGIN, H - 130)
    # paper sheet, hairline border, 16px radius: the only elevated surface
    draw.rounded_rectangle(box, radius=18, fill=(255, 253, 249), outline=(226, 216, 204), width=2)
    # left rule instead of a colored left-border 'AI tile': keep radius, drop the stripe
    pad = 56
    x, y = MARGIN + pad, box_top + pad
    fq2 = font("serif-quote", 40 if len(f["answer"]) < 620 else (34 if len(f["answer"]) < 900 else 31))
    lh = int(fq2.size * 1.56)
    for ln in wrap(draw, f["answer"], fq2, W - 2 * MARGIN - 2 * pad):
        if y + lh > box[3] - pad:
            break
        draw.text((x, y), ln, font=fq2, fill=INK)
        y += lh
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def pitfalls(f, ctx):
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 160)
    y = 206
    fh = font("display", 52)
    for ln in wrap(draw, f["title"], fh, CONTENT_W - 80):
        draw.text((MARGIN, y), ln, font=fh, fill=INK)
        y += 66
    y += 30
    rule(draw, MARGIN, y - 12, W - MARGIN, y - 12, PAPER_LINE, 2)
    items = f["items"]
    row = min(int((H - 118 - y) / max(len(items), 1)), 148)
    for i, (bad, fix) in enumerate(items):
        cy = y + i * row
        draw.line((MARGIN + 6, cy + 20, MARGIN + 30, cy + 44), fill=TERRA, width=4)
        draw.line((MARGIN + 30, cy + 20, MARGIN + 6, cy + 44), fill=TERRA, width=4)
        fb = font("body-medium", 31)
        for j, ln in enumerate(wrap(draw, bad, fb, CONTENT_W - 110)):
            draw.text((MARGIN + 62, cy + j * 40), ln, font=fb, fill=INK)
        ff = font("body", 26)
        for j, ln in enumerate(wrap(draw, fix, ff, CONTENT_W - 150)):
            draw.text((MARGIN + 92, cy + 52 + j * 36), ln, font=ff, fill=FOREST)
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def essay(f, ctx):
    """A model-essay spread: label, title, then the paragraphs of this page."""
    img, draw = new_slide()
    draw_running_head(draw, ctx["section_title"])
    _eyebrow(draw, f["eyebrow"], 154)
    y = 196
    fh = font("display", 46)
    for ln in wrap(draw, f["title"], fh, CONTENT_W - 80):
        draw.text((MARGIN, y), ln, font=fh, fill=INK)
        y += 58
    y += 14
    draw_tracked(draw, (MARGIN, y), f.get("essay_label", "BÀI MẪU"), "label", 19, TERRA, 0.16)
    y += 40
    pages = f.get("essay_pages", [0, 1, 2])
    fq = font("serif-quote", 27)
    lh = int(fq.size * 1.52)
    for idx in pages:
        head, body = f["model"]["paragraphs"][idx]
        if y + 40 > H - 112:
            break
        draw_tracked(draw, (MARGIN, y), head.upper(), "label", 17, FOREST, 0.10)
        y += 28
        for ln in wrap(draw, body, fq, CONTENT_W - 10):
            if y + lh > H - 112:
                break
            draw.text((MARGIN, y), ln, font=fq, fill=INK)
            y += lh
        y += 14
    draw_footer(draw, ctx["section_title"], ctx["page"], ctx["total"])
    return img


def closing(f, ctx):
    img, draw = new_slide()
    rule(draw, MARGIN, 132, W - MARGIN, 132, INK, 4)
    draw_tracked(draw, (MARGIN, 86), f"{f['eyebrow']} · CẢM ƠN CÁC EM ĐÃ XEM", "label", 23, TERRA, 0.16)
    y = 236
    f1, lines, size, lh = fit_text(draw, f["title"], "display-bold", [112, 100, 92, 84],
                                   CONTENT_W - 60, 2, 1.16)
    for i, ln in enumerate(lines):
        draw.text((MARGIN, y + i * lh), ln, font=f1, fill=INK)
    y += len(lines) * lh + 44
    rule(draw, MARGIN, y, MARGIN + 120, y, TERRA, 5)
    y += 56
    for i, item in enumerate(f["items"]):
        fi = font("body", 30)
        draw_tracked(draw, (MARGIN, y), f"{i + 1:02d}", "label", 22, TERRA, 0.08)
        for j, ln in enumerate(wrap(draw, item, fi, CONTENT_W - 120)):
            draw.text((MARGIN + 62, y + j * 40), ln, font=fi, fill=INK_SOFT)
        y += 52
    rule(draw, MARGIN, H - 108, W - MARGIN, H - 108, INK, 2)
    draw_tracked(draw, (MARGIN, H - 84), "NGỮ VĂN 10 · CUỐI HỌC KÌ I · 2026–2027", "label", 21, MUTED, 0.14)
    draw_tracked(draw, (W - MARGIN, H - 84), "HẸN GẶP LẠI Ở HỌC KÌ II", "label", 21, TERRA, 0.14,
                 anchor="ra")
    return img


LAYOUTS = {
    "cover": cover, "chapter": chapter, "statement": statement, "bullets": bullets,
    "two_col": two_col, "compare": compare, "matrix": matrix, "poem": poem,
    "analysis": analysis, "question": question, "answer": answer, "pitfalls": pitfalls,
    "essay": essay, "closing": closing,
}

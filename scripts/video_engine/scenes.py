"""Scene renderers for the Ink & Amber classroom system.

Each renderer returns a static base frame; the render loop composites live
chrome (elapsed time, progress rail, exam clock) on top. All layouts are
content-aware: type shrinks to fit, blocks distribute vertical space.
"""
from __future__ import annotations

import math

from PIL import Image, ImageDraw

from . import canvas as C
from . import tokens as T
from .core import RENDERERS
from .typography import (font, rich_paragraph, sans, serif, text_w, tracked, wrap)

M = T.MARGIN
CONTENT = T.CONTENT_W

LEVEL_NAMES = {"NB": "NHẬN BIẾT", "TH": "THÔNG HIỂU", "VD": "VẬN DỤNG",
               "NB?": "NHẬN BIẾT", "TH?": "THÔNG HIỂU", "VD?": "VẬN DỤNG"}


# ------------------------------------------------------------------ helpers
def kicker(d, text, xy, color=None, size=23):
    tracked(d, xy, text.upper(), sans(size, "bold"), color or T.AMBER, 0.17)


def fit_font(d, text, maker, max_w, max_h, start, leading, min_size=18):
    """Shrink a font until the wrapped block fits inside max_w x max_h."""
    size = start
    while size > min_size:
        f = maker(size)
        lines = wrap(d, text, f, max_w)
        if len(lines) * size * leading <= max_h and all(
                text_w(d, ln, f) <= max_w for ln in lines):
            return f, lines
        size -= 2
    f = maker(min_size)
    return f, wrap(d, text, f, max_w)


def headline(d, text, xy, size=T.T_H1, on_paper=True, max_w=CONTENT, leading=1.16,
             weight=600, color=None):
    f, lines = fit_font(d, text, lambda s: serif(s, weight=weight), max_w, 9999, size, leading)
    y = xy[1]
    for line in lines:
        d.text((xy[0], y), line, font=f, fill=color or (T.TEXT if on_paper else T.PAPER))
        y += int(f.size * leading)
    return y


def body(d, text, xy, size=T.T_BODY, on_paper=True, max_w=1180, leading=1.62, color=None):
    if color:
        f = sans(size)
        y = xy[1]
        for line in wrap(d, text, f, max_w):
            d.text((xy[0], y), line, font=f, fill=color)
            y += int(size * leading)
        return y
    return rich_paragraph(d, xy, text, size, on_paper, max_w, leading=leading)


def numbered_chip(d, xy, n: str, color, size=42):
    x, y = xy
    d.rounded_rectangle((x, y, x + size, y + size), radius=11, fill=color)
    d.text((x + size / 2, y + size / 2 - 1), n, font=sans(int(size * 0.44), "bold"),
           fill=T.INK, anchor="mm")


def paper_frame(top=(250, 246, 236), bottom=(238, 230, 214)):
    im = C.vertical_gradient((T.W, T.H), top, bottom)
    return C.paper_grain(im, 0.032)


def ink_frame():
    return C.paper_grain(C.backdrop("ink"), 0.045)


def spine(d, x=M, y1=118, y2=1012, color=None):
    """Vertical margin rule used on paper layouts."""
    d.line((x, y1, x, y2), fill=color or T.PAPER_3, width=2)


# ================================================================== cover
def cover(scene, env):
    meta = {**scene.params.get("film_meta", {})}
    meta.setdefault("total_hms", env.get("total_hms", ""))
    im = ink_frame()
    d = ImageDraw.Draw(im)
    for i, x in enumerate(range(T.W - 470, T.W - 40, 46)):
        alpha = 10 + i * 2
        d.line((x, 120, x, T.H - 150), fill=(255, 255, 255, min(alpha, 30)), width=1)
    kicker(d, "MA TRẬN · BẢN ĐẶC TẢ · ĐỀ MINH HOẠ", (M, 116), T.AMBER)
    d.text((M - 8, 158), "Ngữ văn 10", font=serif(176, weight=700), fill=T.PAPER)
    d.text((M, 382), "Cuối học kì I", font=serif(116, italic=True, weight=400), fill=T.GOLD)
    Y = 556
    C.rule(d, M, Y, T.W - M, color=T.AMBER, width=4)
    sub_lines = wrap(d, meta.get("subtitle", "Ôn tập & hướng dẫn giải đề kiểm tra cuối học kì I"),
                     sans(42, "medium"), 1180)
    sy = Y + 42
    for line in sub_lines:
        d.text((M, sy), line, font=sans(42, "medium"), fill=T.TEXT_ON_INK)
        sy += 58
    d.text((M, sy + 6), meta.get("subtitle2", "Năm học 2026–2027 · Tự luận 100% · 90 phút làm bài"),
           font=sans(32), fill=T.TEXT_ON_INK_SOFT)
    by = sy + 62
    C.badge(d, (M, by), "BẢN ĐẦY ĐỦ", T.AMBER, T.INK, size=22, pad_x=24, pad_y=13)
    if meta.get("total_hms"):
        d.text((M + 250, by + 8), f"Thời lượng  {meta['total_hms']}  ·  9 chương · 11 câu hỏi",
               font=sans(27, "semi"), fill=T.TEXT_ON_INK_SOFT)
    chapters = env.get("chapters", [])
    if chapters:
        x = M
        bw = (T.W - 2 * M) / max(1, len(chapters))
        for c in chapters[:9]:
            d.text((x, T.H - 200), c["no"], font=sans(21, "bold"), fill=T.AMBER)
            title = c["title"]
            # each chapter gets ~180 px: shrink to fit rather than run into
            # the neighbouring column
            f = sans(20, "medium")
            while f.size > 12 and d.textlength(title, font=f) > bw - 26:
                f = sans(f.size - 1, "medium")
            d.text((x, T.H - 170), title, font=f, fill=T.TEXT_ON_INK_SOFT)
            C.rule(d, x, T.H - 200, x + bw - 18, color=(42, 62, 82), width=2)
            x += bw
    return im


# ================================================================== chapter
def chapter(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    n = p.get("no", "01")
    C.big_number(d, (T.W - 190, T.H - 150), n, size=560, color=(27, 44, 61), anchor="rs",
                 weight=700)
    C.header(d, env.get("section") or scene.section, f"CHƯƠNG {n} / 09")
    kicker(d, p.get("kicker", "CHƯƠNG"), (M, 286), T.AMBER)
    title_f, lines = fit_font(d, p.get("title", ""), lambda s: serif(s, weight=700),
                              1250, 220, 96, 1.14)
    y = 330
    for line in lines:
        d.text((M, y), line, font=title_f, fill=T.PAPER)
        y += int(title_f.size * 1.14)
    C.rule(d, M, y + 34, M + 220, color=T.AMBER, width=5)
    body(d, p.get("subtitle", ""), (M, y + 76), size=32, on_paper=False, max_w=1150,
         color=T.TEXT_ON_INK_SOFT)
    items = p.get("items", [])
    iy = 880 - 46 * len(items)
    for i, it in enumerate(items):
        d.text((M, iy), f"{i+1:02d}", font=sans(21, "bold"), fill=T.TEAL)
        d.text((M + 52, iy - 4), it, font=sans(26, "medium"), fill=T.TEXT_ON_INK)
        iy += 46
    return im


# ================================================================== agenda
def agenda(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or "MỞ ĐẦU", "LỘ TRÌNH HỌC TẬP")
    kicker(d, "LỘ TRÌNH", (M, 138), T.AMBER)
    d.text((M, 172), p.get("title", "Chín chặng của buổi ôn tập"),
           font=serif(62, weight=600), fill=T.PAPER)
    rows = p.get("rows", [])
    top, bottom = 300, 958
    row_h = min(84, (bottom - top) / max(1, len(rows)))
    y = top
    for r in rows:
        d.text((M, y + row_h / 2 - 15), r["no"], font=sans(25, "bold"), fill=T.AMBER)
        d.text((M + 66, y + 6), r["title"], font=sans(34, "semi"), fill=T.TEXT_ON_INK)
        if r.get("detail"):
            d.text((M + 660, y + 12), r["detail"], font=sans(25), fill=T.TEXT_ON_INK_SOFT)
        if r.get("time"):
            d.text((T.W - M, y + 8), r["time"], font=serif(28, weight=600), fill=T.GOLD,
                   anchor="ra")
        C.rule(d, M, y + row_h - 6, T.W - M, color=(36, 54, 72), width=2)
        y += row_h
    return im


# ================================================================== statement
def statement(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", ""))
    kicker(d, p.get("kicker", ""), (M, 230), T.AMBER)
    size = p.get("size", 84)
    f, lines = fit_font(d, p.get("text", ""), lambda s: serif(s, weight=600), CONTENT - 140,
                        420, size, 1.2)
    block_h = len(lines) * int(f.size * 1.2)
    y = 300 + max(0, (400 - block_h) // 3)
    for line in lines:
        d.text((M, y), line, font=f, fill=T.PAPER)
        y += int(f.size * 1.2)
    if p.get("sub"):
        C.rule(d, M, y + 30, M + 170, color=T.AMBER, width=4)
        body(d, p["sub"], (M, y + 62), size=31, on_paper=False, max_w=1380,
             color=T.TEXT_ON_INK_SOFT)
    return im


# ================================================================== stat
def stat(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "BẢN ĐẶC TẢ"))
    if p.get("title"):
        kicker(d, p.get("kicker", "CON SỐ"), (M, 132), T.AMBER)
        d.text((M, 166), p["title"], font=serif(54, weight=600), fill=T.PAPER)
    stats = p.get("stats", [])
    n = max(1, len(stats))
    cols = n if n <= 4 else 2
    rows = math.ceil(n / cols)
    gap = 28
    cw = (CONTENT - gap * (cols - 1)) / cols
    chh = min(280, (300 if p.get("title") else 260) and (560 - gap * (rows - 1)) / rows)
    top = 300 if p.get("title") else 220
    for i, s in enumerate(stats):
        x = M + (i % cols) * (cw + gap)
        y = top + (i // cols) * (chh + gap)
        d.rounded_rectangle((x, y, x + cw, y + chh), radius=22, fill=T.INK_2,
                            outline=(40, 60, 80), width=2)
        d.text((x + 36, y + 22), s.get("value", ""), font=serif(104, weight=700), fill=T.AMBER)
        d.text((x + 38, y + 140), s.get("unit", ""), font=sans(21, "bold"), fill=T.TEAL)
        yy = y + 176
        for line in wrap(d, s.get("label", ""), sans(25, "medium"), cw - 72)[:3]:
            d.text((x + 38, yy), line, font=sans(25, "medium"), fill=T.TEXT_ON_INK)
            yy += 33
    if p.get("note"):
        body(d, p["note"], (M, top + chh * rows + gap + 8), size=27, on_paper=False,
             max_w=CONTENT - 40, color=T.TEXT_ON_INK_SOFT)
    return im


# ================================================================== points
def points(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", ""))
    kicker(d, p.get("kicker", "Ý CHÍNH"), (M, 134), T.AMBER)
    d.text((M, 168), p.get("title", ""), font=serif(54, weight=600), fill=T.PAPER)
    items = p.get("items", [])
    cols = 2 if len(items) > 2 else max(1, len(items))
    rows = math.ceil(len(items) / cols)
    gap = 26
    cw = (CONTENT - gap * (cols - 1)) / cols
    top, bottom = 272, 956
    chh = (bottom - top - gap * (rows - 1)) / max(1, rows)
    tones = [T.TEAL, T.AMBER, T.ROSE, T.PLUM]
    for i, it in enumerate(items):
        x = M + (i % cols) * (cw + gap)
        y = top + (i // cols) * (chh + gap)
        d.rounded_rectangle((x, y, x + cw, y + chh), radius=20, fill=T.INK_2,
                            outline=(38, 58, 78), width=2)
        d.rectangle((x, y, x + 6, y + chh), fill=tones[i % 4])
        d.text((x + 32, y + 22), it.get("head", ""), font=sans(29, "semi"),
               fill=tones[i % 4])
        f, lines = fit_font(d, it.get("body", ""), lambda s: sans(s), cw - 64, chh - 100, 26, 1.46)
        yy = y + 72
        for line in lines[:8]:
            d.text((x + 32, yy), line, font=f, fill=T.TEXT_ON_INK)
            yy += int(f.size * 1.46)
    if p.get("footer"):
        d.text((M, bottom + 16), p["footer"], font=sans(23), fill=T.TEXT_ON_INK_SOFT)
    return im


# ================================================================== compare
def compare(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "ĐỐI CHIẾU"))
    kicker(d, p.get("kicker", ""), (M, 136), T.AMBER)
    d.text((M, 170), p.get("title", ""), font=serif(54, weight=600), fill=T.PAPER)
    columns = [(p.get("col_left", {}), T.ROSE), (p.get("col_right", {}), T.TEAL)]
    cw = (CONTENT - 34) / 2
    for i, (col, tone) in enumerate(columns):
        x = M + i * (cw + 34)
        d.rounded_rectangle((x, 272, x + cw, 884), radius=22, fill=T.INK_2,
                            outline=(38, 58, 78), width=2)
        d.rectangle((x, 272, x + cw, 279), fill=tone)
        d.text((x + 38, 302), col.get("title", ""), font=sans(31, "bold"), fill=tone)
        y = 366
        for item in col.get("items", [])[:7]:
            d.ellipse((x + 42, y + 12, x + 54, y + 24), fill=tone)
            for line in wrap(d, item, sans(26), cw - 122):
                d.text((x + 72, y), line, font=sans(26), fill=T.TEXT_ON_INK)
                y += 36
            y += 14
    if p.get("verdict"):
        body(d, p["verdict"], (M, 906), size=26, on_paper=False, max_w=CONTENT,
             color=T.TEXT_ON_INK_SOFT)
    return im


# ================================================================== timeline
def timeline(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "PHÂN BỔ THỜI GIAN"))
    kicker(d, p.get("kicker", "THỜI LƯỢNG"), (M, 132), T.AMBER)
    d.text((M, 166), p.get("title", ""), font=serif(54, weight=600), fill=T.PAPER)
    rows = p.get("rows", [])
    top = 290
    row_h = min(92, (900 - top) / max(1, len(rows)))
    rail_x = M + 236
    d.line((rail_x, top + 8, rail_x, top + row_h * (len(rows) - 1) + 8),
           fill=(50, 70, 90), width=3)
    y = top
    for r in rows:
        d.ellipse((rail_x - 9, y + 12, rail_x + 9, y + 30), fill=r.get("tone", T.AMBER))
        d.text((M, y + 2), r["time"], font=serif(33, weight=600), fill=T.GOLD)
        d.text((rail_x + 40, y - 2), r["label"], font=sans(31, "semi"), fill=T.TEXT_ON_INK)
        if r.get("detail"):
            d.text((rail_x + 40, y + 42), r["detail"], font=sans(24), fill=T.TEXT_ON_INK_SOFT)
        y += row_h
    if p.get("note"):
        C.rule(d, M, 930, T.W - M, color=(40, 60, 78), width=2)
        body(d, p["note"], (M, 950), size=25, on_paper=False, max_w=CONTENT,
             color=T.TEXT_ON_INK_SOFT)
    return im


# ================================================================== steps
def steps(scene, env):
    p = scene.params
    on_paper = p.get("on_paper", True)
    im = paper_frame() if on_paper else ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", ""), on_paper=on_paper)
    kicker(d, p.get("kicker", "TỪNG BƯỚC"), (M, 128), T.AMBER_DEEP if on_paper else T.AMBER)
    fg = T.TEXT if on_paper else T.PAPER
    d.text((M, 162), p.get("title", ""), font=serif(52, weight=600), fill=fg)
    items = p.get("items", [])
    tones = [T.TEAL, T.AMBER, T.ROSE, T.PLUM, T.GOLD]
    top = 262
    row_h = (958 - top) / max(1, len(items))
    for i, it in enumerate(items):
        y = top + i * row_h
        numbered_chip(d, (M, y + 2), f"{i+1}", tones[i % len(tones)], size=46)
        d.text((M + 74, y), it["title"], font=sans(33, "semi"), fill=fg)
        f, lines = fit_font(d, it.get("body", ""), lambda s: sans(s), CONTENT - 120,
                            row_h - 66, 27, 1.46)
        yy = y + 50
        for line in lines[:4]:
            d.text((M + 74, yy), line, font=f,
                   fill=T.TEXT_SOFT if on_paper else T.TEXT_ON_INK_SOFT)
            yy += int(f.size * 1.46)
        if i < len(items) - 1:
            C.rule(d, M, y + row_h - 14, T.W - M, on_paper=on_paper,
                   color=T.PAPER_3 if on_paper else (36, 54, 72), width=2)
    return im


# ================================================================== tips
def tips(scene, env):
    p = scene.params
    im = paper_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "MẸO LÀM BÀI"), on_paper=True)
    kicker(d, p.get("kicker", "GHI NHỚ NHANH"), (M, 128), T.AMBER_DEEP)
    d.text((M, 162), p.get("title", ""), font=serif(50, weight=600), fill=T.TEXT)
    items = p.get("items", [])[:6]
    cols = 2 if len(items) > 2 else max(1, len(items))
    rows = math.ceil(len(items) / cols)
    gap = 26
    cw = (CONTENT - gap * (cols - 1)) / cols
    top, bottom = 262, 958
    chh = (bottom - top - gap * (rows - 1)) / max(1, rows)
    for i, it in enumerate(items):
        x = M + (i % cols) * (cw + gap)
        y = top + (i // cols) * (chh + gap)
        d.rounded_rectangle((x, y, x + cw, y + chh), radius=18,
                            fill=(255, 253, 247), outline=T.PAPER_3, width=2)
        d.text((x + 28, y + 20), it.get("tag", f"{i+1:02d}"), font=sans(21, "bold"),
               fill=T.AMBER_DEEP)
        d.text((x + 28, y + 50), it["head"], font=sans(29, "semi"), fill=T.TEXT)
        f, lines = fit_font(d, it.get("body", ""), lambda s: sans(s), cw - 56, chh - 104, 24, 1.44)
        yy = y + 94
        for line in lines[:4]:
            d.text((x + 28, yy), line, font=f, fill=T.TEXT_SOFT)
            yy += int(f.size * 1.44)
    return im


# ================================================================== verse
def verse(scene, env):
    """A single stanza held on screen in large serif italic."""
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "NGỮ LIỆU"))
    kicker(d, p.get("kicker", "TRÍCH THƠ"), (M, 190), T.AMBER)
    lines = p.get("lines", [])
    f = serif(p.get("size", 66), italic=True, weight=500)
    block = len(lines) * int(f.size * 1.5)
    y = 300 + max(0, (520 - block) // 2)
    for line in lines:
        d.text((M + 40, y), line, font=f, fill=T.PAPER)
        y += int(f.size * 1.5)
    if p.get("source"):
        d.text((M + 40, y + 18), p["source"], font=sans(25, "medium"), fill=T.AMBER)
    if p.get("note"):
        body(d, p["note"], (M, 880), size=26, on_paper=False, max_w=CONTENT,
             color=T.TEXT_ON_INK_SOFT)
    return im


# ================================================================== passage
def passage(scene, env):
    p = scene.params
    im = paper_frame((250, 245, 233), (237, 229, 212))
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "NGỮ LIỆU"), on_paper=True)
    x = M
    kicker(d, p.get("kicker", "VĂN BẢN THƠ"), (x, 126), T.AMBER_DEEP)
    d.text((x, 158), p.get("title", ""), font=serif(50, weight=600), fill=T.TEXT)
    if p.get("author"):
        d.text((x, 218), p["author"], font=sans(23, "medium"), fill=T.TEXT_SOFT)
    stanzas = p.get("stanzas", [])
    has_side = bool(p.get("side_title"))
    poem_w = 880 if has_side else CONTENT
    total_lines = sum(len(s) for s in stanzas) + len(stanzas)
    avail = 900 - 286
    line_h = min(50, max(30, avail / max(1, total_lines)))
    fsize = int(line_h * 0.74)
    f = serif(fsize, italic=p.get("italic", True), weight=500)
    y = 288
    num = p.get("start_num", 1)
    for st in stanzas:
        for line in st:
            d.text((x, y), line, font=f, fill=T.TEXT)
            y += line_h
        d.text((x - 26, y - line_h + 8), str(num), font=sans(15, "semi"), fill=T.PAPER_3)
        num += 1
        y += 14
    if has_side:
        sx = M + poem_w + 60
        d.rounded_rectangle((sx - 30, 274, T.W - M, 902), radius=20, fill=(255, 253, 246),
                            outline=T.PAPER_3, width=2)
        kicker(d, p["side_title"], (sx, 300), T.AMBER_DEEP, size=19)
        yy = 346
        for bullet in p.get("side_items", []):
            d.ellipse((sx, yy + 12, sx + 9, yy + 21), fill=T.AMBER)
            for line in wrap(d, bullet, sans(23), T.W - M - sx - 46):
                d.text((sx + 24, yy), line, font=sans(23), fill=T.TEXT)
                yy += 32
            yy += 14
    d.text((M, T.H - 92), p.get("footnote", "Trích đề kiểm tra cuối học kì I · Ngữ văn 10 · 2026–2027"),
           font=sans(20), fill=T.TEXT_SOFT)
    return im


# ================================================================== question
def question(scene, env):
    p = scene.params
    im = paper_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section,
             f"CÂU {int(p.get('no', 1)):02d} / {p.get('total', '—')}", on_paper=True)
    x, y = M, 128
    d.text((x, y), f"CÂU {int(p.get('no', 1)):02d}", font=serif(86, weight=700), fill=T.AMBER_DEEP)
    lvl = p.get("level", "NB")
    tone = T.LEVEL_COLORS.get(LEVEL_NAMES.get(lvl, ""), T.TEAL)
    bx = T.W - M
    pts_label = p.get("points_label", "0,5 ĐIỂM")
    f = sans(22, "bold")
    pw = text_w(d, pts_label, f) + 44
    d.rounded_rectangle((bx - pw, y + 20, bx, y + 64), radius=22, fill=T.INK)
    d.text((bx - pw / 2, y + 33), pts_label, font=f, fill=T.GOLD, anchor="ma")
    lw = 218
    d.rounded_rectangle((bx - pw - 16 - lw, y + 20, bx - pw - 16, y + 64), radius=22, fill=tone)
    d.text((bx - pw - 16 - lw / 2, y + 33), LEVEL_NAMES.get(lvl, lvl), font=sans(21, "bold"),
           fill=T.INK, anchor="ma")
    card = (x, 252, T.W - M, 872)
    d.rounded_rectangle(card, radius=24, fill=(255, 253, 247), outline=T.PAPER_3, width=2)
    d.rectangle((x, 252, x + 8, 872), fill=tone)
    prompt = p.get("prompt", "")
    f2, lines = fit_font(d, prompt, lambda s: sans(s, "medium"), card[2] - card[0] - 112,
                         470, p.get("size", 50), 1.5)
    block = len(lines) * int(f2.size * 1.5)
    yy = 306 + max(0, (470 - block) // 2)
    for line in lines:
        d.text((x + 56, yy), line, font=f2, fill=T.TEXT)
        yy += int(f2.size * 1.5)
    C.rule(d, x + 56, 806, card[2] - 56, on_paper=True)
    d.text((x + 56, 824), p.get("note", "Trả lời ngắn gọn, đúng trọng tâm; mỗi ý trình bày thành một câu."),
           font=sans(23, "medium"), fill=T.TEXT_SOFT)
    if p.get("timer"):
        d.text((M, 900), p["timer"], font=sans(24, "semi"), fill=T.AMBER_DEEP)
        d.text((T.W - M, 900), p.get("focus", "Tập trung vào từ khóa trong câu hỏi"),
               font=sans(22), fill=T.TEXT_SOFT, anchor="ra")
    return im


# ================================================================== outline
def outline(scene, env):
    p = scene.params
    im = paper_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "DÀN Ý"), on_paper=True)
    kicker(d, p.get("kicker", "DÀN Ý"), (M, 126), T.AMBER_DEEP)
    d.text((M, 158), p.get("title", ""), font=serif(50, weight=600), fill=T.TEXT)
    cols = p.get("columns", [])
    n = max(1, len(cols))
    gap = 24
    cw = (CONTENT - gap * (n - 1)) / n
    tones = [T.TEAL, T.AMBER, T.ROSE, T.PLUM]
    for i, col in enumerate(cols):
        x = M + i * (cw + gap)
        d.rounded_rectangle((x, 258, x + cw, 900), radius=18, fill=(255, 253, 247),
                            outline=T.PAPER_3, width=2)
        d.rectangle((x, 258, x + cw, 265), fill=tones[i % 4])
        d.text((x + 24, 284), col["title"], font=sans(26, "bold"), fill=T.TEXT)
        y = 336
        for item in col.get("items", []):
            d.text((x + 24, y), "—", font=sans(21, "bold"), fill=T.AMBER_DEEP)
            for line in wrap(d, item, sans(23), cw - 76):
                d.text((x + 50, y), line, font=sans(23), fill=T.TEXT)
                y += 31
            y += 14
    if p.get("footer"):
        d.text((M, 926), p["footer"], font=sans(23, "medium"), fill=T.TEXT_SOFT)
    return im


# ================================================================== model
def model(scene, env):
    p = scene.params
    im = paper_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "BÀI MẪU THAM KHẢO"),
             on_paper=True)
    kicker(d, p.get("kicker", "BÀI VIẾT MẪU"), (M, 122), T.AMBER_DEEP)
    d.text((M, 152), p.get("title", ""), font=serif(44, weight=600), fill=T.TEXT)
    params = p.get("paragraphs", [])
    size = p.get("size", 30)
    # fit all paragraphs; shrink if the block would overflow the page
    avail = 902 - 236
    while size > 17:
        f = sans(size)
        total = 0
        for para in params:
            total += len(wrap(d, para[2:] if para.startswith("> ") else para, f,
                              CONTENT if not para.startswith("> ") else CONTENT - 90)) * int(size * 1.5)
            total += 12
        if total <= avail:
            break
        size -= 1
    f = sans(size)
    y = 236
    for para in params:
        if para.startswith("> "):
            lines = wrap(d, para[2:], serif(size + 2, italic=True), CONTENT - 90)
            h = len(lines) * int(size * 1.5) + 40
            d.rounded_rectangle((M, y, T.W - M, y + h), radius=16, fill=(240, 232, 214))
            d.rectangle((M, y, M + 6, y + h), fill=T.AMBER)
            yy = y + 20
            for line in lines:
                d.text((M + 32, yy), line, font=serif(size + 2, italic=True), fill=T.TEXT)
                yy += int(size * 1.5)
            y += h + 16
            continue
        y = rich_paragraph(d, (M, y), para, size, True, CONTENT, leading=1.5) + 12
    return im


# ================================================================== rubric
def rubric(scene, env):
    p = scene.params
    im = paper_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "HƯỚNG DẪN CHẤM"),
             on_paper=True)
    kicker(d, p.get("kicker", "TIÊU CHÍ"), (M, 126), T.AMBER_DEEP)
    d.text((M, 158), p.get("title", ""), font=serif(48, weight=600), fill=T.TEXT)
    rows = p.get("rows", [])
    y = 252
    d.rectangle((M, y, T.W - M, y + 50), fill=T.INK)
    heads = p.get("heads", ["Mức", "Yêu cầu cần đạt", "Điểm"])
    d.text((M + 22, y + 14), heads[0], font=sans(21, "bold"), fill=T.TEXT_ON_INK)
    d.text((M + 232, y + 14), heads[1], font=sans(21, "bold"), fill=T.TEXT_ON_INK)
    d.text((T.W - M - 22, y + 14), heads[2], font=sans(21, "bold"), fill=T.TEXT_ON_INK,
           anchor="ra")
    y += 50
    rh = min(120, (940 - y) / max(1, len(rows)))
    for i, r in enumerate(rows):
        if i % 2 == 0:
            d.rectangle((M, y, T.W - M, y + rh), fill=(252, 248, 240))
        d.line((M, y + rh, T.W - M, y + rh), fill=T.PAPER_3, width=2)
        d.text((M + 22, y + 18), r["band"], font=sans(21, "bold"), fill=T.AMBER_DEEP)
        yy = y + 14
        f = sans(22)
        for line in wrap(d, r["desc"], f, T.W - M - 420)[:3]:
            d.text((M + 232, yy), line, font=f, fill=T.TEXT)
            yy += 30
        d.text((T.W - M - 22, y + 18), r["points"], font=sans(23, "bold"), fill=T.TEXT,
               anchor="ra")
        y += rh
    if p.get("note"):
        d.text((M, y + 16), p["note"], font=sans(22), fill=T.TEXT_SOFT)
    return im


# ================================================================== checklist
def checklist(scene, env):
    p = scene.params
    im = paper_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "TỰ KIỂM TRA"),
             on_paper=True)
    kicker(d, p.get("kicker", "TRƯỚC KHI NỘP BÀI"), (M, 126), T.AMBER_DEEP)
    d.text((M, 158), p.get("title", ""), font=serif(48, weight=600), fill=T.TEXT)
    items = p.get("items", [])
    top, bottom = 254, 900
    rh = min(86, (bottom - top) / max(1, len(items)))
    y = top
    for it in items:
        d.rounded_rectangle((M, y, T.W - M, y + rh - 14), radius=14, fill=(255, 253, 247),
                            outline=T.PAPER_3, width=2)
        d.rounded_rectangle((M + 24, y + rh / 2 - 15, M + 54, y + rh / 2 + 15), radius=7,
                            outline=T.TEAL, width=3)
        f, lines = fit_font(d, it, lambda s: sans(s, "medium"), CONTENT - 130, rh - 30, 27, 1.3)
        d.text((M + 78, y + rh / 2 - 14 - (len(lines) - 1) * 15), lines[0],
               font=sans(27, "medium"), fill=T.TEXT)
        y += rh
    if p.get("footer"):
        d.text((M, y + 10), p["footer"], font=sans(23, "medium"), fill=T.TEXT_SOFT)
    return im


# ================================================================== recap
def recap(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, env.get("section") or scene.section, p.get("right", "TÓM TẮT"))
    kicker(d, p.get("kicker", "NHÌN LẠI"), (M, 126), T.AMBER)
    d.text((M, 158), p.get("title", ""), font=serif(50, weight=600), fill=T.PAPER)
    items = p.get("items", [])[:12]
    cols = 3
    rows = math.ceil(len(items) / cols)
    gap = 18
    cw = (CONTENT - gap * (cols - 1)) / cols
    chh = (930 - 250 - gap * (rows - 1)) / max(1, rows)
    for i, it in enumerate(items):
        x = M + (i % cols) * (cw + gap)
        y = 250 + (i // cols) * (chh + gap)
        d.rounded_rectangle((x, y, x + cw, y + chh), radius=16, fill=T.INK_2,
                            outline=(38, 58, 78), width=2)
        d.text((x + 24, y + 16), it.get("no", f"{i+1:02d}"), font=sans(19, "bold"), fill=T.AMBER)
        d.text((x + 24, y + 44), it["title"], font=sans(24, "semi"), fill=T.TEXT_ON_INK)
        detail = it.get("detail", "")
        f, lines = fit_font(d, detail, lambda sz: sans(sz), cw - 48, chh - 96, 20, 1.42)
        yy = y + 80
        for line in lines[:3]:
            d.text((x + 24, yy), line, font=f, fill=T.TEXT_ON_INK_SOFT)
            yy += int(f.size * 1.42)
    return im


# ================================================================== closing
def closing(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    d.text((T.W / 2, 268), p.get("kicker", "KẾT"), font=sans(23, "bold"), fill=T.AMBER,
           anchor="ma")
    f, lines = fit_font(d, p.get("title", "Cảm ơn em đã đồng hành"),
                        lambda s: serif(s, weight=700), 1500, 240, 104, 1.18)
    y = 330
    for line in lines:
        d.text((T.W / 2, y), line, font=f, fill=T.PAPER, anchor="ma")
        y += int(f.size * 1.18)
    C.rule(d, T.W / 2 - 90, y + 20, T.W / 2 + 90, color=T.AMBER, width=4)
    rich_paragraph(d, (T.W / 2, y + 60), p.get("text", ""), 31, False, 1260, align="center")
    if p.get("sign"):
        d.text((T.W / 2, y + 250), p["sign"], font=sans(22, "medium"),
               fill=T.TEXT_ON_INK_SOFT, anchor="ma")
    return im


# ================================================================== countdown
def countdown(scene, env):
    p = scene.params
    im = ink_frame()
    d = ImageDraw.Draw(im)
    C.header(d, "PHÒNG THI", "ĐỒNG HỒ LÀM BÀI")
    kicker(d, p.get("title", "BẮT ĐẦU LÀM BÀI"), (M, 200), T.AMBER)
    d.text((M, 246), "90:00", font=serif(200, weight=700), fill=T.PAPER)
    d.text((M, 470), "Đồng hồ lớn ở góc phải luôn hiển thị số phút còn lại.",
           font=sans(29, "medium"), fill=T.TEXT_ON_INK_SOFT)
    rows = [("08:00", "Đọc ngữ liệu", "Đọc chậm, ghi chú hình ảnh và giọng điệu."),
            ("43:00", "Phần Đọc hiểu", "10 câu · 6,0 điểm."),
            ("39:00", "Phần Viết", "Bài nghị luận 4,0 điểm · khoảng 500–600 chữ.")]
    y = 600
    for t, label, detail in rows:
        d.text((M, y), t, font=serif(32, weight=600), fill=T.GOLD)
        d.text((M + 170, y - 2), label, font=sans(29, "semi"), fill=T.TEXT_ON_INK)
        d.text((M + 600, y), detail, font=sans(23), fill=T.TEXT_ON_INK_SOFT)
        C.rule(d, M, y + 52, T.W - M, color=(38, 58, 78), width=2)
        y += 76
    return im


# ------------------------------------------------------------------ registry
for _name, _fn in {
    "cover": cover, "chapter": chapter, "agenda": agenda, "statement": statement,
    "stat": stat, "points": points, "compare": compare, "timeline": timeline,
    "steps": steps, "tips": tips, "verse": verse, "passage": passage,
    "question": question, "outline": outline, "model": model, "rubric": rubric,
    "checklist": checklist, "recap": recap, "closing": closing, "countdown": countdown,
}.items():
    RENDERERS[_name] = _fn

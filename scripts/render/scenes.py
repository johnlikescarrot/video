"""
scenes.py — scene-kind renderers for the Ngữ văn 10 film.

Every renderer returns a 2560x1440 PIL plate. The scene dict comes from the
JSON modules in content/film/ and carries the copy, layout choices, page
furniture, timing and narration.

Kinds
-----
title    cover plate
agenda   numbered roadmap
divider  part opener (dark)
poem     poem on a cream sheet, with marginalia
question exam question as a printed slip + response area
explain  the workhorse: kicker, title, prose, bullets, callout, aside
compare  two- or three-column contrast
steps    numbered method ladder
table    rubric or comparison table
quote    literary quotation (dark)
hero     one large statement, minimal furniture
closing  sign-off
"""

from __future__ import annotations

import math
from typing import Sequence

from PIL import Image, ImageDraw

from .paper import (
    CHALK, GOLD, INK, INK_SOFT, MUTED, NIGHT, NIGHT_SOFT, PAPER, PAPER_HI,
    PAPER_LOW, PENCIL, RUBRIC, RUBRIC_SOFT, SAGE, WHITE, card, clear,
    corner_bracket, dot_grid, draw_plain, draw_rich, face, footer, header,
    kicker, kicker_w, make_night, make_paper, parse_rich, pen_underline,
    quote_card, rule, s, seal, section_number, stamp, text_w, wrap,
)

W, H = 2560, 1440
X0, X1 = s(92), s(1832)          # content margins in plate px
TOP = s(126)
BOT = s(944)


# --------------------------------------------------------------------------
# small components
# --------------------------------------------------------------------------
def chips(d: ImageDraw.ImageDraw, items: Sequence[str], xy: tuple[float, float],
          color=RUBRIC, gap: float = 16, size: int = 19) -> float:
    x, y = xy
    f = face("sans_bold", s(size))
    for item in items:
        tw = text_w(d, item.upper(), f)
        box = (x, y, x + tw + s(30), y + s(40))
        d.rounded_rectangle(box, radius=s(20), fill=(*color, 24), outline=(*color, 120),
                            width=max(1, s(1.4)))
        d.text((x + s(15), y + s(10)), item.upper(), font=f, fill=color)
        x = box[2] + s(gap)
    return y + s(40)


def bullets(d: ImageDraw.ImageDraw, items: Sequence[str], xy: tuple[float, float],
            width: float, size: int = 33, gap: int = 22, color=INK,
            marker="—", marker_color=RUBRIC, family="sans") -> float:
    x, y = xy
    for item in items:
        d.text((x, y + s(3)), marker, font=face("sans_bold", s(size)), fill=marker_color)
        y = draw_rich(d, parse_rich(item), (x + s(46), y), family, size, width - s(46),
                      color, line_h=s(size) * 1.55) + s(gap)
    return y


def numbered(d: ImageDraw.ImageDraw, items: Sequence[str], xy: tuple[float, float],
             width: float, size: int = 32, gap: int = 26) -> float:
    x, y = xy
    for i, item in enumerate(items, 1):
        circ = s(44)
        d.ellipse((x, y + s(2), x + circ, y + s(2) + circ), outline=RUBRIC,
                  width=max(1, s(2)))
        d.text((x + circ / 2, y + s(3) + circ / 2), str(i),
               font=face("sans_bold", s(20)), fill=RUBRIC, anchor="mm")
        y = draw_rich(d, parse_rich(item), (x + s(68), y), "sans", size,
                      width - s(68), INK, line_h=s(size) * 1.55) + s(gap)
    return y


def callout(d: ImageDraw.ImageDraw, box: tuple, label: str, text: str,
            accent=RUBRIC, size: int = 26, fill=(252, 247, 236, 235)) -> None:
    x0, y0, x1, y1 = box
    d.rounded_rectangle(box, radius=s(14), fill=fill, outline=(*accent, 80),
                        width=max(1, s(1.5)))
    d.rectangle((x0, y0, x0 + s(6), y1), fill=accent)
    if label:
        d.text((x0 + s(34), y0 + s(22)), label.upper(), font=face("sans_bold", s(19)),
               fill=accent)
        ty = y0 + s(60)
    else:
        ty = y0 + s(28)
    draw_rich(d, parse_rich(text), (x0 + s(34), ty), "sans", size,
              x1 - x0 - s(68), INK, line_h=s(size) * 1.55)


def aside_box(d: ImageDraw.ImageDraw, box: tuple, label: str, items: Sequence[str],
              accent=GOLD, size: int = 24) -> None:
    x0, y0, x1, y1 = box
    d.rounded_rectangle(box, radius=s(14), fill=(*PAPER_LOW, 110),
                        outline=(*INK, 22), width=1)
    d.rectangle((x0, y0, x0 + s(4), y1), fill=accent)
    y = y0 + s(30)
    if label:
        kicker(d, label, (x0 + s(32), y), accent, 18, 3)
        y += s(46)
    for item in items:
        y = draw_rich(d, parse_rich(item), (x0 + s(32), y), "sans", size,
                      x1 - x0 - s(64), INK_SOFT, line_h=s(size) * 1.5) + s(16)


def _page_num(scene: dict) -> str:
    return f"{scene.get('_index', 0) + 1:03d}"


def _furniture(d: ImageDraw.ImageDraw, scene: dict, dark: bool, progress: float) -> None:
    header(None, d, scene.get("header_left", "Ngữ văn 10 · HKI 2026–2027"),
           scene.get("header_right", ""), dark=dark)
    footer(None, d, _page_num(scene), scene.get("footer_note", ""), dark=dark,
           progress=progress)


def _title_block(d: ImageDraw.ImageDraw, scene: dict, x: float, y: float,
                 width: float, dark: bool = False) -> float:
    """Kicker + display title + hairline rule. Returns the y after the rule."""
    if scene.get("kicker"):
        kicker(d, scene["kicker"], (x, y), GOLD if dark else RUBRIC)
        y += s(46)
    size = scene.get("title_size", 56)
    y = draw_rich(d, parse_rich(scene.get("title", "")), (x - s(4), y), "display", size,
                  width, CHALK if dark else INK, line_h=s(size) * 1.16) + s(16)
    if scene.get("rule", True):
        rule(d, x, y, x + width, (*CHALK, 60) if dark else (*INK, 48), s(1.6))
        y += s(34)
    return y


# --------------------------------------------------------------------------
# title
# --------------------------------------------------------------------------
def render_title(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    canvas.paste(cache["night_title"], (0, 0))
    d = ImageDraw.Draw(canvas, "RGBA")

    d.rectangle(s(84, 60, 1836, 1020), outline=(*CHALK, 30), width=max(1, s(1.3)))
    d.line((s(118, 120), s(118, 960)), fill=(*GOLD, 90), width=max(1, s(2)))

    kicker(d, scene.get("kicker", "Đề luyện tập · Ma trận 2026–2027"), s(160, 150), GOLD, 22, 5)
    x, y = s(154, 212)
    l1, l2 = scene.get("line1", "NGỮ VĂN"), scene.get("line2", "LỚP 10")
    d.text((x, y), l1, font=face("display", s(150), weight=900), fill=CHALK)
    d.text((x, y + s(150)), l2, font=face("display", s(150), weight=900), fill=CHALK)
    tw = max(text_w(d, l1, face("display", s(150), weight=900)),
             text_w(d, l2, face("display", s(150), weight=900)))
    pen_underline(d, x + s(4), y + s(318), x + tw, GOLD, s(4))

    ty = draw_plain(d, scene.get("title", ""), (x, y + s(372)), "sans_light", 34, s(880),
                    CHALK, line_h=s(52))
    if scene.get("subtitle"):
        draw_plain(d, scene["subtitle"], (x, ty + s(26)), "sans", 22, s(880),
                   (*CHALK, 168), line_h=s(34))

    # right column: metadata
    rx = s(1408)
    d.line((rx, s(196), rx, s(792)), fill=(*CHALK, 34), width=1)
    my = s(210)
    for item in scene.get("meta", []):
        d.text((rx + s(52), my), item.get("k", "").upper(), font=face("sans_bold", s(17)),
               fill=GOLD)
        my = draw_plain(d, item.get("v", ""), (rx + s(52), my + s(30)), "sans", 25, s(300),
                        CHALK, line_h=s(35)) + s(30)

    # footer band
    d.line((s(118, 878), s(1836, 878)), fill=(*CHALK, 40), width=1)
    foot = scene.get("foot", "")
    if foot:
        draw_plain(d, foot, (s(154, 902)), "sans", 19, s(1200), (*CHALK, 150), line_h=s(28))
    seal(d, (s(1700), s(912)), s(50), scene.get("seal", "10"), "NGỮ VĂN", GOLD)
    return canvas


# --------------------------------------------------------------------------
# agenda
# --------------------------------------------------------------------------
def render_agenda(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_a"])
    _furniture(d, scene, False, scene.get("progress", 0.02))

    y = TOP
    if scene.get("kicker"):
        kicker(d, scene["kicker"], (X0, y), RUBRIC)
        y += s(48)
    y = draw_plain(d, scene.get("title", ""), (s(88), y), "display", 70, s(1300), INK,
                   weight=800) + s(18)
    if scene.get("lead"):
        y = draw_plain(d, scene["lead"], (X0, y), "sans", 26, s(1460), INK_SOFT,
                       line_h=s(38)) + s(6)

    items = scene.get("items", [])
    y += s(22)
    available = BOT - y - s(10)
    row_h = min(s(150), available / max(1, len(items)))
    for i, it in enumerate(items):
        ry = y + i * row_h
        d.text((X0, ry + s(6)), f"{i + 1:02d}", font=face("display", s(46), weight=800),
               fill=RUBRIC)
        title_y = ry + s(2)
        if it.get("m"):
            d.text((X1, ry + s(6)), it["m"].upper(), font=face("sans_bold", s(19)),
                   fill=GOLD, anchor="ra")
        draw_plain(d, it.get("t", ""), (s(228), title_y), "sans_bold", 31, s(1440), INK,
                   line_h=s(44))
        if it.get("s"):
            draw_plain(d, it["s"], (s(228), title_y + s(50)), "sans", 23, s(1440), PENCIL,
                       line_h=s(34))
        if i < len(items) - 1:
            rule(d, X0, ry + row_h - s(24), X1, (*INK, 24), s(1.2))
    return canvas


# --------------------------------------------------------------------------
# divider
# --------------------------------------------------------------------------
def render_divider(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    canvas.paste(cache["night"], (0, 0))
    d = ImageDraw.Draw(canvas, "RGBA")
    _furniture(d, scene, True, scene.get("progress", 0.1))

    section_number(d, scene.get("num", ""), (s(74), s(892)), 400, (*CHALK, 14))
    kicker(d, scene.get("kicker", ""), (s(96, 186)), GOLD, 23, 6)
    draw_plain(d, scene.get("title", ""), (s(92, 232)), "display", 88, s(1000), CHALK,
               line_h=s(104), weight=900)
    if scene.get("lead"):
        draw_rich(d, parse_rich(scene["lead"]), (s(96, 470)), "sans_light", 31, s(980),
                  (*CHALK, 205), line_h=s(48))

    items = scene.get("items", [])
    x = s(1180)
    d.line((x - s(64), s(190), x - s(64), s(860)), fill=(*CHALK, 36), width=1)
    y = s(210)
    for i, item in enumerate(items):
        d.text((x, y), f"{i + 1:02d}", font=face("sans_bold", s(21)), fill=GOLD)
        y = draw_plain(d, item, (x + s(52), y - s(4)), "sans", 27, s(540), CHALK,
                       line_h=s(40)) + s(30)
    if scene.get("meta"):
        d.text((s(96), s(920)), scene["meta"], font=face("sans_medium", s(20)),
               fill=(*CHALK, 138))
    return canvas


# --------------------------------------------------------------------------
# poem
# --------------------------------------------------------------------------
def render_poem(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_poem"])
    _furniture(d, scene, False, scene.get("progress", 0.2))

    y = TOP
    if scene.get("kicker"):
        kicker(d, scene["kicker"], (X0, y), RUBRIC)
        y += s(46)
    d.text((s(88), y), scene.get("title", ""), font=face("display", s(58), weight=800),
           fill=INK)
    if scene.get("author"):
        d.text((X0 + s(2), y + s(78)), scene["author"].upper(),
               font=face("sans_medium", s(18)), fill=PENCIL)

    stanzas = scene.get("stanzas", [])
    n = len(stanzas)
    cols = 2 if n > 3 else 1
    per = math.ceil(n / cols)
    col_w = s(760) if cols == 2 else s(1300)
    col_gap = s(84)
    y0 = s(342)
    size = scene.get("size", 32)
    line_gap = s(scene.get("line_gap", size * 1.62))
    stanza_gap = s(scene.get("stanza_gap", 38))
    if scene.get("center") and n == 1:
        # single-stanza plates read better optically centred in the body area
        block_h = len(stanzas[0]) * line_gap
        y0 = s(342) + max(0, (s(880) - s(342) - block_h) / 2)
    for ci in range(cols):
        block = stanzas[ci * per:(ci + 1) * per]
        y = y0
        x = X0 + ci * (col_w + col_gap)
        for si, stanza in enumerate(block):
            idx = ci * per + si + 1
            d.text((x - s(36), y - s(2)), f"{idx:02d}",
                   font=face("sans_medium", s(15)), fill=(*PENCIL, 160))
            for line in stanza:
                d.text((x, y), line, font=face("serif", s(size), weight=500), fill=INK)
                y += line_gap
            y += stanza_gap
    if scene.get("marginalia"):
        mx = s(1690)
        d.line((mx, s(300), mx, s(880)), fill=(*INK, 24), width=1)
        draw_plain(d, scene["marginalia"], (mx + s(26), s(306)), "sans_italic", 21, s(146),
                   PENCIL, line_h=s(31))
    if scene.get("caption"):
        d.text((X0, s(952)), scene["caption"], font=face("sans", s(19)), fill=MUTED)
    return canvas


# --------------------------------------------------------------------------
# question
# --------------------------------------------------------------------------
def render_question(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_q"])
    _furniture(d, scene, False, scene.get("progress", 0.2))

    box = s(92, 128, 1828, 916)
    card(d, box, PAPER_HI, (*INK, 30), s(16))
    d.rectangle((box[0], box[1] + s(14), box[0] + s(7), box[3] - s(14)), fill=RUBRIC)

    d.text((s(140, 166)), scene.get("label", "CÂU HỎI"), font=face("sans_bold", s(24)),
           fill=RUBRIC)
    chips(d, [x for x in [scene.get("level"), scene.get("points"), scene.get("time")] if x],
          (s(140, 208)), GOLD)

    # question copy
    qy = s(300)
    size = scene.get("text_size", 43)
    qy = draw_rich(d, parse_rich(scene.get("text", "")), (s(140), qy), "sans", size,
                   s(1540), INK, line_h=s(size) * 1.55)
    if scene.get("sub"):
        qy = draw_rich(d, parse_rich(scene["sub"]), (s(140), qy + s(22)), "sans_italic", 27,
                       s(1520), PENCIL, line_h=s(40))

    # response area: light ruled lines
    ry = max(qy + s(54), s(560))
    if scene.get("response", True):
        d.text((s(140), ry - s(8)), scene.get("response_label", "KHOẢNG TRỐNG ĐỂ TRẢ LỜI"),
               font=face("sans_bold", s(17)), fill=(*PENCIL, 150))
        ly = ry + s(44)
        while ly < s(836):
            d.line((s(142), ly, s(1770), ly), fill=(*PENCIL, 46), width=1)
            ly += s(46)

    if scene.get("tag"):
        d.text((s(1776, 872)), scene["tag"], font=face("sans_bold", s(18)), fill=GOLD,
               anchor="ra")
    return canvas


# --------------------------------------------------------------------------
# explain (default)
# --------------------------------------------------------------------------
def render_explain(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_a"])
    _furniture(d, scene, False, scene.get("progress", 0.3))

    has_aside = bool(scene.get("aside") or scene.get("right"))
    body_w = s(scene.get("body_width", 1180 if has_aside else 1600))
    y = _title_block(d, scene, X0, TOP, body_w + s(60))

    size = scene.get("size", 30)
    for para in scene.get("body", []):
        y = draw_rich(d, parse_rich(para), (X0, y), "sans", size, body_w, INK_SOFT,
                      line_h=s(size) * 1.65) + s(scene.get("para_gap", 14))
    if scene.get("bullets"):
        y = bullets(d, scene["bullets"], (X0, y + s(10)), body_w, size=size,
                    marker=scene.get("marker", "—"))
    if scene.get("numbered"):
        y = numbered(d, scene["numbered"], (X0, y + s(6)), body_w, size=size)

    if scene.get("illustration"):
        _draw_illustration(d, scene["illustration"], scene.get("illustration_box", (0, 0, 0, 0)))

    aside = scene.get("aside") or scene.get("right")
    if aside:
        ax = s(1352)
        aside_bottom = s(944) - (s(scene["callout"].get("height", 116)) + s(28) if scene.get("callout") else s(0))
        aside_box(d, (ax, s(178), s(1832), aside_bottom), aside.get("label", ""),
                  aside.get("bullets", []), aside.get("accent", GOLD),
                  aside.get("size", 23))

    if scene.get("callout"):
        co = scene["callout"]
        hgt = s(co.get("height", 116))
        callout(d, (X0, s(944) - hgt, X1, s(944)), co.get("label", ""),
                co.get("text", ""), co.get("accent", RUBRIC), co.get("size", 24))
    return canvas


# --------------------------------------------------------------------------
# compare
# --------------------------------------------------------------------------
def render_compare(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_a"])
    _furniture(d, scene, False, scene.get("progress", 0.3))

    y = _title_block(d, scene, X0, TOP, s(1690))
    cols = scene.get("columns", [])
    n = max(1, len(cols))
    gap = s(40)
    cw = (X1 - X0 - gap * (n - 1)) / n
    size = scene.get("size", 25)
    top = y + s(8)
    bottom = s(906) if not scene.get("foot") else s(866)

    # measure tallest column to keep accents aligned
    measured = []
    for col in cols:
        h = s(52)
        for item in col.get("items", []):
            fnt = face("sans", s(size))
            lines = len(rich_wrap_count(d, item, fnt, cw - s(64), size))
            h += lines * s(size) * 1.55 + s(18)
        measured.append(h)
    content_h = max(measured) if measured else s(200)
    if scene.get("compact"):
        box_h = min(content_h + s(110), bottom - top)
    else:
        box_h = bottom - top

    for i, col in enumerate(cols):
        cx = X0 + i * (cw + gap)
        accent = col.get("accent", RUBRIC)
        box = (cx, top, cx + cw, top + box_h)
        d.rounded_rectangle(box, radius=s(14), fill=(252, 247, 236, 190),
                            outline=(*accent, 55), width=max(1, s(1.3)))
        d.rectangle((box[0] + s(1), box[1] + s(1), box[2] - s(1), box[1] + s(6)), fill=accent)
        d.text((cx + s(32), top + s(36)), col.get("h", ""), font=face("sans_bold", s(26)),
               fill=accent)
        if col.get("sub"):
            d.text((cx + s(32), top + s(72)), col["sub"], font=face("sans_italic", s(19)),
                   fill=PENCIL)
        by = top + s(108) if col.get("sub") else top + s(86)
        for item in col.get("items", []):
            by = draw_rich(d, parse_rich(item), (cx + s(32), by), "sans", size,
                           cw - s(64), INK_SOFT, line_h=s(size) * 1.55) + s(18)
        if col.get("note"):
            draw_rich(d, parse_rich(col["note"]), (cx + s(32), top + box_h - s(58)),
                      "sans_italic", 20, cw - s(64), PENCIL, line_h=s(28))
    if scene.get("note"):
        draw_rich(d, parse_rich(scene["note"]), (X0, top + box_h + s(26)), "sans_italic",
                  22, X1 - X0, PENCIL, line_h=s(32))
    if scene.get("foot"):
        d.text((X0, s(938)), scene["foot"], font=face("sans", s(20)), fill=MUTED)
    return canvas


def rich_wrap_count(d, text: str, fnt, width: float, size: int) -> list[str]:
    return wrap(d, text.replace("*", "").replace("**", "").replace("__", ""), fnt, width)


# --------------------------------------------------------------------------
# steps
# --------------------------------------------------------------------------
def render_steps(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_a"])
    _furniture(d, scene, False, scene.get("progress", 0.3))

    y = _title_block(d, scene, X0, TOP, s(1620))
    steps = scene.get("steps", [])
    bottom = BOT - (s(96) if scene.get("note") else s(0))
    available = bottom - y - s(16)
    step_h = min(s(150), available / max(1, len(steps)))
    x0 = X0 + s(26)
    for i, st in enumerate(steps):
        sy = y + i * step_h
        if i < len(steps) - 1:
            d.line((x0, sy + s(58), x0, sy + step_h + s(8)),
                   fill=(*RUBRIC, 55), width=max(1, s(1.6)))
        d.ellipse((x0 - s(26), sy + s(4), x0 + s(26), sy + s(56)), fill=RUBRIC)
        d.text((x0, sy + s(30)), str(i + 1), font=face("sans_bold", s(23)),
               fill=PAPER_HI, anchor="mm")
        if st.get("tag"):
            d.text((X1, sy + s(2)), st["tag"].upper(), font=face("sans_bold", s(18)),
                   fill=GOLD, anchor="ra")
        d.text((x0 + s(56), sy + s(6)), st.get("t", ""), font=face("sans_bold", s(29)),
               fill=INK)
        if st.get("d"):
            draw_plain(d, st["d"], (x0 + s(56), sy + s(48)), "sans", 23, s(1560), PENCIL,
                       line_h=s(33))
    if scene.get("note"):
        callout(d, (X0, BOT - s(88), X1, BOT), scene.get("note_label", ""),
                scene["note"], scene.get("note_accent", RUBRIC), 23)
    return canvas


# --------------------------------------------------------------------------
# table
# --------------------------------------------------------------------------
def render_table(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_a"])
    _furniture(d, scene, False, scene.get("progress", 0.3))

    y = _title_block(d, scene, X0, TOP, s(1640))
    head = scene.get("head", [])
    rows = scene.get("rows", [])
    colw = scene.get("colw") or [1 / max(1, len(head))] * len(head)
    total = X1 - X0
    widths = [total * c for c in colw]
    row_h = s(scene.get("row_h", 78))

    hx = X0
    for i, htxt in enumerate(head):
        d.text((hx + s(14), y), htxt.upper(), font=face("sans_bold", s(19)), fill=RUBRIC)
        hx += widths[i]
    y += s(40)
    rule(d, X0, y, X1, (*RUBRIC, 110), s(2))
    y += s(12)

    # auto-fit: shrink rows (and type) until the table clears the footnote band
    foot = scene.get("foot")
    bottom = s(1000) if foot else s(1030)
    if rows:
        avail = bottom - y
        if len(rows) * row_h > avail:
            row_h = avail / len(rows)
    size = scene.get("size", 24)
    if row_h < s(74):
        size = max(18, int(size * (row_h / s(78)) ** 0.35))
    line_h = max(s(22), min(s(34), row_h * 0.44))

    for ri, row in enumerate(rows):
        if ri % 2 == 0:
            d.rectangle((X0, y - s(8), X1, y + row_h - s(12)), fill=(*PAPER_LOW, 95))
        rx = X0
        for ci, cell in enumerate(row):
            bold = ci == 0
            draw_rich(d, parse_rich(cell), (rx + s(14), y + s(8)),
                      "sans_bold" if bold else "sans", size,
                      widths[ci] - s(24), INK if bold else INK_SOFT, line_h=line_h)
            rx += widths[ci]
        y += row_h
    if foot:
        d.text((X0, min(y + s(22), s(1000))), foot, font=face("sans", s(20)), fill=MUTED)
    return canvas


# --------------------------------------------------------------------------
# hero
# --------------------------------------------------------------------------
def render_hero(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    d = clear(canvas, cache["paper_a"] if not scene.get("dark") else cache["night"])
    dark = bool(scene.get("dark"))
    _furniture(d, scene, dark, scene.get("progress", 0.3))

    if scene.get("kicker"):
        kicker(d, scene["kicker"], (X0, s(190)), GOLD if dark else RUBRIC)
    size = scene.get("size", 76)
    y = s(268)
    y = draw_rich(d, parse_rich(scene.get("text", "")), (s(88), y), "display", size,
                  s(1640), CHALK if dark else INK, line_h=s(size) * 1.22)
    if scene.get("sub"):
        y = draw_rich(d, parse_rich(scene["sub"]), (X0, y + s(34)), "serif_italic", 34,
                      s(1500), CHALK if dark else INK_SOFT, line_h=s(52))
    if scene.get("foot"):
        d.text((X0, s(944)), scene["foot"], font=face("sans", s(21)),
               fill=(*CHALK, 150) if dark else MUTED)
    return canvas


# --------------------------------------------------------------------------
# quote
# --------------------------------------------------------------------------
def render_quote(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    canvas.paste(cache["night"], (0, 0))
    d = ImageDraw.Draw(canvas, "RGBA")
    _furniture(d, scene, True, scene.get("progress", 0.3))

    x, y = s(150, 190)
    size = scene.get("size", 52)
    if scene.get("kicker"):
        kicker(d, scene["kicker"], (x, y - s(54)), GOLD)
    d.text((x, y + s(30)), "\u201c", font=face("display", s(190), weight=900),
           fill=(*GOLD, 120))
    ty = y + s(120)
    ty = draw_rich(d, parse_rich(scene.get("text", "")), (x + s(64), ty), "serif", size,
                   s(1480), CHALK, line_h=s(size) * 1.6)
    if scene.get("source"):
        d.text((x + s(68), ty + s(36)), scene["source"].upper(),
               font=face("sans_bold", s(21)), fill=GOLD)
    if scene.get("note"):
        n_y = ty + s(88)
        d.line((x + s(68), n_y + s(6), x + s(120), n_y + s(6)), fill=(*CHALK, 90), width=1)
        draw_plain(d, scene["note"], (x + s(68), n_y + s(26)), "sans", 24, s(1420),
                   (*CHALK, 175), line_h=s(36))
    return canvas


# --------------------------------------------------------------------------
# closing
# --------------------------------------------------------------------------
def render_closing(scene: dict, cache: dict) -> Image.Image:
    canvas = Image.new("RGB", (W, H))
    canvas.paste(cache["night_title"], (0, 0))
    d = ImageDraw.Draw(canvas, "RGBA")
    _furniture(d, scene, True, 1.0)

    d.rectangle(s(84, 60, 1836, 1020), outline=(*CHALK, 26), width=1)
    kicker(d, scene.get("kicker", "Kết"), s(120, 150), GOLD, 22, 5)
    y = draw_plain(d, scene.get("title", ""), (s(116, 200)), "display", 72, s(1360), CHALK,
                   weight=900, line_h=s(92)) + s(26)
    y += s(20)
    for item in scene.get("lines", []):
        y = draw_rich(d, parse_rich(item), (s(120), y), "sans", 29, s(1340),
                      (*CHALK, 215), line_h=s(46)) + s(20)
    if scene.get("sign"):
        d.text((s(120), s(918)), scene["sign"], font=face("serif_italic", s(26)), fill=GOLD)
    seal(d, (s(1650), s(660)), s(92), scene.get("seal", "10"), "NGỮ VĂN", GOLD)
    return canvas


# --------------------------------------------------------------------------
# illustration dispatcher
# --------------------------------------------------------------------------
def _draw_illustration(d: ImageDraw.ImageDraw, spec: dict, box: tuple) -> None:
    from . import illustrations as ill
    kind = spec.get("kind")
    bx0, by0, bx1, by1 = [s(v) for v in box]
    accent = spec.get("accent", GOLD)
    if kind == "compass":
        ill.compass(d, ((bx0 + bx1) / 2, (by0 + by1) / 2), min(bx1 - bx0, by1 - by0) / 2, accent)
    elif kind == "notebook":
        ill.notebook(d, (bx0, by0, bx1, by1), title=spec.get("title", ""),
                     color=spec.get("color", PENCIL))
    elif kind == "stairs":
        ill.steps_stair(d, (bx0, by0, bx1, by1), n=spec.get("n", 5), color=accent)
    elif kind == "pen":
        ill.pen(d, (bx0, by1), math.radians(-58), length=(by1 - by0) / math.sin(math.radians(58)),
                color=INK)
    elif kind == "clock":
        ill.clock(d, ((bx0 + bx1) / 2, (by0 + by1) / 2), min(bx1 - bx0, by1 - by0) / 2,
                  minutes=spec.get("minutes", 90), color=accent)
    elif kind == "scales":
        ill.scales(d, ((bx0 + bx1) / 2, (by0 + by1) / 2), bx1 - bx0, accent)
    elif kind == "bubbles":
        ill.bubbles(d, (bx0, by0), (bx1 - bx0) / 3, color=accent)
    elif kind == "tree":
        ill.tree(d, ((bx0 + bx1) / 2, by1), by1 - by0, color=accent)
    elif kind == "grading":
        ill.grading_list(d, (bx0, by0, bx1, by1), rows=spec.get("rows", 6),
                         title=spec.get("title", ""))
    elif kind == "quote_marks":
        ill.quote_marks(d, (bx0, by0), (by1 - by0), accent)
    elif kind == "path":
        pts = [(bx0 + (bx1 - bx0) * i / 3, by1 if i % 2 == 0 else by0) for i in range(4)]
        ill.arrow_path(d, pts, accent)


RENDERERS = {
    "title": render_title,
    "agenda": render_agenda,
    "divider": render_divider,
    "poem": render_poem,
    "question": render_question,
    "explain": render_explain,
    "compare": render_compare,
    "steps": render_steps,
    "table": render_table,
    "quote": render_quote,
    "hero": render_hero,
    "closing": render_closing,
}


def build_cache() -> dict:
    return {
        "paper_a": make_paper(seed=3),
        "paper_q": make_paper(seed=9, base=(247, 241, 229)),
        "paper_poem": make_paper(seed=5, base=(246, 239, 225), grit=0.85),
        "night": make_night(seed=21),
        "night_title": make_night(seed=4),
    }


def render_scene(scene: dict, cache: dict) -> Image.Image:
    kind = scene.get("kind", "explain")
    if kind not in RENDERERS:
        raise ValueError(f"unknown scene kind {kind!r} in {scene.get('id')}")
    return RENDERERS[kind](scene, cache)

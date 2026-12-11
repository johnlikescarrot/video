"""Page archetypes for the editorial study film.

Each function paints one 1920x1080 frame for a typed :class:`content.Page`.
Layout rules come straight from ``design/ngu-van-editorial/DESIGN.md``:

* every page is a printed booklet spread — left spine, eyebrow, folio;
* dramatic scale jump between display and body (editorial hierarchy);
* accent colour capped at two visible uses per page;
* body copy never exceeds ``--measure`` and never falls under 28px.
"""
from __future__ import annotations

import math
from typing import Sequence

from PIL import Image, ImageDraw

from . import canvas as C
from . import palette as P
from . import text as T
from .content import Page

__all__ = ["render_page"]


# --------------------------------------------------------------------------- #
# shared chrome
# --------------------------------------------------------------------------- #
def _chrome(draw, page_no: int, label: str, total: int | None = None):
    C.spine(draw)
    C.folio(draw, page_no, label, total)


def _title_block(draw, page: Page, top: int, eyebrow_text: str | None = None,
                 display_size: int | None = None) -> int:
    y = top
    if eyebrow_text:
        y = C.eyebrow(draw, P.MARGIN_LEFT, y, eyebrow_text)
    size = display_size or P.px("text-h1")
    f = T.display_font(size * C.SS, weight=520)
    max_w = (P.STAGE_W - P.MARGIN_LEFT - P.MARGIN_RIGHT) * 1.0
    lines = T.wrap_text(draw, page.title, f, max_w * C.SS)
    if len(lines) > 3:
        f = T.display_font(int(size * 0.78) * C.SS, weight=520)
        lines = T.wrap_text(draw, page.title, f, max_w * C.SS)
    lh = T.line_height(f, 1.08)
    for line in lines:
        C.optical_baseline_draw(draw, (P.MARGIN_LEFT * C.SS, y * C.SS), line, f, P.Palette.fg)
        y += lh
    return y + 34


def _bullet_list(draw, page: Page, y: int, *, bullet_color=None, body_size=None,
                 label_prefix: bool = False, scale: float = 1.0) -> int:
    color = bullet_color or P.Palette.surface_deep
    size = int((body_size or P.px("text-body")) * scale) * C.SS
    f = T.font(T.BODY, size)
    f_ev = T.font(T.BODY_LIGHT, int(size * 0.86))
    lh = T.line_height(f, P.num("leading-body"))
    lh_ev = T.line_height(f_ev, 1.5)
    x_body = P.MARGIN_LEFT + 46
    max_w = (P.STAGE_W - P.MARGIN_RIGHT - x_body - 40) * C.SS

    for i, item in enumerate(page.body):
        draw.ellipse(
            [(P.MARGIN_LEFT + 6) * C.SS, (y + 14) * C.SS, (P.MARGIN_LEFT + 18) * C.SS, (y + 26) * C.SS],
            fill=color,
        )
        for line in T.wrap_text(draw, item, f, max_w):
            draw.text((x_body * C.SS, y * C.SS), line, font=f, fill=P.Palette.fg)
            y += lh
        if i < len(page.evidence):
            for ev in page.evidence[i]:
                for line in T.wrap_text(draw, ev, f_ev, max_w - 40):
                    draw.text(((x_body + 20) * C.SS, y * C.SS), line, font=f_ev, fill=P.Palette.muted)
                    y += lh_ev
        y += 14
    return y


def _answer_ladder(draw, page: Page, y: int, scale: float = 1.0) -> int:
    base = int(P.px("text-body") * scale)
    f = T.font(T.BODY, base * C.SS)
    f_num = T.display_font(base * C.SS, weight=600)
    f_ev = T.font(T.BODY_LIGHT, int(base * 0.84) * C.SS)
    lh = T.line_height(f, 1.52)
    lh_ev = T.line_height(f_ev, 1.46)
    x_num = P.MARGIN_LEFT
    x_body = P.MARGIN_LEFT + 66
    max_w = (P.STAGE_W - P.MARGIN_RIGHT - x_body - 24) * C.SS

    for i, item in enumerate(page.body):
        draw.text((x_num * C.SS, y * C.SS), f"{i + 1}.", font=f_num, fill=P.Palette.accent)
        first = True
        for line in T.wrap_text(draw, item, f, max_w):
            draw.text((x_body * C.SS, y * C.SS), line, font=f, fill=P.Palette.fg2)
            y += lh
            first = False
        if i < len(page.evidence):
            for ev in page.evidence[i]:
                for line in T.wrap_text(draw, ev, f_ev, max_w - 30):
                    draw.text(((x_body + 22) * C.SS, y * C.SS), line, font=f_ev, fill=P.Palette.muted)
                    y += lh_ev
        y += 18
    return y


def _criteria_table(draw, page: Page, y: int, x0: int | None = None, x1: int | None = None,
                    scale: float = 1.0) -> int:
    x0 = P.MARGIN_LEFT if x0 is None else x0
    x1 = P.STAGE_W - P.MARGIN_RIGHT if x1 is None else x1
    col2 = x0 + int((x1 - x0) * 0.34)
    base = int(28 * scale)
    f = T.font(T.BODY_MEDIUM, base * C.SS)
    fv = T.font(T.BODY, base * C.SS)
    lh = T.line_height(fv, 1.4)
    for i, (k, v) in enumerate(page.criteria):
        if i % 2 == 0:
            draw.rectangle([x0 * C.SS, (y - 10) * C.SS, x1 * C.SS, (y + lh + 8) * C.SS],
                           fill=P.Palette.surface_warm)
        ky = y
        for line in T.wrap_text(draw, k, f, (col2 - x0 - 24) * C.SS):
            draw.text((x0 * C.SS, ky * C.SS), line, font=f, fill=P.Palette.fg)
            ky += lh
        vy = y
        for line in T.wrap_text(draw, v, fv, (x1 - col2 - 16) * C.SS):
            draw.text((col2 * C.SS, vy * C.SS), line, font=fv, fill=P.Palette.fg2)
            vy += lh
        y = max(ky, vy) + 10
        C.hairline(draw, y - 6, x0, x1, color=P.Palette.border_soft)
    return y


_LIMIT_Y = P.STAGE_H - 216


class _ProbeDraw:
    """Measure-only stand-in for ImageDraw.

    Block builders are pure functions of (draw, page, y, scale) that return the
    y they end on, so a probe that forwards ``textlength`` (the only method that
    affects wrapping) and swallows every paint call gives us the height without
    painting. Rendering twice onto the same frame was the bug this replaces.
    """

    def __init__(self, real):
        self._real = real

    def textlength(self, text, font=None, **kw):
        return self._real.textlength(text, font=font, **kw)

    def textbbox(self, *a, **kw):
        return self._real.textbbox(*a, **kw)

    def __getattr__(self, name):
        return lambda *a, **kw: None


def _fit(fn, draw, page: Page, y: int, **kw) -> int:
    """Shrink type until the block ends above the folio rule, then paint once."""
    probe = _ProbeDraw(draw)
    scale = 1.0
    while scale > 0.6:
        end = fn(probe, page, y, scale=scale, **kw)
        if end <= _LIMIT_Y:
            break
        scale = round(scale - 0.05, 2)
    return fn(draw, page, y, scale=max(scale, 0.6), **kw)


# --------------------------------------------------------------------------- #
# archetypes
# --------------------------------------------------------------------------- #
def render_cover(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    draw.rectangle([0, 0, P.STAGE_W * C.SS, P.STAGE_H * C.SS], fill=P.Palette.surface_deep)
    # thin rules, no gradients
    for gy in (208, P.STAGE_H - 208):
        draw.rectangle([P.MARGIN_LEFT * C.SS, gy * C.SS, (P.STAGE_W - P.MARGIN_RIGHT) * C.SS, (gy + 1) * C.SS],
                       fill=P.Palette.forest_soft)
    x = P.MARGIN_LEFT
    C.eyebrow(draw, x, 300, page.act_title.upper() or "NGỮ VĂN 10", color=(214, 190, 158), size=24)
    y = 380
    f = T.display_font(132 * C.SS, weight=500)
    for line in T.wrap_text(draw, page.title, f, (P.STAGE_W - 2 * P.MARGIN_LEFT) * C.SS)[:3]:
        C.optical_baseline_draw(draw, (x * C.SS, y * C.SS), line, f, (250, 246, 238))
        y += T.line_height(f, 1.04)
    y += 44
    fb = T.font(T.BODY_LIGHT, 36 * C.SS)
    for item in page.body[:2]:
        for line in T.wrap_text(draw, item, fb, (P.STAGE_W - 2 * P.MARGIN_LEFT - 120) * C.SS):
            draw.text((x * C.SS, y * C.SS), line, font=fb, fill=(206, 197, 183))
            y += T.line_height(fb, 1.45)
    # bottom meta rail
    fm = T.font(T.BODY_MEDIUM, 24 * C.SS)
    meta = page.marks or "NĂM HỌC 2026 – 2027  ·  TỰ LUẬN 100%  ·  90 PHÚT"
    C.letterspaced(draw, (x * C.SS, (P.STAGE_H - 150) * C.SS), meta.upper(),
                   fm, (176, 164, 148), tracking=0.12 * fm.size)
    return C.finish(C.apply_paper(img))


def render_act(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    draw.rectangle([0, 0, P.STAGE_W * C.SS, P.STAGE_H * C.SS], fill=P.Palette.surface_deep)
    C.spine(draw, P.Palette.accent)
    # big act numeral, optically anchored
    num = page.marks or ""
    fnum = T.display_font(300 * C.SS, weight=430)
    if num:
        C.optical_baseline_draw(draw, (P.MARGIN_LEFT * C.SS, 300 * C.SS), num, fnum, (58, 92, 78))
    C.eyebrow(draw, P.MARGIN_LEFT, 700, page.act_title.upper(), color=P.Palette.accent, size=24)
    f = T.display_font(84 * C.SS, weight=500)
    y = 760
    for line in T.wrap_text(draw, page.title, f, (P.STAGE_W - P.MARGIN_LEFT - 300) * C.SS):
        C.optical_baseline_draw(draw, (P.MARGIN_LEFT * C.SS, y * C.SS), line, f, (250, 246, 238))
        y += T.line_height(f, 1.1)
    fm = T.font(T.BODY_MEDIUM, 24 * C.SS)
    C.letterspaced(draw, (P.MARGIN_LEFT * C.SS, (P.STAGE_H - 96) * C.SS), f"{page_no:03d} / {total:03d}",
                   fm, (150, 140, 126), tracking=0.1 * fm.size)
    return C.finish(C.apply_paper(img))


def render_question(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    _chrome(draw, page_no, "PHẦN I · ĐỌC HIỂU", total)
    marks = page.marks or "0,5 điểm"
    eyebrow = f"CÂU {page.number or page_no}  ·  {marks}"
    if page.level:
        eyebrow += f"  ·  MỨC {page.level.upper()}"
    y = _title_block(draw, page, 200, eyebrow)
    y = max(y + 10, 420)
    if page.quote:
        band_h = 92 + len(page.quote) * 58
        C.quote_band(img, draw, y - 30, y + band_h)
        fq = T.display_font(46 * C.SS, weight=460, italic=True)
        qy = y + 26
        for line in page.quote[:6]:
            C.optical_baseline_draw(draw, ((P.MARGIN_LEFT + 4) * C.SS, qy * C.SS), line, fq, P.Palette.fg)
            qy += 58
        y += band_h + 56
    _fit(_question_block, draw, page, y + 10)
    return C.finish(C.apply_paper(img))


def _answer_block(draw, page: Page, y: int, scale: float = 1.0) -> int:
    return _answer_ladder(draw, page, y, scale=scale)


def _question_block(draw, page: Page, y: int, scale: float = 1.0) -> int:
    y = _bullet_list(draw, page, y, body_size=int(P.px("text-body") * scale), scale=scale)
    if page.criteria:
        y += 8
        y = _criteria_table(draw, page, y, scale=scale)
    return y


def render_answer(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    _chrome(draw, page_no, "ĐÁP ÁN GỢI Ý", total)
    # accent rule under the eyebrow marks "this page answers something"
    y = _title_block(draw, page, 200, f"CÂU {page.number or ''} · HƯỚNG DẪN CHẤM".strip(" ·"),
                     display_size=P.px("text-h1") - 8)
    draw.rectangle([P.MARGIN_LEFT * C.SS, y * C.SS, (P.MARGIN_LEFT + 120) * C.SS, (y + 5) * C.SS],
                   fill=P.Palette.accent)
    y += 52
    end = _fit(_answer_block, draw, page, y)
    if page.criteria:
        # Only keep the marking table on this page when it fits cleanly;
        # otherwise the build emits a dedicated thang-điểm page for it.
        probe = _ProbeDraw(draw)
        bottom = _criteria_table(probe, page, end + 40, scale=0.9)
        if bottom <= _LIMIT_Y:
            C.hairline(draw, end + 14, color=P.Palette.border_soft)
            _criteria_table(draw, page, end + 40, scale=0.9)
    return C.finish(C.apply_paper(img))


def render_quote(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    _chrome(draw, page_no, "VĂN BẢN", total)
    lines = page.quote or [page.title]
    # Poem pages are the film's breathing room: pick the largest size at which
    # the stanza plus its attribution still sits inside the safe area.
    avail = _LIMIT_Y - 250
    size = 92
    while size > 34:
        f = T.display_font(size * C.SS, weight=440, italic=True)
        lh = T.line_height(f, 1.5)
        if len(lines) * lh + 165 <= avail:
            break
        size -= 2
    f = T.display_font(size * C.SS, weight=440, italic=True)
    lh = T.line_height(f, 1.5)
    block_h = len(lines) * lh
    y = max(215, 250 + (avail - block_h) // 2 - 40)
    x = P.MARGIN_LEFT
    for line in lines:
        C.optical_baseline_draw(draw, (x * C.SS, y * C.SS), line, f, P.Palette.fg)
        y += lh
    if page.attribution:
        y += 26
        C.vertical_rule(draw, x, y - 6, y + 44, color=P.Palette.accent, width=3)
        fa = T.font(T.BODY_MEDIUM, 24 * C.SS)
        C.letterspaced(draw, ((x + 30) * C.SS, (y + 8) * C.SS), page.attribution.upper(), fa,
                       P.Palette.muted, tracking=0.14 * fa.size)
        y += 76
    if page.body:
        y += 10
        C.paragraph(draw, page.body[0], x, y, T.font(T.BODY_LIGHT, 30 * C.SS), P.Palette.muted,
                    (P.STAGE_W - x - P.MARGIN_RIGHT) * C.SS)
    return C.finish(C.apply_paper(img))


def _prose_block(draw, page: Page, y: int, scale: float = 1.0) -> int:
    """Lectures read as prose paragraphs, not bullets: the argument matters."""
    base = int(33 * scale)
    f = T.font(T.BODY_LIGHT, base * C.SS)
    lh = T.line_height(f, 1.52)
    x = P.MARGIN_LEFT
    max_w = P.MEASURE * C.SS
    for i, para in enumerate(page.paras[:4]):
        # First paragraph is the lede: slightly larger, darker.
        if i == 0:
            ff = T.font(T.BODY, base * C.SS + 2 * C.SS)
            fill = P.Palette.fg
            llh = T.line_height(ff, 1.5)
        else:
            ff, fill, llh = f, P.Palette.fg2, lh
        for line in T.wrap_text(draw, para, ff, max_w):
            draw.text((x * C.SS, y * C.SS), line, font=ff, fill=fill)
            y += llh
        y += int(20 * scale)
    return y


def render_lecture(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    _chrome(draw, page_no, page.act_short or "BÀI GIẢNG", total)
    label = page.level or page.act_short
    y = _title_block(draw, page, 190, label.upper() if label else None, display_size=P.px("text-h1") - 10)
    y = max(y, 320)
    if page.paras:
        _fit(_prose_block, draw, page, y)
    else:
        y = _fit(_bullet_list, draw, page, y)
    if page.criteria:
        y += 10
        _criteria_table(draw, page, y)
    if page.quote:
        band_h = 80 + len(page.quote) * 52
        C.quote_band(img, draw, y + 8, y + band_h + 8)
        fq = T.display_font(40 * C.SS, weight=460, italic=True)
        qy = y + 40
        for line in page.quote[:7]:
            C.optical_baseline_draw(draw, ((P.MARGIN_LEFT + 4) * C.SS, qy * C.SS), line, fq, P.Palette.fg)
            qy += 52
    return C.finish(C.apply_paper(img))


def render_criteria(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    _chrome(draw, page_no, "THANG ĐIỂM", total)
    y = _title_block(draw, page, 190, "HƯỚNG DẪN CHẤM · BIỂU ĐIỂM")
    y += 20
    _criteria_table(draw, page, y)
    return C.finish(C.apply_paper(img))


def render_note(page: Page, page_no: int, total: int) -> Image.Image:
    """A margin note: one idea, lots of whitespace, a single rule."""
    img, draw = C.new_frame()
    _chrome(draw, page_no, "GHI CHÚ", total)
    f = T.display_font(66 * C.SS, weight=470)
    y = 300
    for line in T.wrap_text(draw, page.title, f, (P.STAGE_W - 2 * P.MARGIN_LEFT - 100) * C.SS)[:3]:
        C.optical_baseline_draw(draw, (P.MARGIN_LEFT * C.SS, y * C.SS), line, f, P.Palette.fg)
        y += T.line_height(f, 1.2)
    C.chalk_line(draw, P.MARGIN_LEFT, y + 24, P.MARGIN_LEFT + 160, y + 24, color=P.Palette.accent)
    y += 78
    _fit(_bullet_list, draw, page, y, body_size=32)
    return C.finish(C.apply_paper(img))


def render_end(page: Page, page_no: int, total: int) -> Image.Image:
    img, draw = C.new_frame()
    draw.rectangle([0, 0, P.STAGE_W * C.SS, P.STAGE_H * C.SS], fill=P.Palette.surface_deep)
    C.spine(draw, P.Palette.accent)
    f = T.display_font(96 * C.SS, weight=480)
    y = 420
    for line in T.wrap_text(draw, page.title, f, (P.STAGE_W - 2 * P.MARGIN_LEFT) * C.SS):
        C.optical_baseline_draw(draw, (P.MARGIN_LEFT * C.SS, y * C.SS), line, f, (250, 246, 238))
        y += T.line_height(f, 1.1)
    C.chalk_line(draw, P.MARGIN_LEFT, y + 26, P.MARGIN_LEFT + 200, y + 26, color=P.Palette.accent)
    y += 86
    fb = T.font(T.BODY_LIGHT, 32 * C.SS)
    for item in page.body[:3]:
        for line in T.wrap_text(draw, item, fb, (P.STAGE_W - 2 * P.MARGIN_LEFT - 80) * C.SS):
            draw.text((P.MARGIN_LEFT * C.SS, y * C.SS), line, font=fb, fill=(206, 197, 183))
            y += T.line_height(fb, 1.5)
    fm = T.font(T.BODY_MEDIUM, 24 * C.SS)
    C.letterspaced(draw, (P.MARGIN_LEFT * C.SS, (P.STAGE_H - 110) * C.SS),
                   "HẾT  ·  CHÚC EM ÔN TẬP TỐT", fm, (150, 140, 126), tracking=0.14 * fm.size)
    return C.finish(C.apply_paper(img))


RENDERERS = {
    "cover": render_cover,
    "act": render_act,
    "question": render_question,
    "answer": render_answer,
    "quote": render_quote,
    "lecture": render_lecture,
    "criteria": render_criteria,
    "note": render_note,
    "end": render_end,
}


def render_page(page: Page, page_no: int, total: int) -> Image.Image:
    fn = RENDERERS.get(page.kind)
    if fn is None:
        raise KeyError(f"unknown page kind {page.kind!r} (page {page_no})")
    return fn(page, page_no, total)

"""Reusable slide furniture: canvas, chrome, kickers, cards, timers."""
from __future__ import annotations

from PIL import Image, ImageDraw

from . import theme as t
from .craft import draw_paragraph, hairline, rounded_card, sans, serif, tracked_text, wrap


# ----------------------------------------------------------------- canvas


def canvas(bg: str = t.INK) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    im = Image.new("RGB", (t.W, t.H), bg)
    return im, ImageDraw.Draw(im)


def chrome(
    im: Image.Image,
    d: ImageDraw.ImageDraw,
    *,
    kicker: str,
    section: str,
    page: str | None = None,
    dark: bool = True,
    accent: str = t.ACCENT,
):
    """Top rule, kicker, section label and footer — the editorial frame."""
    fg = t.TEXT_MUTED if dark else t.INK_MUTED
    tracked_text(
        d,
        (t.MARGIN_X, 62),
        kicker.upper(),
        sans(t.SCALE.kicker, "semi"),
        accent,
        tracking=1.9,
    )
    tracked_text(
        d,
        (t.W - t.MARGIN_X, 62),
        section.upper(),
        sans(t.SCALE.kicker - 2, "semi"),
        fg,
        tracking=1.7,
        anchor="ra",
    )
    hairline(im, (t.MARGIN_X, 98, t.W - t.MARGIN_X, 98), "#3A444C" if dark else "#C8BFA8", width=1)
    hairline(im, (t.MARGIN_X, t.H - 58, t.W - t.MARGIN_X, t.H - 58),
             "#2B343B" if dark else "#D5CCB6", width=1)
    d = ImageDraw.Draw(im)
    d.text(
        (t.MARGIN_X, t.H - 46),
        "Ngữ văn 10 · Cuối HKI 2026–2027",
        font=sans(t.SCALE.caption - 2),
        fill=fg,
    )
    if page:
        d.text((t.W - t.MARGIN_X, t.H - 46), page, font=sans(t.SCALE.caption - 2), fill=fg, anchor="ra")


# ----------------------------------------------------------------- pieces


def eyebrow_card(im, d, box, *, label, fill=t.INK_2, outline="#2C363E"):
    rounded_card(im, box, fill=fill, outline=outline, radius=20)
    d = ImageDraw.Draw(im)
    tracked_text(d, (box[0] + 28, box[1] + 22), label.upper(), sans(20, "semi"), t.ACCENT, tracking=1.6)
    return d


def pill(d: ImageDraw.ImageDraw, xy, text, *, fill=t.ACCENT, fg=t.INK, size=22, pad_x=20, pad_y=9):
    fnt = sans(size, "semi")
    w = d.textlength(text, font=fnt)
    x, y = xy
    d.rounded_rectangle(
        (x, y, x + w + 2 * pad_x, y + size + 2 * pad_y),
        radius=(size + 2 * pad_y) // 2,
        fill=fill,
    )
    d.text((x + pad_x, y + pad_y - 1), text, font=fnt, fill=fg)
    return x + w + 2 * pad_x


def big_number(im, d, xy, number: str, *, fill=t.ACCENT, size=232):
    fnt = sans(size, "black")
    d.text(xy, number, font=fnt, fill=fill)
    return d.textlength(number, font=fnt)


def quote_block(im, d, box, lines, *, title=None, note=None, body_font=None, leading=1.5):
    """A paper panel holding primary source text (poem stanzas, excerpts)."""
    rounded_card(im, box, fill=t.PAPER, radius=22)
    d = ImageDraw.Draw(im)
    x = box[0] + 46
    y = box[1] + 36
    if title:
        d.text((x, y), title, font=sans(25, "semi"), fill=t.ACCENT_SOFT)
        y += 44
    fnt = body_font or serif(34)
    for line in lines:
        d.text((x, y), line, font=fnt, fill=t.INK_TEXT)
        y += int(fnt.size * leading)
    if note:
        d.text((x, box[3] - 40), note, font=sans(20), fill=t.INK_MUTED)
    return y


def stat(im, d, xy, value, label, *, value_size=64, label_size=24, color=t.ACCENT):
    x, y = xy
    d.text((x, y), value, font=sans(value_size, "black"), fill=color)
    d.text((x, y + value_size + 8), label.upper(), font=sans(label_size, "semi"), fill=t.TEXT_MUTED)


def bullet_list(im, d, xy, items, *, width, size=None, fill=t.TEXT, gap=20,
                number=False, accent=t.ACCENT, leading=1.42):
    x, y = xy
    fnt = sans(size or t.SCALE.body)
    for i, item in enumerate(items, 1):
        if number:
            d.text((x, y), f"{i:02d}", font=sans(int(fnt.size * 0.8), "black"), fill=accent)
            tx = x + 64
        else:
            d.text((x, y + 4), "—", font=fnt, fill=accent)
            tx = x + 42
        y = draw_paragraph(d, item, (tx, y), fnt, fill, width - (tx - x), leading=leading)
        y += gap
    return y


def table(im, d, box, headers, rows, *, col_widths, header_fill=t.INK_3, row_fill=t.INK_2,
          text_fill=t.TEXT, size=26, header_size=22, row_h=None, zebra=True):
    x1, y1, x2, y2 = box
    cx = x1
    head_h = 58
    d.rectangle((x1, y1, x2, y1 + head_h), fill=header_fill)
    for header, w in zip(headers, col_widths):
        tracked_text(d, (cx + 20, y1 + 18), header.upper(), sans(header_size, "semi"),
                     t.ACCENT, tracking=1.2)
        cx += w
    y = y1 + head_h
    for r, row in enumerate(rows):
        h = row_h or 66
        if zebra and r % 2 == 1:
            d.rectangle((x1, y, x2, y + h), fill=row_fill)
        cx = x1
        for cell, w in zip(row, col_widths):
            d.text((cx + 20, y + (h - size) // 2 - 4), str(cell), font=sans(size, "semi" if cx == x1 else "regular"),
                   fill=text_fill)
            cx += w
        hairline(im, (x1, y + h, x2, y + h), "#2F3941", width=1)
        d = ImageDraw.Draw(im)
        y += h
    return y


# ----------------------------------------------------------------- reader card


def reader_card(im, d, box, *lines, title=None, kicker=None):
    """Paper panel used for every question: big, calm, highly legible."""
    rounded_card(im, box, fill=t.PAPER, radius=24, shadow=True)
    d = ImageDraw.Draw(im)
    x, y = box[0] + 54, box[1] + 44
    if kicker:
        tracked_text(d, (x, y), kicker.upper(), sans(21, "semi"), t.ACCENT_SOFT, tracking=1.4)
        y += 42
    if title:
        d.text((x, y), title, font=sans(38, "bold"), fill=t.INK_TEXT)
        y += 62
    fnt = serif(37)
    for line in lines:
        for wrapped in wrap(d, line, fnt, box[2] - x - 56):
            d.text((x, y), wrapped, font=fnt, fill=t.INK_TEXT)
            y += int(fnt.size * 1.48)
        y += 8
    return y


def two_column_kpi(im, d, box, left_title, left_items, right_title, right_items,
                   *, left_accent=t.ACCENT, right_accent=t.TEAL, size=30):
    x1, y1, x2, y2 = box
    mid = (x1 + x2) // 2
    d.text((x1, y1), left_title.upper(), font=sans(24, "semi"), fill=left_accent)
    d.text((mid + 40, y1), right_title.upper(), font=sans(24, "semi"), fill=right_accent)
    hairline(im, (mid, y1 + 4, mid, y2), "#2E383F", width=1)
    d = ImageDraw.Draw(im)
    bullet_list(im, d, (x1, y1 + 56), left_items, width=mid - x1 - 48, size=size, accent=left_accent)
    bullet_list(im, d, (mid + 40, y1 + 56), right_items, width=x2 - mid - 40, size=size, accent=right_accent)

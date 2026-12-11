"""Slide renderer — editorial paper system, 1920x1080.

Design contract (see theme.py for the source references):
  1. One dominant entry point per slide: the serif title. Everything else is
     demoted by >= 2x scale, so the eye always lands in the same place.
  2. Hierarchy is built from contrast of scale + weight + spacing, not from a
     list of similar sizes (craft/typography-hierarchy.md).
  3. A single accent colour carries hierarchy signals only: kicker, rule,
     progress. Quoted verse is the one place where colour is content (deep blue).
  4. Motion: the only animation is a 300 ms ease-out entry on the section
     dividers, rendered as a few keyframes — no scale(0), no spinning.
"""
from __future__ import annotations

import math
import os
import re

from PIL import Image, ImageDraw, ImageFilter, ImageFont

from theme import (
    ACCENT, ACCENT_SOFT, CARD, CONTENT_BOTTOM, CONTENT_TOP, DEEP, FONT_SEARCH,
    FOOTER_Y, HEIGHT, INK, INK_SOFT, LINE_HEIGHT, MARGIN_X, MARGIN_TOP, MUTED,
    PAPER, PAPER_DEEP, PROGRESS_H, QUOTE_LEADING, RULE, T_BODY, T_BODY_SMALL,
    T_COVER, T_DIVIDER, T_FOOT, T_LABEL, T_QUOTE, T_TITLE, T_TITLE_SMALL, WIDTH,
)

_FONT_CACHE: dict[tuple[str, int], ImageFont.FreeTypeFont] = {}
_RESOLVED: dict[str, str] = {}


def font(kind: str, size: int) -> ImageFont.FreeTypeFont:
    key = (kind, size)
    if key in _FONT_CACHE:
        return _FONT_CACHE[key]
    path = _RESOLVED.get(kind)
    if path is None:
        for candidate in FONT_SEARCH.get(kind, []):
            if os.path.exists(candidate):
                path = candidate
                break
        if path is None:  # last resort: first font we can find at all
            for group in FONT_SEARCH.values():
                for candidate in group:
                    if os.path.exists(candidate):
                        path = candidate
                        break
                if path:
                    break
        _RESOLVED[kind] = path or ""
    if path:
        f = ImageFont.truetype(path, size)
    else:  # pragma: no cover - only on a machine with no fonts at all
        f = ImageFont.load_default()
    _FONT_CACHE[key] = f
    return f


def resolved_fonts() -> dict[str, str]:
    for kind in FONT_SEARCH:
        font(kind, 12)
    return dict(_RESOLVED)


# --------------------------------------------------------------- helpers ----

def _tracked_width(draw, text, f, tracking):
    if not text:
        return 0
    return draw.textlength(text, font=f) + tracking * (len(text) - 1)


def draw_tracked(draw, xy, text, f, fill, tracking=2):
    """Letter-spaced text (labels read as ceremonial, per typography.md)."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking


def wrap_runs(draw, runs, max_width):
    """Wrap a list of (text, style) runs into lines of tokens.

    Returns list of lines; each line is a list of (word, style).
    """
    tokens = []
    for text, style in runs:
        for part in re.split(r"(\s+)", text):
            if not part:
                continue
            if part.isspace():
                tokens.append((" ", style, True))
            else:
                tokens.append((part + " ", style, False))

    lines, current, width = [], [], 0.0
    for tok, style, space in tokens:
        f = font(style, _current_size[0])
        w = draw.textlength(tok, font=f)
        if not space and current and width + w > max_width:
            lines.append(current)
            current, width = [], 0.0
            tok = tok.lstrip()
            w = draw.textlength(tok, font=f)
        if space and not current:
            continue
        current.append((tok, style))
        width += w
    if current:
        lines.append(current)
    return lines


_current_size = [T_BODY]


def parse_runs(text):
    """Split `**bold**` markup into (text, style) runs."""
    runs, pos = [], 0
    for m in re.finditer(r"\*\*(.+?)\*\*", text):
        if m.start() > pos:
            runs.append((text[pos:m.start()], "sans"))
        runs.append((m.group(1), "sans-bold"))
        pos = m.end()
    if pos < len(text):
        runs.append((text[pos:], "sans"))
    return runs or [(text, "sans")]


def draw_runs_line(draw, x, y, line, fill, base_fill=None, size=T_BODY):
    dark = base_fill or INK
    for tok, style in line:
        f = font(style, size)
        draw.text((x, y), tok, font=f, fill=dark if style == "sans-bold" else fill)
        x += draw.textlength(tok, font=f)


# ------------------------------------------------------------- background ---

def _paper_background(seed=0):
    """Warm paper with a barely-there gradient and a soft vignette."""
    top = PAPER
    bottom = PAPER_DEEP
    grad = Image.new("RGB", (1, HEIGHT))
    gd = ImageDraw.Draw(grad)
    for y in range(HEIGHT):
        t = y / (HEIGHT - 1)
        t = t ** 1.06
        gd.point((0, y), fill=tuple(
            int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)
        ))
    img = grad.resize((WIDTH, HEIGHT))

    # Vignette: radial darkening at the corners, ~4% — keeps the slide calm.
    vignette = Image.new("L", (WIDTH // 4, HEIGHT // 4), 0)
    vd = ImageDraw.Draw(vignette)
    vd.ellipse([-WIDTH // 12, -HEIGHT // 10, WIDTH // 4 + WIDTH // 12, HEIGHT // 4 + HEIGHT // 10], fill=255)
    vignette = vignette.resize((WIDTH, HEIGHT)).filter(ImageFilter.GaussianBlur(120))
    shade = Image.new("RGB", (WIDTH, HEIGHT), (233, 226, 211))
    img = Image.composite(img, shade, vignette)
    return img


_BG: Image.Image | None = None


def background():
    global _BG
    if _BG is None:
        _BG = _paper_background()
    return _BG.copy()


def _footer(draw, index, total, left, right):
    f = font("sans", T_FOOT)
    draw.text((MARGIN_X, FOOTER_Y), left, font=f, fill=MUTED)
    rw = draw.textlength(right, font=f)
    draw.text((WIDTH - MARGIN_X - rw, FOOTER_Y), right, font=f, fill=MUTED)
    # hairline above footer
    draw.line([(MARGIN_X, FOOTER_Y - 26), (WIDTH - MARGIN_X, FOOTER_Y - 26)], fill=RULE, width=1)
    # progress: a quiet, continuous signal of where we are in a 2 hour film
    track_y = HEIGHT - PROGRESS_H
    draw.rectangle([0, track_y, WIDTH, HEIGHT], fill=(228, 220, 205))  # track
    if total:
        done = int(WIDTH * min(1.0, index / total))
        draw.rectangle([0, track_y, done, HEIGHT], fill=ACCENT)


def _chip(draw, x, y, text, fg=INK_SOFT, bg=CARD, border=RULE):
    f = font("sans", T_LABEL)
    w = draw.textlength(text, font=f) + 34
    h = 46
    draw.rounded_rectangle([x, y, x + w, y + h], radius=23, fill=bg, outline=border, width=1)
    draw.text((x + 17, y + 11), text, font=f, fill=fg)
    return w + 12


# ------------------------------------------------------------------ cover ---

def render_cover(title, subtitle, meta_lines, out_path):
    img = background()
    d = ImageDraw.Draw(img)
    # Oversized ghost numeral: editorial device, establishes the "10" of lớp 10.
    ghost = font("serif-bold", 460)
    gb = d.textbbox((0, 0), "10", font=ghost)
    gw, gh = gb[2] - gb[0], gb[3] - gb[1]
    d.text((WIDTH - MARGIN_X - gw, HEIGHT - 150 - gh), "10", font=ghost, fill=(237, 229, 213))

    d.rectangle([MARGIN_X, 150, MARGIN_X + 108, 156], fill=ACCENT)
    d.text((MARGIN_X, 196), "NGỮ VĂN 10 · KIỂM TRA CUỐI HỌC KÌ I", font=font("sans", 26), fill=ACCENT)
    d.text((MARGIN_X, 238), "NĂM HỌC 2026 – 2027", font=font("sans", 26), fill=MUTED)

    size = T_COVER
    while size > 60:
        lines = _wrap_plain(d, title, font("serif-bold", size), WIDTH - 2 * MARGIN_X - 120)
        if len(lines) <= 3:
            break
        size -= 6
    y = 320
    for line in lines:
        d.text((MARGIN_X, y), line, font=font("serif-bold", size), fill=INK)
        y += int(size * 1.12)
    y += 18
    d.line([(MARGIN_X, y), (MARGIN_X + 220, y)], fill=ACCENT, width=4)
    y += 46
    for line in _wrap_plain(d, subtitle, font("sans", 34), WIDTH - 2 * MARGIN_X - 160):
        d.text((MARGIN_X, y), line, font=font("sans", 34), fill=INK_SOFT)
        y += 48
    y += 26
    x = MARGIN_X
    for m in meta_lines:
        x += _chip(d, x, y, m, fg=INK_SOFT)
    d.text((MARGIN_X, HEIGHT - 108), "Biên soạn theo ma trận & bản đặc tả của nhà trường",
           font=font("sans-italic", 24), fill=MUTED)
    img.save(out_path, quality=95)


def _wrap_plain(draw, text, f, max_width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=f) <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


# --------------------------------------------------------------- divider ---

def render_divider(number, title, kicker, out_path):
    img = background()
    d = ImageDraw.Draw(img)
    ghost = font("serif-bold", 400)
    gb = d.textbbox((0, 0), number, font=ghost)
    gw, gh = gb[2] - gb[0], gb[3] - gb[1]
    d.text((WIDTH - MARGIN_X - gw, HEIGHT - 210 - gh), number, font=ghost, fill=(236, 228, 212))
    d.rectangle([MARGIN_X, 300, MARGIN_X + 6, 760], fill=ACCENT)
    d.text((MARGIN_X + 60, 300), kicker.upper(), font=font("sans", 26), fill=ACCENT)
    size = T_DIVIDER
    for _ in range(40):
        lines = _wrap_plain(d, title, font("serif-bold", size), WIDTH - MARGIN_X - 260)
        if len(lines) <= 3:
            break
        size -= 6
    y = 356
    for line in lines:
        d.text((MARGIN_X + 60, y), line, font=font("serif-bold", size), fill=INK)
        y += int(size * 1.1)
    d.text((MARGIN_X + 60, HEIGHT - 150), f"Phần {number}", font=font("sans", 24), fill=MUTED)
    img.save(out_path, quality=95)


# ------------------------------------------------------------------ slide ---

def render_slide(slide, out_path, *, section_label, index, total, counter):
    img = background()
    d = ImageDraw.Draw(img)
    slide = {
        "kicker": getattr(slide, "kicker", ""),
        "title": getattr(slide, "title", ""),
        "chips": getattr(slide, "chips", []),
        "bullets": getattr(slide, "bullets", []),
        "quote": getattr(slide, "quote", []),
        "quote_meta": getattr(slide, "quote_meta", ""),
        "kind": getattr(slide, "kind", "content"),
    }

    kicker = (slide.get("kicker") or section_label or "").upper()
    if kicker:
        draw_tracked(d, (MARGIN_X, MARGIN_TOP - 6), kicker, font("sans-bold", T_LABEL), ACCENT, tracking=2.4)
    if counter:
        f = font("sans", T_LABEL)
        cw = d.textlength(counter, font=f)
        d.text((WIDTH - MARGIN_X - cw, MARGIN_TOP - 4), counter, font=f, fill=MUTED)

    title = slide.get("title") or ""
    size = T_TITLE if len(title) < 46 else T_TITLE_SMALL
    title_font = font("serif-bold", size)
    title_lines = _wrap_plain(d, title, title_font, WIDTH - 2 * MARGIN_X) if title else []
    if len(title_lines) > 2:
        size = T_TITLE_SMALL - 4
        title_font = font("serif-bold", size)
        title_lines = _wrap_plain(d, title, title_font, WIDTH - 2 * MARGIN_X)

    y = MARGIN_TOP + 58
    for line in title_lines:
        d.text((MARGIN_X, y), line, font=title_font, fill=INK)
        y += int(size * 1.16)

    chips = slide.get("chips") or []
    if chips:
        y += 12
        x = MARGIN_X
        for chip in chips:
            x += _chip(d, x, y, chip)
        y += 58

    y += 16
    d.line([(MARGIN_X, y), (MARGIN_X + 84, y)], fill=ACCENT, width=5)
    d.line([(MARGIN_X + 84, y + 2), (WIDTH - MARGIN_X, y + 2)], fill=RULE, width=1)
    body_top = y + 54

    bullets = slide.get("bullets") or []
    quote = slide.get("quote") or []
    kind = slide.get("kind") or ("verse" if quote and not bullets else "content")

    if kind == "verse":
        _draw_verse(d, quote, body_top, slide.get("quote_meta") or "")
    else:
        body_w = WIDTH - 2 * MARGIN_X
        if quote:
            body_w = int((WIDTH - 2 * MARGIN_X) * 0.56)
        _draw_bullets(d, bullets, MARGIN_X, body_top, body_w)
        if quote:
            _draw_quote_card(d, quote, body_w + MARGIN_X + 60, body_top - 10,
                             WIDTH - (body_w + MARGIN_X + 60) - MARGIN_X,
                             CONTENT_BOTTOM - body_top + 10)

    _footer(d, index, total,
            "Ngữ văn 10 · Ôn tập cuối học kì I · 2026–2027",
            section_label or "")
    img.save(out_path, quality=95)
    return img


def _draw_bullets(d, bullets, x, top, width):
    if not bullets:
        return
    size = T_BODY
    while size >= 25:
        layout = []
        for b in bullets:
            runs = parse_runs(b)
            lines = _wrap_runs_fixed(d, runs, width - 44, size)
            layout.append(lines)
        total_h = sum(len(l) * int(size * LINE_HEIGHT) + 22 for l in layout)
        if top + total_h <= CONTENT_BOTTOM:
            break
        size -= 2

    lh = int(size * LINE_HEIGHT)
    block_h = sum(len(l) * lh + 22 for l in layout)
    available = CONTENT_BOTTOM - top
    if block_h < available * 0.72:  # short slide: add air, do not leave a void
        extra = min(72, (available - block_h) / max(1, len(layout) + 1))
        lh += int(extra * 0.42)
        top += int(min(92, (available - block_h) * 0.28))
    y = top
    for lines in layout:
        d.rectangle([x, y + 9, x + 13, y + 9 + 13], fill=ACCENT)
        ty = y
        for line in lines:
            cx = x + 44
            for tok, style in line:
                f = font(style, size)
                d.text((cx, ty), tok, font=f, fill=INK if style == "sans-bold" else INK_SOFT)
                cx += d.textlength(tok, font=f)
            ty += lh
        y = ty + 22


def _wrap_runs_fixed(draw, runs, max_width, size):
    tokens = []
    for text, style in runs:
        for part in re.split(r"(\s+)", text):
            if not part:
                continue
            tokens.append((" " if part.isspace() else part + " ", style))
    lines, cur, w = [], [], 0.0
    for tok, style in tokens:
        f = font(style, size)
        tw = draw.textlength(tok, font=f)
        if tok != " " and cur and w + tw > max_width:
            lines.append(cur)
            cur, w = [], 0.0
            tok = tok.lstrip()
            tw = draw.textlength(tok, font=f)
        if tok == " " and not cur:
            continue
        cur.append((tok, style))
        w += tw
    if cur:
        lines.append(cur)
    return lines or [[("", "sans")]]


def _draw_quote_card(d, lines, x, top, width, height):
    if not lines:
        return
    size = T_QUOTE
    while size >= 24:
        wrapped = []
        for line in lines:
            wrapped.extend(_wrap_plain(d, line, font("serif-italic", size), width - 76))
        lh = int(size * QUOTE_LEADING)
        if len(wrapped) * lh + 60 <= height:
            break
        size -= 2
    lh = int(size * QUOTE_LEADING)
    used = len(wrapped) * lh + 64
    card_h = min(height, max(used, 160))
    d.rounded_rectangle([x, top, x + width, top + card_h], radius=18, fill=CARD, outline=RULE, width=1)
    d.rectangle([x, top + 18, x + 6, top + card_h - 18], fill=DEEP)
    y = top + 32
    for line in wrapped:
        _current_size[0] = size
        d.text((x + 34, y), line, font=font("serif-italic", size), fill=DEEP)
        y += lh


def _draw_verse(d, lines, top, meta):
    if not lines:
        return
    width = int(WIDTH * 0.62)
    x = (WIDTH - width) // 2
    size = 44
    while size >= 26:
        wrapped = []
        for line in lines:
            wrapped.extend(_wrap_plain(d, line, font("serif-italic", size), width - 120))
        lh = int(size * 1.55)
        if len(wrapped) * lh + 150 <= CONTENT_BOTTOM - top:
            break
        size -= 2
    lh = int(size * 1.55)
    card_h = len(wrapped) * lh + 96
    top += max(0, min(40, (CONTENT_BOTTOM - top - card_h - 70) * 0.25))
    d.rounded_rectangle([x, top, x + width, top + card_h], radius=20, fill=CARD, outline=RULE, width=1)
    d.rectangle([x, top + 22, x + 6, top + card_h - 22], fill=ACCENT)
    y = top + 52
    for line in wrapped:
        lw = d.textlength(line, font=font("serif-italic", size))
        d.text(((WIDTH - lw) / 2, y), line, font=font("serif-italic", size), fill=DEEP)
        y += lh
    if meta:
        f = font("sans", 24)
        mw = d.textlength(meta, font=f)
        d.text(((WIDTH - mw) / 2, top + card_h + 22), meta, font=f, fill=MUTED)


def render_pause(title, lines, seconds, meta, out_path):
    """A held frame for the timed practice block (silence is the content).

    Layout is size-adaptive: the clock is the dominant entry point, so it
    shrinks only as far as needed to keep the instruction list inside the frame.
    """
    img = background()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGIN_X, 132, MARGIN_X + 108, 138], fill=ACCENT)
    draw_tracked(d, (MARGIN_X, 172), "LÀM BÀI TẠI CHỖ", font("sans-bold", T_LABEL), ACCENT, tracking=2.4)

    mins, secs = divmod(int(seconds), 60)
    clock = f"{mins}:{secs:02d}" if mins >= 60 else f"{mins:02d}:{secs:02d}"

    bottom_limit = HEIGHT - 210
    clock_size = 260
    title_size = 48
    body_size = 28
    for _ in range(40):
        clock_h = int(clock_size * 1.02)
        y = 200 + clock_h + 34
        title_lines = _wrap_plain(d, title, font("serif-bold", title_size), WIDTH - 2 * MARGIN_X - 100)
        y += len(title_lines) * int(title_size * 1.12) + 26
        body_h = len(lines[:4]) * int(body_size * 1.5)
        if y + body_h <= bottom_limit:
            break
        clock_size -= 12
        title_size = max(38, title_size - 2)
        body_size = max(24, body_size - 1)

    d.text((MARGIN_X, 190), clock, font=font("serif-bold", clock_size), fill=INK)
    y = 200 + clock_h + 34
    for line in title_lines:
        d.text((MARGIN_X, y), line, font=font("serif-bold", title_size), fill=INK)
        y += int(title_size * 1.12)
    y += 26
    for line in lines[:4]:
        d.text((MARGIN_X, y), "·  " + line, font=font("sans", body_size), fill=INK_SOFT)
        y += int(body_size * 1.5)

    d.line([(MARGIN_X, HEIGHT - 176), (WIDTH - MARGIN_X, HEIGHT - 176)], fill=RULE, width=1)
    if meta:
        meta_font = font("sans-italic", 22)
        for ml in _wrap_plain(d, meta, meta_font, WIDTH - 2 * MARGIN_X - 340)[:2]:
            d.text((MARGIN_X, HEIGHT - 152), ml, font=meta_font, fill=MUTED)
            break
    f = font("sans", 21)
    label = "Đồng hồ của em đang chạy"
    d.text((WIDTH - MARGIN_X - d.textlength(label, font=f), HEIGHT - 150), label, font=f, fill=MUTED)
    img.save(out_path, quality=95)


def render_outro(title, lines, out_path):
    img = background()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGIN_X, 210, MARGIN_X + 108, 216], fill=ACCENT)
    d.text((MARGIN_X, 250), "KẾT", font=font("sans-bold", 24), fill=ACCENT)
    y = 320
    for line in _wrap_plain(d, title, font("serif-bold", 84), WIDTH - 2 * MARGIN_X):
        d.text((MARGIN_X, y), line, font=font("serif-bold", 84), fill=INK)
        y += 100
    y += 30
    for line in lines:
        d.text((MARGIN_X, y), line, font=font("sans", 34), fill=INK_SOFT)
        y += 56
    d.text((MARGIN_X, HEIGHT - 130), "Ngữ văn 10 · Ôn tập cuối học kì I · 2026–2027",
           font=font("sans", 24), fill=MUTED)
    img.save(out_path, quality=95)

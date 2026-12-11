"""Slide renderers. Each returns a PIL RGB image; text is composed from layout
blocks so the timeline module can compute per-slide durations from word counts."""
from PIL import Image, ImageDraw

from .tokens import (W, H, CREAM, CREAM_DIM, MUTED, GOLD, GOLD_SOFT, SAGE, AMBER,
                     TERRA, BLUE, INK_0, INK_1, font, TAG_COLORS)
from . import layout as L

X0, X1 = 120, 1800
TEXT_W = X1 - X0


# ------------------------------------------------------------------ helpers
def _base(meta, progress, kind="content"):
    img = L.background(kind)
    L.chrome(img, meta, progress)
    return img


CARD_BG = (16, 27, 44)     # panel colour the cards sit on


def tint(alpha, color=(255, 255, 255), base=CARD_BG):
    """Composite `color` over `base` at `alpha` — the canvas is RGB, so Pillow
    would otherwise turn a translucent fill into an opaque one."""
    a = alpha / 255.0
    return tuple(int(round(base[i] + (color[i] - base[i]) * a)) for i in range(3))


def _pill_row(img, items, y, x=120, gap=14):
    cx = x
    for text, color in items:
        tw = font("sans-medium", 22).getlength(text)
        img_d = ImageDraw.Draw(img)
        img_d.rounded_rectangle([cx, y, cx + tw + 34, y + 44], radius=22,
                                fill=(color[0], color[1], color[2]),
                                outline=None)
        img_d.text((cx + 17, y + 10), text, font=font("sans-medium", 22), fill=(10, 16, 26))
        cx += tw + 34 + gap
    return img


# ------------------------------------------------------------------ slides
def title(meta, beats, progress):
    img = _base(meta, progress, "cover")
    art = L.still("cover.jpg", (W, H)).convert("RGBA")
    art.putalpha(110)
    img.paste(art, (0, 0), art)
    shade = Image.new("RGBA", (W, H), (9, 15, 26, 120))
    img = Image.alpha_composite(img.convert("RGBA"), shade)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "Kỳ thi cuối học kì I"))
    d.text((120, 210), meta["title"], font=font("display-bold", 102), fill=CREAM)
    d.line([(124, 372), (420, 372)], fill=GOLD, width=6)
    L.text_block(d, meta["subtitle"], (124, 420), 42, GOLD_SOFT, max_w=1500)
    y = 700
    _pill_row(img, [("Phần I · Đọc hiểu (6,0)", SAGE), ("Phần II · Viết (4,0)", TERRA),
                    ("Thời gian: 90 phút", GOLD)], y)
    L.text_block(d, meta.get("meta_line", ""), (124, H - 190), 27, MUTED, max_w=1400)
    return img


def section(meta, beats, progress):
    img = _base(meta, progress, "cover")
    d = ImageDraw.Draw(img)
    big = meta.get("section_no", "I")
    nsize = 620
    nw = L.numeral_width(big, nsize)
    # keep the numeral inside the frame even for wide numbers (VIII, XVII)
    if nw > W * 0.34:
        nsize = int(nsize * W * 0.34 / nw)
        nw = L.numeral_width(big, nsize)
    img = L.big_numeral(img, big, (W - 130 - nw, 150), nsize, (205, 220, 240), 15)
    d = ImageDraw.Draw(img)
    d.rectangle([120, 232, 126, 232 + 96], fill=GOLD)
    d.text((156, 236), meta.get("kicker", "PHẦN").upper(),
           font=font("sans-semibold", 26), fill=GOLD)
    y = 372
    d.text((120, y), meta["title"], font=font("display-bold", 84), fill=CREAM)
    y += 150
    L.text_block(d, meta.get("subtitle", ""), (124, y), 40, GOLD_SOFT, max_w=1180)
    y += 150
    if meta.get("body"):
        L.text_block(d, meta["body"], (124, y), 31, CREAM_DIM, max_w=1120,
                     line_h=52)
    if meta.get("points"):
        items = [(p.strip(), c) for p, c in zip(meta["points"].split("·"),
                 [SAGE, AMBER, TERRA, BLUE])] if isinstance(meta["points"], str) else meta["points"]
        _pill_row(img, items, H - 208)
    return img


def question(meta, beats, progress):
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    tag = meta.get("tag", "Biết")
    color = TAG_COLORS.get(tag, GOLD)
    num = meta.get("num", "")
    if num:
        d.text((118, 182), num, font=font("display-bold", 124), fill=CREAM)
    # right cluster: tag + points + question dots
    chips = [(tag, color)]
    if meta.get("points"):
        chips.append((meta["points"], MUTED))
    cx = X1
    for text, col in reversed(chips):
        tw = font("sans-semibold", 22).getlength(text)
        cx -= tw + 40
        d.rounded_rectangle([cx, 214, cx + tw + 40, 262], radius=24,
                            fill=(col[0], col[1], col[2]) if col != MUTED else tint(0),
                            outline=col, width=2)
        d.text((cx + 20, 224), text, font=font("sans-semibold", 22), fill=(10, 16, 26) if col != MUTED else MUTED)
        cx -= 14
    if meta.get("dots"):
        total, active = meta["dots"]
        for i in range(total):
            x = X1 - 14 - (total - i) * 26
            r = 5 if i + 1 != active else 8
            col = GOLD if i + 1 == active else tint(46)
            d.ellipse([x - r, 296 - r, x + r, 296 + r], fill=col)
    q = meta["text"]
    # slide grows in two steps: short question first, full context added
    stage = meta.get("stage", 1)
    size = 58 if len(q) < 130 else 50 if len(q) < 200 else 44
    if stage == 2 and meta.get("context"):
        q = q + "\n\n" + meta["context"]
    lines = L.layout_text(q, size, 1580)
    h = L.measure_height(lines, size, int(size * 1.5))
    top = max(400, (H - h) / 2 + 30)
    d.rectangle([120, top + 8, 128, top + h - 10], fill=GOLD)
    L.draw_layout(d, lines, (176, top), size, CREAM, width=1580, line_h=int(size * 1.5))
    if meta.get("source"):
        L.text_block(d, meta["source"], (176, min(H - 180, top + h + 54)), 26, MUTED,
                     max_w=1300, base="sans")
    return img


def quote(meta, beats, progress):
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "Ngữ liệu"))
    q = meta["quote"]
    size = meta.get("size", 44)
    paras = q.split("\n\n")
    # measure total height first
    laid = []
    for p in paras:
        lines = L.layout_text(p, size, 1560)
        laid.append((lines, L.measure_height(lines, size, int(size * 1.62))))
    total = sum(h for _, h in laid) + 26 * (len(laid) - 1)
    top = max(190, (H - total) / 2 + 10)
    y = top
    for lines, h in laid:
        d.rectangle([120, y + 10, 126, y + h - 18], fill=GOLD)
        L.draw_layout(d, lines, (164, y), size, CREAM, width=1560,
                      line_h=int(size * 1.62))
        y += h + 26
    if meta.get("attribution"):
        L.text_block(d, meta["attribution"], (164, min(H - 150, y + 26)), 26,
                     GOLD_SOFT, max_w=1200, base="sans")
    return img


def numbered(meta, beats, progress):
    """Numbered teaching points: label + wrapped body; supports multiple blocks
    and one optional still on the right."""
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "Phân tích"))
    blocks = meta.get("blocks", [])
    n = len(blocks)
    top = 200
    avail = H - 150 - top
    # discover sizes: bigger for 1-2 blocks, smaller for 3+
    def layout_with(size, gap):
        items = []
        for i, b in enumerate(blocks):
            blines = L.layout_text(b["text"], size, TEXT_W - 100)
            items.append((b.get("label", f"{i+1:02d}"),
                          L.measure_height(blines, size, int(size * 1.5)), blines))
        total = sum(h for _, h, _ in items) + gap * (n - 1)
        return items, total

    for size in (54, 48, 44, 40, 36, 33, 30):
        gap = int(size * 1.3)
        items, total = layout_with(size, gap)
        if total <= avail:
            break
    y = top + max(0, (avail - total) / 2)
    for idx, (label, h, blines) in enumerate(items):
        f = font("sans-bold", int(size * 0.88))
        d.text((120, y + int(size * 0.10)), label, font=f, fill=GOLD)
        L.draw_layout(d, blines, (X0 + 92, y), size, CREAM_DIM, width=TEXT_W - 100,
                      line_h=int(size * 1.5))
        y += h + int(size * 1.3)
    return img


def columns(meta, beats, progress):
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "So sánh"))
    cols = meta.get("cols", [])
    n = max(1, len(cols))
    cw = (TEXT_W - 70 * (n - 1)) // n
    top, bottom = 208, H - 170
    # size the cards to their content, then centre the block vertically
    for size in (44, 41, 38, 35, 32, 29, 26):
        bodies = [L.layout_text(c["body"], size, cw - 68) for c in cols]
        heights = [L.measure_height(b, size, int(size * 1.52)) for b in bodies]
        card_h = max(heights) + 96 + 40
        if card_h <= bottom - top:
            break
    y0 = top + max(0, (bottom - top - card_h) / 2)
    for i, col in enumerate(cols):
        x = X0 + i * (cw + 70)
        d.rounded_rectangle([x, y0, x + cw, y0 + card_h], radius=10,
                            fill=tint(16 if i == 0 else 9),
                            outline=tint(30), width=1)
        d.rectangle([x + 1, y0 + 1, x + cw - 1, y0 + 5],
                    fill=col.get("color", GOLD))
        d.text((x + 34, y0 + 34), col["head"], font=font("sans-bold", 32),
               fill=col.get("color", GOLD))
        L.draw_layout(d, bodies[i], (x + 34, y0 + 96), size, CREAM_DIM,
                      width=cw - 68, line_h=int(size * 1.52))
    return img


def recitation(meta, beats, progress):
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "Giảng giải"))
    lines = meta.get("lines", [])
    starts = meta.get("beats", [0])
    # active line driven by caller: meta["active"] index (integer, may be a float)
    active = meta.get("active", 0)
    y = 190
    n = len(lines)
    avail = H - 240 - 190
    size = min(52, max(30, int(avail / max(1, n) / 1.7)))
    lh = int(size * 1.55)
    for i, line in enumerate(lines):
        txt = f"{i+1:02d}  {line}" if meta.get("numbered", True) else line
        num_w = font("sans-bold", int(size * 0.6)).getlength(f"{i+1:02d}")
        x0 = 200
        if i == active:
            d.rectangle([120, y - 2, 130, y + lh - 14], fill=GOLD)
            d.text((x0 - num_w - 26, y + int(size * 0.22)), f"{i+1:02d}",
                   font=font("sans-bold", int(size * 0.55)), fill=GOLD)
            d.text((x0, y), line, font=font("serif-semibold", size), fill=CREAM)
        else:
            d.text((x0 - num_w - 26, y + int(size * 0.22)), f"{i+1:02d}",
                   font=font("sans-bold", int(size * 0.55)), fill=(96, 110, 130))
            d.text((x0, y), line, font=font("serif", size), fill=(138, 152, 172))
        y += lh
    return img


def grid(meta, beats, progress):
    """Keyword / matrix tiles. Cells grow to fit their text, then centre."""
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "Tổng hợp"))
    cells = meta.get("cells", [])
    cols = meta.get("cols", 3)
    rows = (len(cells) + cols - 1) // cols
    gap = 22
    gw = (TEXT_W - gap * (cols - 1)) / cols
    top, bottom = 200, H - 172
    for hs, bs in ((52, 34), (46, 31), (40, 28), (35, 25), (30, 22), (26, 20)):
        sizes = [L.layout_text(c["text"], hs, gw - 52) for c in cells]
        heights = [L.measure_height(l, hs, int(hs * 1.45)) for l in sizes]
        per_row = [max(heights[r * cols:(r + 1) * cols] or [0]) for r in range(rows)]
        gh_needed = [h + bs + 84 for h in per_row]
        total = sum(gh_needed) + gap * (rows - 1)
        if total <= bottom - top:
            break
    y = top + max(0, (bottom - top - total) / 2)
    for r in range(rows):
        gh = gh_needed[r]
        for c in range(cols):
            i = r * cols + c
            if i >= len(cells):
                break
            cell = cells[i]
            x = X0 + c * (gw + gap)
            accent = cell.get("color", GOLD)
            d.rectangle([x, y, x + gw, y + gh], fill=(11, 16, 26))
            d.rectangle([x, y, x + gw, y + 4], fill=accent)
            d.text((x + 26, y + 22), cell.get("label", ""), font=font("sans-bold", bs),
                   fill=accent)
            L.draw_layout(d, sizes[i], (x + 26, y + bs + 50), hs, CREAM_DIM,
                          width=gw - 46, line_h=int(hs * 1.45))
        y += gh + gap
    return img


def letter(meta, beats, progress):
    """Long-form write-up with reading stage label."""
    return columns(meta, beats, progress)


def advice(meta, beats, progress):
    img = _base(meta, progress, "cover")
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "MẸO LÀM BÀI"))
    headline = meta["headline"]
    hsize = 62
    for hs in (62, 54, 48, 42, 38):
        hl = L.layout_text(headline, hs, 1560)
        if len(hl) <= 2:
            hsize = hs
            break
    used = L.text_block(d, headline, (120, 210), hsize, CREAM, max_w=1560, base="display-bold")
    body = meta["body"]
    top = 210 + used + 46
    bsize = 34
    for size in (34, 31, 29, 27, 25):
        lines = L.layout_text(body, size, 1560)
        if L.measure_height(lines, size, int(size * 1.55)) <= H - top - 160:
            bsize = size
            break
    L.text_block(d, body, (124, top), bsize, CREAM_DIM, max_w=1560,
                 line_h=int(bsize * 1.55))
    return img


def closing(meta, beats, progress):
    img = _base(meta, progress, "cover")
    art = L.still("cover.jpg", (W, H)).convert("RGBA")
    art.putalpha(90)
    img.paste(art, (0, 0), art)
    d = ImageDraw.Draw(img)
    d.text((W // 2 - font("sans-semibold", 26).getlength(meta.get("kicker", "KẾT")) / 2,
            260), meta.get("kicker", "").upper(), font=font("sans-semibold", 26), fill=GOLD)
    L.text_block(d, meta["title"], (120, 340), 76, CREAM, max_w=1680,
                 align="center", base="display-bold")
    L.text_block(d, meta.get("body", ""), (120, 560), 34, CREAM_DIM, max_w=1420,
                 align="center")
    return img


def title_poem(meta, beats, progress):
    """Poem opening card with a still on the right."""
    img = _base(meta, progress)
    art = L.still(meta.get("still", "poem-spring.jpg"), (820, 1080))
    art = art.convert("RGBA")
    mask = Image.new("L", art.size, 0)
    md = ImageDraw.Draw(mask)
    for x in range(820):
        a = 255 if x < 560 else max(0, int(255 * (1 - (x - 560) / 260)))
        md.line([(x, 0), (x, 1080)], fill=a)
    img.paste(art, (W - 820, 0), mask)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "Tác phẩm"))
    d.text((120, 230), meta["title"], font=font("display-bold", 84), fill=CREAM)
    L.text_block(d, meta.get("subtitle", ""), (124, 350), 36, GOLD_SOFT, max_w=880)
    L.text_block(d, meta.get("body", ""), (124, 470), 30, CREAM_DIM, max_w=860)
    return img


RENDERERS = {
    "title": title,
    "section": section,
    "question": question,
    "quote": quote,
    "numbered": numbered,
    "columns": columns,
    "recitation": recitation,
    "grid": grid,
    "letter": letter,
    "advice": advice,
    "closing": closing,
    "title_poem": title_poem,
}


def render(meta, beats, progress):
    fn = RENDERERS[meta["layout"]]
    return fn(meta, beats, progress).convert("RGB")


def practice(meta, beats, progress):
    """Timed writing pause: instruction + live countdown (needs elapsed)."""
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    mins = meta.get("minutes", 5)
    L.kicker_row(img, f"PHIẾU LUYỆN TẬP · {mins} PHÚT", xy=(120, 148), color=BLUE)
    L.text_block(d, meta.get("instruction", ""), (124, 216), 44, CREAM, max_w=1300)
    y = 380
    for item in meta.get("checklist", []):
        box = [140, y + 8, 162, y + 30]
        d.rectangle(box, outline=GOLD, width=2)
        used = L.text_block(d, item, (196, y), 30, CREAM_DIM, max_w=1120)
        y += max(62, used + 16)
    # countdown circle derived from elapsed / hold
    total = max(1, meta.get("hold", 1))
    elapsed = min(total, meta.get("elapsed", 0))
    remain = max(0, total - elapsed)
    cx, cy, r = W - 250, 690, 110
    frac = remain / total
    d.ellipse([cx - r - 4, cy - r - 4, cx + r + 4, cy + r + 4], fill=(12, 20, 33))
    d.arc([cx - r, cy - r, cx + r, cy + r], start=-90, end=270, fill=tint(26), width=12)
    d.arc([cx - r, cy - r, cx + r, cy + r], start=-90,
          end=-90 + int(360 * frac), fill=GOLD, width=12)
    if not meta.get("no_digits"):
        txt = f"{remain // 60:02d}:{remain % 60:02d}"
        f = font("sans-bold", 46)
        d.text((cx - f.getlength(txt) / 2, cy - 34), txt, font=f, fill=CREAM)
    lbl = "còn lại"
    d.text((cx - font("sans", 21).getlength(lbl) / 2, cy + 40), lbl,
           font=font("sans", 21), fill=MUTED)
    return img


RENDERERS["practice"] = practice


def _paced_lines(text, size, max_w, base="serif"):
    """Lay text out in blocks; dashes between paragraphs separate beats."""
    out = []
    for para in text.split("\n\n"):
        para = para.strip()
        if not para:
            out.append(("", True))
            continue
        lines = L.layout_text(para, size, max_w, base)
        for ln in lines:
            out.append((ln, False))
    return out


def read(meta, beats, progress):
    """Guided recitation: the paragraph currently narrated is lit; the rest dims.

    `beats` is the measured duration of each paragraph (same length as
    `read_blocks`). If absent, falls back to the elapsed field.
    """
    img = _base(meta, progress)
    d = ImageDraw.Draw(img)
    L.kicker_row(img, meta.get("kicker", "ĐỌC CHẬM"))
    blocks = meta.get("read_blocks") or [meta.get("text", "")]
    elapsed = meta.get("elapsed", 0.0)
    active = 0
    offsets = meta.get("beat_offsets")
    if offsets:
        for i, off in enumerate(offsets):
            if elapsed >= off:
                active = i
    elif beats:
        acc = 0.0
        for i, b in enumerate(beats):
            if elapsed < acc + b:
                active = i
                break
            acc += b
        else:
            active = len(beats) - 1
    size = meta.get("size", 40)
    gap = 26
    width = 1560
    top, bottom = 214, H - 150
    # auto-fit: shrink until the whole passage fits between header and footer
    for _ in range(14):
        layouts = []
        for para in blocks:
            lines = L.layout_text(para.strip(), size, width)
            layouts.append((lines, L.measure_height(lines, size, int(size * 1.52))))
        total = sum(h for _, h in layouts) + gap * (len(blocks) - 1)
        if total <= bottom - top:
            break
        size = max(20, int(size * 0.94))
    y = max(top, top + (bottom - top - total) / 2)
    for i, (lines, h) in enumerate(layouts):
        if i == active:
            d.rectangle([110, y - 6, 118, y + h + 4], fill=GOLD)
            L.draw_layout(d, lines, (150, y), size, CREAM, width=width,
                          line_h=int(size * 1.52))
        else:
            dim = 0.32
            col = (int(CREAM[0] * dim), int(CREAM[1] * dim), int(CREAM[2] * dim))
            L.draw_layout(d, lines, (150, y), size, col, width=width,
                          line_h=int(size * 1.52))
        y += h + gap
    if meta.get("attribution"):
        L.text_block(d, meta["attribution"], (164, H - 130), 24, MUTED, max_w=1200,
                     base="sans")
    return img


RENDERERS["read"] = read

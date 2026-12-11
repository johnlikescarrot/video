"""Scene specification, parsing and PIL rendering for the revision video.

A *scene* is what the viewer sees; a *section* is what the narrator says. The
parser turns a narrated markdown script into a list of scenes, each carrying a
time window computed from the narration audio, so text and voice stay in sync.

Scene kinds map onto slide "components" (the analogue of OpenDesign's
``components.html`` — executable proof that the tokens compose):

    chapter   big section number / chapter title card
    title     lesson title card
    quote     poetry / citation in serif type
    analysis  heading + rich bullet list
    exam      the original exam question, framed and read aloud
    answer    model answer / step-by-step solution
    board     dark board: common mistakes, recap, memory tricks
    essay     essay skeleton / thesis / outline
    recap     summary card with key takeaways
    outro     closing card
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Iterable

from PIL import Image, ImageDraw, ImageFilter

from . import textutil as tu
from .tokens import T

# ------------------------------------------------------------------ model ----

KIND_ALIASES = {
    "chapter": "chapter",
    "title": "title",
    "quote": "quote",
    "analysis": "analysis",
    "exam": "exam",
    "answer": "answer",
    "board": "board",
    "essay": "essay",
    "recap": "recap",
    "outro": "outro",
}

_NOT_SPEAKABLE = re.compile(r"^\s*(?:\[.*?\]\s*)+")


@dataclass(slots=True)
class Scene:
    kind: str
    kicker: str = ""
    title: str = ""
    sub: str = ""
    lines: list[str] = field(default_factory=list)
    bullets: list[str] = field(default_factory=list)
    note: str = ""
    verse: list[str] = field(default_factory=list)  # poem lines, keep line breaks
    images: list[tuple[int, int, str]] = field(default_factory=list)

    # timings (filled by the builder)
    start: float = 0.0
    end: float = 0.0

    @property
    def duration(self) -> float:
        return max(0.0, self.end - self.start)


@dataclass(slots=True)
class Section:
    name: str
    chapter: str
    scene: Scene
    chapter_label: str = ""     # short human label for the footer


# ------------------------------------------------------------------ parse ----
_SCENE_HEAD = re.compile(r"^SCENE:\s*([a-z]+)\s*$", re.I)
_META = re.compile(r"^\[([A-Z_]+):\s*(.*?)\]\s*$")


def _clean(s: str) -> str:
    return re.sub(r"\s+", " ", s.replace("**", "")).strip()


def parse_script(text: str, fallback_chapter: str = "") -> list[Section]:
    """Parse a markdown script with ``SCENE:`` blocks into sections.

    TTS rules
    ---------
    ``[KHÔNG_ĐỌC: ...]``     — text shown in the scene but never narrated
    ``[ĐỌC: text]``         — only ``text`` is narrated
    ``[NGỪNG: 1.2]``        — inserted as a pause marker (handled by audio)
    A scene may contain at most one of the first two.
    """
    sections: list[Section] = []
    chapter = fallback_chapter
    chapter_label = ""
    current: list[str] = []
    blocks: list[list[str]] = []
    for raw_line in text.splitlines():
        if _SCENE_HEAD.match(raw_line):
            if current:
                blocks.append(current)
            current = [raw_line]  # keep the header: _parse_block reads the kind from it
            continue
        current.append(raw_line)
    if current:
        blocks.append(current)

    for block in blocks:
        scene = _parse_block(block, fallback_chapter)
        if scene is None:
            continue
        if scene.kind == "chapter" and scene.title:
            chapter = scene.title
        name = (scene.title or scene.kicker or scene.kind)[:80]
        label = scene.kicker if scene.kind == "chapter" and scene.kicker else chapter_label
        sections.append(
            Section(name=name, chapter=chapter or fallback_chapter, scene=scene, chapter_label=label)
        )
    return sections


def _parse_block(lines: list[str], fallback_chapter: str) -> Scene | None:
    kind = None
    payload: list[str] = []
    for line in lines:
        m = _SCENE_HEAD.match(line.strip())
        if m:
            kind = KIND_ALIASES.get(m.group(1).lower(), "analysis")
            continue
        payload.append(line)
    if kind is None:
        return None

    scene = Scene(kind=kind)
    text_lines: list[str] = []
    for line in payload:
        s = line.strip()
        if not s:
            text_lines.append("")
            continue
        m = _META.match(s)
        if m:
            key, val = m.group(1), m.group(2).strip()
            if key == "KICKER":
                scene.kicker = _clean(val)
            elif key == "TITLE":
                scene.title = _clean(val)
            elif key == "SUB":
                scene.sub = _clean(val)
            elif key == "NOTE":
                scene.note = _clean(val)
            elif key == "VERSE":
                scene.verse.append(_clean(val))
            elif key in {"IMG", "IMAGES"}:
                scene.images = _parse_images(_clean(val))
            # any other [UPPER: ...] marker is slide-only: shown, never narrated
            continue
        if s.startswith("#"):
            s = s.lstrip("#").strip()
        text_lines.append(s)

    # content disposition
    for line in text_lines:
        s = line.strip()
        if not s:
            continue
        if s.startswith("- "):
            scene.bullets.append(_clean(s[2:]))
        elif kind in {"chapter", "title", "outro"} and not scene.sub:
            scene.sub = _clean(s) if len(s) < 160 else scene.sub
        else:
            scene.lines.append(_clean(s))

    if kind == "chapter" and not scene.title and scene.lines:
        scene.title = scene.lines.pop(0)
    if not scene.title and scene.lines and kind in {"title", "quote", "exam", "recap"}:
        scene.title = scene.lines.pop(0)
    return scene


def _parse_images(val: str) -> list[tuple[int, int, str]]:
    """``x,y|caption ; x,y|caption`` -> [(x, y, caption)]."""
    out: list[tuple[int, int, str]] = []
    for part in val.split(";"):
        part = part.strip()
        if not part:
            continue
        coord, _, cap = part.partition("|")
        try:
            x, y = (int(v) for v in coord.split(","))
        except ValueError:
            continue
        out.append((x, y, cap.strip()))
    return out


# ------------------------------------------------------------ narratable ----
def narratable_text(scene: Scene) -> str:
    """The portion of a scene the narrator reads aloud.

    Exam questions are read in full so the viewer hears the exact prompt;
    otherwise title/kicker/sub are NOT narrated (they are headings), because
    the body already explains them.
    """
    parts: list[str] = []
    if scene.kind in {"chapter", "title", "outro"}:
        # title cards are read aloud: the viewer is looking at them
        if scene.title:
            parts.append(scene.title)
        if scene.sub:
            parts.append(scene.sub)
    elif scene.kind == "exam":
        # the exact prompt must be heard
        if scene.kicker:
            parts.append(scene.kicker.replace("·", ","))
        if scene.title:
            parts.append(scene.title)
        if scene.sub:
            parts.append(scene.sub)
    elif scene.kind == "quote":
        # ``scene.lines`` are appended once below for every kind; narrating them
        # here as well made the narrator read the poem twice.
        if scene.sub:
            parts.append(scene.sub)
    elif scene.kind == "outro":
        if scene.title:
            parts.append(scene.title)
        if scene.sub:
            parts.append(scene.sub)

    parts.extend(scene.verse)
    parts.extend(line for line in scene.lines if line)
    parts.extend(scene.bullets)
    if scene.note:
        parts.append(scene.note)
    return " ".join(p.strip() for p in parts if p.strip())


# ------------------------------------------------------------- rendering ----
W, H = T.stage_w, T.stage_h
MARGIN = T.gutter
CONTENT_W = W - 2 * MARGIN
BOTTOM = H - 118


class Canvas:
    """Thin wrapper adding tinted panels, hairlines and consistent text."""

    def __init__(self) -> None:
        self.img = Image.new("RGB", (W, H), T.bg)
        self.d = ImageDraw.Draw(self.img)

    def text(
        self,
        xy: tuple[float, float],
        s: str,
        *,
        family: str = "body",
        size: int = 34,
        weight: int = 400,
        fill: tuple[int, int, int] = None,  # type: ignore[assignment]
        anchor: str = "la",
        spacing: float = 0.0,
    ) -> None:
        f = tu.font(family, size, weight)
        if spacing:
            # letter-spacing via per-char draw (used for small caps labels)
            x, y = xy
            for ch in s:
                self.d.text((x, y), ch, font=f, fill=fill or T.fg, anchor=anchor)
                x += f.getlength(ch) + spacing
        else:
            self.d.text(xy, s, font=f, fill=fill or T.fg, anchor=anchor)

    def rule(self, x0: float, y0: float, x1: float, y1: float, fill, width: int = 2) -> None:
        self.d.line([(x0, y0), (x1, y1)], fill=fill, width=width)

    def panel(
        self,
        box: tuple[float, float, float, float],
        fill,
        *,
        radius: int = 20,
        outline=None,
        width: int = 2,
    ) -> None:
        self.d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def _shadow(c: Canvas, box: tuple[float, float, float, float], radius: int = 24, blur: int = 18, alpha: int = 60) -> None:
    """Soft drop shadow behind a rounded panel (blurred ellipse-free mask)."""
    x0, y0, x1, y1 = (int(v) for v in box)
    pad = blur * 2
    mask = Image.new("L", (x1 - x0 + pad * 2, y1 - y0 + pad * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle([pad, pad, pad + (x1 - x0), pad + (y1 - y0)], radius=radius, fill=alpha)
    mask = mask.filter(ImageFilter.GaussianBlur(blur))
    c.img.paste((120, 104, 88), (x0 - pad, y0 - pad), mask)


def _kicker(c: Canvas, text: str, y: float, *, colour=None, x: float = MARGIN) -> None:
    if not text:
        return
    c.text((x, y), text.upper(), family="body", size=22, weight=600, fill=colour or T.accent, spacing=1.6)


def _progress(c: Canvas, idx: int, total: int, left: str, right: str) -> None:
    y = H - 58
    c.rule(MARGIN, y, W - MARGIN, y, T.border_soft, 3)
    if total:
        x = MARGIN + (W - 2 * MARGIN) * (idx / total)
        c.rule(MARGIN, y, x, y, T.accent, 3)
    c.text((MARGIN, y + 20), left, family="body", size=19, weight=500, fill=T.muted, anchor="la")
    c.text((W - MARGIN, y + 20), right, family="body", size=19, weight=500, fill=T.muted, anchor="ra")


def _brand(c: Canvas, y: float = 54) -> None:
    c.text((MARGIN, y), "NGỮ VĂN 10 · ÔN TẬP CUỐI HỌC KÌ I · 2026–2027", family="body", size=19, weight=600, fill=T.muted)


# --- individual slide layouts ------------------------------------------------

def _chapter(c: Canvas, s: Scene) -> None:
    c.d.rectangle([0, 0, W, H], fill=T.surface_warm)
    c.d.rectangle([0, 0, 26, H], fill=T.accent)
    c.d.rectangle([26, 0, W, 10], fill=T.accent)
    _brand(c)
    _kicker(c, s.kicker or "CHƯƠNG", 288)
    f = tu.fit_font_size(s.title, "display", CONTENT_W - 140, 300, start=124, minimum=66, weight=800, line_height=1.12)
    lines = tu.wrap(s.title, f, CONTENT_W - 140)
    y = 336
    for line in lines:
        c.text((MARGIN, y), line, family="display", size=f.size, weight=800, fill=T.fg)
        y += int(f.size * 1.12)
    if s.sub:
        y += 22
        c.rule(MARGIN, y, MARGIN + 200, y, T.accent, 6)
        y += 34
        f2 = tu.fit_font_size(s.sub, "serif", CONTENT_W - 260, 200, start=42, minimum=30, weight=400, line_height=1.38)
        for line in tu.wrap(s.sub, f2, CONTENT_W - 260)[:4]:
            c.text((MARGIN, y), line, family="serif", size=f2.size, fill=T.fg_2)
            y += int(f2.size * 1.38)


def _title_card(c: Canvas, s: Scene) -> None:
    c.d.rectangle([0, 0, 12, H], fill=T.accent)
    _brand(c)
    _kicker(c, s.kicker, 236)
    box_w = CONTENT_W - 120
    f = tu.fit_font_size(s.title, "display", box_w, 320, start=104, minimum=52, weight=800, line_height=1.14)
    y = 292
    for line in tu.wrap(s.title, f, box_w):
        c.text((MARGIN, y), line, family="display", size=f.size, weight=800, fill=T.fg)
        y += int(f.size * 1.14)
    c.rule(MARGIN, y + 14, MARGIN + 220, y + 14, T.accent, 7)
    if s.sub:
        y += 44
        f2 = tu.fit_font_size(s.sub, "body", box_w - 80, 260, start=40, minimum=26, weight=400, line_height=1.42)
        for line in tu.wrap(s.sub, f2, box_w - 80)[:5]:
            c.text((MARGIN, y), line, family="body", size=f2.size, fill=T.fg_2)
            y += int(f2.size * 1.42)


def _quote(c: Canvas, s: Scene) -> None:
    _brand(c)
    _kicker(c, s.kicker or s.title, 158)
    if s.title:
        f_t = tu.fit_font_size(s.title, "display", CONTENT_W - 200, 90, start=54, minimum=34, weight=800, line_height=1.1)
        c.text((MARGIN, 196), s.title, family="display", size=f_t.size, weight=800, fill=T.fg)
        top = 196 + int(f_t.size * 1.2) + 34
    else:
        top = 300
    c.rule(MARGIN, top, MARGIN, BOTTOM - 20, T.accent, 7)
    if s.verse:
        _verse_layout(c, s, top, serif_size_start=58, minimum=26)
        return
    text = " ".join(s.lines) if s.lines else s.title
    f = tu.fit_font_size(text, "serif", CONTENT_W - 200, BOTTOM - top - 160, start=72, minimum=34, weight=400, line_height=1.46)
    lines = tu.wrap(text, f, CONTENT_W - 200)
    y = top + 2
    for line in lines:
        c.text((MARGIN + 66, y), line, family="serif", size=f.size, fill=T.fg)
        y += int(f.size * 1.46)
    if s.sub:
        c.text((MARGIN + 66, y + 26), s.sub, family="body", size=31, weight=600, fill=T.accent)


def _bullets_panel(
    c: Canvas, items: list[str], box: tuple[float, float, float, float], *, lead: bool = True
) -> float:
    """Draw a bulleted list inside ``box``; returns the y coordinate reached."""
    x0, y0, x1, y1 = box
    tw = x1 - x0 - 40
    avail_h = y1 - y0
    size = 44
    while size > 22:
        f = tu.font("body", size, 400)
        if tu.bullets_fit(items, f, tw, avail_h, 1.34, 20):
            break
        size -= 2
    y = y0
    for i, item in enumerate(items):
        bold = lead and i == 0
        lf = tu.font("body", size, 600 if bold else 400)
        c.d.ellipse([x0 + 6, y + int(lf.size * 0.5) - 7, x0 + 20, y + int(lf.size * 0.5) + 7], fill=T.accent)
        for line in tu.wrap(item, lf, tw - 44):
            c.text((x0 + 44, y), line, family="body", size=lf.size, weight=600 if bold else 400, fill=T.fg)
            y += int(lf.size * 1.34)
        y += 20
        if y > y1 - 10:
            break
    return y


def _measure_bullets(items: list[str], width: float, height: float) -> float:
    """Height the bullet list will actually occupy (for content-hugging panels)."""
    size = 44
    while size > 22:
        f = tu.font("body", size, 400)
        if tu.bullets_fit(items, f, width, height, 1.34, 20):
            break
        size -= 2
    total = 0.0
    for item in items:
        total += len(tu.wrap(item, tu.font("body", size, 400), width - 44)) * size * 1.34 + 20
    return total


def _analysis(c: Canvas, s: Scene) -> None:
    _brand(c)
    _kicker(c, s.kicker, 168)
    title_f = tu.fit_font_size(s.title, "display", CONTENT_W - 40, 150, start=66, minimum=38, weight=800, line_height=1.1)
    c.text((MARGIN, 206), s.title, family="display", size=title_f.size, weight=800, fill=T.fg)
    y = 206 + int(title_f.size * 1.12) + 22
    c.rule(MARGIN, y, W - MARGIN, y, T.border, 2)
    y += 26

    if s.lines:
        # prose lead paragraph, then a bulleted panel for the sub-points
        lead = " ".join(s.lines)
        lf = tu.fit_font_size(lead, "body", CONTENT_W - 40, 260, start=38, minimum=24, weight=400, line_height=1.42)
        for line in tu.wrap(lead, lf, CONTENT_W - 40)[:6]:
            c.text((MARGIN, y), line, family="body", size=lf.size, fill=T.fg_2)
            y += int(lf.size * 1.42)
        y += 18
    panel_bottom = BOTTOM - (150 if s.note else 20)
    if s.bullets:
        need = _measure_bullets(s.bullets, CONTENT_W - 130, panel_bottom - y) + 54
        panel_bottom = min(panel_bottom, y + max(need, 150))
        c.panel((MARGIN, y, W - MARGIN, panel_bottom), T.surface, radius=22, outline=T.border_soft, width=2)
        c.d.rectangle([MARGIN, y, MARGIN + 9, panel_bottom], fill=T.accent)
        _bullets_panel(c, s.bullets, (MARGIN + 44, y + 26, W - MARGIN - 30, panel_bottom - 22))
    if s.note:
        _note_strip(c, s.note)


def _exam(c: Canvas, s: Scene) -> None:
    _brand(c)
    _kicker(c, "ĐỀ BÀI", 142, colour=T.danger)
    if s.kicker:
        c.text((MARGIN + 146, 140), s.kicker, family="body", size=24, weight=600, fill=T.fg_2)

    q_w = int(CONTENT_W * (0.94 if not s.images else 0.6))
    q_text = s.title if s.title else " ".join(s.lines)
    box_top = 200
    box_bottom = BOTTOM - (140 if s.sub else 0)
    f = tu.fit_font_size(q_text, "serif", q_w - 130, box_bottom - box_top - 100, start=72, minimum=30, weight=400, line_height=1.38)
    lines = tu.wrap(q_text, f, q_w - 130)
    line_h = int(f.size * 1.38)
    box_h = min(box_bottom - box_top, max(250, len(lines) * line_h + 96))
    _shadow(c, (MARGIN, box_top, MARGIN + q_w, box_top + box_h))
    c.panel((MARGIN, box_top, MARGIN + q_w, box_top + box_h), T.surface, radius=24, outline=T.border, width=3)
    c.d.rectangle([MARGIN, box_top, MARGIN + 11, box_top + box_h], fill=T.danger)
    y = box_top + 48
    for line in lines:
        c.text((MARGIN + 64, y), line, family="serif", size=f.size, fill=T.fg)
        y += line_h
    if s.sub:
        f2 = tu.font("body", 30, 400)
        y2 = box_top + box_h + 30
        for line in tu.wrap(s.sub, f2, q_w - 40)[:4]:
            c.text((MARGIN + 22, y2), line, family="body", size=30, fill=T.muted)
            y2 += 42


def _answer(c: Canvas, s: Scene) -> None:
    _brand(c)
    _kicker(c, s.kicker or "TRẢ LỜI", 148, colour=T.success)
    if s.title:
        f = tu.fit_font_size(s.title, "display", CONTENT_W - 40, 130, start=60, minimum=36, weight=800, line_height=1.1)
        c.text((MARGIN, 188), s.title, family="display", size=f.size, weight=800, fill=T.fg)
        y0 = 188 + int(f.size * 1.14) + 16
    else:
        y0 = 200
    c.rule(MARGIN, y0 - 8, W - MARGIN, y0 - 8, T.border, 2)
    items = list(s.lines) + list(s.bullets)
    x0 = MARGIN + 40
    tw = CONTENT_W - 80
    bottom = BOTTOM - (150 if s.note else 20)
    size = 42
    while size > 22:
        f = tu.font("body", size, 400)
        if tu.bullets_fit(items, f, tw, bottom - y0 - 20, 1.36, 18):
            break
        size -= 2
    f = tu.font("body", size, 400)
    y = y0 + 12
    for k, item in enumerate(items):
        is_bullet = k >= len(s.lines)
        if is_bullet:
            c.d.ellipse([x0 - 30, y + int(size * 0.55) - 7, x0 - 16, y + int(size * 0.55) + 7], fill=T.success)
        for line in tu.wrap(item, f, tw - (0 if not is_bullet else 40)):
            c.text((x0, y), line, family="body", size=size, fill=T.fg)
            y += int(size * 1.36)
        y += 18
        if y > bottom:
            break
    if s.note:
        _note_strip(c, s.note)


def _board(c: Canvas, s: Scene) -> None:
    c.d.rectangle([0, 0, W, H], fill=T.board)
    c.d.rectangle([0, 0, W, 10], fill=T.highlight)
    c.text((MARGIN, 54), "NGỮ VĂN 10 · ÔN TẬP CUỐI HỌC KÌ I · 2026–2027", family="body", size=19, weight=600, fill=(140, 158, 166))
    _kicker(c, s.kicker or "GHI NHỚ", 196, colour=T.highlight)
    y = 306
    if s.title:
        f = tu.fit_font_size(s.title, "display", CONTENT_W - 40, 130, start=60, minimum=36, weight=800, line_height=1.1)
        c.text((MARGIN, 246), s.title, family="display", size=f.size, weight=800, fill=T.board_fg)
        y = 246 + int(f.size * 1.16) + 10
    c.rule(MARGIN, y, W - MARGIN, y, (62, 82, 94), 3)
    y += 30
    items = list(s.bullets) + list(s.lines)
    size = 40
    while size > 22:
        f = tu.font("body", size, 400)
        if tu.bullets_fit(items, f, CONTENT_W - 80, BOTTOM - y - 40, 1.36, 22):
            break
        size -= 2
    f = tu.font("body", size, 400)
    for item in items:
        c.d.ellipse([MARGIN + 6, y + int(size * 0.52) - 7, MARGIN + 20, y + int(size * 0.52) + 7], fill=T.highlight)
        for line in tu.wrap(item, f, CONTENT_W - 90):
            c.text((MARGIN + 46, y), line, family="body", size=size, fill=T.board_fg)
            y += int(size * 1.36)
        y += 22
        if y > BOTTOM - 30:
            break
    if s.note:
        c.text((MARGIN + 4, BOTTOM - 32), s.note, family="serif", size=28, fill=T.highlight)


def _essay(c: Canvas, s: Scene) -> None:
    _brand(c)
    _kicker(c, s.kicker or "DÀN Ý", 150)
    if s.title:
        f = tu.fit_font_size(s.title, "display", CONTENT_W, 140, start=62, minimum=36, weight=800, line_height=1.1)
        c.text((MARGIN, 188), s.title, family="display", size=f.size, weight=800, fill=T.fg)
        y = 188 + int(f.size * 1.14) + 22
    else:
        y = 200
    cards = list(s.bullets) or list(s.lines)
    if cards:
        n = min(len(cards), 4)
        rows = 1 if n <= 2 else 2
        cols = (n + rows - 1) // rows
        gap = 22
        cw = (CONTENT_W - gap * (cols - 1)) / cols
        avail = BOTTOM - y - (120 if s.note else 20)
        ch = (avail - gap * (rows - 1)) / rows
        for i, item in enumerate(cards[: n * rows]):
            r, col = divmod(i, cols)
            x = MARGIN + col * (cw + gap)
            yy = y + r * (ch + gap)
            _shadow(c, (x, yy, x + cw, yy + ch), radius=18, blur=12, alpha=34)
            c.panel((x, yy, x + cw, yy + ch), T.surface, radius=18, outline=T.border_soft, width=2)
            c.d.rectangle([x, yy, x + cw, yy + 7], fill=T.accent)
            head, sep, body = item.partition(":")
            if not sep:
                head, body = f"Phần {i + 1}", item
            c.text((x + 26, yy + 26), head.upper(), family="body", size=21, weight=700, fill=T.accent)
            bf = tu.fit_font_size(body.strip(), "body", cw - 52, ch - 92, start=34, minimum=20, weight=400, line_height=1.32)
            ty = yy + 66
            for line in tu.wrap(body.strip(), bf, cw - 52)[:12]:
                c.text((x + 26, ty), line, family="body", size=bf.size, fill=T.fg_2)
                ty += int(bf.size * 1.3)
    if s.note:
        _note_strip(c, s.note)


def _recap(c: Canvas, s: Scene) -> None:
    c.d.rectangle([0, 0, W, H], fill=T.surface_warm)
    c.d.rectangle([0, 0, 26, H], fill=T.accent)
    _brand(c)
    _kicker(c, s.kicker or "TỔNG KẾT", 150)
    title_f = tu.fit_font_size(s.title or "Tổng kết", "display", CONTENT_W - 60, 110, start=62, minimum=36, weight=800)
    c.text((MARGIN, 190), s.title or "Tổng kết", family="display", size=title_f.size, weight=800, fill=T.fg)
    y = 190 + int(title_f.size * 1.15) + 24
    c.rule(MARGIN, y, W - MARGIN, y, T.border, 2)
    y += 26

    items = list(s.bullets) or list(s.lines)
    has_prose = bool(s.bullets and s.lines)
    prose_h = 0
    if has_prose:
        prose_h = 132
    avail = BOTTOM - y - prose_h - 20
    size = 40
    while size > 22:
        f = tu.font("body", size, 400)
        if tu.bullets_fit(items, f, CONTENT_W - 110, avail, 1.36, 16):
            break
        size -= 2
    f = tu.font("body", size, 400)
    for item in items:
        c.d.ellipse([MARGIN + 4, y + 8, MARGIN + 30, y + 34], fill=T.success)
        c.text((MARGIN + 17, y + 21), "v", family="body", size=20, weight=700, fill=T.accent_on, anchor="mm")
        for line in tu.wrap(item, f, CONTENT_W - 110):
            c.text((MARGIN + 54, y), line, family="body", size=size, fill=T.fg)
            y += int(size * 1.36)
        y += 16
    if has_prose:
        prose = " ".join(line for line in s.lines if line)
        pf = tu.fit_font_size(prose, "serif", CONTENT_W - 120, prose_h - 34, start=32, minimum=22, weight=400, line_height=1.32)
        lines = tu.wrap(prose, pf, CONTENT_W - 120)[:3]
        ph = int(len(lines) * pf.size * 1.32 + 40)
        py = BOTTOM - ph - 8
        c.panel((MARGIN, py, W - MARGIN, py + ph), T.highlight, radius=16)
        ty = py + 20
        for line in lines:
            c.text((MARGIN + 56, ty), line, family="serif", size=pf.size, fill=T.fg)
            ty += int(pf.size * 1.32)


def _outro(c: Canvas, s: Scene) -> None:
    c.d.rectangle([0, 0, W, H], fill=T.board)
    c.d.ellipse([W - 560, -260, W + 300, 600], fill=(31, 45, 55))
    c.d.ellipse([W - 400, 620, W + 400, 1420], fill=(28, 41, 50))
    c.d.rectangle([0, H - 12, W, H], fill=T.highlight)
    _kicker(c, s.kicker or "KẾT THÚC", 336, colour=T.highlight)
    f = tu.fit_font_size(s.title or "Cảm ơn các em!", "display", CONTENT_W - 220, 260, start=118, minimum=54, weight=800, line_height=1.1)
    y = 392
    for line in tu.wrap(s.title or "Cảm ơn các em!", f, CONTENT_W - 220):
        c.text((MARGIN, y), line, family="display", size=f.size, weight=800, fill=T.board_fg)
        y += int(f.size * 1.12)
    if s.sub:
        f2 = tu.fit_font_size(s.sub, "serif", CONTENT_W - 320, 220, start=42, minimum=28, weight=400, line_height=1.4)
        y += 20
        for line in tu.wrap(s.sub, f2, CONTENT_W - 320)[:4]:
            c.text((MARGIN, y), line, family="serif", size=f2.size, fill=(196, 210, 216))
            y += int(f2.size * 1.4)


# --- helpers ----------------------------------------------------------------

def _note_strip(c: Canvas, note: str) -> None:
    f = tu.fit_font_size(note, "serif", CONTENT_W - 120, 120, start=32, minimum=22, weight=400, line_height=1.3)
    lines = tu.wrap(note, f, CONTENT_W - 120)[:3]
    h = int(len(lines) * f.size * 1.3 + 44)
    y0 = H - 150 - h
    c.panel((MARGIN, y0, W - MARGIN, y0 + h), T.highlight, radius=16)
    y = y0 + 22
    for line in lines:
        c.text((MARGIN + 60, y), line, family="serif", size=f.size, fill=T.fg)
        y += int(f.size * 1.3)


def _images(c: Canvas, s: Scene, x0: float, y0: float) -> None:
    for x, y, cap in s.images:
        c.text((x0 + x, y0 + y), cap, family="body", size=18, weight=500, fill=T.muted)


_LAYOUTS = {
    "chapter": _chapter,
    "title": _title_card,
    "quote": _quote,
    "analysis": _analysis,
    "exam": _exam,
    "answer": _answer,
    "board": _board,
    "essay": _essay,
    "recap": _recap,
    "outro": _outro,
}


def render_static(scene: Scene, *, idx: int, total: int, left: str, right: str) -> Image.Image:
    """Render one full slide (without entrance animation)."""
    c = Canvas()
    _LAYOUTS[scene.kind](c, scene)
    if scene.kind not in {"chapter", "outro"}:
        _progress(c, idx, total, left, right)
    return c.img


def render_with_entrance(
    scene: Scene, progress: float, *, idx: int, total: int, left: str, right: str
) -> Image.Image:
    """Static slide + a short fade/rise entrance.

    Fades in from the warm paper tone while lifting ~16 px, honouring the
    "strong ease-out, 340 ms" motion rule from DESIGN.md.
    """
    rendered = render_static(scene, idx=idx, total=total, left=left, right=right)
    if progress >= 1.0:
        return rendered
    eased = 1 - (1 - progress) ** 3
    layer = Image.new("RGB", (W, H), T.bg)
    layer.paste(rendered, (0, int(round((1 - eased) * 16))))
    return Image.blend(Image.new("RGB", (W, H), T.bg), layer, 0.3 + 0.7 * eased)


def render_crossfade(a: Image.Image, b: Image.Image, t: float) -> Image.Image:
    """Cross-dissolve between two already-rendered slides (0 → a, 1 → b)."""
    if t <= 0:
        return a
    if t >= 1:
        return b
    return Image.blend(a, b, t)


def _verse_layout(c: Canvas, s: Scene, top: float, *, serif_size_start: int, minimum: int) -> None:
    """Draw a poem keeping its line breaks, shrinking until *all* lines fit."""
    bottom_limit = BOTTOM - (54 if s.sub else 10)
    avail = bottom_limit - top
    size = serif_size_start
    while True:
        f = tu.font("serif", size)
        total = 0.0
        lh = 1.36 if len(s.verse) > 14 else 1.44
        for line in s.verse:
            total += (len(tu.wrap(line, f, CONTENT_W - 200)) if line else 0.34) * size * lh
        if total <= avail or size <= minimum:
            break
        size -= 1
    f = tu.font("serif", size)
    lh = 1.36 if len(s.verse) > 14 else 1.44
    y = top
    for line in s.verse:
        if not line:
            y += int(size * (0.5 if len(s.verse) > 14 else 0.62))
            continue
        for wrapped in tu.wrap(line, f, CONTENT_W - 200):
            c.text((MARGIN + 66, y), wrapped, family="serif", size=size, fill=T.fg)
            y += int(size * lh)
    if s.sub:
        c.text((MARGIN + 66, BOTTOM - 44), s.sub, family="body", size=28, weight=600, fill=T.accent)

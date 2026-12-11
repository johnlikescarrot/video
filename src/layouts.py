"""HTML layouts for the lecture video.

Every slide is rendered into a single 1920x1080 canvas.  Content authors
only have to provide a ``kind`` plus a small set of fields; this module
turns those fields into HTML/CSS.
"""

from __future__ import annotations

import html
from typing import Any, Iterable, Mapping


# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------

def esc(value: Any) -> str:
    """Escape text for HTML while keeping Vietnamese Unicode intact."""
    return html.escape(str(value), quote=False)


def md(value: Any) -> str:
    """Escape *value* and convert ``**bold**`` markers to ``<strong>``."""
    text = esc(value)
    parts = text.split("**")
    out: list[str] = []
    for index, part in enumerate(parts):
        if index % 2 == 1:
            out.append(f"<strong>{part}</strong>")
        else:
            out.append(part)
    return "".join(out)


def _as_list(value: Any) -> list[Any]:
    if value is None:
        return []
    if isinstance(value, (list, tuple)):
        return list(value)
    return [value]


def _bullets(items: Iterable[Any], cls: str = "") -> str:
    lis = []
    for item in _as_list(items):
        lis.append(f"<li>{md(item)}</li>")
    return f'<ul class="bullets {cls}">' + "".join(lis) + "</ul>"


# ---------------------------------------------------------------------------
# shell
# ---------------------------------------------------------------------------

def slide_shell(
    *,
    kind: str,
    number: int,
    total: int,
    section_label: str,
    body: str,
    show_topbar: bool = True,
    show_watermark: bool = True,
) -> str:
    chrome = []
    if show_topbar:
        chrome.append(
            '<header class="topbar">'
            '<div class="brand">Ngữ văn 10 · Kỳ I 2026–2027</div>'
            f'<div class="section-label">{esc(section_label)}</div>'
            "</header>"
        )
    if show_watermark:
        chrome.append(f'<div class="watermark">{number:02d}</div>')
    footer = (
        '<footer class="footer">'
        "<span>ĐỀ THI THỬ · NGỮ VĂN LỚP 10</span>"
        f'<span class="page">{number:02d} / {total:02d}</span>'
        "</footer>"
    )
    return (
        "<!doctype html>"
        '<html lang="vi"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=1920,height=1080">'
        f"<title>{int(number):02d}</title>"
        "<style>\n" + _read_css() + "\n</style></head>"
        '<body>'
        f'<div class="slide {kind}">'
        + "".join(chrome)
        + f'<main class="content">{body}</main>'
        + footer
        + "</div></body></html>"
    )


_CSS_CACHE: str | None = None


def _read_css() -> str:
    global _CSS_CACHE
    if _CSS_CACHE is None:
        css_path = __import__("pathlib").Path(__file__).with_name("styles.css")
        _CSS_CACHE = css_path.read_text(encoding="utf-8")
    return _CSS_CACHE


# ---------------------------------------------------------------------------
# layouts
# ---------------------------------------------------------------------------

def render_title(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    subtitle = slide.get("subtitle", "")
    kicker = slide.get("kicker", "NGỮ VĂN 10 · ĐỀ THI THỬ")
    meta = _as_list(slide.get("meta"))
    meta_html = "".join(f"<span>{esc(item)}</span>" for item in meta)
    body = (
        '<div class="title-wrap">'
        f'<div class="kicker">{esc(kicker)}</div>'
        f'<h1 class="title">{md(title)}</h1>'
        f'<div class="subtitle">{md(subtitle)}</div>'
        f'<div class="meta">{meta_html}</div>'
        "</div>"
        '<div class="ornament"></div>'
    )
    return slide_shell(
        kind="title-slide",
        number=number,
        total=total,
        section_label=section,
        body=body,
        show_topbar=False,
        show_watermark=False,
    )


def render_section(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    num = slide.get("number", "")
    title = slide.get("title", "")
    subtitle = slide.get("subtitle", "")
    items = _as_list(slide.get("items"))
    progress = "".join(f'<i class="{"on" if i < len(items) else ""}"></i>' for i in range(len(items)))
    body = (
        f'<div class="section-number">{esc(num)}</div>'
        f'<h1 class="title">{md(title)}</h1>'
        f'<div class="subtitle">{md(subtitle)}</div>'
        f'<div class="progress">{progress}</div>'
    )
    return slide_shell(
        kind="section-slide",
        number=number,
        total=total,
        section_label=section,
        body=body,
        show_topbar=False,
    )


def render_bullets(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    lead = slide.get("lead")
    bullets = slide.get("bullets", [])
    callout = slide.get("callout")
    compact = slide.get("compact", False)

    body = f'<h1 class="title{" small" if compact else ""}">{md(title)}</h1>'
    if lead:
        body += f'<div class="lead">{md(lead)}</div>'
    body += _bullets(bullets, "compact" if compact else "")

    if callout:
        body += (
            '<div class="callout">'
            f'<div class="label">{esc(callout.get("label", "ĐIỂM NHANH"))}</div>'
            f'<p>{md(callout.get("text", ""))}</p>'
            "</div>"
        )
    return slide_shell(kind="bullets-slide", number=number, total=total, section_label=section, body=body)


def render_two_col(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    lead = slide.get("lead")
    cols = _as_list(slide.get("cols")) or []
    cols_html = []
    for col in cols:
        variant = "muted-col" if col.get("variant") == "muted" else ""
        cols_html.append(
            f'<section class="col {variant}">'
            f'<h3>{md(col.get("heading", ""))}</h3>'
            f"{_bullets(col.get('bullets', []))}"
            "</section>"
        )
    body = f'<h1 class="title small">{md(title)}</h1>'
    if lead:
        body += f'<div class="lead">{md(lead)}</div>'
    body += f'<div class="cols">{"".join(cols_html)}</div>'
    return slide_shell(kind="two-col-slide", number=number, total=total, section_label=section, body=body)


def render_question(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    q = slide.get("question", {})
    badge = q.get("badge", "CÂU")
    points = q.get("points", "")
    title = q.get("title", slide.get("title", ""))
    text = q.get("text", "")
    excerpt = q.get("excerpt")
    answer = q.get("answer")

    body = (
        '<div class="q-head">'
        f'<span class="q-badge">{esc(badge)}</span>'
        f'<span class="q-points">{esc(points)}</span>'
        "</div>"
        f'<h1 class="q-title">{md(title)}</h1>'
        f'<div class="q-text">{md(text)}</div>'
    )
    if excerpt:
        lines = "".join(
            f"<p>{md(line)}</p>" if line else "<p>&nbsp;</p>"
            for line in _as_list(excerpt)
        )
        body += (
            '<div class="excerpt">'
            '<div class="label">Đoạn thơ trong đề</div>'
            f"{lines}"
            "</div>"
        )
    if answer:
        body += f'<div class="answer-chip">{md(answer)}</div>'
    return slide_shell(kind="question-slide", number=number, total=total, section_label=section, body=body)


def render_analysis(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    ref = slide.get("ref", "")
    title = slide.get("title", "")
    bullets = slide.get("bullets", [])
    cards = _as_list(slide.get("side_cards"))
    cards_html = []
    for card in cards:
        variant = "amber" if card.get("variant") == "amber" else ""
        cards_html.append(
            f'<aside class="side-card {variant}">'
            f'<div class="label">{esc(card.get("label", ""))}</div>'
            f'<p>{md(card.get("text", ""))}</p>'
            "</aside>"
        )
    body = (
        f'<div class="ref">{esc(ref)}</div>'
        f'<h1 class="title small">{md(title)}</h1>'
        '<div class="analysis-grid">'
        f'<section class="analysis-main">{_bullets(bullets)}</section>'
        f'<div class="analysis-side">{"".join(cards_html)}</div>'
        "</div>"
    )
    return slide_shell(kind="analysis-slide", number=number, total=total, section_label=section, body=body)


def render_quote(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    lines = _as_list(slide.get("lines", []))
    note = slide.get("note")
    body_parts = ['<div class="poem">']
    for line in lines:
        if line is None or line == "":
            body_parts.append('<div class="stanza-gap"></div>')
        else:
            body_parts.append(f'<div class="poem-line">{esc(line)}</div>')
    body_parts.append("</div>")
    if note:
        body_parts.append(f'<div class="quote-note">{md(note)}</div>')
    body = "".join(body_parts)
    return slide_shell(kind="quote-slide", number=number, total=total, section_label=section, body=body)


def render_table(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    lead = slide.get("lead")
    columns = _as_list(slide.get("columns"))
    rows = _as_list(slide.get("rows"))
    head = "".join(f"<th>{md(c)}</th>" for c in columns)
    body_rows = []
    for row in rows:
        cells = "".join(f"<td>{md(cell)}</td>" for cell in row)
        body_rows.append(f"<tr>{cells}</tr>")
    body = f'<h1 class="title small">{md(title)}</h1>'
    if lead:
        body += f'<div class="lead">{md(lead)}</div>'
    body += (
        '<div class="table-wrap"><table><thead><tr>'
        f"{head}</tr></thead><tbody>{''.join(body_rows)}</tbody></table></div>"
    )
    return slide_shell(kind="table-slide", number=number, total=total, section_label=section, body=body)


def render_steps(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    lead = slide.get("lead")
    steps = _as_list(slide.get("steps"))
    steps_html = []
    for step in steps:
        steps_html.append(
            '<div class="step">'
            f'<div class="num">{esc(step.get("num", ""))}</div>'
            f'<h3>{md(step.get("title", ""))}</h3>'
            f'<p>{md(step.get("text", ""))}</p>'
            "</div>"
        )
    body = f'<h1 class="title small">{md(title)}</h1>'
    if lead:
        body += f'<div class="lead">{md(lead)}</div>'
    body += f'<div class="steps">{"".join(steps_html)}</div>'
    return slide_shell(kind="steps-slide", number=number, total=total, section_label=section, body=body)


def render_sample(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    lead = slide.get("lead")
    paragraphs = _as_list(slide.get("paragraphs"))
    paras_html = "".join(
        f'<p class="{"indent" if p.get("indent") else ""}">{md(p.get("text", ""))}</p>'
        if isinstance(p, Mapping)
        else f"<p>{md(p)}</p>"
        for p in paragraphs
    )
    body = f'<h1 class="title small">{md(title)}</h1>'
    if lead:
        body += f'<div class="lead">{md(lead)}</div>'
    body += f'<div class="sample-body">{paras_html}</div>'
    return slide_shell(kind="sample-slide", number=number, total=total, section_label=section, body=body)


def render_closing(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    title = slide.get("title", "")
    subtitle = slide.get("subtitle", "")
    chips = _as_list(slide.get("chips"))
    chips_html = "".join(f"<span>{esc(chip)}</span>" for chip in chips)
    body = (
        f'<div class="kicker">{esc(slide.get("kicker", "LỜI KẾT"))}</div>'
        f'<h1 class="title">{md(title)}</h1>'
        f'<div class="subtitle">{md(subtitle)}</div>'
        f'<div class="closing-list">{chips_html}</div>'
    )
    return slide_shell(
        kind="closing-slide",
        number=number,
        total=total,
        section_label=section,
        body=body,
        show_topbar=False,
    )


_RENDERERS = {
    "title": render_title,
    "section": render_section,
    "bullets": render_bullets,
    "two_col": render_two_col,
    "question": render_question,
    "analysis": render_analysis,
    "quote": render_quote,
    "table": render_table,
    "steps": render_steps,
    "sample": render_sample,
    "closing": render_closing,
}


def render_slide(slide: Mapping[str, Any], number: int, total: int, section: str) -> str:
    kind = str(slide.get("kind", "bullets"))
    renderer = _RENDERERS.get(kind)
    if renderer is None:
        renderer = render_bullets
    return renderer(slide, number, total, section)

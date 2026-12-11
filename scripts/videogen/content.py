"""Content model: parse narration markdown into typed pages.

Narration files live in ``content/narration/*.md``. Each file is one *act* of
the film; inside it, every ``## `` heading starts a page. Directives in the
heading give the renderer a page archetype:

    ## [open] PHẦN I — ĐỌC HIỂU
    ## [question 1] Xác định thể thơ và bố cục…
    ## [quote] Mùa xuân nho nhỏ
    ## [answer 1] Đáp án gợi ý
    ## [note] Ba lỗi thường gặp
    ## [end] Kết

Body lines under a heading are the narration. Bullets (``- ``) become the page
body; indented bullets (``  - ``) become evidence lines under a bullet;
``|`` tables become marking-criteria rows; ``> `` lines become quote text.

The narration text itself is what gets spoken, so the page body is always a
*subset* of the narration: the page shows the quotation, the narration reads it
aloud with commentary around it.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path
from typing import Iterable

ROOT = Path(__file__).resolve().parents[2]
NARRATION_DIR = ROOT / "content" / "narration"

_HEADING_RE = re.compile(r"^##\s+(?:\[([a-z]+)(\s+\d+)?\]\s*)?(.+?)\s*$")
_DIRECTIVE_RE = re.compile(r"^@([a-z-]+):\s*(.*)$")


@dataclass
class Page:
    kind: str
    title: str
    paras: list[str] = field(default_factory=list)
    body: list[str] = field(default_factory=list)
    evidence: list[list[str]] = field(default_factory=list)
    quote: list[str] = field(default_factory=list)
    attribution: str = ""
    criteria: list[tuple[str, str]] = field(default_factory=list)
    narration: str = ""
    act: str = ""
    act_title: str = ""
    act_short: str = ""
    number: int | None = None
    marks: str = ""
    level: str = ""

    @property
    def spoken(self) -> str:
        return " ".join(self.narration.split())


def _flush_para(buf: list[str]) -> str:
    return " ".join(" ".join(buf).split())


def parse_file(path: Path) -> tuple[str, str, list[Page]]:
    raw = path.read_text(encoding="utf-8")
    lines = raw.splitlines()

    act_title = ""
    act_short = ""
    act_label = path.stem
    for line in lines:
        if line.startswith("# "):
            act_title = line[2:].strip()
        if line.startswith("@act:"):
            act_label = line.split(":", 1)[1].strip()
        if line.startswith("@short:"):
            act_short = line.split(":", 1)[1].strip()
        if act_title and act_short:
            break
    act_short = act_short or act_title.split("—")[0].strip()

    pages: list[Page] = []
    cur: Page | None = None
    narration_buf: list[str] = []
    last_bullet = -1

    def close():
        nonlocal cur, narration_buf, last_bullet
        if cur is not None:
            cur.narration = _flush_para(narration_buf)
            # Keep the spoken paragraphs separately so a lecture page can show
            # its argument as body copy instead of a wall of one sentence.
            cur.paras = [p.strip() for p in narration_buf if p.strip()]
            cur.act = act_label
            cur.act_title = act_title
            cur.act_short = act_short
            pages.append(cur)
        narration_buf = []
        last_bullet = -1

    for line in lines:
        if line.startswith("# ") and not line.startswith("## "):
            continue
        m = _HEADING_RE.match(line)
        if m:
            close()
            directive, num, title = m.group(1) or "lecture", m.group(2), m.group(3)
            kind = directive
            cur = Page(kind=kind, title=title.strip())
            if num:
                cur.number = int(num.strip())
            if kind in {"question", "answer"} and cur.number is None:
                nm = re.match(r"(?:Câu\s+)?(\d+)", title)
                if nm:
                    cur.number = int(nm.group(1))
            continue
        if cur is None:
            continue
        stripped = line.strip()
        if not stripped:
            if narration_buf and narration_buf[-1] != "":
                narration_buf.append("")
            continue
        # --- render directives -------------------------------------------
        d = _DIRECTIVE_RE.match(stripped)
        if d:
            key, val = d.group(1), d.group(2).strip()
            if key == "marks":
                cur.marks = val
            elif key == "level":
                cur.level = val
            elif key == "attribution":
                cur.attribution = val
            elif key == "skip-render":
                continue
            continue
        # --- page body ----------------------------------------------------
        if stripped.startswith("|"):
            cells = [c.strip() for c in stripped.strip("|").split("|")]
            if len(cells) >= 2 and not set(cells[0]) <= {"-", ":", " "}:
                cur.criteria.append((cells[0], " | ".join(cells[1:])))
            continue
        if stripped.startswith("> "):
            cur.quote.append(stripped[2:].strip())
            continue
        # Indentation is semantic: a nested bullet is evidence under the
        # bullet above it, so it must be read before stripping the line.
        indent = len(line) - len(line.lstrip(" "))
        if stripped.startswith("- "):
            if indent >= 2 and last_bullet >= 0:
                cur.evidence[last_bullet].append(stripped[2:].strip())
            else:
                cur.body.append(stripped[2:].strip())
                cur.evidence.append([])
                last_bullet = len(cur.body) - 1
            continue
        narration_buf.append(stripped)
    close()
    return act_label, act_title, pages


def load_acts() -> list[tuple[str, str, list[Page]]]:
    files = sorted(NARRATION_DIR.glob("*.md"))
    if not files:
        raise FileNotFoundError(f"no narration files in {NARRATION_DIR}")
    return [parse_file(f) for f in files]


def all_pages() -> list[Page]:
    out: list[Page] = []
    for _, _, pages in load_acts():
        out.extend(pages)
    return out


def word_count(pages: Iterable[Page]) -> int:
    return sum(len(p.spoken.split()) for p in pages)

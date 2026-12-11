"""Parse the lecture script (markdown-ish DSL) into structured slides.

Authoring format — `video/content/script/*.md`, files sorted by name:

    # SECTION <kicker> | <section title>
    @short Phần I · Đọc hiểu
    ## <slide title>
    TAG Mức độ: Biết · 0,5 điểm
    - bullet point (supports **bold**)
    QUOTE Bến cũ nằm phơi nắng úa vàng      <- optional verse / quotation block
    SAY Nội dung thuyết minh cho slide này. Các dòng tiếp theo
    không có tiền tố cũng được nối vào lời thuyết minh.

`## !verse <title>` renders a verse-only slide (poem reading).
Blank lines are ignored. `SAY` is mandatory: every slide must be narrated,
because the video timeline is driven by narration length.
"""
from __future__ import annotations

import glob
import os
import re
from dataclasses import dataclass, field


@dataclass
class Slide:
    title: str
    section: str
    section_short: str
    kicker: str = ""
    chips: list[str] = field(default_factory=list)
    bullets: list[str] = field(default_factory=list)
    quote: list[str] = field(default_factory=list)
    quote_meta: str = ""
    narration: str = ""
    kind: str = "content"
    pause: float = 0.0          # seconds of deliberate silence (exam simulation)

    @property
    def fingerprint(self) -> str:
        import hashlib

        h = hashlib.sha1()
        for part in (self.title, self.narration, "|".join(self.bullets), "|".join(self.quote)):
            h.update(part.encode("utf-8"))
            h.update(b"\0")
        return h.hexdigest()[:16]


@dataclass
class Section:
    file: str
    kicker: str
    title: str
    short: str
    slides: list[Slide] = field(default_factory=list)


def _clean(line: str) -> str:
    return line.strip()


def parse_file(path: str) -> Section:
    with open(path, encoding="utf-8") as fh:
        raw = fh.read()

    section = None
    sections: list[Section] = []
    slide: Slide | None = None
    saying = False

    for raw_line in raw.splitlines():
        line = _clean(raw_line)
        if not line:
            if saying:
                slide.narration += "\n"
            continue

        if line.startswith("# SECTION"):
            header = line[len("# SECTION"):].strip()
            kicker, _, title = header.partition("|")
            section = Section(file=os.path.basename(path), kicker=kicker.strip(),
                              title=title.strip() or kicker.strip(), short=kicker.strip())
            sections.append(section)
            slide, saying = None, False
            continue

        if line.startswith("@short"):
            section.short = line[len("@short"):].strip()
            continue

        if line.startswith("## "):
            if section is None:
                raise ValueError(f"{path}: slide before '# SECTION' header")
            title = line[3:].strip()
            kind = "content"
            for tag, k in (("!verse", "verse"), ("!cover", "cover"),
                           ("!divider", "divider"), ("!outro", "outro"),
                           ("!pause", "pause")):
                if title.startswith(tag):
                    kind, title = k, title[len(tag):].strip()
                    break
            slide = Slide(title=title, section=section.title, section_short=section.short,
                          kicker=section.kicker, kind=kind)
            section.slides.append(slide)
            saying = False
            continue

        if slide is None:
            continue

        if line.startswith("SAY "):
            slide.narration = (slide.narration + " " + line[4:]).strip() if saying else line[4:].strip()
            saying = True
            continue
        if line.startswith("PAUSE "):
            slide.pause = float(line[6:].strip())
            saying = False
            continue
        if line.startswith("TAG "):
            slide.chips.append(line[4:].strip())
            saying = False
            continue
        if line.startswith("QUOTE "):
            slide.quote.append(line[6:].strip())
            saying = False
            continue
        if line.startswith("QMETA "):
            slide.quote_meta = line[6:].strip()
            saying = False
            continue
        if line.startswith("- "):
            slide.bullets.append(line[2:].strip())
            saying = False
            continue

        if saying:
            slide.narration += " " + line
        else:
            slide.bullets.append(line)

    return sections[0] if sections else Section(file=os.path.basename(path), kicker="", title="", short="")


def load_script(script_dir: str) -> list[Section]:
    files = sorted(glob.glob(os.path.join(script_dir, "*.md")))
    if not files:
        raise FileNotFoundError(f"No script files in {script_dir}")
    sections: list[Section] = []
    for path in files:
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
        # A file may hold several sections; parse them all in order.
        chunks = re.split(r"(?m)^# SECTION", text)
        if len(chunks) == 1:
            sections.append(parse_file(path))
            continue
        for i, chunk in enumerate(chunks[1:], start=1):
            tmp = path + f".part{i}.md"
            with open(tmp, "w", encoding="utf-8") as fh:
                fh.write("# SECTION" + chunk)
            try:
                sec = parse_file(tmp)
            finally:
                os.remove(tmp)
            sec.file = os.path.basename(path)
            sections.append(sec)
    return [s for s in sections if s.slides]


def flatten(sections: list[Section]) -> list[Slide]:
    out: list[Slide] = []
    for sec in sections:
        out.extend(sec.slides)
    return out


def validate(sections: list[Section]) -> list[str]:
    problems = []
    for sec in sections:
        if not sec.title:
            problems.append(f"{sec.file}: missing '# SECTION kicker | title' header")
        for sl in sec.slides:
            if len(sl.narration) < 120:
                problems.append(f"{sec.file} :: '{sl.title}' — narration too short "
                                f"({len(sl.narration)} chars); every slide needs >= 120.")
            if sl.kind == "pause" and sl.pause < 60:
                problems.append(f"{sec.file} :: '{sl.title}' — pause slide shorter than 60s")
            if len(sl.narration) > 1400:
                problems.append(f"{sec.file} :: '{sl.title}' — narration very long "
                                f"({len(sl.narration)} chars); split the slide.")
            if len(sl.bullets) > 7:
                problems.append(f"{sec.file} :: '{sl.title}' — {len(sl.bullets)} bullets; "
                                f"keep <= 7 (one idea per frame).")
    return problems


def stats(slides: list[Slide]) -> dict:
    chars = sum(len(s.narration) for s in slides)
    return {
        "slides": len(slides),
        "narration_chars": chars,
        "est_minutes_at_3_5_cps": round(chars / 3.5 / 60, 1),
    }

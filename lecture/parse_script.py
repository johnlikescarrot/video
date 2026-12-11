"""Parse the narration script into scene blocks.

The script is a Markdown file where every ``## NN · Title`` heading starts
a scene. A following blockquote line (``> ...``) is a design note that is
never read aloud; everything else is narration, shown as animated
subtitles and optionally synthesised to audio.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

HEADING = re.compile(r"^##\s+(?P<num>\d+)\s*[·\-–]\s*(?P<title>.+?)\s*$")
SENTENCE = re.compile(r"(?<=[.!?…])\s+(?=[A-ZÀ-Ỹ“\"])")


@dataclass
class Scene:
    number: int
    title: str
    note: str = ""
    paragraphs: list[str] = field(default_factory=list)

    @property
    def narration(self) -> str:
        return "\n\n".join(self.paragraphs)

    @property
    def sentences(self) -> list[str]:
        out: list[str] = []
        for para in self.paragraphs:
            out.extend(s.strip() for s in SENTENCE.split(para) if s.strip())
        return out

    @property
    def words(self) -> int:
        return len(self.narration.split())


def parse(path: str | Path) -> tuple[list[Scene], str]:
    text = Path(path).read_text(encoding="utf-8")
    # Drop the document preamble (before the first scene heading).
    parts = re.split(r"^(##\s+\d+.*)$", text, flags=re.M)
    preamble = parts[0]
    scenes: list[Scene] = []
    for i in range(1, len(parts), 2):
        heading, body = parts[i], parts[i + 1]
        m = HEADING.match(heading.strip())
        if not m:
            raise ValueError(f"Unparsable heading: {heading!r}")
        note_lines, para_lines = [], []
        for raw in body.splitlines():
            line = raw.strip()
            if line.startswith(">"):
                note_lines.append(line.lstrip("> ").strip())
            elif line:
                para_lines.append(line)
            elif para_lines and para_lines[-1] != "":
                para_lines.append("")
        paragraphs = [p.strip() for p in "\n".join(para_lines).split("\n\n") if p.strip()]
        scenes.append(
            Scene(
                number=int(m.group("num")),
                title=m.group("title").strip(),
                note=" ".join(note_lines),
                paragraphs=paragraphs,
            )
        )
    if not scenes:
        raise ValueError("No scenes found in script")
    return scenes, preamble


def estimate_seconds(scene: Scene, wpm: float = 152.0, floor: float = 18.0) -> float:
    return max(floor, scene.words / wpm * 60.0)

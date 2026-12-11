"""Film model: scenes, sections, timing and the render registry.

A *film* is an ordered list of scenes. A scene has a renderer `kind`, a params
dict, optional narration (spoken by TTS) and a minimum on-screen time. The
builder resolves narration text into audio, measures it, and derives the exact
duration of every scene, so the finished film can be inspected scene by scene.
"""
from __future__ import annotations

import json
import math
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable

from . import tokens as T

RENDERERS: dict[str, Callable] = {}


def renderer(kind: str):
    def deco(fn):
        RENDERERS[kind] = fn
        return fn
    return deco


@dataclass
class Scene:
    id: str
    kind: str
    params: dict[str, Any] = field(default_factory=dict)
    narration: str = ""
    hold: float = 0.0            # deliberate silence on screen after speech
    pad: float = T.SCENE_PAD     # breathing room after the last word
    min_duration: float = 3.0
    section: str = ""            # display label for chrome/footer
    chapter: str = ""            # "01".."09"
    audio: Path | None = None
    audio_duration: float = 0.0

    def estimated_speech(self, wpm: int = T.WORDS_PER_MINUTE) -> float:
        words = len(self.narration.split())
        return max(2.0, words / wpm * 60.0)

    def duration(self) -> float:
        speech = self.audio_duration if self.audio_duration else self.estimated_speech()
        return round(max(self.min_duration, self.hold, speech + (self.pad if self.narration else 0.0)), 3)

    def to_meta(self) -> dict:
        return {
            "id": self.id, "kind": self.kind, "section": self.section,
            "chapter": self.chapter, "duration": self.duration(),
            "narration_words": len(self.narration.split()),
        }


@dataclass
class Film:
    title: str
    scenes: list[Scene] = field(default_factory=list)
    meta: dict = field(default_factory=dict)

    def add(self, scene: Scene) -> Scene:
        self.scenes.append(scene)
        return scene

    # ------------------------------------------------------------- timing
    def scene_starts(self) -> list[float]:
        t, starts = 0.0, []
        for s in self.scenes:
            starts.append(round(t, 3))
            t += s.duration()
        return starts

    def total(self) -> float:
        return round(sum(s.duration() for s in self.scenes), 3)

    def chapters(self) -> list[dict]:
        out, starts = [], self.scene_starts()
        for s, start in zip(self.scenes, starts):
            if s.chapter and (not out or out[-1]["no"] != s.chapter):
                out.append({"no": s.chapter, "title": s.params.get("chapter_title", s.section),
                            "start": start})
        return out

    def timeline(self) -> dict:
        starts = self.scene_starts()
        return {
            "title": self.title,
            "total_seconds": self.total(),
            "total_hms": hms(self.total()),
            "scene_count": len(self.scenes),
            "narration_words": sum(len(s.narration.split()) for s in self.scenes),
            "chapters": self.chapters(),
            "scenes": [
                {**s.to_meta(), "start": st} for s, st in zip(self.scenes, starts)
            ],
        }

    def write_timeline(self, path: str | Path):
        Path(path).write_text(json.dumps(self.timeline(), ensure_ascii=False, indent=2),
                              encoding="utf-8")


def hms(seconds: float) -> str:
    seconds = int(round(seconds))
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{s:02d}"


def mmss(seconds: float) -> str:
    seconds = int(round(seconds))
    m, s = divmod(seconds, 60)
    return f"{m:02d}:{s:02d}"


SECTIONS = {
    "open": "MỞ ĐẦU",
    "method": "PHƯƠNG PHÁP",
    "read": "ĐỌC HIỂU",
    "write": "VIẾT",
    "exam": "PHÒNG THI",
    "close": "KẾT",
}

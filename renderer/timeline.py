"""Timeline: turn parsed sections + narration durations into exact frame spans.

Rules
-----
* A scene starts 0.35 s before its narration (the entrance animation plays
  while the narrator takes a breath) and ends 1.1 s after it finishes.
* Chapter cards get a longer tail so the viewer can read the title.
* Consecutive scenes cross-dissolve for 0.45 s; chapter boundaries get 0.9 s.
* The video duration is therefore ``sum(durations) - sum(crossfades)``.
"""
from __future__ import annotations

from dataclasses import dataclass, field

from .audio import wav_duration
from .slides import Scene

LEAD_IN = 0.35
TAIL = 1.15
CHAPTER_TAIL = 2.4
XFADE = 0.45
CHAPTER_XFADE = 0.9


@dataclass(slots=True)
class Span:
    scene: Scene
    narration: str
    audio: str
    audio_duration: float
    chapter: str = ""
    chapter_label: str = ""
    start: float = 0.0      # video start of the scene's stable (post-xfade) state
    end: float = 0.0        # video end (start of the next scene)
    xfade_in: float = 0.0   # length of the cross-dissolve that opens this scene

    @property
    def duration(self) -> float:
        return self.end - self.start


@dataclass(slots=True)
class Timeline:
    spans: list[Span]
    chapters: list[str] = field(default_factory=list)

    @property
    def duration(self) -> float:
        return self.spans[-1].end if self.spans else 0.0

    def scene_at(self, t: float) -> int:
        """Index of the last span whose ``start`` <= t (binary search)."""
        lo, hi = 0, len(self.spans) - 1
        if t <= self.spans[0].start:
            return 0
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if self.spans[mid].start <= t:
                lo = mid
            else:
                hi = mid - 1
        return lo


def build(spans: list[Span], *, tail_scale: float = 1.0) -> Timeline:
    """Assign start/end times. Mutates and returns the same Span objects."""
    t = 0.0
    prev_chapter: str | None = None
    chapters: list[str] = []
    for i, span in enumerate(spans):
        xfade = 0.0
        if i > 0:
            chapter_changed = span.scene.kind == "chapter" or (
                prev_chapter is not None and span.chapter != prev_chapter
            )
            xfade = CHAPTER_XFADE if chapter_changed else XFADE
        tail = CHAPTER_TAIL if span.scene.kind in {"chapter", "outro"} else TAIL
        tail *= tail_scale
        span.xfade_in = xfade
        span.start = t - xfade if i > 0 else 0.0
        span.end = max(
            span.start + max(span.audio_duration + LEAD_IN + tail, 2.4),
            span.start + 1.0,
        )
        t = span.end
        if span.scene.kind == "chapter" and span.chapter and span.chapter not in chapters:
            chapters.append(span.chapter)
        prev_chapter = span.chapter
    return Timeline(spans=spans, chapters=chapters)


def spans_from_sections(
    sections,
    audio_files: dict[str, str],
    narration: dict[str, str] | None = None,
) -> list[Span]:
    """Pair sections with their narration audio.

    Section *names* are human-readable and may collide (two recap cards often
    share a title), so ``audio_files`` is keyed by a stable, unique build key
    supplied in the same order as ``sections``. Dict insertion order is the
    contract here.
    """
    paths = list(audio_files.values())
    if len(paths) != len(sections):
        raise KeyError(f"audio/section mismatch: {len(paths)} audio files for {len(sections)} sections")
    narr = narration or {}
    narr_values = list(narr.values()) if len(narr) == len(sections) else []
    spans: list[Span] = []
    for i, (sec, path) in enumerate(zip(sections, paths)):
        text = narr_values[i] if narr_values else narr.get(sec.name, "")
        spans.append(
            Span(
                scene=sec.scene,
                narration=text,
                audio=path,
                audio_duration=wav_duration(path),
                chapter=sec.chapter,
                chapter_label=getattr(sec, "chapter_label", ""),
            )
        )
    return spans

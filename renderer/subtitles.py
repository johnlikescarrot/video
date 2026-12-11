"""Subtitle export: one SRT cue per scene, plus chapter markers.

The SRT is a *summary* track for accessibility and quick scanning: each cue
carries the scene's kicker + title (or the first line of the poem/prose). It is
deliberately not a word-level karaoke track — for a 100-minute lesson, scene
cues are what learners actually navigate with.
"""
from __future__ import annotations

from pathlib import Path

from .slides import Scene
from .timeline import Timeline


def _fmt(t: float) -> str:
    if t < 0:
        t = 0.0
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def cue_text(scene: Scene, max_chars: int = 170) -> str:
    head = scene.kicker or ""
    body = scene.title or (scene.verse[0] if scene.verse else "")
    if not body and scene.lines:
        body = scene.lines[0]
    if not body and scene.bullets:
        body = scene.bullets[0]
    text = f"{head}\n{body}" if head and body else (body or head)
    text = text.strip()
    if len(text) > max_chars:
        text = text[: max_chars - 1].rstrip() + "…"
    return text


def write_srt(timeline: Timeline, path: Path) -> Path:
    lines: list[str] = []
    for i, span in enumerate(timeline.spans, 1):
        start = span.start + (span.xfade_in / 2)
        end = span.end - 0.05
        if end <= start:
            end = start + 0.5
        lines.append(str(i))
        lines.append(f"{_fmt(start)} --> {_fmt(end)}")
        lines.append(cue_text(span.scene))
        lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")
    return path


def write_chapters(timeline: Timeline, path: Path) -> Path:
    """YouTube-style chapter list (first line must be 0:00)."""
    out = ["00:00 Mở đầu"]
    seen: set[str] = set()
    for span in timeline.spans:
        if span.scene.kind != "chapter":
            continue
        title = span.scene.title or span.scene.kicker
        key = title[:60]
        if not title or key in seen:
            continue
        seen.add(key)
        # chapter card starts with a chapter crossfade; land just after it
        t = max(0.0, span.start + span.xfade_in)
        m, s = divmod(int(t), 60)
        out.append(f"{m:02d}:{s:02d} {title}")
    path.write_text("\n".join(out) + "\n", encoding="utf-8")
    return path


def write_vtt(timeline: Timeline, path: Path) -> Path:
    lines = ["WEBVTT", ""]
    for span in timeline.spans:
        start = span.start + (span.xfade_in / 2)
        end = max(span.end - 0.05, start + 0.5)
        lines.append(f"{_fmt(start).replace(',', '.')} --> {_fmt(end).replace(',', '.')}")
        lines.append(cue_text(span.scene))
        lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")
    return path

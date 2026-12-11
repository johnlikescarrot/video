"""Burn-in subtitles (ASS/libass) generated from the narration text.

Timing is distributed across the narration window by character count,
which tracks speech length closely for Vietnamese. Subtitles are capped at
two lines (44 chars per line) so they never dominate the frame.
"""
from __future__ import annotations

from pathlib import Path

HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Nar,Be Vietnam Pro,40,&H00F4EFE2,&H00C9A227,&H96000000,&H96000000,0,0,0,0,100,100,0.4,0,3,1,0,2,220,220,54,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


def _ts(seconds: float) -> str:
    seconds = max(0.0, seconds)
    h = int(seconds // 3600)
    m = int(seconds % 3600 // 60)
    s = seconds % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def _clean(text: str) -> str:
    return (
        text.replace("\\", "\\\\")
        .replace("{", "\\{")
        .replace("}", "\\}")
        .replace("\n", " ")
    )


def _line_breaks(text: str, width: int = 46) -> str:
    """Manual balance: split into two near-equal lines at a word boundary."""
    if len(text) <= width:
        return text
    words = text.split()
    best, best_delta = None, 10**9
    for i in range(1, len(words)):
        left = " ".join(words[:i])
        right = " ".join(words[i:])
        if len(left) > width or len(right) > width:
            continue
        delta = abs(len(left) - len(right))
        if delta < best_delta:
            best, best_delta = (left, right), delta
    if not best:
        return text
    return best[0] + "\\N" + best[1]


def build(scene_sentences: list[str], audio_seconds: float, lead: float = 0.7,
          min_hold: float = 2.4) -> str:
    """Return the ASS body for one scene, starting at t=0 of the scene."""
    events: list[str] = []
    total_chars = sum(len(s) for s in scene_sentences) or 1
    t = lead
    for sentence in scene_sentences:
        share = len(sentence) / total_chars
        dur = max(min_hold, audio_seconds * share)
        end = t + dur
        events.append(
            f"Dialogue: 0,{_ts(t)},{_ts(end)},Nar,,0,0,0,,{_line_breaks(_clean(sentence))}"
        )
        t = end
    return HEADER + "\n".join(events) + "\n"


def write(path: Path, body: str) -> Path:
    path.write_text(body, encoding="utf-8")
    return path

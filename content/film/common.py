"""
common.py — scene constructors and the film registry.

A scene is a plain dict. Only two fields are required: `id` and `narration`
(empty string means a silent hold, e.g. exam-room time). Every other field is
optional and documented below.

    id          stable slug, used for plate filenames and QA reports
    kind        title | agenda | divider | poem | question | explain | compare
                | steps | table | quote | closing      (default: explain)
    duration    explicit seconds. If omitted, the duration is derived from the
                measured narration length (+ `tail`), or `min_hold` when silent.
    narration   Vietnamese script for TTS. Empty string = silent scene.
    min_hold    minimum seconds on screen (default 4)
    tail        seconds of silence after narration (default 1.2)
    caption     short on-screen label used by the QA contact sheet

    part        int, chapter number
    header_left / header_right / note / progress
    title, kicker, lead, body[], bullets[], numbered[], right{}, callout{}
    columns[], steps[], table{}, stanzas[], etc. — consumed by scenes.py
"""

from __future__ import annotations

import math
import re
from typing import Any, Iterable

# ---------------------------------------------------------------------------
# Speaking-rate model (Vietnamese, edge-tts style neural voice)
# ---------------------------------------------------------------------------
CHARS_PER_SECOND = 14.2      # measured on vi-VN-HoaiMyNeural at +0%
MIN_SCENE = 4.0
TAIL = 1.15


def spoken_seconds(text: str, rate: float = CHARS_PER_SECOND) -> float:
    """Rough duration for planning/estimation only; real builds measure MP3s."""
    clean = re.sub(r"\s+", " ", text or "").strip()
    if not clean:
        return 0.0
    # sentence pauses add roughly 0.55 s each, comma pauses 0.18 s
    pauses = clean.count(". ") * 0.55 + clean.count("? ") * 0.55 + clean.count("! ") * 0.55
    pauses += clean.count(", ") * 0.18
    return len(clean) / rate + pauses


def scene_duration(scene: dict, measured: float | None = None,
                   rate: float = CHARS_PER_SECOND) -> float:
    if scene.get("duration"):
        return float(scene["duration"])
    spoken = measured if measured is not None else spoken_seconds(scene.get("narration", ""), rate)
    tail = float(scene.get("tail", TAIL))
    if spoken <= 0:
        return float(scene.get("min_hold", MIN_SCENE))
    return max(float(scene.get("min_hold", MIN_SCENE)), spoken + tail)


# ---------------------------------------------------------------------------
# Constructors — keep content modules compact and consistent
# ---------------------------------------------------------------------------
_counter = {"n": 0}


def _ident(prefix: str) -> str:
    _counter["n"] += 1
    return f"{prefix}-{_counter['n']:04d}"


def S(kind: str = "explain", **kw: Any) -> dict:
    sc = {"kind": kind}
    sc.update(kw)
    sc.setdefault("id", _ident(kind))
    sc.setdefault("narration", "")
    return sc


def title(title: str, line1: str, line2: str, **kw: Any) -> dict:
    return S("title", title=title, line1=line1, line2=line2, **kw)


def agenda(title: str, items: Iterable[dict], **kw: Any) -> dict:
    return S("agenda", title=title, items=list(items), **kw)


def divider(num: str, title: str, lead: str = "", items: Iterable[str] = (), **kw: Any) -> dict:
    return S("divider", num=num, title=title, lead=lead, items=list(items), **kw)


def explain(title: str, body: Iterable[str] = (), bullets: Iterable[str] = (),
            numbered: Iterable[str] = (), **kw: Any) -> dict:
    return S("explain", title=title, body=list(body), bullets=list(bullets),
             numbered=list(numbered), **kw)


def question(label: str, text: str, level: str, points: str, time: str,
             sub: str = "", tag: str = "", **kw: Any) -> dict:
    return S("question", label=label, text=text, level=level, points=points, time=time,
             sub=sub, tag=tag, **kw)


def compare(title: str, columns: Iterable[dict], **kw: Any) -> dict:
    return S("compare", title=title, columns=list(columns), **kw)


def steps(title: str, items: Iterable[dict], **kw: Any) -> dict:
    return S("steps", title=title, steps=list(items), **kw)


def table(title: str, head: Iterable[str], rows: Iterable[Iterable[str]],
          colw: Iterable[float] = (), **kw: Any) -> dict:
    return S("table", title=title, head=list(head), rows=[list(r) for r in rows],
             colw=list(colw), **kw)


def quote(text: str, source: str = "", note: str = "", **kw: Any) -> dict:
    return S("quote", text=text, source=source, note=note, **kw)


def poem(title: str, stanzas: Iterable[Iterable[str]], author: str = "", **kw: Any) -> dict:
    return S("poem", title=title, stanzas=[list(st) for st in stanzas], author=author, **kw)


def hero(text: str, sub: str = "", **kw: Any) -> dict:
    return S("hero", text=text, sub=sub, **kw)


def closing(title: str, lines: Iterable[str] = (), **kw: Any) -> dict:
    return S("closing", title=title, lines=list(lines), **kw)


# ---------------------------------------------------------------------------
# Assembling reels
# ---------------------------------------------------------------------------
class Reel:
    """One rendered unit (a matrix job). Reels concatenate in `order`."""

    def __init__(self, key: str, title: str, order: int, scenes: list[dict],
                 summary: str = ""):
        self.key = key
        self.title = title
        self.order = order
        self.scenes = scenes
        self.summary = summary
        for i, sc in enumerate(self.scenes):
            sc["_index"] = i
            sc["_reel"] = key

    def total_seconds(self, rate: float = CHARS_PER_SECOND) -> float:
        return sum(scene_duration(sc, rate=rate) for sc in self.scenes)

    def to_dict(self) -> dict:
        return {
            "key": self.key, "title": self.title, "order": self.order,
            "summary": self.summary,
            "total_seconds": round(self.total_seconds(), 2),
            "scenes": self.scenes,
        }


def build(reels: Iterable[Reel]) -> list[Reel]:
    ordered = sorted(reels, key=lambda r: r.order)
    seen: set[str] = set()
    for reel in ordered:
        for sc in reel.scenes:
            if sc["id"] in seen:
                raise ValueError(f"duplicate scene id {sc['id']!r}")
            seen.add(sc["id"])
            if "kind" not in sc:
                raise ValueError(f"scene {sc['id']!r} missing kind")
            if not isinstance(sc.get("narration", ""), str):
                raise ValueError(f"scene {sc['id']!r}: narration must be a string")
    return ordered


def fmt_duration(seconds: float) -> str:
    seconds = int(round(seconds))
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    if h:
        return f"{h}h{m:02d}m{s:02d}s"
    return f"{m}m{s:02d}s"

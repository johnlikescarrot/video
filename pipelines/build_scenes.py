"""Compile content/scenes/*.yaml into a timed, buildable scene plan.

Two-stage build (each stage PR-mergeable, each incremental):

  Stage A  `--stills`  : render one high-quality still per block  → .cache/stills
  Stage B  `--audio`   : TTS per block (edge-tts) + concat        → output/audio
  Stage C  `--assemble`: Ken Burns + concat + optional music       → output/final.mp4

Block duration = audio duration (Stage B) or an estimate (Stage A preview).
"""
from __future__ import annotations

import argparse
import gc
import hashlib
import json
import math
import os
import re
import subprocess
import sys
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Sequence

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "palette"))
import palette_renderer as pr  # noqa: E402

ROOT = pr.ROOT
SCENES_DIR = os.path.join(ROOT, "content", "scenes")
CACHE = os.path.join(ROOT, ".cache")
AUDIO_DIR = os.path.join(ROOT, "output", "audio")
WORK_DIR = os.path.join(ROOT, "output", "work")
PLAN_PATH = os.path.join(ROOT, "content", "plan.json")

FPS = 25

# Decorative ghost numeral per scene family (the only place the number appears twice).
SECTION_GHOST = {"c00-loi-noi-dau": "", "c01-dan-y": "§", "c02-mo-de": "¶",
                 "c12-ket-luan": "✓", "c13-phu-luc": "+"}
# Vietnamese neural TTS at +5%: ≈ 165 wpm ⇒ 0.364 s/word. Used only for
# offline previews; the real build always measures the rendered audio.
SEC_PER_WORD = 0.364


# ── YAML ─────────────────────────────────────────────────────────────────────
def _load_yaml(path: str) -> dict:
    import yaml
    with open(path, encoding="utf-8") as fh:
        return yaml.safe_load(fh)


# ── plan model ────────────────────────────────────────────────────────────────
@dataclass
class Block:
    scene_id: str
    index: int
    kind: str
    say: str
    needs_reading: bool = False        # chapter titles are spoken over the card
    still: str = ""
    audio: str = ""
    duration: float = 0.0
    card: dict = field(default_factory=dict)
    payload: dict = field(default_factory=dict)

    @property
    def words(self) -> int:
        return len(self.say.split())


def load_sources() -> List[dict]:
    files = sorted(f for f in os.listdir(SCENES_DIR) if f.endswith((".yaml", ".yml")))
    return [_load_yaml(os.path.join(SCENES_DIR, f)) for f in files]


def estimate_duration(text: str) -> float:
    words = max(1, len(text.split()))
    # 0.4s of air at each end keeps the Ken Burns legible before speech starts
    return round(words * SEC_PER_WORD + 0.9, 2)


# ── scene construction ────────────────────────────────────────────────────────
def _chapter_scene(src: dict, block: dict, idx: int) -> pr.Scene:
    c = block.get("card") or {}
    els = [
        pr.Element("rule", width=132, color=pr.SEAL, x=104, y=196, start=0.10, dur=0.55, rise=0),
        pr.Element("text", text=c.get("kicker", ""), size=21, weight=800, color=pr.SILK_DIM,
                   x=104, y=232, width=900, start=0.18, dur=0.5),
        pr.Element("text", text=c.get("display", src.get("title", "")), size=88, weight=600,
                   family="display", color=pr.SILK, x=100, y=280, width=1180,
                   start=0.30, dur=0.7),
    ]
    y = 500
    if c.get("lead"):
        els.append(pr.Element("text", text=c["lead"], size=32, weight=300, color=pr.SILK_DIM,
                              x=104, y=y, width=1150, start=0.55, dur=0.65, spacing=12))
        y += 150
    els.append(pr.Element("seal", text=f"{idx + 1:02d}", x=1560, y=300, start=0.45, dur=0.8,
                          rise=0, extras=(("diameter", 300),)))
    return pr.Scene(scene_id=f"{src['id']}#{idx}", eyebrow=src.get("eyebrow", ""),
                    footer=src.get("footer", ""), date=src.get("date", ""),
                    elements=tuple(els), duration=block["duration"],
                    ghost=f"{idx:02d}", progress=block.get("_progress", 0.0))


H_FOOTER = pr.H


def _poem_scene(src: dict, block: dict, idx: int) -> pr.Scene:
    start, count = block.get("_stanza_start", 0), block.get("_stanza_count", 3)
    chosen = pr.STANZA_SLATE[start:start + count]
    total_lines = sum(len(st) for st in chosen)
    top, bottom = 246, 982
    gap = 24 if total_lines <= 12 else 16
    size = 40 if total_lines <= 10 else 36 if total_lines <= 14 else 32
    lead = int((bottom - top - gap * (len(chosen) - 1)) / max(total_lines, 1))
    els = [
        pr.Element("text", text=block.get("title", "MÙA XUÂN NHO NHỎ"), size=28, weight=700,
                   color=pr.SILK_DIM, x=104, y=146, width=900, start=0.1, dur=0.5),
        pr.Element("text", text=block.get("author", "Thanh Hải"), size=22, weight=500,
                   family="display-italic", color=pr.SEAL_SOFT, x=104, y=190, width=600,
                   start=0.22, dur=0.5),
    ]
    y, t = top, 0.4
    for stanza in chosen:
        for line in stanza:
            els.append(pr.Element("text", text=line, size=size, weight=500, family="display",
                                  color=pr.SILK, x=104, y=y, width=1250,
                                  start=t, dur=0.55, rise=14))
            y += lead
            t += 0.13
        y += gap
        t += 0.18
    els.append(pr.Element("text", text="BẢN ĐỒ ĐỌC", size=19, weight=800, color=pr.GOLD,
                          x=1430, y=300, width=360, start=1.0, dur=0.5))
    notes = ["Mùa xuân thiên nhiên", "Mùa xuân đất nước", "Mùa xuân con người", "Khát vọng dâng hiến"]
    for ni, n in enumerate(notes):
        els.append(pr.Element("text", text=f"{ni+1:02d}  {n}", size=22, weight=400,
                              color=pr.SILK_DIM, x=1430, y=346 + ni * 44, width=380,
                              start=1.15 + ni * 0.16, dur=0.5))
    els.append(pr.Element("rule", width=330, color=pr.PAPER_EDGE, x=1430, y=326,
                          start=0.95, dur=0.5, rise=0))
    return pr.Scene(scene_id=f"{src['id']}#{idx}", eyebrow=src.get("eyebrow", ""),
                    footer=src.get("footer", ""), date=src.get("date", ""),
                    elements=tuple(els), duration=block["duration"],
                    ghost=SECTION_GHOST.get(src["id"], ""),
                    progress=block.get("_progress", 0.0))


def _question_scene(src: dict, block: dict, idx: int) -> pr.Scene:
    tier = src.get("tier", "BIẾT")
    tier_col = pr.TIER_COLORS.get(tier, pr.SEAL)
    qno = src.get("question_no", 1)
    els = [
        pr.Element("text", text=f"Câu {qno}", size=54, weight=800, color=pr.SEAL,
                   x=104, y=138, width=500, start=0.05, dur=0.5),
        pr.Element("badge", text=src.get("marks", ""), size=19, color=pr.SILK_DIM,
                   x=300 + 40 * len(str(qno)), y=158, start=0.18, dur=0.5),
    ]
    if tier != "VIẾT":
        els.append(pr.Element("badge", text=tier, size=18, color=tier_col,
                              x=470 + 40 * len(str(qno)), y=160, start=0.26, dur=0.5))
    els.append(pr.Element("text", text=src.get("question", ""), size=38, weight=500,
                          color=pr.SILK, x=104, y=236, width=1360, start=0.30, dur=0.65, spacing=13))

    b = block.get("beats") or []
    if b:
        # Lay every beat out at once, staggered on entrance, so a long narration
        # block is never illustrated by a single badge in a mostly empty frame.
        n = len(b)
        cols = 2 if n > 2 else n
        rows = (n + cols - 1) // cols
        # the prompt can run to three lines (the 4-mark writing task does), so the
        # beat grid has to start below wherever the question text actually ends
        q = src.get("question", "")
        qlines = max(1, -(-len(q) // 74))
        top = 236 + qlines * 64 + 34
        if rows == 1:
            top = max(top, 452)
        gutter = 46
        colw = (1370 - gutter * (cols - 1)) // cols
        rowh = 126 if rows >= 3 else 150
        els.append(pr.Element("rule", width=1370, color=pr.PAPER_EDGE, x=104, y=top - 28,
                              start=0.5, dur=0.5, rise=0))
        for i, beat in enumerate(b):
            cx = 104 + (i % cols) * (colw + gutter)
            cy = top + (i // cols) * (rowh + 24)
            t0 = 0.62 + i * 0.15
            els.append(pr.Element("badge", text=beat.get("label", ""), size=15, color=tier_col,
                                  x=cx, y=cy, start=t0, dur=0.45))
            els.append(pr.Element("text", text=beat.get("title", ""),
                                  size=29 if rows >= 3 else 33,
                                  weight=600, family="display", color=pr.SILK,
                                  x=cx - 4, y=cy + 38, width=colw, start=t0 + 0.08, dur=0.5))
            els.append(pr.Element("text", text=beat.get("body", ""), size=21, weight=300,
                                  color=pr.SILK_DIM, x=cx, y=cy + (86 if rows >= 3 else 94),
                                  width=colw - 18, start=t0 + 0.16, dur=0.5, spacing=6))
    return pr.Scene(scene_id=f"{src['id']}#{idx}", eyebrow=src.get("eyebrow", ""),
                    tier=tier,
                    footer=src.get("footer", ""), date=src.get("date", ""),
                    elements=tuple(els), duration=block["duration"],
                    ghost=f"{qno:02d}", progress=block.get("_progress", 0.0))


def build_plan() -> List[dict]:
    plan = []
    for src in load_sources():
        blocks = src.get("blocks") or []
        kind = src.get("kind", "chapter")
        stanza_cursor = 0
        for bi, block in enumerate(blocks):
            b = dict(block)
            if b.get("kind") == "poem":
                b["_stanza_start"] = stanza_cursor
                b["_stanza_count"] = int(b.get("stanzas", 3))
                stanza_cursor += b["_stanza_count"]
                kind_eff = "poem"
            elif kind == "question" and b.get("beats"):
                kind_eff = "question"
                b["_beat"] = bi
            else:
                kind_eff = "chapter" if kind == "chapter" else "question"
                b["_beat"] = 0
            text = b.get("say", "")
            plan.append({
                "scene": src["id"], "index": bi, "kind": kind_eff,
                "say": text, "words": len(text.split()),
                "duration": estimate_duration(text),
                "card": b.get("card") or {},
                "payload": {k: v for k, v in b.items() if not k.startswith("_say")},
            })
    return plan


def scene_for(block: dict) -> pr.Scene:
    src = next(s for s in load_sources() if s["id"] == block["scene"])
    b = dict(block["payload"])
    b["duration"] = block["duration"]
    kind = block["kind"]
    if kind == "poem":
        return _poem_scene(src, b, block["index"])
    if kind == "question":
        return _question_scene(src, b, block["index"])
    return _chapter_scene(src, b, block["index"])


def write_plan(plan: List[dict], path: str = None) -> str:
    path = path or os.path.join(CACHE, "plan.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    json.dump(plan, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return path


if __name__ == "__main__":
    plan = build_plan()
    total = sum(p["duration"] for p in plan)
    write_plan(plan)
    print(json.dumps({"blocks": len(plan), "words": sum(p["words"] for p in plan),
                      "estimated_seconds": round(total, 1),
                      "estimated_minutes": round(total / 60, 1)}, ensure_ascii=False, indent=2))

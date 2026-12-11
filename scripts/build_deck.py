#!/usr/bin/env python3
"""Expand content blocks (content/part*.json) into concrete slide specs.

Each slide spec: {type, kicker, title, badge, question, bullets, paragraphs,
table, note, min_seconds, narration}
"""
from __future__ import annotations

import glob
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, ".."))
CONTENT_GLOB = os.path.join(ROOT, "content", "part*.json")

# default on-screen time (seconds) per slide kind
DEFAULT_MIN = {
    "cover": 80,
    "section": 120,
    "bullets": 150,
    "table": 190,
    "question": 160,   # prompt slide
    "guide": 150,
    "answer": 170,
    "notes": 140,
    "paragraphs": 160,
    "closing": 90,
}
CHUNK_CHARS = 950  # max chars of narrated/displayed text per slide


def load_blocks() -> list[dict]:
    paths = sorted(glob.glob(CONTENT_GLOB))
    if not paths:
        raise SystemExit(f"no content files matching {CONTENT_GLOB}")
    blocks: list[dict] = []
    for p in paths:
        with open(p, encoding="utf-8") as f:
            part = json.load(f)
        if not isinstance(part, list):
            raise SystemExit(f"{p}: expected a JSON list")
        blocks.extend(part)
    return blocks


def _clean(s: str) -> str:
    return re.sub(r"\s+", " ", str(s)).strip()


def join_sentences(items: list[str]) -> str:
    parts = []
    for it in items:
        t = _clean(it)
        if not t:
            continue
        if t[-1] not in ".!?…":
            t += "."
        parts.append(t)
    return " ".join(parts)


def chunk_items(items: list[str], limit: int = CHUNK_CHARS) -> list[list[str]]:
    """Group strings into chunks of ~limit characters (keeps items whole)."""
    chunks: list[list[str]] = []
    cur: list[str] = []
    cur_len = 0
    for it in items:
        t = _clean(it)
        if not t:
            continue
        if cur and cur_len + len(t) > limit:
            chunks.append(cur)
            cur, cur_len = [], 0
        cur.append(t)
        cur_len += len(t)
        # very long single item: split by sentence
        while len(t) > limit:
            # should not happen with our content; safety split
            cut = t.rfind(". ", 0, limit)
            if cut <= 0:
                cut = limit
            else:
                cut += 1
            chunks.append([t[:cut]])
            t = t[cut:].lstrip()
            cur, cur_len = [], 0
    if cur:
        chunks.append(cur)
    return chunks or [[]]


def expand_question(b: dict) -> list[dict]:
    n = b["n"]
    level = b.get("level", "")
    points = b.get("points", "")
    title = b.get("title", f"Câu {n}")
    kicker = f"Câu {n} · Mức độ {level}" if level else f"Câu {n}"
    badge = f"{points} ĐIỂM" if points else None
    slides: list[dict] = []

    slides.append({
        "type": "question",
        "kicker": kicker,
        "title": title,
        "badge": badge,
        "question": b.get("question", ""),
        "subheading": "Yêu cầu bài làm",
        "bullets": [{"t": r, "lvl": 0} for r in b.get("requirements", [])],
        "min_seconds": DEFAULT_MIN["question"],
        "narration": join_sentences(
            [f"Câu {n}, mức {level}, {points} điểm."] + [b.get("question", "")]
            + ["Yêu cầu:"] + list(b.get("requirements", []))
        ),
    })

    if b.get("guide"):
        slides.append({
            "type": "bullets",
            "kicker": f"Câu {n} · Hướng dẫn",
            "title": f"Cách làm bài — {title}",
            "bullets": [{"t": g, "lvl": 0} for g in b["guide"]],
            "min_seconds": DEFAULT_MIN["guide"],
            "narration": f"Hướng dẫn làm bài câu {n}. " + join_sentences(b["guide"]),
        })

    if b.get("answer"):
        for i, ch in enumerate(chunk_items(list(b["answer"]))):
            if not ch:
                continue
            suffix = f" (phần {i + 1})" if len(chunk_items(list(b["answer"]))) > 1 else ""
            slides.append({
                "type": "paragraphs",
                "kicker": f"Câu {n} · Đáp án mẫu",
                "title": f"Đáp án, lời giải mẫu — {title}{suffix}",
                "paragraphs": ch,
                "min_seconds": DEFAULT_MIN["answer"],
                "narration": (f"Đáp án mẫu câu {n}. " if i == 0 else "") + join_sentences(ch),
            })

    if b.get("notes"):
        slides.append({
            "type": "bullets",
            "kicker": f"Câu {n} · Lưu ý",
            "title": "Lưu ý & lỗi thường gặp",
            "bullets": [{"t": t, "lvl": 0} for t in b["notes"]],
            "min_seconds": DEFAULT_MIN["notes"],
            "narration": f"Lưu ý câu {n}. " + join_sentences(b["notes"]),
        })
    return slides


def expand_block(b: dict) -> list[dict]:
    kind = b.get("kind", "bullets")
    if kind == "question":
        return expand_question(b)

    if kind == "cover":
        meta = " ".join(b.get("meta", []))
        return [{
            "type": "cover",
            "kicker": b.get("kicker", ""),
            "title": b.get("title", ""),
            "subtitle": b.get("subtitle", ""),
            "meta": b.get("meta", []),
            "min_seconds": b.get("min_seconds", DEFAULT_MIN["cover"]),
            "narration": b.get("narration") or join_sentences(
                [b.get("title", ""), b.get("subtitle", ""), meta]
            ),
        }]

    if kind == "section":
        items = b.get("items", [])
        slide = {
            "type": "section",
            "kicker": b.get("kicker", ""),
            "title": b.get("title", ""),
            "subtitle": b.get("subtitle", ""),
            "items": items,
            "min_seconds": b.get("min_seconds", DEFAULT_MIN["section"]),
        }
        slide["narration"] = b.get("narration") or join_sentences(
            [b.get("title", ""), b.get("subtitle", "")]
            + [i["t"] if isinstance(i, dict) else str(i) for i in items]
        )
        return [slide]

    if kind == "bullets":
        bullets = b.get("bullets", [])
        texts = [x["t"] if isinstance(x, dict) else str(x) for x in bullets]
        # split very long bullet lists into multiple slides
        chunks = chunk_items(texts) if sum(len(t) for t in texts) > CHUNK_CHARS else [texts]
        slides = []
        for i, ch in enumerate(chunks):
            suffix = f" ({i + 1}/{len(chunks)})" if len(chunks) > 1 else ""
            slides.append({
                "type": "bullets",
                "kicker": b.get("kicker", ""),
                "title": b.get("title", "") + suffix,
                "bullets": [{"t": t, "lvl": 0} for t in ch],
                "note": b.get("note") if i == len(chunks) - 1 else None,
                "min_seconds": b.get("min_seconds", DEFAULT_MIN["bullets"]) // len(chunks)
                if i > 0 else b.get("min_seconds", DEFAULT_MIN["bullets"]),
                "narration": (b.get("narration") if i == 0 and b.get("narration")
                              else (join_sentences([b.get("title", "") + suffix] + ch))),
            })
        return slides

    if kind == "table":
        rows = b.get("table", {}).get("rows", [])
        row_texts = [", ".join(str(c) for c in r) for r in rows]
        return [{
            "type": "table",
            "kicker": b.get("kicker", ""),
            "title": b.get("title", ""),
            "badge": b.get("badge"),
            "table": b.get("table", {}),
            "note": b.get("note"),
            "min_seconds": b.get("min_seconds", DEFAULT_MIN["table"]),
            "narration": b.get("narration") or join_sentences(
                [b.get("title", "")] + row_texts
            ),
        }]

    if kind == "paragraphs":
        paras = b.get("paragraphs", [])
        chunks = chunk_items(paras) if sum(len(p) for p in paras) > CHUNK_CHARS else [paras]
        slides = []
        for i, ch in enumerate(chunks):
            suffix = f" ({i + 1}/{len(chunks)})" if len(chunks) > 1 else ""
            base_min = b.get("min_seconds", DEFAULT_MIN["paragraphs"])
            slides.append({
                "type": "paragraphs",
                "kicker": b.get("kicker", ""),
                "title": b.get("title", "") + suffix,
                "badge": b.get("badge"),
                "paragraphs": ch,
                "min_seconds": max(base_min // len(chunks), 110),
                "narration": (b.get("narration") if i == 0 and b.get("narration")
                              else join_sentences(ch)),
            })
        return slides

    if kind == "closing":
        return [{
            "type": "closing",
            "title": b.get("title", ""),
            "subtitle": b.get("subtitle", ""),
            "min_seconds": b.get("min_seconds", DEFAULT_MIN["closing"]),
            "narration": b.get("narration") or join_sentences(
                [b.get("title", ""), b.get("subtitle", "")]
            ),
        }]

    raise SystemExit(f"unknown block kind: {kind}")


def build_deck() -> list[dict]:
    deck: list[dict] = []
    for b in load_blocks():
        deck.extend(expand_block(b))
    return deck


def main() -> None:
    deck = build_deck()
    out = os.path.join(ROOT, "build", "deck.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(deck, f, ensure_ascii=False, indent=1)
    total = sum(s.get("min_seconds", 120) for s in deck)
    print(f"deck: {len(deck)} slides, base duration {total}s ({total/3600:.2f} h)")
    for i, s in enumerate(deck, 1):
        print(f"  {i:03d} {s['type']:11s} {s.get('min_seconds', 0):4d}s  {s.get('title', '')[:70]}")


if __name__ == "__main__":
    main()

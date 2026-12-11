"""Assemble the whole deck: sections → frames → per-slide duration.

A slide's duration is *always* derived from its own narration audio, so the
picture never drifts from the voice. When a narration is split across several
slides the audio is split too, by sentence, at proportional character counts.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field

from content import exam
from content import narration_closing, narration_context, narration_intro
from content import (narration_deepdive, narration_poem, narration_q1_5,
                     narration_q6_10, narration_topics, narration_writing)

SENT_SPLIT = re.compile(r"(?<=[.!?…])\s+")

TAIL_SECONDS = 0.9      # breathing room after a sentence ends
LEAD_SECONDS = 0.35     # room before speech starts on a slide


@dataclass
class Slide:
    frame: dict
    narration: str
    section_id: str
    section_title: str
    page: int = 0
    total: int = 0
    segments: list[str] = field(default_factory=list)


def split_sentences(text: str) -> list[str]:
    parts = [p.strip() for p in SENT_SPLIT.split(text.strip()) if p.strip()]
    return parts or [text]


def chunk_text(text: str, n: int) -> list[str]:
    """Split into n contiguous chunks, preferring sentence boundaries."""
    sents = split_sentences(text)
    if n <= 1:
        return [text]
    if len(sents) <= n:
        # fall back to proportional word split
        words = text.split()
        per = max(1, len(words) // n)
        return [" ".join(words[i * per:(i + 1) * per if i < n - 1 else None]) for i in range(n)]
    # distribute sentences into n chunks by cumulative length
    total = sum(len(s) for s in sents)
    target = total / n
    chunks, cur, acc, k = [], [], 0, 0
    for s in sents:
        cur.append(s)
        acc += len(s)
        k += 1
        remaining_chunks = n - len(chunks) - 1
        remaining_sents = len(sents) - k
        if remaining_chunks > 0 and (acc >= target * (len(chunks) + 1) or remaining_sents <= remaining_chunks):
            chunks.append(" ".join(cur))
            cur = []
    if cur:
        chunks.append(" ".join(cur))
    while len(chunks) > n:                     # merge overflow into the last
        chunks[-2] += " " + chunks.pop()
    while len(chunks) < n:                     # pad short tail
        chunks.append("")
    return chunks


def _section_frames() -> list[dict]:
    """Flatten all content modules into an ordered list of (section, frame)."""
    out: list[dict] = []

    def add_section(sec: dict):
        for fr in sec["frames"]:
            out.append({"section": sec, "frame": fr})

    add_section(narration_intro.SECTION_INTRO)
    add_section(narration_intro.SECTION_MATRIX)
    add_section(narration_context.SECTION_AUTHOR)
    add_section({"id": "ngu-lieu", "kicker": "CHẶNG 3",
                 "title": "Đọc chậm sáu khổ thơ",
                 "frames": narration_poem.build_frames()})
    add_section({"id": "doc-hieu", "kicker": "CHẶNG 4", "title": "Mười câu đọc hiểu",
                 "frames": [narration_q1_5.CHAPTER]})
    for q in (narration_q1_5.Q1, narration_q1_5.Q2, narration_q1_5.Q3,
              narration_q1_5.Q4, narration_q1_5.Q5,
              narration_q6_10.Q6, narration_q6_10.Q7, narration_q6_10.Q8,
              narration_q6_10.Q9, narration_q6_10.Q10):
        qf = dict(q)
        qf["kind"] = "question"
        out.append({"section": {"id": "doc-hieu", "title": "Mười câu đọc hiểu", "kicker": "CHẶNG 4"},
                    "frame": qf})
        for deep in narration_deepdive.DEEPDIVES.get(q["qid"], []):
            out.append({"section": {"id": "doc-hieu", "title": "Mười câu đọc hiểu",
                                    "kicker": "CHẶNG 4"}, "frame": dict(deep)})
        # model-answer slide only when the answer is meant to be shown
        if q.get("answer"):
            out.append({"section": {"id": "doc-hieu", "title": "Mười câu đọc hiểu", "kicker": "CHẶNG 4"},
                        "frame": {"kind": "answer", "qid": q["qid"], "answer": q["answer"]}})
    add_section({"id": "phan-viet", "kicker": "CHẶNG 5", "title": "Bài văn thuyết phục",
                 "frames": [narration_writing.CHAPTER] + narration_writing.FRAMES})
    add_section({"id": "phan-viet", "kicker": "CHẶNG 5", "title": "Bài văn thuyết phục",
                 "frames": narration_topics.TOPIC_FRAMES
                 + list(narration_writing.AFTER_ESSAY)})
    add_section(narration_closing.SECTION_PITFALLS)
    add_section(narration_closing.SECTION_CLOSING)
    return out


def build_slides() -> list[Slide]:
    """Return the ordered slide list, with narration distributed per slide.

    A question slide whose answer is shown on screen is followed by an answer
    slide; the question's narration is split 58/42 between the two so the
    voice keeps moving while the picture changes.
    """
    raw = _section_frames()
    slides: list[Slide] = []
    for item in raw:
        fr, sec = item["frame"], item["section"]
        narr = fr.get("narration", "")
        if not narr.strip():
            continue
        slides.append(Slide(frame=fr, narration=narr,
                            section_id=sec["id"], section_title=sec["title"]))

    # attach answer slides: share narration, split by sentence
    with_answers: list[Slide] = []
    for s in slides:
        with_answers.append(s)
        if s.frame["kind"] == "question" and s.frame.get("answer"):
            parts = chunk_text(s.narration, 2)
            if len(parts) == 2 and parts[1]:
                s.narration = parts[0]
                with_answers.append(Slide(
                    frame={"kind": "answer", "qid": s.frame["qid"], "answer": s.frame["answer"]},
                    narration=parts[1], section_id=s.section_id,
                    section_title=s.section_title))
    slides = with_answers

    total = len(slides)
    for i, s in enumerate(slides, start=1):
        s.page, s.total = i, total
        s.segments = chunk_text(s.narration, 1)
    return slides

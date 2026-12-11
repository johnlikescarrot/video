"""Deep-study expansion: turn each exam question into a ~40-minute lesson unit.

`scripts/expand_exam.py` produces the 8-segment *core* answer (≈6 min/question).
This module produces the *depth* layer around it, so a 11-question paper can
carry a two-hour film without padding:

    O1  Vì sao câu hỏi này tồn tại          mentor framing
    O2  Kiến thức nền thơ trữ tình          20th-century Vietnamese poetry
    O3  Đọc kỹ bài thơ, khổ liên quan       line-by-line reading
    O4  Kỹ thuật làm bài                    technique drills
    O5  Workshop: bài làm mẫu               annotated sample, read slowly
    O6  Nghe – nhận xét                    examiner thinks aloud on the sample
    O7  So sánh liên văn bản               comparison across Bài 2
    O8  Bẫy nâng cao + biến thể đề          harder traps, rephrased prompts
    O9  Đề luyện tập tự viết                timed practice prompt
    O10 Tổng kết câu hỏi                    spiral close

Per-question content lives in content/exam/<id>.deep.yaml so the narration stays
human-authored. This script only assembles, never invents exam content.
"""
from __future__ import annotations

import argparse
import os

import yaml

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXAM_DIR = os.path.join(ROOT, "content", "exam")
SCENES_DIR = os.path.join(ROOT, "content", "scenes")

TIER_LABEL = {"biet": "BIẾT", "hieu": "HIỂU", "van_dung": "VẬN DỤNG", "viet": "VIẾT"}

ORBIT_KEYS = ["o1", "o2", "o3", "o4", "o5", "o6", "o7", "o8", "o9", "o10"]
ORBIT_TITLES = [
    "Vì sao câu hỏi này tồn tại",
    "Kiến thức nền",
    "Đọc kỹ văn bản",
    "Kỹ thuật làm bài",
    "Workshop: bài làm mẫu",
    "Nghe – nhận xét",
    "So sánh liên văn bản",
    "Bẫy nâng cao",
    "Đề luyện tập",
    "Tổng kết câu hỏi",
]


def orbit_block(orbit: dict, key: str, title: str, n: int, i: int,
                exam: dict, tier: str, marks: str) -> dict:
    """One deep-study segment. Each orbit entry supplies `say`, `card`, and
    optionally `beats` (a short slide rail) and `pull` (a poem line)."""
    item = orbit.get(key) or {}
    say = item.get("say", "").strip()
    if not say:
        raise SystemExit(f"question {n}: deep.yaml missing orbit '{key}'")
    card = item.get("card") or {}
    card.setdefault("kicker", f"CÂU {n} · {i:02d} · {title.upper()}")
    card.setdefault("display", title)
    if item.get("pull"):
        card["pull"] = item["pull"]
    block = {"say": say, "card": card}
    if item.get("beats"):
        block["beats"] = item["beats"]
    return block


def section_yaml(exam: dict, q: dict, deep: dict, order: int) -> dict:
    n = int(q["qno"])
    tier = q["tier"]
    marks = q["marks"]
    title = exam["text"]["title"]
    blocks = []
    orbit = deep.get("orbit") or {}
    for i, key in enumerate(ORBIT_KEYS, start=1):
        blocks.append(orbit_block(orbit, key, ORBIT_TITLES[i - 1], n, i,
                                  exam, tier, marks))
    return {
        "id": f"d{order:02d}-cau-{n}-sau",
        "kind": "question",
        "question_no": n,
        "tier": TIER_LABEL[tier],
        "marks": f"{marks} điểm",
        "eyebrow": f"ÔN SÂU · CÂU {n} · {TIER_LABEL[tier]}",
        "footer": f"Ôn sâu · Câu {n} · {exam['text']['author']} — {title.title()}",
        "date": f"sâu {n:02d}",
        "question": q["question"],
        "blocks": blocks,
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exam", default="hki-2026-2027")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    exam = yaml.safe_load(open(os.path.join(EXAM_DIR, f"{args.exam}.exam.yaml"),
                               encoding="utf-8"))
    deep_path = os.path.join(EXAM_DIR, f"{args.exam}.deep.yaml")
    if not os.path.exists(deep_path):
        print(f"no deep corpus at {deep_path}")
        return 0
    deep = yaml.safe_load(open(deep_path, encoding="utf-8"))
    by_q = {int(k): v for k, v in (deep.get("questions") or {}).items()}

    written, words = [], 0
    for order, q in enumerate(exam["questions"], start=3):
        n = int(q["qno"])
        if n not in by_q:
            print(f"  skip câu {n}: no deep entry")
            continue
        data = section_yaml(exam, q, by_q[n], order)
        out = os.path.join(SCENES_DIR, f"{order + 20:02d}_cau-{n}-sau.yaml")
        w_all = sum(len(b["say"].split()) for b in data["blocks"])
        words += w_all
        if os.path.exists(out) and not args.force:
            print(f"  skip {os.path.basename(out)} (exists)")
            continue
        with open(out, "w", encoding="utf-8") as fh:
            yaml.safe_dump(data, fh, allow_unicode=True, sort_keys=False, width=200)
        written.append(out)
        print(f"  wrote {os.path.basename(out)}  ({len(data['blocks'])} orbits, {w_all} words)")
    print(f"{len(written)} deep section(s) written, {words} new words")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Deep unit for the writing task (question 11 / 4,0 điểm).

A persuasive essay cannot be taught in ten orbits of one minute each; the
rubric itself has three graded layers (Biết 1,0 · Hiểu 1,0 · Vận dụng 2,0).
This builder emits a multi-part lesson: eight *chapters* of ten orbits, each
chapter narrowing onto one writing skill, ending with a full workshop essay.

Content lives in content/exam/<id>.viet.yaml so every sentence is authored,
never templated:

    viet:
      chapters:
        - id: de-bai        ten orbits on reading the prompt
        - id: bieu-hien     ten orbits on naming the habit/idea precisely
        - id: li-do         ten orbits on causal argument
        - id: cach-tu-bo   ten orbits on the solution
        - id: giong-dieu   ten orbits on tone
        - id: bang-chung   ten orbits on evidence
        - id: bo-cuc        ten orbits on structure
        - id: workshop      ten orbits on a complete model essay
"""
from __future__ import annotations

import argparse
import os

import yaml

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXAM_DIR = os.path.join(ROOT, "content", "exam")
SCENES_DIR = os.path.join(ROOT, "content", "scenes")

ORBIT_KEYS = ["o1", "o2", "o3", "o4", "o5", "o6", "o7", "o8", "o9", "o10"]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exam", default="hki-2026-2027")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    exam = yaml.safe_load(open(os.path.join(EXAM_DIR, f"{args.exam}.exam.yaml"),
                               encoding="utf-8"))
    viet_path = os.path.join(EXAM_DIR, f"{args.exam}.viet.yaml")
    if not os.path.exists(viet_path):
        print(f"no writing corpus at {viet_path}")
        return 0
    viet = yaml.safe_load(open(viet_path, encoding="utf-8"))
    q = next(x for x in exam["questions"] if x["tier"] == "viet")

    written = words = 0
    for order, chapter in enumerate(viet["chapters"], start=1):
        blocks = []
        for i, key in enumerate(ORBIT_KEYS, start=1):
            item = (chapter.get("orbit") or {}).get(key) or {}
            say = (item.get("say") or "").strip()
            if not say:
                raise SystemExit(f"chapter {chapter['id']}: missing orbit {key}")
            card = item.get("card") or {}
            card.setdefault("kicker", f"CÂU 11 · PHẦN {order:02d} · {chapter['title'].upper()}")
            card.setdefault("display", chapter["title"])
            block = {"say": say, "card": card}
            if item.get("beats"):
                block["beats"] = item["beats"]
            blocks.append(block)
        w = sum(len(b["say"].split()) for b in blocks)
        words += w
        data = {
            "id": f"v{order:02d}-{chapter['id']}",
            "kind": "question",
            "question_no": 11,
            "tier": "VIẾT",
            "marks": "4,0 điểm",
            "eyebrow": f"PHẦN II · VIẾT · CÂU 11 · PHẦN {order:02d}",
            "footer": f"Phần II · Viết · {chapter['title']}",
            "date": f"viết {order:02d}/{len(viet['chapters']):02d}",
            "question": q["question"],
            "blocks": blocks,
        }
        out = os.path.join(SCENES_DIR, f"{order + 40:02d}_viet-{chapter['id']}.yaml")
        if os.path.exists(out) and not args.force:
            print(f"  skip {os.path.basename(out)}")
            continue
        with open(out, "w", encoding="utf-8") as fh:
            yaml.safe_dump(data, fh, allow_unicode=True, sort_keys=False, width=200)
        written += 1
        print(f"  wrote {os.path.basename(out)}  ({len(blocks)} orbits, {w} words)")
    print(f"{written} writing chapter(s) written, {words} words")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

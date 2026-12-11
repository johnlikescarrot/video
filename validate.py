#!/usr/bin/env python3
"""Gate every PR: does the exam corpus cover every question, and will the film
actually run longer than the requirement?

Exits non-zero when coverage is incomplete. Duration shortfalls are reported as
projections rather than failures (narration length is only known after TTS).
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

import yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, "pipelines"))

REQUIRED_MINUTES = float(os.environ.get("REQUIRED_MINUTES", "90"))


def load_exam(path: str) -> dict:
    return yaml.safe_load(open(path, encoding="utf-8"))


def check_structure(exam: dict) -> list[str]:
    errors = []
    m = exam.get("matrix", {})
    dh = m.get("doc_hieu", {})
    if dh.get("questions") != 10:
        errors.append(f"matrix.doc_hieu.questions must be 10, got {dh.get('questions')}")
    if dh.get("marks") != 6.0:
        errors.append(f"matrix.doc_hieu.marks must be 6.0, got {dh.get('marks')}")
    if m.get("viet", {}).get("marks") != 4.0:
        errors.append(f"matrix.viet.marks must be 4.0, got {m.get('viet', {}).get('marks')}")
    dist = m.get("distribution", {})
    for key, want in (("biet", "40%"), ("hieu", "30%"), ("van_dung", "30%")):
        if dist.get(key) != want:
            errors.append(f"matrix.distribution.{key} must be {want}, got {dist.get(key)}")
    return errors


def check_questions(exam: dict) -> tuple[list[int], list[str]]:
    errors, seen = [], []
    required = {"qno", "tier", "marks", "question", "answer", "steps", "traps", "rubric", "link"}
    for q in exam.get("questions", []):
        n = q.get("qno")
        seen.append(n)
        missing = required - set(q)
        if missing:
            errors.append(f"question {n}: missing keys {sorted(missing)}")
        if q.get("tier") not in {"biet", "hieu", "van_dung", "viet"}:
            errors.append(f"question {n}: unknown tier {q.get('tier')!r}")
        if len(q.get("steps") or []) < 3:
            errors.append(f"question {n}: needs >= 3 method steps")
        if len(q.get("traps") or []) < 1:
            errors.append(f"question {n}: needs >= 1 trap")
        if len((q.get("answer") or "").split()) < 40:
            errors.append(f"question {n}: model answer under 40 words")
        if len((q.get("rubric") or "").split()) < 12:
            errors.append(f"question {n}: rubric under 12 words")
    expected = list(range(1, 11)) + [11]
    missing = [n for n in expected if n not in seen]
    if missing:
        errors.append(f"missing question numbers: {missing}")
    # the exam must be scoped to the matrix: 10 reading questions + 1 writing
    if len(seen) > 12:
        errors.append(f"too many questions for the matrix: {len(seen)}")
    return seen, errors


def check_scenes() -> dict:
    import build_scenes as bs
    plan = bs.build_plan()
    words = sum(p["words"] for p in plan)
    return {"blocks": len(plan), "words": words,
            "estimated_minutes": round(words * bs.SEC_PER_WORD / 60, 1),
            "scenes": sorted({p["scene"] for p in plan})}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exam", default=os.path.join(ROOT, "content", "exam",
                                                   "hki-2026-2027.exam.yaml"))
    ap.add_argument("--report", default="validation.json")
    args = ap.parse_args()

    exam = load_exam(args.exam)
    errors = check_structure(exam)
    seen, q_errors = check_questions(exam)
    errors += q_errors
    scenes = check_scenes()
    covered = len(seen)
    total = 11
    report = {
        "exam": exam.get("id"),
        "questions_total": total,
        "questions_found": seen,
        "questions_covered": covered,
        "required_minutes": REQUIRED_MINUTES,
        "projection": scenes,
        "errors": errors,
    }
    json.dump(report, open(args.report, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(json.dumps(report, ensure_ascii=False, indent=1))
    if errors:
        print(f"\nFAIL: {len(errors)} blocking error(s)", file=sys.stderr)
        return 1
    print(f"\nOK: {covered}/{total} questions, {scenes['blocks']} blocks, "
          f"{scenes['estimated_minutes']} min projected")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

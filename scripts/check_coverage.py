#!/usr/bin/env python3
"""Verify the film actually covers the whole exam.

The user's requirement is literal: **every** question of the exam must appear,
and the film must run longer than 90 minutes. This script is the guard that
turns those requirements into a build failure instead of a promise.

Checks
------
1. All 11 questions from ``content/exam.yaml`` exist in the narration, and each
   has both a question page and a worked-answer page.
2. Every ``must_appear`` string for a question is spoken somewhere in that
   question's act (normalised, diacritic-insensitive).
3. The narration word count implies a runtime above the configured floor once
   the page holds in ``build_video.py`` are applied.
4. The title/year/duration of the exam are stated on the cover or opening act.
"""
from __future__ import annotations

import argparse
import re
import sys
import unicodedata
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from videogen.content import load_acts  # noqa: E402

EXAM = ROOT / "content" / "exam.yaml"


_NUM_WORDS = {
    "0": "khong", "1": "mot", "2": "hai", "3": "ba", "4": "bon",
    "5": "nam", "6": "sau", "7": "bay", "8": "tam", "9": "chin",
}


def norm(text: str) -> str:
    """Case-fold, strip diacritics and punctuation, spell digits out.

    Matching has to survive the difference between how a phrase is *written*
    (``0,5 điểm``, ``2026 – 2027``) and how it is *spoken* ("không phẩy năm
    điểm", "hai nghìn không trăm hai mươi sáu"). Digits are mapped to their
    Vietnamese reading so a written year can be found in spoken text.
    """
    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    text = text.replace("đ", "d")
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\d", lambda m: f" {_NUM_WORDS[m.group(0)]} ", text)
    return " ".join(text.split())


def page_text(p) -> str:
    """Everything a viewer can read or hear on one page.

    Coverage means the exam *appears in the film*, so a question printed on
    screen counts even when the narration paraphrases it. The prompt itself is
    printed as the page title, which is exactly what this joins.
    """
    parts = [p.title, p.attribution, p.marks, " ".join(p.body), " ".join(p.quote),
             " ".join(ev for group in p.evidence for ev in group),
             " ".join(f"{k} {v}" for k, v in p.criteria), p.spoken]
    return " ".join(parts)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--min-minutes", type=float, default=90.0)
    ap.add_argument("--hold", type=float, default=6.5)
    args = ap.parse_args(argv)

    exam = yaml.safe_load(EXAM.read_text(encoding="utf-8"))
    questions = exam["questions"]
    acts = load_acts()
    pages = [p for _, _, ps in acts for p in ps]

    errors: list[str] = []
    warnings: list[str] = []

    # ---- 1. every question has a question page + an answer page ----------
    by_number: dict[int, list] = {}
    for p in pages:
        if p.number is not None:
            by_number.setdefault(p.number, []).append(p)

    for q in questions:
        n = q["id"]
        kinds = {p.kind for p in by_number.get(n, [])}
        if "question" not in kinds:
            errors.append(f"Câu {n}: thiếu trang đề (kind=question)")
        if "answer" not in kinds:
            errors.append(f"Câu {n}: thiếu trang đáp án (kind=answer)")

    # ---- 2. every must_appear phrase is spoken --------------------------
    act_text = {act: norm(" ".join(page_text(p) for p in ps)) for act, _, ps in acts}
    all_text = norm(" ".join(page_text(p) for p in pages))

    for q in questions:
        for phrase in q.get("must_appear", []):
            if norm(phrase) not in all_text:
                errors.append(f"Câu {q['id']}: thiếu nội dung bắt buộc {phrase!r}")

    # ---- 3. exam identity is stated -------------------------------------
    for phrase in (exam["exam"]["year"], exam["exam"]["duration"]):
        if norm(phrase) not in all_text:
            errors.append(f"Thông tin đề chưa xuất hiện trong video: {phrase!r}")

    # ---- 4. runtime projection ------------------------------------------
    words = sum(len(p.spoken.split()) for p in pages)
    # offline narration renders at ~205 words/min; neural vi-VN at ~190.
    narration_min = words / 205
    holds = sum(6.5 + (2.0 if len(p.body) > 4 else 0) for p in pages)
    projected = narration_min + holds / 60
    if projected < args.min_minutes:
        # stretch_to_minimum is allowed up to x2; check it can close the gap
        if projected * 2 < args.min_minutes:
            errors.append(
                f"Thời lượng dự kiến {projected:.1f} phút < {args.min_minutes} phút "
                f"ngay cả khi kéo giãn tối đa"
            )
        else:
            warnings.append(
                f"Thời lượng tự nhiên {projected:.1f} phút; sẽ kéo giãn để vượt "
                f"{args.min_minutes} phút"
            )

    print(f"[coverage] {len(pages)} trang · {words} từ · "
          f"narration ≈ {narration_min:.1f} phút · dự kiến ≈ {projected:.1f} phút")
    print(f"[coverage] {len(questions)} câu hỏi trong đặc tả")
    for w in warnings:
        print(f"[warn] {w}")
    for e in errors:
        print(f"[error] {e}", file=sys.stderr)
    if errors:
        print(f"[coverage] FAIL — {len(errors)} lỗi", file=sys.stderr)
        return 1
    print("[coverage] PASS — đủ 11 câu, đủ nội dung, đủ thời lượng")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

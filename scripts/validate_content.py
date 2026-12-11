#!/usr/bin/env python3
"""Validate that the practice paper follows the supplied exam matrix."""
from __future__ import annotations

import json
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
EXAM_PATH = ROOT / "content" / "exam.json"


class ContentError(ValueError):
    """Raised when source content is incomplete or inconsistent with the matrix."""


def load_exam(path: Path = EXAM_PATH) -> dict[str, Any]:
    with path.open(encoding="utf-8") as handle:
        exam = json.load(handle)
    validate_exam(exam)
    return exam


def _points(values: list[dict[str, Any]]) -> float:
    return round(sum(float(item["points"]) for item in values), 2)


def validate_exam(exam: dict[str, Any]) -> None:
    if not isinstance(exam, dict):
        raise ContentError("Exam content must be a JSON object.")

    required = ("title", "source_note", "matrix", "poem", "reading_questions", "writing_question")
    missing = [key for key in required if key not in exam]
    if missing:
        raise ContentError(f"Missing required exam fields: {', '.join(missing)}")

    # The supplied DOCX is a matrix/specification, not the full official paper.
    source_note = str(exam["source_note"]).casefold()
    title = str(exam["title"]).casefold()
    if "không phải đề chính thức" not in source_note or "mô phỏng" not in title:
        raise ContentError("The generated paper must be labelled as a simulation, not an official exam.")
    if "không có" not in source_note or "hướng dẫn chấm" not in source_note:
        raise ContentError("The source limitation must disclose that the exact paper/rubric was not supplied.")

    poem = exam["poem"]
    stanzas = poem.get("stanzas")
    if not poem.get("title") or not isinstance(stanzas, list) or len(stanzas) < 2:
        raise ContentError("The original practice poem needs a title and at least two stanzas.")
    if any(not stanza or any(not str(line).strip() for line in stanza) for stanza in stanzas):
        raise ContentError("Poem stanzas cannot contain blank lines.")

    questions = exam["reading_questions"]
    if len(questions) != 10:
        raise ContentError(f"Expected 10 reading-comprehension questions; found {len(questions)}.")
    numbers = [int(question["number"]) for question in questions]
    if numbers != list(range(1, 11)):
        raise ContentError("Reading questions must be numbered consecutively from 1 through 10.")
    if any(not question.get("prompt", "").strip() for question in questions):
        raise ContentError("Every reading question needs a complete prompt.")
    if any(not question.get("answer_cues") for question in questions):
        raise ContentError("Every reading question needs a post-exam answer guide.")

    expected_counts = Counter({"Biết": 6, "Hiểu": 3, "Vận dụng": 1})
    actual_counts = Counter(question["level"] for question in questions)
    if actual_counts != expected_counts:
        raise ContentError(f"Reading-question levels do not match the matrix: {dict(actual_counts)}")

    recognition = [question for question in questions if question["level"] == "Biết"]
    comprehension = [question for question in questions if question["level"] == "Hiểu"]
    application = [question for question in questions if question["level"] == "Vận dụng"]
    if _points(recognition) != 3.0 or _points(comprehension) != 2.0 or _points(application) != 1.0:
        raise ContentError("Reading-point totals must be 3.0 Biết, 2.0 Hiểu, and 1.0 Vận dụng.")
    if sorted(float(question["points"]) for question in comprehension) != [0.5, 0.5, 1.0]:
        raise ContentError("The three Hiểu questions must carry 0.5, 0.5, and 1.0 points.")

    writing = exam["writing_question"]
    if int(writing.get("number", -1)) != 11 or float(writing.get("points", 0)) != 4.0:
        raise ContentError("Writing question 11 must be worth 4.0 points.")
    if not writing.get("prompt", "").strip() or not writing.get("answer_cues"):
        raise ContentError("Writing question 11 needs a full prompt and review guidance.")
    if round(_points(questions) + float(writing["points"]), 2) != float(exam["total_points"]):
        raise ContentError("The exam must total 10.0 points.")

    matrix = exam["matrix"]
    if int(matrix["reading_questions"]) != len(questions):
        raise ContentError("The declared reading-question count must match the source content.")
    if int(matrix["recognition_questions"]) != len(recognition):
        raise ContentError("The declared Biết count must match the source content.")
    if int(matrix["comprehension_questions"]) != len(comprehension):
        raise ContentError("The declared Hiểu count must match the source content.")
    if int(matrix["application_questions"]) != len(application):
        raise ContentError("The declared Vận dụng count must match the source content.")
    if round(float(matrix["reading_points"]) + float(matrix["writing_points"]), 2) != 10.0:
        raise ContentError("The matrix must allocate 6.0 points to reading and 4.0 to writing.")

    phases = exam.get("exam_phases", [])
    if sum(int(phase["minutes"]) for phase in phases) != int(exam["exam_minutes"]):
        raise ContentError("Suggested timed-exam phases must sum to the 90-minute exam time.")
    schedule = exam["video_schedule_seconds"]
    total_video_seconds = sum(int(value) for value in schedule.values())
    if int(schedule["timed_exam"]) != int(exam["exam_minutes"]) * 60:
        raise ContentError("The on-video exam timer must be exactly 90 minutes.")
    if total_video_seconds <= 90 * 60:
        raise ContentError("The complete video must run longer than 90 minutes.")


def main() -> None:
    exam = load_exam()
    matrix = exam["matrix"]
    schedule = exam["video_schedule_seconds"]
    total_seconds = sum(int(value) for value in schedule.values())
    print(f"Validated: {len(exam['reading_questions']) + 1} questions, {exam['total_points']:.1f} points")
    print(
        "Reading distribution: "
        f"{matrix['recognition_questions']} Biết / {matrix['comprehension_questions']} Hiểu / "
        f"{matrix['application_questions']} Vận dụng"
    )
    print(f"Full video target: {total_seconds // 3600:02d}:{(total_seconds % 3600) // 60:02d}:{total_seconds % 60:02d}")
    print("Source disclosure: simulation; exact official paper and marking guide were not supplied.")


if __name__ == "__main__":
    main()

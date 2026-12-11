#!/usr/bin/env python3
"""Validate that the practice paper follows the supplied exam matrix.

Two schemas are supported:

* **legacy** — ``reading_questions`` / ``writing_question`` / ``source_note``
  (the original builder storyboard consumed by ``scripts/build_video.py``);
* **current** — ``content/exam.json`` v2 with ``sections`` / ``questions[]`` /
  ``matrix{source,rows,totals}`` (consumed by ``scripts/plan.py`` and the
  sharded ``Build Ngữ văn 10 final video`` workflow).

The current schema is validated natively and then exposed to legacy
consumers through a compatibility view, so both pipelines keep working
from the single source of truth.
"""
from __future__ import annotations

import json
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
EXAM_PATH = ROOT / "content" / "exam.json"

# Level names in the current schema → legacy level names.
LEVEL_MAP = {"Nhận biết": "Biết", "Thông hiểu": "Hiểu", "Vận dụng": "Vận dụng"}

SYNTHETIC_SOURCE_NOTE = (
    "Đề mô phỏng theo ma trận và bản đặc tả trong "
    "MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx — đây không phải đề chính thức; "
    "tài liệu gốc không có nguyên văn đề thi và hướng dẫn chấm chi tiết."
)


class ContentError(ValueError):
    """Raised when source content is incomplete or inconsistent with the matrix."""


def _is_current_schema(exam: dict[str, Any]) -> bool:
    return "questions" in exam and "reading_questions" not in exam


def load_exam(path: Path = EXAM_PATH) -> dict[str, Any]:
    with path.open(encoding="utf-8") as handle:
        exam = json.load(handle)
    if _is_current_schema(exam):
        validate_current_exam(exam)
        return legacy_view(exam)
    validate_exam(exam)
    return exam


def _points(values: list[dict[str, Any]]) -> float:
    return round(sum(float(item["points"]) for item in values), 2)


# --------------------------------------------------------------------------- #
# Current schema (content/exam.json v2)
# --------------------------------------------------------------------------- #
def validate_current_exam(exam: dict[str, Any]) -> None:
    if not isinstance(exam, dict):
        raise ContentError("Exam content must be a JSON object.")

    required = ("title", "sections", "matrix", "poem", "questions", "duration_minutes", "format")
    missing = [key for key in required if key not in exam]
    if missing:
        raise ContentError(f"Missing required exam fields: {', '.join(missing)}")

    if int(exam["duration_minutes"]) != 90:
        raise ContentError("The exam must allow exactly 90 minutes.")

    poem = exam["poem"]
    stanzas = poem.get("stanzas")
    if not poem.get("title") or not isinstance(stanzas, list) or len(stanzas) < 2:
        raise ContentError("The practice poem needs a title and at least two stanzas.")
    if any(not stanza or any(not str(line).strip() for line in stanza) for stanza in stanzas):
        raise ContentError("Poem stanzas cannot contain blank lines.")

    questions = exam["questions"]
    if len(questions) != 11:
        raise ContentError(f"Expected 11 questions; found {len(questions)}.")
    if _points(questions) != 10.0:
        raise ContentError(f"The exam must total 10.0 points; found {_points(questions)}.")
    if any(not str(q.get("prompt", "")).strip() for q in questions):
        raise ContentError("Every question needs a complete prompt.")

    counts = Counter(str(q["level"]) for q in questions)
    expected_counts = Counter(
        {"Nhận biết": 6, "Thông hiểu": 3, "Vận dụng": 1, "Biết · Hiểu · Vận dụng": 1}
    )
    if counts != expected_counts:
        raise ContentError(f"Question levels do not match the matrix: {dict(counts)}")

    by_level: dict[str, float] = {}
    for q in questions:
        by_level[str(q["level"])] = round(by_level.get(str(q["level"]), 0.0) + float(q["points"]), 2)
    if by_level.get("Nhận biết") != 3.0 or by_level.get("Thông hiểu") != 2.0:
        raise ContentError("Reading-point totals must be 3.0 Nhận biết and 2.0 Thông hiểu.")
    if by_level.get("Vận dụng") != 1.0 or by_level.get("Biết · Hiểu · Vận dụng") != 4.0:
        raise ContentError("Vận dụng must be 1.0 and the writing question must be 4.0.")

    reading = [q for q in questions if str(q["level"]) != "Biết · Hiểu · Vận dụng"]
    comprehension = [q for q in reading if q["level"] == "Thông hiểu"]
    if sorted(float(q["points"]) for q in comprehension) != [0.5, 0.5, 1.0]:
        raise ContentError("The three Thông hiểu questions must carry 0.5, 0.5, and 1.0 points.")

    matrix = exam["matrix"]
    source = str(matrix.get("source", ""))
    if "MA TRẬN" not in source or "2026" not in source:
        raise ContentError("The matrix must cite the supplied DOCX source file.")
    rows = {row.get("skill"): row for row in matrix.get("rows", [])}
    reading_row = rows.get("Đọc hiểu")
    if not reading_row:
        raise ContentError("The matrix needs a Đọc hiểu row.")
    if (
        reading_row.get("bieu_biet") != [6, 3.0]
        or reading_row.get("thong_hieu") != [3, 2.0]
        or reading_row.get("van_dung") != [1, 1.0]
        or float(reading_row.get("total", 0)) != 6.0
    ):
        raise ContentError("The Đọc hiểu matrix row must be 6/3.0 · 3/2.0 · 1/1.0 · total 6.0.")
    writing_row = rows.get("Viết")
    if not writing_row or float(writing_row.get("total", 0)) != 4.0:
        raise ContentError("The matrix needs a Viết row worth 4.0 points.")

    sections = exam["sections"]
    listed: list[int] = []
    for section in sections:
        listed.extend(int(n) for n in section.get("questions", []))
    if sorted(listed) != list(range(1, 12)):
        raise ContentError("The sections must list every question 1 through 11 exactly once.")


def legacy_view(exam: dict[str, Any]) -> dict[str, Any]:
    """Project the current schema onto the legacy shape used by build_video.py."""
    reading: list[dict[str, Any]] = []
    writing: dict[str, Any] | None = None
    for index, q in enumerate(exam["questions"], start=1):
        level = str(q["level"])
        is_writing = "·" in level or float(q["points"]) >= 4.0
        cues_source = q.get("recap") or []
        if isinstance(cues_source, str):
            cues_source = [cues_source]
        cue_a = str(cues_source[0]) if cues_source else "Trả lời bám sát yêu cầu, đúng thuật ngữ."
        pitfalls = q.get("pitfalls") or []
        if isinstance(pitfalls, str):
            pitfalls = [pitfalls]
        common_pitfall = str(pitfalls[0]) if pitfalls else "Trả lời chung chung, thiếu dẫn chứng cụ thể."
        if is_writing:
            writing = {
                "number": 11,
                "points": float(q["points"]),
                "level": "Tích hợp",
                "prompt": str(q["prompt"]),
                "example_topic": (
                    "Thói quen trì hoãn việc học — ví dụ luyện tập, không phải nguyên văn đề gốc."
                ),
                "answer_cues": [
                    "Mở bài: nêu đúng vấn đề nghị luận và xác định đối tượng thuyết phục.",
                    "Thân bài: triển khai biểu hiện – nguyên nhân – hệ quả bằng lí lẽ và bằng chứng.",
                    "Giải pháp: đề xuất cách từ bỏ nhỏ, cụ thể, khả thi.",
                    "Kết bài: lời khích lệ chân thành, kêu gọi hành động thay đổi.",
                    "Trọng số 4 điểm: Biết 1,0 · Hiểu 1,0 · Vận dụng 2,0 theo ma trận.",
                ],
                "common_pitfall": common_pitfall,
            }
        else:
            reading.append(
                {
                    "number": index,
                    "points": float(q["points"]),
                    "level": LEVEL_MAP.get(level, level),
                    "prompt": str(q["prompt"]),
                    "answer_cues": [
                        cue_a,
                        "Nêu đúng thuật ngữ và dẫn chứng cụ thể, bám sát từ ngữ có trong bài thơ.",
                    ],
                    "common_pitfall": common_pitfall,
                }
            )
    if writing is None:
        raise ContentError("The current schema needs one integrated writing question worth 4.0 points.")
    if len(reading) != 10:
        raise ContentError(f"The current schema needs 10 reading questions; found {len(reading)}.")

    poem = exam["poem"]
    author = str(poem.get("byline") or poem.get("author") or "")
    return {
        "title": f"{exam['title']} — bản mô phỏng",
        "school_year": str(exam.get("school_year", "2026–2027")),
        "source_note": SYNTHETIC_SOURCE_NOTE,
        "total_points": 10.0,
        "exam_minutes": 90,
        "matrix": {
            "reading_questions": 10,
            "writing_questions": 1,
            "reading_points": 6.0,
            "writing_points": 4.0,
            "recognition_questions": 6,
            "recognition_points": 3.0,
            "comprehension_questions": 3,
            "comprehension_points": 2.0,
            "application_questions": 1,
            "application_points": 1.0,
            "cognitive_percentages": {"Biết": 40, "Hiểu": 30, "Vận dụng": 30},
            "writing_integration_points": {"Biết": 1.0, "Hiểu": 1.0, "Vận dụng": 2.0},
        },
        "poem": {"title": poem["title"], "author": author, "stanzas": poem["stanzas"]},
        "reading_questions": reading,
        "writing_question": writing,
        "exam_phases": [
            {"name": "Đọc đề và làm quen", "minutes": 10, "focus": "Đọc toàn bộ đề, khoanh vùng câu hỏi."},
            {"name": "Đọc hiểu mức Nhận biết", "minutes": 15, "focus": "Trả lời 6 câu gọi tên, chỉ ra."},
            {"name": "Đọc hiểu mức Thông hiểu và Vận dụng", "minutes": 15, "focus": "Phân tích, lí giải, liên hệ."},
            {"name": "Viết bài nghị luận", "minutes": 35, "focus": "Lập dàn ý và viết khoảng 500–600 chữ."},
            {"name": "Rà soát và hoàn thiện", "minutes": 15, "focus": "Kiểm tra chính tả, liên kết ý, đủ 11 câu."},
        ],
        # Storyboard totals produced by build_scenes(): opening 355 s,
        # timed exam 5400 s, guided review 3000 s, closing 300 s.
        "video_schedule_seconds": {
            "opening": 355,
            "timed_exam": 5400,
            "guided_review": 3000,
            "closing": 300,
        },
        "writing_workshop": [
            {"title": "Chọn vấn đề", "body": "Gọi tên một thói quen hoặc quan niệm bạn thực sự muốn thay đổi."},
            {"title": "Xác định người nghe", "body": "Viết rõ bạn đang thuyết phục ai và vì sao người đó cần nghe."},
            {"title": "Ba luận điểm", "body": "Biểu hiện – lí do cần từ bỏ – cách từ bỏ, mỗi luận điểm một dẫn chứng."},
            {"title": "Giọng điệu", "body": "Cảm thông và tôn trọng; tránh hô hào, áp đặt."},
            {"title": "Rà soát", "body": "Đủ ba phần, chính tả chuẩn, có câu nối giữa các đoạn."},
        ],
    }


# --------------------------------------------------------------------------- #
# Legacy schema
# --------------------------------------------------------------------------- #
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
    with EXAM_PATH.open(encoding="utf-8") as handle:
        raw = json.load(handle)
    current = _is_current_schema(raw)
    exam = load_exam()
    matrix = exam["matrix"]
    schedule = exam["video_schedule_seconds"]
    total_seconds = sum(int(value) for value in schedule.values())
    schema = "current" if current else "legacy"
    print(f"Validated ({schema} schema): {len(exam['reading_questions']) + 1} questions, {exam['total_points']:.1f} points")
    print(
        "Reading distribution: "
        f"{matrix['recognition_questions']} Biết / {matrix['comprehension_questions']} Hiểu / "
        f"{matrix['application_questions']} Vận dụng"
    )
    print(f"Full video target: {total_seconds // 3600:02d}:{(total_seconds % 3600) // 60:02d}:{total_seconds % 60:02d}")
    print("Source disclosure: simulation; exact official paper and marking guide were not supplied.")


if __name__ == "__main__":
    main()

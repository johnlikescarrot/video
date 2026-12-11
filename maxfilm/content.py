from __future__ import annotations
import json
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "data" / "exam_study_content.json"

INTRO_DURATION = 240
CORE_DURATION = 360
PRACTICE_DURATION = 1200
SMOKE_DURATIONS = (2, 3, 5)
MAX_NARRATION_CHARS = 1150


def load_data(path: Path = DATA_PATH) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def _clip(text: str, limit: int = MAX_NARRATION_CHARS) -> str:
    text = " ".join(text.split())
    if len(text) <= limit:
        return text
    return text[: limit - 1].rsplit(" ", 1)[0] + "…"


def _phase_body(question: dict, pass_id: int) -> str:
    qid = question["id"]
    if pass_id == 1:
        return (
            "Ở lượt đọc đề, hãy gạch chân động từ chỉ thao tác và cụm từ giới hạn phạm vi câu trả lời. "
            f"{' '.join(question['strategy'])} "
            f"Những lỗi thường gặp: {'; '.join(question['misreadings'])}."
        )
    if pass_id == 2:
        return (
            "Ở lượt lập dàn ý, chuyển mỗi yêu cầu thành một dòng gạch đầu dòng trước khi viết thành đoạn. "
            f"{' '.join(question['strategy'])} "
            f"Từ khóa cần xuất hiện: {', '.join(question['keywords'])}. Bài tập ngắn: {question['practice']}"
        )
    if pass_id == 3:
        return (
            "Bây giờ hãy nghe đáp án mẫu, rồi tự giải thích lại bằng lời của mình. "
            f"Đáp án mẫu: {question['expected']} "
            f"Tiêu chí chấm: {'; '.join(question['rubric'])}."
        )
    if pass_id == 4:
        return (
            "Khoảng lặng này dành cho bạn tự làm bài. Hãy viết nháp, không mở đáp án ngay. "
            f"Đề bài đang yêu cầu: {question['prompt']} "
            f"Gợi ý giữ nhịp: {question['practice']} Đồng hồ trên màn hình sẽ chạy trong suốt khoảng lặng."
        )
    if pass_id == 5:
        return (
            "Ở lượt đối chiếu rubric, hãy chấm từng ý trước khi đọc lại toàn bài. "
            f"Thang chấm: {'; '.join(question['rubric'])} "
            f"Đối chiếu với đáp án: {question['expected']} "
            f"Lỗi cần sửa: {'; '.join(question['misreadings'])}."
        )
    return (
        "Lượt cuối mở rộng liên hệ và ghi nhớ chủ động. "
        f"{question['extension']} "
        f"Hãy dùng các từ khóa {', '.join(question['keywords'])} để tự đặt lại câu hỏi mà không nhìn đáp án. "
        f"Biến thể luyện tập: {question['practice']}"
    )


def _intro_narration(question: dict, pass_info: dict, part: int) -> str:
    return _clip(
        f"Lượt {part}, chương {question['id']}: {pass_info['name']}. "
        f"Chúng ta làm việc với {question['section']}, câu {question['id']}, "
        f"mức {question['level']}, {question['points']:g} điểm. "
        f"{pass_info['focus']} "
        f"Trước khi bắt đầu, hãy nghe lại trọn vẹn câu lệnh: {question['prompt']} "
        "Bốn phút đầu tiên dành cho việc đọc chậm, gạch từ khóa và xác định sản phẩm cần tạo ra."
    )


def _core_narration(question: dict, pass_info: dict, part: int) -> str:
    return _clip(
        f"Trọng tâm của lượt {part}, câu {question['id']}: {pass_info['name']}. "
        + _phase_body(question, part)
        + " Hãy nhìn vào khung bên phải để theo dõi điểm số, rồi đối chiếu phần trình bày với câu lệnh ở khung bên trái. "
        "Nếu một ý chưa có dẫn chứng trong văn bản, đừng vội viết; hãy quay lại bài thơ hoặc dàn ý."
    )


def _practice_narration(question: dict, pass_info: dict, part: int) -> str:
    return _clip(
        f"Bắt đầu khoảng lặng luyện tập cho câu {question['id']}, lượt {part}. "
        f"Trong hai mươi phút tới, bạn hãy tự làm lại yêu cầu: {question['prompt']} "
        "Giọng nói sẽ dừng lại; chỉ còn đồng hồ và nền âm rất nhẹ. "
        "Bạn có thể tạm dừng video, viết ra giấy, rồi tiếp tục. "
        "Khi còn khoảng một phút, hãy gạch chân một câu mình muốn sửa ở lượt sau."
    )


def build_part(part: int, *, smoke: bool = False, chapters: int | None = None) -> dict[str, Any]:
    data = load_data()
    passes = {int(p["id"]): p for p in data["passes"]}
    if part not in passes:
        raise ValueError(f"Part phải nằm trong 1–{len(passes)}, nhận được {part}")
    questions = data["questions"]
    if chapters is None and smoke:
        chapters = 1
    if chapters is not None:
        questions = questions[:chapters]
    durations = SMOKE_DURATIONS if smoke else (INTRO_DURATION, CORE_DURATION, PRACTICE_DURATION)
    pass_info = passes[part]
    slides: list[dict[str, Any]] = []
    offset = 0
    for question in questions:
        chapter_slides = [
            {
                "kind": "intro",
                "title": f"CÂU {question['id']:02d} · ĐỌC YÊU CẦU",
                "duration_seconds": durations[0],
                "narration": _intro_narration(question, pass_info, part),
                "question_prompt": question["prompt"],
                "focus": pass_info["focus"],
            },
            {
                "kind": "core",
                "title": f"CÂU {question['id']:02d} · {pass_info['name'].upper()}",
                "duration_seconds": durations[1],
                "narration": _core_narration(question, pass_info, part),
                "body": _phase_body(question, part),
                "question_prompt": question["prompt"],
            },
            {
                "kind": "practice",
                "title": "KHOẢNG LẶNG LUYỆN VIẾT",
                "duration_seconds": durations[2],
                "narration": _practice_narration(question, pass_info, part),
                "question_prompt": question["prompt"],
                "practice": question["practice"],
            },
        ]
        for slide in chapter_slides:
            slide.update({
                "part": part,
                "pass_name": pass_info["name"],
                "pass_focus": pass_info["focus"],
                "chapter": int(question["id"]),
                "question_id": int(question["id"]),
                "section": question["section"],
                "level": question["level"],
                "points": float(question["points"]),
                "start_seconds": offset,
            })
            offset += int(slide["duration_seconds"])
            slides.append(slide)
    return {
        "part": part,
        "pass": pass_info,
        "smoke": smoke,
        "slides": slides,
        "duration_seconds": offset,
        "question_ids": [int(q["id"]) for q in questions],
        "architecture": data["study_architecture"],
    }


def all_question_prompts(data: dict[str, Any] | None = None) -> list[str]:
    data = data or load_data()
    return [q["prompt"] for q in data["questions"]]

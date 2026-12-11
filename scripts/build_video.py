#!/usr/bin/env python3
"""Render a long-form Vietnamese literature practice video from exam.json.

The renderer intentionally uses still, editorially composed frames during study
blocks. FFmpeg adds a live countdown to timed sections; no network assets,
voice service, or background-music source is required.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import shutil
import subprocess
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

try:  # Supports both `python scripts/build_video.py` and package-based tests.
    from .validate_content import load_exam, validate_exam
except ImportError:
    from validate_content import load_exam, validate_exam

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "output"
WIDTH, HEIGHT = 1920, 1080
FPS = 24

# Adapted from the warm-editorial tokens in OpenDesign; use one restrained accent.
PAPER = "#FBF6EE"
SURFACE = "#FFFDF8"
INK = "#201914"
SECONDARY = "#4C4037"
MUTED = "#7A6D63"
ACCENT = "#9B5B32"
GREEN = "#4F6A5E"
RULE = "#DED2C3"
PALE_RULE = "#EEE4D7"

FONT_PATHS = {
    "serif": {
        "regular": [
            "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        ],
        "bold": [
            "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
        ],
    },
    "sans": {
        "regular": [
            "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ],
        "bold": [
            "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ],
    },
    "mono": {
        "regular": [
            "/usr/share/fonts/truetype/noto/NotoSansMono-Regular.ttf",
            # DejaVu Sans Mono lacks some Vietnamese precomposed glyphs on the
            # minimal local runner; prefer a complete proportional fallback.
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ],
        "bold": [
            "/usr/share/fonts/truetype/noto/NotoSansMono-Bold.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ],
    },
}


@dataclass
class Scene:
    kind: str
    duration: int
    section: str
    title: str
    body: str = ""
    bullets: list[str] = field(default_factory=list)
    note: str = ""
    number: int = 0
    points: float = 0.0
    level: str = ""
    timer_seconds: int = 0
    timer_mode: str = ""


def font_file(family: str = "sans", weight: str = "regular") -> str:
    for candidate in FONT_PATHS[family][weight]:
        if Path(candidate).exists():
            return candidate
    # Ubuntu's fonts-noto-core package normally supplies the first candidates.
    # Pillow's built-in bitmap font remains a safe last resort for local builds.
    return ""


def get_font(size: int, family: str = "sans", weight: str = "regular") -> ImageFont.ImageFont:
    path = font_file(family, weight)
    if path:
        return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def text_width(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont) -> float:
    box = draw.textbbox((0, 0), text or " ", font=font)
    return float(box[2] - box[0])


def wrap_text(
    draw: ImageDraw.ImageDraw,
    text: str,
    font: ImageFont.ImageFont,
    max_width: int,
) -> list[str]:
    """Wrap paragraphs by measured pixel width, preserving deliberate breaks."""
    result: list[str] = []
    paragraphs = str(text).split("\n")
    for paragraph in paragraphs:
        words = paragraph.split()
        if not words:
            result.append("")
            continue
        line = ""
        for word in words:
            trial = f"{line} {word}".strip()
            if text_width(draw, trial, font) <= max_width:
                line = trial
                continue
            if line:
                result.append(line)
                line = ""
            # Split an exceptionally long unbroken token instead of clipping it.
            if text_width(draw, word, font) <= max_width:
                line = word
            else:
                piece = ""
                for char in word:
                    if text_width(draw, piece + char, font) > max_width and piece:
                        result.append(piece)
                        piece = char
                    else:
                        piece += char
                line = piece
        if line:
            result.append(line)
    return result


def draw_wrapped(
    draw: ImageDraw.ImageDraw,
    text: str,
    xy: tuple[int, int],
    max_width: int,
    font_size: int,
    color: str = INK,
    family: str = "sans",
    weight: str = "regular",
    line_height: int | None = None,
    max_height: int | None = None,
    min_font_size: int = 24,
) -> int:
    """Draw wrapped copy, shrinking only as needed to keep it inside the frame."""
    x, y = xy
    chosen_size = font_size
    while True:
        font = get_font(chosen_size, family, weight)
        lines = wrap_text(draw, text, font, max_width)
        step = line_height or int(chosen_size * 1.42)
        if max_height is None or len(lines) * step <= max_height or chosen_size <= min_font_size:
            break
        chosen_size = max(min_font_size, chosen_size - 2)
    for line in lines:
        if line:
            draw.text((x, y), line, font=font, fill=color)
        y += step
    return y


def draw_bullets(
    draw: ImageDraw.ImageDraw,
    bullets: list[str],
    xy: tuple[int, int],
    max_width: int,
    font_size: int = 34,
    line_height: int | None = None,
    gap: int = 18,
    max_height: int | None = None,
) -> int:
    x, y = xy
    font = get_font(font_size, "sans", "regular")
    step = line_height or int(font_size * 1.43)
    for bullet in bullets:
        lines = wrap_text(draw, bullet, font, max_width - 44)
        draw.text((x, y + 1), "—", font=get_font(font_size, "serif"), fill=ACCENT)
        for line in lines:
            draw.text((x + 42, y), line, font=font, fill=SECONDARY)
            y += step
        y += gap
        if max_height is not None and y - xy[1] > max_height:
            break
    return y


def scale_seconds(seconds: int, scale: float) -> int:
    return max(1, int(round(seconds * scale)))


def build_scenes(exam: dict[str, Any], scale: float = 1.0) -> list[Scene]:
    """Build the deterministic opening → 90-minute paper → review storyboard."""
    questions = exam["reading_questions"]
    writing = exam["writing_question"]
    matrix = exam["matrix"]
    scenes: list[Scene] = []

    def add(scene: Scene) -> None:
        scenes.append(scene)

    # Opening: 5 minutes 45 seconds. The complete text of every question is
    # shown before the timed attempt begins; q10/q11 have longer reading holds.
    add(Scene("cover", scale_seconds(15, scale), "MỞ ĐẦU", "", body=exam["title"]))
    add(Scene("notice", scale_seconds(20, scale), "NGUỒN TÀI LIỆU", "Ma trận không phải đề gốc", body=exam["source_note"]))
    add(Scene("matrix", scale_seconds(35, scale), "CẤU TRÚC ĐỀ", "Mười điểm · Hai phần", bullets=[
        f"Đọc hiểu: {matrix['reading_points']:.1f} điểm — 10 câu về thơ trữ tình hiện đại.",
        f"Viết: {matrix['writing_points']:.1f} điểm — một bài nghị luận thuyết phục.",
        "Tỉ lệ mức độ: Biết 40% · Hiểu 30% · Vận dụng 30%.",
    ]))
    poem_lines = "\n".join("\n".join(stanza) for stanza in exam["poem"]["stanzas"])
    add(Scene("poem", scale_seconds(90, scale), "NGỮ LIỆU LUYỆN TẬP", exam["poem"]["title"], body=poem_lines,
              note=exam["poem"]["author"]))
    add(Scene("index", scale_seconds(20, scale), "BẢN ĐỒ CÂU HỎI", "Đọc hiểu 6 điểm · Viết 4 điểm", body="Mười câu đọc hiểu đi từ nhận biết đến vận dụng; câu 11 tích hợp cả ba mức độ."))

    question_holds = [10, 11, 10, 10, 11, 10, 12, 12, 14, 20]
    for question, hold in zip(questions, question_holds, strict=True):
        add(Scene(
            "question", scale_seconds(hold, scale), "PHẦN I · ĐỌC HIỂU",
            f"Câu {question['number']}", body=question["prompt"],
            number=question["number"], points=float(question["points"]), level=question["level"],
        ))
    add(Scene(
        "question", scale_seconds(25, scale), "PHẦN II · VIẾT",
        "Câu 11", body=writing["prompt"], number=11, points=4.0, level="Tích hợp",
        note="Trọng số mức độ: Biết 1 · Hiểu 1 · Vận dụng 2 điểm.",
    ))
    add(Scene("plan", scale_seconds(20, scale), "CÁCH PHÂN BỔ THỜI GIAN", "90 phút làm bài", bullets=[
        "Đọc đề 5 phút; đọc hiểu 30 phút.",
        "Lập dàn ý 8 phút; viết bài 40 phút.",
        "Rà soát 7 phút. Đây là gợi ý luyện tập, không phải phân bổ bắt buộc trong ma trận.",
    ]))

    opening_seconds = sum(scene.duration for scene in scenes)
    expected_opening = int(exam["video_schedule_seconds"]["opening"])
    if scale == 1.0 and opening_seconds != expected_opening:
        raise ValueError(f"Opening storyboard is {opening_seconds}s; expected {expected_opening}s.")

    # The five phases total exactly 90 minutes. A continuous overall countdown
    # is drawn over each phase card; it never changes the official exam duration.
    timed_scenes: list[Scene] = []
    elapsed = 0
    for phase in exam["exam_phases"]:
        duration = scale_seconds(int(phase["minutes"]) * 60, scale)
        remaining = scale_seconds(int(exam["exam_minutes"]) * 60 - elapsed, scale)
        timed_scenes.append(Scene(
            "timer", duration, "PHẦN LÀM BÀI HẸN GIỜ", phase["name"],
            body=phase["focus"],
            bullets=[f"Chặng {len(timed_scenes) + 1} / {len(exam['exam_phases'])}",
                     f"Thời lượng chặng: {phase['minutes']} phút"],
            note="Bộ đếm hiển thị thời gian còn lại của toàn bài.",
            timer_seconds=remaining, timer_mode="exam",
        ))
        elapsed += int(phase["minutes"]) * 60
        add(timed_scenes[-1])
    if elapsed != int(exam["exam_minutes"]) * 60:
        raise ValueError("Timed exam phases must total exactly 90 minutes.")
    review_start_index = len(scenes)

    # Guided answer review. Every reading question gets a quiet minute to try,
    # then two answer-guidance cards. Question 11 receives a longer writing lab.
    for question in questions:
        add(Scene(
            "reflection", scale_seconds(60, scale), "TỰ THỬ TRƯỚC KHI XEM GỢI Ý",
            f"Câu {question['number']} · Tự viết", body=question["prompt"],
            number=question["number"], points=float(question["points"]), level=question["level"],
            note="Dành một phút ghi ý chính vào vở.", timer_seconds=scale_seconds(60, scale), timer_mode="local",
        ))
        cues = question["answer_cues"]
        split = max(1, math.ceil(len(cues) / 2))
        first, second = cues[:split], cues[split:]
        if not second:
            second = ["Trình bày ý ngắn gọn, bám sát từ ngữ và hình ảnh có thật trong văn bản."]
        add(Scene(
            "answer", scale_seconds(60, scale), "GỢI Ý SAU KHI LÀM",
            f"Câu {question['number']} · Mấu chốt", bullets=first,
            number=question["number"], points=float(question["points"]), level=question["level"],
        ))
        add(Scene(
            "answer", scale_seconds(60, scale), "GỢI Ý SAU KHI LÀM",
            f"Câu {question['number']} · Hoàn thiện câu trả lời", bullets=second,
            note=question.get("common_pitfall", ""),
            number=question["number"], points=float(question["points"]), level=question["level"],
        ))

    add(Scene(
        "reflection", scale_seconds(120, scale), "TỰ THỬ TRƯỚC KHI XEM GỢI Ý",
        "Câu 11 · Lập dàn ý", body=writing["prompt"],
        number=11, points=4.0, level="Tích hợp", note="Dành hai phút chọn vấn đề, người nghe và ba luận điểm.",
        timer_seconds=scale_seconds(120, scale), timer_mode="local",
    ))
    writing_review = [
        ("Mở bài: gọi đúng vấn đề", [writing["answer_cues"][0]]),
        ("Thân bài: phân tích nguyên nhân và hệ quả", [writing["answer_cues"][1]]),
        ("Giải pháp: nhỏ, cụ thể, khả thi", [writing["answer_cues"][2]]),
        ("Kết bài: lời mời thay đổi", [writing["answer_cues"][3]]),
        ("Trọng số 4 điểm theo ma trận", [writing["answer_cues"][4]]),
        ("Điều cần tránh", [writing["common_pitfall"]]),
    ]
    for title, bullets in writing_review:
        add(Scene("answer", scale_seconds(60, scale), "GỢI Ý CÂU VIẾT 4 ĐIỂM", title,
                  bullets=bullets, number=11, points=4.0, level="Tích hợp"))

    for index, step in enumerate(exam["writing_workshop"], start=1):
        add(Scene("workshop", scale_seconds(120, scale), "PHÒNG LUYỆN VIẾT", step["title"],
                  body=step["body"], number=index, note="Thử viết một câu cụ thể theo bước này."))
    add(Scene("self_check", scale_seconds(120, scale), "TỰ ĐÁNH GIÁ", "Trước khi kết thúc", bullets=[
        "Đã trả lời đủ 10 câu đọc hiểu và hoàn thành câu 11 chưa?",
        "Mỗi nhận xét về thơ có từ ngữ/hình ảnh làm căn cứ chưa?",
        "Bài viết có lí lẽ, bằng chứng, giải pháp và giọng điệu tôn trọng chưa?",
        "Đã rà soát chính tả, liên kết ý và thời gian chưa?",
    ]))

    guided_seconds = sum(scene.duration for scene in scenes[review_start_index:])
    expected_review = int(exam["video_schedule_seconds"]["guided_review"])
    if scale == 1.0 and guided_seconds != expected_review:
        raise ValueError(f"Guided review storyboard is {guided_seconds}s; expected {expected_review}s.")

    closing_scenes = [
        Scene("closing", scale_seconds(60, scale), "KẾT THÚC", "Ba điều cần nhớ", bullets=[
            "Bám sát ngữ liệu; dẫn chứng phải đúng.",
            "Khi liên hệ, chọn tác phẩm mình thực sự đã học.",
            "Thuyết phục bằng sự thấu hiểu và giải pháp cụ thể.",
        ]),
        Scene("closing", scale_seconds(60, scale), "KẾT THÚC", "Ghi nhận nỗ lực", body="Một bài làm tốt không cần câu chữ cầu kỳ: cần đúng trọng tâm, có căn cứ và có tiếng nói riêng."),
        Scene("closing", scale_seconds(60, scale), "KẾT THÚC", "Tự học sau video", body="Đối chiếu bài làm với ma trận; ghi lại một điểm làm tốt và một điều cần luyện thêm."),
        Scene("closing", scale_seconds(60, scale), "KẾT THÚC", "Nguồn đề", body=exam["source_note"]),
        Scene("closing", scale_seconds(60, scale), "KẾT THÚC", "Hẹn gặp ở lần luyện tiếp theo", body="Video mô phỏng kết thúc. Hãy dùng đề chính thức do nhà trường cung cấp nếu cần luyện đúng nguyên văn đề thi."),
    ]
    for scene in closing_scenes:
        add(scene)

    if scale == 1.0:
        if opening_seconds != int(exam["video_schedule_seconds"]["opening"]):
            raise ValueError("Opening duration does not match video_schedule_seconds.")
        if sum(s.duration for s in timed_scenes) != int(exam["video_schedule_seconds"]["timed_exam"]):
            raise ValueError("Timed exam duration does not match video_schedule_seconds.")
        actual_total = sum(s.duration for s in scenes)
        expected_total = sum(int(value) for value in exam["video_schedule_seconds"].values())
        if actual_total != expected_total:
            raise ValueError(f"Storyboard duration is {actual_total}s; expected {expected_total}s.")
    return scenes


def draw_header(draw: ImageDraw.ImageDraw, section: str, index: int, total: int) -> None:
    small = get_font(20, "sans", "bold")
    meta = get_font(18, "mono", "regular")
    draw.text((128, 42), "NGỮ VĂN 10   /   CUỐI HỌC KÌ I", font=small, fill=INK)
    draw.text((WIDTH - 128, 44), f"{index:02d} / {total:02d}", font=meta, fill=MUTED, anchor="ra")
    draw.line((128, 100, WIDTH - 128, 100), fill=RULE, width=2)
    draw.line((128, 1002, WIDTH - 128, 1002), fill=RULE, width=2)
    draw.text((128, 1022), "BẢN LUYỆN TẬP MÔ PHỎNG  ·  KHÔNG PHẢI ĐỀ CHÍNH THỨC", font=meta, fill=MUTED)
    draw.text((WIDTH - 128, 1022), section.upper(), font=meta, fill=ACCENT, anchor="ra")


def draw_section_label(draw: ImageDraw.ImageDraw, text: str, x: int, y: int) -> None:
    draw.text((x, y), text.upper(), font=get_font(20, "sans", "bold"), fill=ACCENT)


def draw_stat(draw: ImageDraw.ImageDraw, x: int, y: int, value: str, label: str, width: int = 380) -> None:
    draw.text((x, y), value, font=get_font(72, "serif", "regular"), fill=INK)
    draw.line((x, y + 96, x + width, y + 96), fill=ACCENT, width=3)
    draw.text((x, y + 118), label, font=get_font(24, "sans", "regular"), fill=SECONDARY)


def render_scene(scene: Scene, index: int, total: int, exam: dict[str, Any], path: Path) -> None:
    image = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
    draw = ImageDraw.Draw(image)
    draw_header(draw, scene.section, index, total)
    left, right = 144, WIDTH - 144
    body_width = WIDTH - 2 * left

    if scene.kind == "cover":
        draw_section_label(draw, "ĐỀ LUYỆN TẬP MÔ PHỎNG · NĂM HỌC 2026–2027", left, 178)
        draw_wrapped(draw, "Ngữ văn\nlớp 10", (left, 245), 950, 112, INK, "serif", "regular", 128, 310)
        draw_wrapped(draw, "Kiểm tra cuối học kì I", (left + 4, 620), 1120, 50, SECONDARY, "sans", "regular", 68)
        draw.line((left, 770, left + 735, 770), fill=ACCENT, width=5)
        draw.text((left, 805), "90 PHÚT LÀM BÀI  ·  150 PHÚT 45 GIÂY TOÀN VIDEO", font=get_font(24, "mono"), fill=MUTED)
        draw.text((1260, 330), "11", font=get_font(280, "serif"), fill=ACCENT)
        draw.text((1290, 645), "CÂU HỎI", font=get_font(32, "sans", "bold"), fill=INK)
        draw.text((1290, 700), "10 ĐỌC HIỂU  /  1 BÀI VIẾT", font=get_font(20, "mono"), fill=MUTED)

    elif scene.kind == "notice":
        draw_section_label(draw, "LƯU Ý VỀ NGUỒN", left, 176)
        draw_wrapped(draw, scene.title, (left, 230), 1500, 74, INK, "serif", "regular", 94, 120)
        draw.line((left, 390, left + 520, 390), fill=ACCENT, width=4)
        draw_wrapped(draw, scene.body, (left, 440), 1480, 38, SECONDARY, "sans", "regular", 57, 420, 30)
        draw.text((left, 890), "Nguyên tắc: minh bạch phần có trong ma trận và phần được biên soạn để luyện tập.",
                  font=get_font(22, "sans"), fill=GREEN)

    elif scene.kind == "matrix":
        draw_section_label(draw, scene.section, left, 158)
        draw_wrapped(draw, scene.title, (left, 205), 1400, 68, INK, "serif", "regular", 84, 100)
        draw_stat(draw, left, 365, "6,0", "ĐỌC HIỂU  ·  60%", 360)
        draw_stat(draw, left + 440, 365, "4,0", "VIẾT  ·  40%", 360)
        draw_stat(draw, left + 880, 365, "40 / 30 / 30", "BIẾT  ·  HIỂU  ·  VẬN DỤNG", 580)
        draw_bullets(draw, scene.bullets, (left, 660), 1440, 30, line_height=44, gap=12)
        draw.text((left, 900), "Câu viết tích hợp: 1 điểm Biết · 1 điểm Hiểu · 2 điểm Vận dụng.",
                  font=get_font(24, "sans", "bold"), fill=GREEN)

    elif scene.kind == "poem":
        poem = exam["poem"]
        draw_section_label(draw, "NGỮ LIỆU TỰ BIÊN SOẠN CHO BẢN LUYỆN TẬP", left, 144)
        draw.text((left, 184), poem["title"], font=get_font(54, "serif", "regular"), fill=INK)
        poem_x, poem_y = left, 270
        poem_font = get_font(32, "serif", "regular")
        for stanza in poem["stanzas"]:
            for line in stanza:
                draw.text((poem_x, poem_y), line, font=poem_font, fill=SECONDARY)
                poem_y += 43
            poem_y += 18
        side_x = 1270
        draw.line((side_x, 280, side_x, 800), fill=RULE, width=2)
        draw.text((side_x + 46, 300), "MẠCH ĐỌC", font=get_font(20, "mono", "regular"), fill=ACCENT)
        draw_wrapped(draw, "Bến quê → những chăm sóc thường ngày → ký ức được mang theo khi đi xa.",
                     (side_x + 46, 352), 430, 30, INK, "serif", "regular", 46, 250)
        draw.text((side_x + 46, 700), "VĂN BẢN TỰ BIÊN SOẠN", font=get_font(18, "mono"), fill=MUTED)

    elif scene.kind == "index":
        draw_section_label(draw, "BẢN ĐỒ ĐỀ", left, 158)
        draw_wrapped(draw, scene.title, (left, 205), body_width, 70, INK, "serif", "regular", 86, 110)
        draw.text((left, 345), "PHẦN I · ĐỌC HIỂU", font=get_font(24, "sans", "bold"), fill=ACCENT)
        draw.text((left + 630, 345), "PHẦN II · VIẾT", font=get_font(24, "sans", "bold"), fill=ACCENT)
        col1 = left
        col2 = left + 1090
        for i, question in enumerate(exam["reading_questions"]):
            x = col1 if i < 5 else col1 + 460
            y = 410 + (i % 5) * 86
            label = f"{question['number']:02d}   {question['points']:.1f} điểm"
            draw.text((x, y), label.replace(".", ","), font=get_font(22, "mono"), fill=INK)
            draw.text((x, y + 34), question["level"], font=get_font(20, "sans"), fill=MUTED)
        draw.text((col2, 410), "11   4,0 điểm", font=get_font(26, "mono"), fill=INK)
        draw_wrapped(draw, "Một bài nghị luận thuyết phục · tích hợp ba mức độ nhận thức.",
                     (col2, 472), 540, 32, SECONDARY, "serif", "regular", 47, 180)
        draw_wrapped(draw, scene.body, (col2, 700), 560, 26, MUTED, "sans", "regular", 37, 100)

    elif scene.kind == "question":
        draw_section_label(draw, scene.section, left, 168)
        draw.text((left, 255), f"{scene.number:02d}", font=get_font(190, "serif", "regular"), fill=ACCENT)
        draw.text((left + 16, 470), f"{scene.points:.1f} ĐIỂM".replace(".", ","),
                  font=get_font(22, "mono"), fill=INK)
        draw.text((left + 16, 514), scene.level.upper(), font=get_font(20, "sans", "bold"), fill=MUTED)
        draw.line((left + 330, 250, left + 330, 795), fill=RULE, width=2)
        draw.text((left + 390, 245), scene.title.upper(), font=get_font(24, "mono"), fill=MUTED)
        draw_wrapped(draw, scene.body, (left + 390, 325), 1100, 47, INK, "serif", "regular", 66, 475, 31)
        if scene.note:
            draw_wrapped(draw, scene.note, (left + 390, 835), 1100, 25, GREEN, "sans", "regular", 36, 85)
        draw.text((left + 390, 916), "Đọc hết yêu cầu; trả lời đúng trọng tâm và đúng số điểm.",
                  font=get_font(20, "sans"), fill=MUTED)

    elif scene.kind == "plan":
        draw_section_label(draw, scene.section, left, 168)
        draw_wrapped(draw, scene.title, (left, 235), 1300, 78, INK, "serif", "regular", 94, 120)
        # Reserve the right column for the large 90-minute stat; long bullets
        # wrap before reaching it instead of colliding with the numeral.
        draw_bullets(draw, scene.bullets, (left, 430), 950, 34, line_height=52, gap=20)
        draw.text((1260, 470), "90", font=get_font(190, "serif"), fill=ACCENT)
        draw.text((1290, 675), "PHÚT", font=get_font(28, "mono"), fill=INK)
        draw.line((left, 845, right, 845), fill=RULE, width=2)
        draw.text((left, 875), "Thời lượng video có thêm phần giới thiệu và tự học sau khi làm bài.",
                  font=get_font(25, "sans"), fill=GREEN)

    elif scene.kind == "timer":
        draw_section_label(draw, "MÔ PHỎNG LÀM BÀI · 90 PHÚT", left, 168)
        draw_wrapped(draw, scene.title, (left, 235), 1000, 68, INK, "serif", "regular", 84, 170)
        draw_bullets(draw, scene.bullets + [scene.body], (left, 460), 950, 31, line_height=47, gap=18, max_height=320)
        draw.rectangle((1195, 278, 1740, 765), fill=SURFACE, outline=RULE, width=2)
        draw.text((1255, 334), "THỜI GIAN CÒN LẠI", font=get_font(19, "mono"), fill=MUTED)
        # FFmpeg overlays the live minute/second countdown in this reserved area.
        draw.text((1255, 630), "TOÀN BÀI  ·  90 PHÚT", font=get_font(18, "mono"), fill=GREEN)
        draw.line((left, 875, right, 875), fill=RULE, width=2)
        draw.text((left, 905), "Hãy làm bài bằng giấy; không cần nhìn màn hình liên tục.",
                  font=get_font(25, "sans"), fill=SECONDARY)

    elif scene.kind == "reflection":
        draw_section_label(draw, scene.section, left, 168)
        draw_wrapped(draw, scene.title, (left, 238), 1010, 66, INK, "serif", "regular", 82, 160)
        draw_wrapped(draw, scene.body, (left, 440), 1010, 39, SECONDARY, "sans", "regular", 56, 360, 28)
        draw.rectangle((1195, 278, 1740, 765), fill=SURFACE, outline=RULE, width=2)
        draw.text((1255, 334), "THỜI GIAN TỰ LÀM", font=get_font(19, "mono"), fill=MUTED)
        draw.text((1255, 492), "--:--", font=get_font(92, "mono"), fill=PALE_RULE)
        draw.text((1255, 630), "GHI Ý CHÍNH VÀO VỞ", font=get_font(18, "mono"), fill=GREEN)
        if scene.note:
            draw_wrapped(draw, scene.note, (left, 850), 1450, 24, ACCENT, "sans", "bold", 35, 90)

    elif scene.kind == "answer":
        draw_section_label(draw, scene.section, left, 168)
        draw_wrapped(draw, scene.title, (left, 225), 1510, 62, INK, "serif", "regular", 76, 130)
        draw_bullets(draw, scene.bullets, (left, 400), 1500, 33, line_height=49, gap=18, max_height=470)
        if scene.note:
            draw.line((left, 872, left + 1500, 872), fill=RULE, width=2)
            draw_wrapped(draw, "CẦN TRÁNH  ·  " + scene.note, (left, 892), 1500, 22, GREEN, "sans", "regular", 32, 78)

    elif scene.kind == "workshop":
        draw_section_label(draw, scene.section, left, 168)
        draw.text((left, 238), f"{scene.number:02d}", font=get_font(160, "serif"), fill=ACCENT)
        draw_wrapped(draw, scene.title, (left + 230, 257), 1220, 58, INK, "serif", "regular", 74, 160)
        draw.line((left, 445, right, 445), fill=RULE, width=2)
        draw_wrapped(draw, scene.body, (left, 500), 1350, 40, SECONDARY, "sans", "regular", 60, 310, 30)
        draw.text((left, 865), scene.note, font=get_font(24, "sans", "bold"), fill=GREEN)
        draw.text((1500, 740), "THỬ VIẾT", font=get_font(24, "mono"), fill=ACCENT)

    elif scene.kind == "self_check":
        draw_section_label(draw, scene.section, left, 168)
        draw_wrapped(draw, scene.title, (left, 238), 1300, 70, INK, "serif", "regular", 86, 120)
        draw_bullets(draw, scene.bullets, (left, 415), 1470, 34, line_height=54, gap=22, max_height=470)

    elif scene.kind == "closing":
        draw_section_label(draw, scene.section, left, 168)
        draw_wrapped(draw, scene.title, (left, 240), 1460, 74, INK, "serif", "regular", 92, 150)
        if scene.bullets:
            draw_bullets(draw, scene.bullets, (left, 470), 1440, 34, line_height=54, gap=22, max_height=400)
        else:
            draw_wrapped(draw, scene.body, (left, 465), 1430, 39, SECONDARY, "sans", "regular", 58, 330, 29)

    else:
        raise ValueError(f"Unsupported scene kind: {scene.kind}")

    image.save(path, format="PNG", optimize=True)


def eif_countdown_text(seconds_at_start: int, start_seconds: int) -> str:
    """Create a minute-and-second countdown for FFmpeg drawtext."""
    remaining = f"({seconds_at_start}-t+{start_seconds:.6f})"
    minutes = f"trunc({remaining}/60)"
    seconds = f"trunc({remaining}-60*trunc({remaining}/60))"
    return (
        f"%{{eif\\:{minutes}\\:d}} phút · "
        f"%{{eif\\:{seconds}\\:d}} giây"
    )


def timer_filter(scene: Scene, start_seconds: float) -> str:
    font = font_file("mono", "bold") or font_file("mono", "regular")
    if not font:
        raise RuntimeError("A monospaced font is needed for the live timer.")
    seconds_at_start = int(scene.timer_seconds)
    text = eif_countdown_text(seconds_at_start, start_seconds)
    end = start_seconds + scene.duration
    # Escaped commas keep the enable expression inside this drawtext filter.
    enable = f"gte(t\\,{start_seconds:.6f})*lt(t\\,{end:.6f})"
    return (
        f"drawtext=fontfile='{font}':text='{text}':"
        f"x=1467-text_w/2:y=490:fontsize=48:fontcolor=0x201914:"
        f"shadowcolor=0xFBF6EE@0.65:shadowx=1:shadowy=1:"
        f"enable='{enable}'"
    )


def ffmpeg_quote(path: Path) -> str:
    return "'" + path.as_posix().replace("'", "'\\''") + "'"


def write_storyboard(scenes: list[Scene], exam: dict[str, Any], output_dir: Path) -> tuple[list[tuple[float, float, Scene]], int]:
    work_dir = output_dir / "render-work"
    if work_dir.exists():
        shutil.rmtree(work_dir)
    work_dir.mkdir(parents=True, exist_ok=True)

    timed: list[tuple[float, float, Scene]] = []
    cursor = 0.0
    image_paths: list[Path] = []
    for index, scene in enumerate(scenes, start=1):
        image_path = work_dir / f"scene-{index:03d}.png"
        render_scene(scene, index, len(scenes), exam, image_path)
        image_paths.append(image_path)
        start, end = cursor, cursor + scene.duration
        if scene.timer_mode:
            timed.append((start, end, scene))
        cursor = end

    storyboard = work_dir / "storyboard.txt"
    with storyboard.open("w", encoding="utf-8") as handle:
        for image_path, scene in zip(image_paths, scenes, strict=True):
            handle.write(f"file {ffmpeg_quote(image_path)}\n")
            handle.write(f"duration {scene.duration:.6f}\n")
        # concat demuxer needs the final still repeated to honor its duration.
        handle.write(f"file {ffmpeg_quote(image_paths[-1])}\n")
    return timed, int(round(cursor))


def run_ffmpeg(scenes: list[Scene], timed: list[tuple[float, float, Scene]], total_seconds: int,
               output_dir: Path, preview: bool = False) -> Path:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg is required. Install FFmpeg and make sure it is on PATH.")
    storyboard = output_dir / "render-work" / "storyboard.txt"
    output_video = output_dir / ("preview.mp4" if preview else "final_video.mp4")

    filters = [f"fps={FPS}"]
    for start, _end, scene in timed:
        filters.append(timer_filter(scene, start))
    filters.append("format=yuv420p")
    video_filter = ",".join(filters)
    command = [
        ffmpeg, "-hide_banner", "-y", "-loglevel", "warning",
        "-f", "concat", "-safe", "0", "-i", str(storyboard),
        "-vf", video_filter,
        "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
        "-pix_fmt", "yuv420p", "-r", str(FPS), "-movflags", "+faststart",
        "-metadata", "title=Ngữ văn 10 — Luyện tập cuối học kì I",
        "-metadata", "comment=Đề mô phỏng theo ma trận; không phải đề chính thức",
        "-t", str(total_seconds), str(output_video),
    ]
    print(f"[render] {len(scenes)} scene images, {total_seconds}s total, {FPS} fps")
    print("[render] Encoding 1920×1080 H.264; this step may take a while for the 90-minute timer.")
    subprocess.run(command, cwd=ROOT, check=True)
    return output_video


def format_points(points: float) -> str:
    return f"{points:.1f}".replace(".", ",")


def write_handouts(exam: dict[str, Any], output_dir: Path) -> None:
    poem = exam["poem"]
    lines = [
        f"# {exam['title']}",
        f"## Năm học {exam['school_year']} · Thời gian mô phỏng: {exam['exam_minutes']} phút · 10 điểm",
        "",
        f"> **Lưu ý:** {exam['source_note']}",
        "",
        "## Phần I. Đọc hiểu (6,0 điểm)",
        f"### {poem['title']}",
        f"*{poem['author']}*",
        "",
    ]
    for stanza in poem["stanzas"]:
        lines.extend(stanza)
        lines.append("")
    lines.extend(["### Câu hỏi", ""])
    for question in exam["reading_questions"]:
        lines.append(f"**Câu {question['number']} ({format_points(question['points'])} điểm · {question['level']}).** {question['prompt']}")
        lines.append("")
    writing = exam["writing_question"]
    lines.extend([
        "## Phần II. Viết (4,0 điểm)",
        "",
        f"**Câu 11 (4,0 điểm · {writing['level']}).** {writing['prompt']}",
        "",
        f"> Ví dụ luyện tập, không phải nguyên văn đề gốc: {writing['example_topic']}",
        "",
        "*Hết đề mô phỏng.*",
    ])
    (output_dir / "de-thi.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    answer_lines = [
        "# Gợi ý tự kiểm tra — đề luyện tập mô phỏng",
        "",
        f"> {exam['source_note']}",
        "",
        "Gợi ý dưới đây là định hướng học tập, không phải đáp án/hướng dẫn chấm chính thức. Chấp nhận cách diễn đạt khác nếu hợp lí và có căn cứ.",
        "",
    ]
    for question in exam["reading_questions"]:
        answer_lines.extend([f"## Câu {question['number']} · {format_points(question['points'])} điểm", ""])
        answer_lines.extend(f"- {cue}" for cue in question["answer_cues"])
        answer_lines.extend([f"- **Cần tránh:** {question['common_pitfall']}", ""])
    answer_lines.extend(["## Câu 11 · 4,0 điểm", ""])
    answer_lines.extend(f"- {cue}" for cue in writing["answer_cues"])
    answer_lines.extend([f"- **Cần tránh:** {writing['common_pitfall']}", ""])
    (output_dir / "goi-y-dap-an.md").write_text("\n".join(answer_lines), encoding="utf-8")


def format_timestamp(seconds: float) -> str:
    total = max(0, int(seconds))
    hours, remainder = divmod(total, 3600)
    minutes, secs = divmod(remainder, 60)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}"


def write_chapters(scenes: list[Scene], output_dir: Path) -> None:
    lines: list[str] = []
    position = 0
    for scene in scenes:
        label = scene.title or scene.section
        if scene.kind in {"cover", "notice", "matrix", "poem", "index", "plan", "timer", "answer", "workshop", "self_check", "closing"}:
            lines.append(f"{format_timestamp(position)}  {label}")
        position += scene.duration
    (output_dir / "chapters.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")


def probe_video(path: Path) -> dict[str, Any]:
    ffprobe = shutil.which("ffprobe")
    if not ffprobe:
        raise RuntimeError("ffprobe is required to verify the completed MP4.")
    result = subprocess.run(
        [ffprobe, "-v", "error", "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate",
         "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    )
    return json.loads(result.stdout)


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def build(output_dir: Path = DEFAULT_OUTPUT, scale: float = 1.0, preview: bool = False) -> dict[str, Any]:
    if scale <= 0:
        raise ValueError("Scale must be a positive number.")
    exam = load_exam()
    validate_exam(exam)
    output_dir.mkdir(parents=True, exist_ok=True)
    scenes = build_scenes(exam, scale=scale)
    timed, expected_seconds = write_storyboard(scenes, exam, output_dir)
    video = run_ffmpeg(scenes, timed, expected_seconds, output_dir, preview=preview)
    write_handouts(exam, output_dir)
    write_chapters(scenes, output_dir)

    probe = probe_video(video)
    actual_seconds = float(probe["format"]["duration"])
    duration_tolerance = 1.0 / FPS
    if abs(actual_seconds - expected_seconds) > duration_tolerance:
        raise RuntimeError(
            "Rendered duration does not match the storyboard: "
            f"measured {actual_seconds:.3f}s, expected {expected_seconds}s."
        )
    if not preview and scale == 1.0 and actual_seconds <= 90 * 60:
        raise RuntimeError(f"Rendered video is only {actual_seconds / 60:.2f} minutes; it must exceed 90 minutes.")
    streams = probe.get("streams", [])
    video_stream = next((stream for stream in streams if stream.get("codec_name")), {})
    manifest = {
        "title": exam["title"],
        "source_disclosure": exam["source_note"],
        "source_document": "MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx",
        "question_count": len(exam["reading_questions"]) + 1,
        "reading_question_count": len(exam["reading_questions"]),
        "writing_question_count": 1,
        "timed_exam_seconds": int(exam["exam_minutes"]) * 60,
        "duration_seconds": round(actual_seconds, 3),
        "duration_hms": format_timestamp(actual_seconds),
        "video": {
            "width": int(video_stream.get("width", WIDTH)),
            "height": int(video_stream.get("height", HEIGHT)),
            "frame_rate": video_stream.get("r_frame_rate", f"{FPS}/1"),
            "codec": video_stream.get("codec_name", "h264"),
            "audio": "none; silent study blocks by design",
        },
        "sha256": sha256(video),
        "video_file": video.name,
    }
    (output_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if not preview:
        print(f"[done] {video}")
        print(f"[done] duration {manifest['duration_hms']} ({actual_seconds / 60:.2f} min)")
        print(f"[done] SHA-256 {manifest['sha256']}")
    return manifest


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", type=Path, default=DEFAULT_OUTPUT, help="Output directory (default: ./output)")
    parser.add_argument("--scale", type=float, default=1.0, help="Scale all durations for a short pipeline smoke test")
    parser.add_argument("--preview", action="store_true", help="Write preview.mp4 instead of final_video.mp4")
    args = parser.parse_args()
    try:
        build(args.output_dir.resolve(), args.scale, args.preview)
    except (RuntimeError, ValueError, KeyError) as error:
        print(f"[error] {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

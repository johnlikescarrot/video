#!/usr/bin/env python3
"""Render a 120-minute Vietnamese literature mock-exam video.

The source of truth is content/exam_vi.json.  Each second is rendered as a
lossless PNG still; FFmpeg turns that deterministic 1 fps image stream into a
30 fps H.264 MP4.  The test itself is exactly 90 minutes; intro, reflection,
and outro are separate, useful sections around it.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
CONTENT_PATH = ROOT / "content" / "exam_vi.json"
WIDTH = 1920
HEIGHT = 1080
FPS = 30

PALETTE = {
    "ink": (7, 14, 25),
    "panel": (13, 25, 38),
    "panel_2": (17, 32, 46),
    "paper": (244, 240, 228),
    "muted": (172, 188, 196),
    "dim": (112, 133, 145),
    "gold": (226, 184, 105),
    "teal": (90, 190, 181),
    "line": (61, 83, 96),
    "white": (250, 249, 244),
}

FONT_CANDIDATES = {
    "sans": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
    ],
    "sans_bold": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf",
    ],
    "serif": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf",
    ],
    "serif_bold": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSerif-Bold.ttf",
    ],
    "mono": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationMono-Regular.ttf",
    ],
}


def load_fonts() -> dict[str, ImageFont.FreeTypeFont | ImageFont.ImageFont]:
    fonts: dict[str, ImageFont.FreeTypeFont | ImageFont.ImageFont] = {}
    for name, candidates in FONT_CANDIDATES.items():
        path = next((candidate for candidate in candidates if Path(candidate).exists()), None)
        if path is None:
            raise RuntimeError(
                f"Không tìm thấy font '{name}'. Cài fonts-dejavu-core hoặc Liberation Sans."
            )
        fonts[name] = ImageFont.truetype(path, 20)
    return fonts


def font_at(fonts: dict[str, Any], family: str, size: int) -> ImageFont.FreeTypeFont:
    base = fonts[family]
    return ImageFont.truetype(base.path, size)


def load_content(path: Path = CONTENT_PATH) -> dict[str, Any]:
    try:
        with path.open("r", encoding="utf-8") as file:
            return json.load(file)
    except (OSError, json.JSONDecodeError) as exc:
        raise RuntimeError(f"Không đọc được dữ liệu đề {path}: {exc}") from exc


def points_text(value: float) -> str:
    text = f"{value:g}".replace(".", ",")
    return f"{text} ĐIỂM"


def build_timeline(data: dict[str, Any], smoke_test: bool = False) -> list[dict[str, Any]]:
    """Expand the declared exam schedule into one deterministic list of scenes."""
    questions = {int(question["id"]): question for question in data["questions"]}
    stages = {stage["id"]: stage for stage in data["essay"]["stages"]}
    segments: list[dict[str, Any]] = []

    def add(entry: dict[str, Any], phase: str, **overrides: Any) -> None:
        segment = dict(entry)
        segment.update(overrides)
        segment["phase"] = phase
        segment.setdefault("id", f"{phase}-{segment.get('kind', 'scene')}-{len(segments) + 1:02d}")
        segment["duration_seconds"] = int(segment["duration_seconds"])
        if segment["duration_seconds"] <= 0:
            raise ValueError(f"Thời lượng không hợp lệ ở cảnh {segment.get('id', '?')}")
        segment.setdefault("phase_label", {
            "opening": "MỞ ĐẦU",
            "exam": "LÀM BÀI · 90 PHÚT",
            "review": "TỰ RÀ SAU BÀI",
            "closing": "KẾT THÚC",
        }[phase])
        segments.append(segment)

    for entry in data["opening"]:
        add(entry, "opening")

    for item in data["schedule"]:
        kind = item["kind"]
        if kind == "poem":
            add(
                {**item, **data["poem"]},
                "exam",
                id=item["id"],
                kind="poem",
                title=item["title"],
                poem_title=data["poem"]["title"],
                subtitle=item["subtitle"],
                caption=item["caption"],
            )
        elif kind == "question_range":
            for question_id in item["ids"]:
                question = questions[int(question_id)]
                add(
                    {
                        "id": f"question-{int(question_id):02d}",
                        "kind": "question",
                        "duration_seconds": item["duration_seconds_each"],
                        "question": question,
                        "title": f"Câu {int(question_id):02d}",
                        "caption": question["caption"],
                    },
                    "exam",
                )
        elif kind == "question":
            question_id = int(item["id"])
            question = questions[question_id]
            add(
                {
                    "id": f"question-{question_id:02d}",
                    "kind": "question",
                    "duration_seconds": item["duration_seconds"],
                    "question": question,
                    "title": f"Câu {question_id:02d}",
                    "caption": question["caption"],
                },
                "exam",
            )
        elif kind == "reading_review":
            add(item, "exam")
        elif kind == "essay_stage":
            stage = stages[item["stage_id"]]
            add(
                {
                    **stage,
                    "kind": "essay_stage",
                    "essay": data["essay"],
                    "caption": f"{data['essay']['caption']} Giai đoạn: {stage['title']}.",
                },
                "exam",
            )
        else:
            raise ValueError(f"Loại cảnh không được hỗ trợ trong lịch thi: {kind}")

    for entry in data["review"]:
        add(entry, "review")
    for entry in data["closing"]:
        add(entry, "closing")

    # Attach exact time offsets. The exam clock is independent from the total
    # video clock so the 90-minute assessment is never lengthened by padding.
    video_offset = 0
    exam_offset = 0
    for index, segment in enumerate(segments, start=1):
        segment["video_start_seconds"] = video_offset
        segment["segment_number"] = index
        if segment["phase"] == "exam":
            segment["exam_elapsed_start_seconds"] = exam_offset
            exam_offset += segment["duration_seconds"]
        else:
            segment["exam_elapsed_start_seconds"] = None
        video_offset += segment["duration_seconds"]

    expected_exam = int(data["metadata"]["exam_duration_seconds"])
    if exam_offset != expected_exam:
        raise ValueError(f"Lịch làm bài dài {exam_offset}s, yêu cầu {expected_exam}s")

    if smoke_test:
        chosen_ids = {
            "opening-title",
            "read-poem",
            "question-10",
            "essay-draft",
            "review-reading-evidence",
            "closing-card",
        }
        selected = [segment for segment in segments if segment["id"] in chosen_ids]
        if {segment["id"] for segment in selected} != chosen_ids:
            raise ValueError("Không tìm đủ các cảnh cần thiết cho smoke test")
        for segment in selected:
            segment["duration_seconds"] = 5
        video_offset = 0
        for index, segment in enumerate(selected, start=1):
            segment["video_start_seconds"] = video_offset
            segment["segment_number"] = index
            video_offset += segment["duration_seconds"]
        segments = selected

    return segments


def validate_content(data: dict[str, Any]) -> None:
    """Fail early if the supplied matrix or video schedule drifts."""
    questions = data.get("questions", [])
    ids = [int(question["id"]) for question in questions]
    if ids != list(range(1, 11)):
        raise ValueError(f"Cần đúng 10 câu Đọc hiểu theo thứ tự 1–10; nhận được {ids}")

    expected_points = {"Biết": 3.0, "Hiểu": 2.0, "Vận dụng": 1.0}
    for level, expected in expected_points.items():
        actual = sum(float(q["points"]) for q in questions if q["level"] == level)
        if abs(actual - expected) > 1e-9:
            raise ValueError(f"Phần {level}: {actual:g} điểm, ma trận yêu cầu {expected:g}")
    unknown_levels = {q["level"] for q in questions} - set(expected_points)
    if unknown_levels:
        raise ValueError(f"Mức độ nhận thức không hợp lệ: {sorted(unknown_levels)}")
    if abs(sum(float(q["points"]) for q in questions) - 6.0) > 1e-9:
        raise ValueError("Đọc hiểu phải có tổng 6,0 điểm")
    if abs(float(data["essay"].get("points", 4.0)) - 4.0) > 1e-9:
        raise ValueError("Phần Viết phải có tổng 4,0 điểm")

    # The question schedule must show each reading question exactly once.
    scheduled: list[int] = []
    for item in data["schedule"]:
        if item["kind"] == "question_range":
            scheduled.extend(int(question_id) for question_id in item["ids"])
        elif item["kind"] == "question":
            scheduled.append(int(item["id"]))
    if sorted(scheduled) != list(range(1, 11)) or len(scheduled) != 10:
        raise ValueError(f"Lịch phải hiển thị mỗi câu Đọc hiểu đúng một lần; nhận được {scheduled}")

    phase_totals = {
        "opening": sum(int(item["duration_seconds"]) for item in data["opening"]),
        "review": sum(int(item["duration_seconds"]) for item in data["review"]),
        "closing": sum(int(item["duration_seconds"]) for item in data["closing"]),
    }
    if phase_totals != {"opening": 300, "review": 1200, "closing": 300}:
        raise ValueError(f"Các phần ngoài giờ làm bài không đúng 5 + 20 + 5 phút: {phase_totals}")

    timeline = build_timeline(data)
    total = sum(int(segment["duration_seconds"]) for segment in timeline)
    expected_total = int(data["metadata"]["total_duration_seconds"])
    if total != expected_total or total <= int(data["metadata"]["exam_duration_seconds"]):
        raise ValueError(f"Video dài {total}s; yêu cầu {expected_total}s và phải vượt 90 phút")


def make_background() -> Image.Image:
    """Create a restrained dark-teal editorial canvas without external assets."""
    gradient = Image.linear_gradient("L").resize((WIDTH, HEIGHT), Image.Resampling.BICUBIC)
    background = ImageOps.colorize(gradient, black="#07111f", white="#172a37").convert("RGBA")

    glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse((-420, -360, 850, 860), fill=(34, 134, 139, 48))
    glow_draw.ellipse((1280, 560, 2260, 1500), fill=(189, 135, 62, 28))
    glow = glow.filter(ImageFilter.GaussianBlur(150))
    background = Image.alpha_composite(background, glow)

    grid = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid)
    for x in range(96, WIDTH, 128):
        grid_draw.line((x, 170, x, 960), fill=(219, 235, 231, 9), width=1)
    for y in range(198, 961, 128):
        grid_draw.line((96, y, WIDTH - 96, y), fill=(219, 235, 231, 8), width=1)
    background = Image.alpha_composite(background, grid)
    return background.convert("RGB")


def text_width(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont) -> float:
    return draw.textbbox((0, 0), text, font=font)[2]


def wrap_lines(
    draw: ImageDraw.ImageDraw,
    text: str,
    font: ImageFont.ImageFont,
    max_width: int,
) -> list[str]:
    lines: list[str] = []
    for paragraph in text.split("\n"):
        if not paragraph.strip():
            lines.append("")
            continue
        words = paragraph.split()
        line = ""
        for word in words:
            candidate = word if not line else f"{line} {word}"
            if line and text_width(draw, candidate, font) > max_width:
                lines.append(line)
                line = word
            else:
                line = candidate
        if line:
            lines.append(line)
    return lines


def draw_wrapped(
    draw: ImageDraw.ImageDraw,
    text: str,
    xy: tuple[int, int],
    font: ImageFont.ImageFont,
    fill: tuple[int, int, int],
    max_width: int,
    line_gap: int = 10,
    paragraph_gap: int = 12,
) -> int:
    x, y = xy
    lines = wrap_lines(draw, text, font, max_width)
    sample_box = draw.textbbox((0, 0), "Ăg", font=font)
    line_height = sample_box[3] - sample_box[1]
    for line in lines:
        if line:
            draw.text((x, y), line, font=font, fill=fill, stroke_width=0)
            y += line_height + line_gap
        else:
            y += line_height + paragraph_gap
    return y


def draw_pill(
    draw: ImageDraw.ImageDraw,
    xy: tuple[int, int],
    label: str,
    fonts: dict[str, Any],
    fill: tuple[int, int, int] = PALETTE["panel_2"],
    outline: tuple[int, int, int] = PALETTE["line"],
    text_color: tuple[int, int, int] = PALETTE["teal"],
) -> None:
    x, y = xy
    font = font_at(fonts, "sans_bold", 19)
    box = draw.textbbox((0, 0), label, font=font)
    width = box[2] - box[0] + 36
    height = 38
    draw.rounded_rectangle((x, y, x + width, y + height), radius=18, fill=fill, outline=outline, width=1)
    draw.text((x + 18, y + 7), label, font=font, fill=text_color)


def draw_bullets(
    draw: ImageDraw.ImageDraw,
    bullets: list[str],
    fonts: dict[str, Any],
    top: int = 410,
    max_width: int = 1500,
    font_size: int = 34,
) -> int:
    font = font_at(fonts, "sans", font_size)
    y = top
    for index, bullet in enumerate(bullets):
        draw.ellipse((132, y + 10, 146, y + 24), fill=PALETTE["gold"] if index % 2 == 0 else PALETTE["teal"])
        y = draw_wrapped(
            draw,
            bullet,
            (174, y),
            font,
            PALETTE["paper"],
            max_width - 48,
            line_gap=9,
            paragraph_gap=12,
        )
        y += 20
    return y


def draw_book_ornament(draw: ImageDraw.ImageDraw) -> None:
    """A small line-art book mark, original and intentionally quiet."""
    gold = PALETTE["gold"]
    teal = PALETTE["teal"]
    x0, y0 = 1450, 620
    draw.arc((x0, y0, x0 + 220, y0 + 210), 195, 350, fill=(110, 145, 150), width=3)
    draw.line((x0 + 110, y0 + 74, x0 + 110, y0 + 230), fill=gold, width=4)
    draw.line((x0 + 110, y0 + 77, x0 + 24, y0 + 46, x0 + 24, y0 + 185, x0 + 108, y0 + 222), fill=teal, width=4, joint="curve")
    draw.line((x0 + 112, y0 + 77, x0 + 198, y0 + 46, x0 + 198, y0 + 185, x0 + 114, y0 + 222), fill=gold, width=4, joint="curve")
    for dy in (112, 142, 172):
        draw.line((x0 + 42, y0 + dy, x0 + 91, y0 + dy + 18), fill=(117, 144, 151), width=2)
        draw.line((x0 + 130, y0 + dy + 18, x0 + 180, y0 + dy), fill=(117, 144, 151), width=2)


def draw_header_and_footer(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
    total_segments: int,
) -> None:
    draw.rectangle((0, 0, WIDTH, 6), fill=PALETTE["gold"])
    draw.text((96, 62), "NGỮ VĂN  /  LỚP 10", font=font_at(fonts, "sans_bold", 24), fill=PALETTE["paper"])
    draw.text((96, 102), "HỌC KÌ I · NĂM HỌC 2026–2027", font=font_at(fonts, "sans", 18), fill=PALETTE["muted"])
    draw.line((96, 156, WIDTH - 96, 156), fill=PALETTE["line"], width=1)

    phase = segment["phase"]
    phase_color = {
        "opening": PALETTE["teal"],
        "exam": PALETTE["gold"],
        "review": PALETTE["teal"],
        "closing": PALETTE["muted"],
    }[phase]
    draw_pill(draw, (96, 180), segment.get("phase_label", "ĐỀ MÔ PHỎNG"), fonts, text_color=phase_color)

    # The fine global progress line makes a long, quiet exam feel navigable.
    draw.rounded_rectangle((96, 1004, WIDTH - 96, 1012), radius=4, fill=(38, 56, 69))
    draw.text(
        (96, 1025),
        "ĐỀ MÔ PHỎNG · KHÔNG PHẢI ĐỀ CHÍNH THỨC",
        font=font_at(fonts, "sans_bold", 16),
        fill=PALETTE["dim"],
    )
    page_text = f"CẢNH {segment['segment_number']:02d} / {total_segments:02d}"
    page_box = draw.textbbox((0, 0), page_text, font=font_at(fonts, "mono", 16))
    draw.text((WIDTH - 96 - (page_box[2] - page_box[0]), 1025), page_text, font=font_at(fonts, "mono", 16), fill=PALETTE["dim"])


def draw_dynamic_overlay(
    image: Image.Image,
    segment: dict[str, Any],
    second: int,
    total_duration: int,
    exam_duration: int,
    fonts: dict[str, Any],
) -> None:
    draw = ImageDraw.Draw(image)
    phase = segment["phase"]
    if phase == "exam":
        exam_elapsed = int(segment["exam_elapsed_start_seconds"]) + second
        remaining = max(0, exam_duration - exam_elapsed)
        timer = f"{remaining // 60:02d}:{remaining % 60:02d}"
        timer_label = "CÒN LẠI TRONG 90 PHÚT"
    else:
        remaining = max(0, int(segment["duration_seconds"]) - second)
        timer = f"{remaining // 60:02d}:{remaining % 60:02d}"
        timer_label = "THỜI GIAN CẢNH NÀY"

    x0, y0, x1, y1 = 1474, 39, 1824, 137
    draw.rounded_rectangle((x0, y0, x1, y1), radius=18, fill=PALETTE["panel"], outline=PALETTE["line"], width=1)
    draw.text((x0 + 20, y0 + 11), timer_label, font=font_at(fonts, "sans_bold", 15), fill=PALETTE["muted"])
    draw.text((x0 + 20, y0 + 34), timer, font=font_at(fonts, "mono", 43), fill=PALETTE["gold"] if phase == "exam" else PALETTE["teal"])

    elapsed = int(segment["video_start_seconds"]) + second
    progress = min(1.0, max(0.0, (elapsed + 1) / max(1, total_duration)))
    bar_x0, bar_y0, bar_x1, bar_y1 = 96, 1004, WIDTH - 96, 1012
    bar_end = bar_x0 + int((bar_x1 - bar_x0) * progress)
    draw.rounded_rectangle((bar_x0, bar_y0, bar_x1, bar_y1), radius=4, fill=(38, 56, 69))
    if bar_end > bar_x0:
        draw.rounded_rectangle((bar_x0, bar_y0, bar_end, bar_y1), radius=4, fill=PALETTE["teal"] if phase != "exam" else PALETTE["gold"])


def draw_title_scene(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
) -> None:
    draw.text((128, 280), segment.get("kicker", "BUỔI LUYỆN TẬP"), font=font_at(fonts, "sans_bold", 23), fill=PALETTE["teal"])
    draw.line((128, 324, 278, 324), fill=PALETTE["gold"], width=3)
    draw.text((120, 368), segment["title"], font=font_at(fonts, "serif_bold", 94), fill=PALETTE["white"])
    end_y = draw_wrapped(
        draw,
        segment.get("subtitle", ""),
        (128, 510),
        font_at(fonts, "serif", 47),
        PALETTE["paper"],
        1180,
        line_gap=12,
    )
    draw_wrapped(
        draw,
        segment.get("body", ""),
        (132, end_y + 36),
        font_at(fonts, "sans", 27),
        PALETTE["muted"],
        1130,
        line_gap=10,
    )
    draw_book_ornament(draw)


def draw_page_heading(
    draw: ImageDraw.ImageDraw,
    title: str,
    subtitle: str | None,
    fonts: dict[str, Any],
    title_size: int = 55,
) -> int:
    title_font = font_at(fonts, "serif_bold", title_size)
    y = draw_wrapped(draw, title, (126, 232), title_font, PALETTE["white"], 1470, line_gap=6)
    if subtitle:
        y = draw_wrapped(
            draw,
            subtitle,
            (130, y + 8),
            font_at(fonts, "sans", 25),
            PALETTE["muted"],
            1450,
            line_gap=7,
        )
    return y


def draw_bullets_scene(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
    title_size: int = 53,
    bullet_size: int = 33,
) -> None:
    y = draw_page_heading(draw, segment["title"], segment.get("subtitle"), fonts, title_size)
    draw_bullets(draw, segment.get("bullets", []), fonts, top=max(385, y + 28), font_size=bullet_size)


def draw_poem_scene(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
) -> None:
    draw.text((128, 230), "VĂN BẢN ĐỌC HIỂU · 6 PHÚT", font=font_at(fonts, "sans_bold", 20), fill=PALETTE["teal"])
    draw.text((124, 276), segment.get("poem_title", segment["title"]), font=font_at(fonts, "serif_bold", 53), fill=PALETTE["white"])
    draw.text((128, 344), segment.get("author_note", ""), font=font_at(fonts, "sans", 20), fill=PALETTE["muted"])
    draw.line((960, 390, 960, 865), fill=PALETTE["line"], width=2)

    poem_font = font_at(fonts, "serif", 31)
    columns = [segment["stanzas"][:2], segment["stanzas"][2:]]
    x_positions = [132, 1010]
    for column_index, stanzas in enumerate(columns):
        y = 405
        for stanza_index, stanza in enumerate(stanzas):
            for line in stanza:
                draw.text((x_positions[column_index], y), line, font=poem_font, fill=PALETTE["paper"])
                y += 47
            if stanza_index < len(stanzas) - 1:
                y += 25
    draw.text((130, 900), "Đọc chậm một lượt. Đánh dấu hình ảnh, từ ngữ và nhịp thơ đáng chú ý.", font=font_at(fonts, "sans", 21), fill=PALETTE["teal"])


def draw_question_scene(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
) -> None:
    question = segment["question"]
    qid = int(question["id"])
    draw.text((126, 228), "ĐỌC HIỂU", font=font_at(fonts, "sans_bold", 20), fill=PALETTE["teal"])
    draw.text((120, 276), f"CÂU {qid:02d}", font=font_at(fonts, "serif_bold", 67), fill=PALETTE["white"])
    draw_pill(
        draw,
        (390, 300),
        f"{question['level'].upper()} · {points_text(float(question['points']))}",
        fonts,
        fill=PALETTE["panel_2"],
        outline=PALETTE["line"],
        text_color=PALETTE["gold"] if question["level"] == "Vận dụng" else PALETTE["teal"],
    )

    panel = (126, 395, 1794, 785)
    draw.rounded_rectangle(panel, radius=26, fill=PALETTE["panel"], outline=(59, 81, 93), width=2)
    draw.rounded_rectangle((126, 395, 139, 785), radius=6, fill=PALETTE["gold"])
    prompt_font = font_at(fonts, "serif", 43)
    draw_wrapped(
        draw,
        question["prompt"],
        (184, 456),
        prompt_font,
        PALETTE["paper"],
        1510,
        line_gap=18,
    )
    draw.text(
        (132, 835),
        "Trả lời đúng trọng tâm · Dẫn chi tiết khi cần · Chừa thời gian đọc lại",
        font=font_at(fonts, "sans", 22),
        fill=PALETTE["muted"],
    )


def draw_essay_scene(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
) -> None:
    essay = segment["essay"]
    draw.text((126, 226), "PHẦN II · VIẾT", font=font_at(fonts, "sans_bold", 20), fill=PALETTE["teal"])
    draw.text((122, 270), segment["title"], font=font_at(fonts, "serif_bold", 52), fill=PALETTE["white"])
    draw.text((132, 348), "ĐỀ BÀI", font=font_at(fonts, "sans_bold", 18), fill=PALETTE["gold"])

    left_panel = (126, 385, 1165, 850)
    draw.rounded_rectangle(left_panel, radius=24, fill=PALETTE["panel"], outline=PALETTE["line"], width=2)
    draw_wrapped(
        draw,
        essay["prompt"],
        (168, 426),
        font_at(fonts, "serif", 31),
        PALETTE["paper"],
        950,
        line_gap=11,
    )

    right_panel = (1205, 385, 1794, 850)
    draw.rounded_rectangle(right_panel, radius=24, fill=(15, 29, 42), outline=(59, 81, 93), width=2)
    draw.text((1244, 423), "TRONG GIAI ĐOẠN NÀY", font=font_at(fonts, "sans_bold", 17), fill=PALETTE["teal"])
    bullet_font = font_at(fonts, "sans", 24)
    y = 470
    for index, bullet in enumerate(segment.get("bullets", [])):
        draw.ellipse((1247, y + 8, 1257, y + 18), fill=PALETTE["gold"] if index % 2 == 0 else PALETTE["teal"])
        y = draw_wrapped(draw, bullet, (1274, y), bullet_font, PALETTE["paper"], 475, line_gap=6)
        y += 16


def draw_reflection_scene(
    draw: ImageDraw.ImageDraw,
    segment: dict[str, Any],
    fonts: dict[str, Any],
) -> None:
    draw_bullets_scene(draw, segment, fonts, title_size=51, bullet_size=30)


def draw_scene_base(
    segment: dict[str, Any],
    background: Image.Image,
    fonts: dict[str, Any],
    total_segments: int,
) -> Image.Image:
    image = background.copy()
    draw = ImageDraw.Draw(image)
    draw_header_and_footer(draw, segment, fonts, total_segments)

    kind = segment["kind"]
    if kind == "title":
        draw_title_scene(draw, segment, fonts)
    elif kind == "poem":
        draw_poem_scene(draw, segment, fonts)
    elif kind == "question":
        draw_question_scene(draw, segment, fonts)
    elif kind == "essay_stage":
        draw_essay_scene(draw, segment, fonts)
    elif kind == "closing":
        draw_bullets_scene(draw, segment, fonts, title_size=52, bullet_size=29)
    elif kind == "reflection":
        draw_reflection_scene(draw, segment, fonts)
    elif kind in {"briefing", "reading_review"}:
        draw_bullets_scene(draw, segment, fonts, title_size=52, bullet_size=31)
    else:
        raise ValueError(f"Không có bố cục cho cảnh '{kind}'")
    return image


def format_hms(seconds: int) -> str:
    seconds = max(0, int(seconds))
    hours, remainder = divmod(seconds, 3600)
    minutes, secs = divmod(remainder, 60)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}"


def srt_timestamp(seconds: int) -> str:
    seconds = max(0, int(seconds))
    hours, remainder = divmod(seconds, 3600)
    minutes, secs = divmod(remainder, 60)
    # Segment boundaries are exact whole-second timestamps; using .999 here
    # would overlap the next caption by almost one second.
    return f"{hours:02d}:{minutes:02d}:{secs:02d},000"


def caption_for(segment: dict[str, Any]) -> str:
    if segment.get("caption"):
        return str(segment["caption"])
    if segment["kind"] == "essay_stage":
        return segment["essay"]["caption"]
    return str(segment.get("title", "Đề mô phỏng Ngữ văn 10"))


def write_srt(segments: list[dict[str, Any]], path: Path) -> None:
    blocks: list[str] = []
    for number, segment in enumerate(segments, start=1):
        start = int(segment["video_start_seconds"])
        end = start + int(segment["duration_seconds"])
        caption = caption_for(segment).replace("\r", "").strip()
        blocks.append(f"{number}\n{srt_timestamp(start)} --> {srt_timestamp(end)}\n{caption}\n")
    path.write_text("\n".join(blocks), encoding="utf-8")


def find_ffmpeg() -> str:
    executable = shutil.which("ffmpeg")
    if executable:
        return executable
    try:
        import imageio_ffmpeg  # type: ignore[import-not-found]

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception as exc:  # pragma: no cover - environment-dependent fallback
        raise RuntimeError("Không tìm thấy FFmpeg. Cài ffmpeg hoặc imageio-ffmpeg.") from exc


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as file:
        for chunk in iter(lambda: file.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def probe_output(path: Path, expected_seconds: int) -> dict[str, Any] | None:
    ffprobe = shutil.which("ffprobe")
    if not ffprobe:
        print("Cảnh báo: không có ffprobe; bỏ qua bước kiểm tra metadata MP4.", file=sys.stderr)
        return None
    result = subprocess.run(
        [
            ffprobe,
            "-v",
            "error",
            "-show_entries",
            "format=duration,size:stream=codec_name,codec_type,width,height,r_frame_rate,pix_fmt",
            "-of",
            "json",
            str(path),
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    info = json.loads(result.stdout)
    duration = float(info["format"]["duration"])
    video_stream = next((stream for stream in info.get("streams", []) if stream.get("codec_type") == "video"), None)
    if video_stream is None:
        raise RuntimeError("FFprobe không tìm thấy video stream trong MP4.")
    if abs(duration - expected_seconds) > 1 / FPS:
        raise RuntimeError(f"MP4 dài {duration:.3f}s; phải đúng {expected_seconds}s.")
    if (int(video_stream.get("width", 0)), int(video_stream.get("height", 0))) != (WIDTH, HEIGHT):
        raise RuntimeError(f"Sai độ phân giải MP4: {video_stream.get('width')}×{video_stream.get('height')}")
    if video_stream.get("codec_name") != "h264":
        raise RuntimeError(f"Codec MP4 không phải H.264: {video_stream.get('codec_name')}")
    return {
        "duration_seconds": round(duration, 3),
        "size_bytes": int(info["format"].get("size", path.stat().st_size)),
        "codec": video_stream.get("codec_name"),
        "width": int(video_stream["width"]),
        "height": int(video_stream["height"]),
        "frame_rate": video_stream.get("r_frame_rate"),
        "pixel_format": video_stream.get("pix_fmt"),
    }


def render_video(
    segments: list[dict[str, Any]],
    data: dict[str, Any],
    output: Path,
    smoke_test: bool = False,
) -> dict[str, Any]:
    fonts = load_fonts()
    ffmpeg = find_ffmpeg()
    output.parent.mkdir(parents=True, exist_ok=True)
    output = output.resolve()
    if output.exists():
        output.unlink()

    total_duration = sum(int(segment["duration_seconds"]) for segment in segments)
    exam_duration = int(data["metadata"]["exam_duration_seconds"])
    expected_frames = total_duration * FPS
    title = "Đề mô phỏng Ngữ văn 10 · cuối học kì I · 2026–2027"
    command = [
        ffmpeg,
        "-y",
        "-hide_banner",
        "-loglevel",
        "warning",
        "-f",
        "image2pipe",
        "-vcodec",
        "png",
        "-framerate",
        "1",
        "-i",
        "pipe:0",
        "-vf",
        f"fps={FPS}",
        "-an",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-tune",
        "stillimage",
        "-crf",
        "18",
        "-profile:v",
        "high",
        "-level:v",
        "4.1",
        "-pix_fmt",
        "yuv420p",
        "-r",
        str(FPS),
        "-g",
        str(FPS * 10),
        "-frames:v",
        str(expected_frames),
        "-movflags",
        "+faststart",
        "-metadata",
        f"title={title}",
        "-metadata",
        "comment=Đề mô phỏng theo ma trận được cung cấp; không phải đề chính thức.",
        str(output),
    ]

    print(
        f"Bắt đầu render: {total_duration}s ({format_hms(total_duration)}), "
        f"{WIDTH}×{HEIGHT}, {FPS} fps, H.264 CRF 18.",
        flush=True,
    )
    background = make_background()
    process = subprocess.Popen(command, stdin=subprocess.PIPE)
    assert process.stdin is not None
    last_progress = -60
    try:
        for segment in segments:
            scene = draw_scene_base(segment, background, fonts, len(segments))
            duration = int(segment["duration_seconds"])
            print(
                f"Cảnh {segment['segment_number']:02d}/{len(segments):02d}: "
                f"{segment.get('title', segment['id'])} · {duration}s",
                flush=True,
            )
            for second in range(duration):
                frame = scene.copy()
                draw_dynamic_overlay(frame, segment, second, total_duration, exam_duration, fonts)
                payload = io.BytesIO()
                frame.save(payload, format="PNG", compress_level=1)
                process.stdin.write(payload.getvalue())
                elapsed = int(segment["video_start_seconds"]) + second
                if elapsed // 60 > last_progress // 60 and elapsed // 60 > 0:
                    last_progress = elapsed
                    print(f"Tiến độ: {format_hms(elapsed)} / {format_hms(total_duration)}", flush=True)
    except BrokenPipeError as exc:
        process.stdin.close()
        return_code = process.wait()
        raise RuntimeError(f"FFmpeg đóng luồng hình ảnh sớm (exit {return_code}).") from exc
    except Exception:
        process.stdin.close()
        process.terminate()
        process.wait(timeout=30)
        raise
    else:
        process.stdin.close()
        return_code = process.wait()
        if return_code != 0:
            raise RuntimeError(f"FFmpeg kết thúc với mã lỗi {return_code}.")

    if not output.is_file() or output.stat().st_size == 0:
        raise RuntimeError("FFmpeg không tạo được tệp MP4.")

    media = probe_output(output, total_duration)
    srt_path = output.with_suffix(".srt")
    manifest_path = output.with_suffix(".manifest.json")
    write_srt(segments, srt_path)

    manifest = {
        "title": title,
        "content_status": "mock_exam_not_official",
        "render_mode": "smoke_test" if smoke_test else "full",
        "total_duration_seconds": total_duration,
        "duration_human": format_hms(total_duration),
        "exam_duration_seconds": exam_duration,
        "exam_duration_human": format_hms(exam_duration),
        "video": media or {
            "duration_seconds": total_duration,
            "size_bytes": output.stat().st_size,
            "codec": "h264",
            "width": WIDTH,
            "height": HEIGHT,
            "frame_rate": f"{FPS}/1",
            "pixel_format": "yuv420p",
        },
        "audio": "none — deliberate silent exam simulator",
        "reading_question_count": 10,
        "writing_task_count": 1,
        "segment_count": len(segments),
        "segments": [
            {
                "id": segment["id"],
                "phase": segment["phase"],
                "title": segment.get("title", segment["id"]),
                "start_seconds": int(segment["video_start_seconds"]),
                "duration_seconds": int(segment["duration_seconds"]),
            }
            for segment in segments
        ],
        "mp4_sha256": sha256_file(output),
    }
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Hoàn tất: {output} ({output.stat().st_size:,} bytes)", flush=True)
    print(f"Phụ đề: {srt_path}", flush=True)
    print(f"Manifest: {manifest_path}", flush=True)
    return manifest


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Tạo MP4 mô phỏng đề Ngữ văn 10 bằng FFmpeg.")
    parser.add_argument("--output", type=Path, default=ROOT / "dist" / "ngu-van-10-hki-2026-2027-120min.mp4")
    parser.add_argument("--smoke-test", action="store_true", help="Render 30 giây mẫu qua cùng pipeline.")
    parser.add_argument("--validate-only", action="store_true", help="Kiểm tra cấu trúc câu hỏi và thời lượng, không render.")
    parser.add_argument("--content", type=Path, default=CONTENT_PATH, help="Tệp JSON nội dung đề.")
    args = parser.parse_args(argv)

    try:
        data = load_content(args.content)
        validate_content(data)
        if args.validate_only:
            print("Nội dung hợp lệ: 10 câu Đọc hiểu + 1 đề Viết; video 120 phút, trong đó phần thi đúng 90 phút.")
            return 0
        segments = build_timeline(data, smoke_test=args.smoke_test)
        render_video(segments, data, args.output, smoke_test=args.smoke_test)
        return 0
    except (RuntimeError, ValueError, KeyError, OSError, subprocess.SubprocessError) as exc:
        print(f"LỖI: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())

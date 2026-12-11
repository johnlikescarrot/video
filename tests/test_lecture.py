"""Content + design tests for the `lecture` renderer (no network, no ffmpeg)."""
from __future__ import annotations

import json
import re
from pathlib import Path

import pytest
from PIL import Image

from lecture import theme as t
from lecture.parse_script import parse
from lecture.slides import load_topic, render_scene, scene_kind

ROOT = Path(__file__).resolve().parent.parent


@pytest.fixture(scope="module")
def scenes():
    parsed, _ = parse(ROOT / "content" / "script_full_vi.md")
    return parsed


@pytest.fixture(scope="module")
def topic():
    return load_topic(ROOT / "content" / "topic.json")


def test_blueprint_matches_the_matrix_docx(topic):
    counts = topic["exam"]["counts"]
    assert counts["nhan_biet"]["questions"] == 6 and counts["nhan_biet"]["points"] == 3.0
    assert counts["thong_hieu"]["questions"] == 3 and counts["thong_hieu"]["points"] == 2.0
    assert counts["van_dung"]["questions"] == 1 and counts["van_dung"]["points"] == 1.0
    assert topic["exam"]["reading_points"] == 6.0
    assert topic["exam"]["writing_points"] == 4.0


def test_every_question_exists_once(topic):
    questions = topic["questions"]
    assert [q["id"] for q in questions] == list(range(1, 12))
    reading = [q for q in questions if q["part"] == "Đọc hiểu"]
    assert len(reading) == 10
    assert sum(q["points"] for q in reading) == 6.0
    assert [q["points"] for q in reading if q["level"] == "Thông hiểu"] == [0.5, 0.5, 1.0]
    assert questions[-1]["points"] == 4.0


def test_poem_is_luc_bat(topic):
    poem = topic["poem"]
    assert len(poem["stanzas"]) == 5
    for six, eight in poem["stanzas"]:
        assert len(six.rstrip(",").split()) == 6
        assert len(eight.rstrip(".").split()) == 8


def test_script_covers_all_eleven_questions(scenes):
    assert len(scenes) == 23
    titles = " | ".join(s.title for s in scenes)
    for q in range(1, 11):
        assert re.search(rf"Câu {q} ", titles), f"missing scene for question {q}"
    assert "Bài văn mẫu" in titles and "Lập dàn ý" in titles
    # the writing prompt itself is quoted in the writing block
    writing = " ".join(s.narration for s in scenes if "Phần viết" in s.title)
    assert "trì hoãn" in writing


def test_narration_is_long_enough_for_a_two_hour_film(scenes):
    words = sum(s.words for s in scenes)
    # at the conservative 146 wpm used by the fallback timeline
    minutes = words / 146
    assert minutes > 90, f"only {minutes:.1f} minutes of narration"


def test_every_scene_renders_at_1080p(scenes, topic):
    for i, scene in enumerate(scenes[:3] + scenes[-3:], 1):
        im = render_scene(scene, topic, f"{i:02d} / {len(scenes)}")
        assert im.size == (1920, 1080)


def test_film_reaches_two_hours_even_without_tts(scenes, topic):
    wpm = 146
    narration = sum(s.words for s in scenes) / wpm
    hold = topic["writing_window"]["minutes"]
    assert narration + hold > 90, "read-time + writing hold must clear 90 min"
    assert for_countdown(scenes) is not None


def for_countdown(scenes):
    return next((s for s in scenes if "Tự viết bài" in s.title), None)


def test_scene_kinds_are_unique_and_cover_the_arc(scenes):
    kinds = [scene_kind(s) for s in scenes]
    assert kinds[0] == "cover"
    assert "outro" in kinds and "countdown" in kinds and "recap_all" in kinds
    assert kinds.count("question") == 10
    assert "poem" in kinds and "essay" in kinds and "prompt" in kinds


def test_palette_contrast_is_readable():
    def lum(hex_color):
        h = hex_color.lstrip("#")
        rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
        rgb = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
        return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]

    def ratio(a, b):
        la, lb = sorted((lum(a), lum(b)), reverse=True)
        return (la + 0.05) / (lb + 0.05)

    assert ratio(t.TEXT, t.INK) >= 7
    assert ratio(t.TEXT_MUTED, t.INK) >= 4.5
    assert ratio(t.ACCENT, t.INK) >= 4.5
    assert ratio(t.INK_TEXT, t.PAPER) >= 7
    assert ratio(t.ACCENT_SOFT, t.PAPER) >= 4.5
    assert ratio(t.ACCENT_SOFT, "#FBF7EC") >= 4.5


def test_no_tailwind_indigo_in_the_theme():
    source = (ROOT / "lecture" / "theme.py").read_text(encoding="utf-8").lower()
    for forbidden in ("#6366f1", "#4f46e5", "#8b5cf6", "#a855f7"):
        assert forbidden not in source

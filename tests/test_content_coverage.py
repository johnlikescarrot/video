"""Kiểm tra kịch bản phủ TẤT CẢ câu hỏi của đề (content/exam.json)
và các ràng buộc đảm bảo thời lượng video dài.
"""
import json
import os
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "scripts" / "video"))

from script_parser import (  # noqa: E402
    ALLOWED_LAYOUTS,
    MAX_NARRATION_CHARS,
    expand_scenes,
    normalized_for_match,
    parse_dir,
)


def _load():
    scenes = expand_scenes(parse_dir(str(REPO / "content" / "script")))
    exam = json.loads((REPO / "content" / "exam.json").read_text(encoding="utf-8"))
    return scenes, exam


class ContentCoverageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.scenes, cls.exam = _load()
        cls.corpus = normalized_for_match(
            " ".join(s.title + " " + " ".join(s.body) + " " + s.narrate[0] for s in cls.scenes)
        )

    def test_all_reading_questions_covered(self):
        missing = [
            q["id"]
            for q in self.exam["reading_questions"]
            if normalized_for_match(q["text"]) not in self.corpus
        ]
        self.assertEqual(missing, [], f"thiếu câu Đọc hiểu: {missing}")

    def test_writing_prompt_covered(self):
        prompt = self.exam["writing"]["prompt"]
        self.assertIn(normalized_for_match(prompt), self.corpus, "thiếu đề bài viết")

    def test_eleven_question_scenes(self):
        qs = [s for s in self.scenes if s.layout == "question"]
        self.assertGreaterEqual(len(qs), 11, "cần ≥11 scene kiểu question (10 đọc + 1 viết)")

    def test_all_layouts_valid(self):
        for s in self.scenes:
            self.assertIn(s.layout, ALLOWED_LAYOUTS)

    def test_scene_narration_within_limits(self):
        for s in self.scenes:
            self.assertLessEqual(
                len(s.narrate[0]), MAX_NARRATION_CHARS + 180,
                f"scene quá dài: {s.source} {s.title!r}",
            )

    def test_narration_volume_for_duration(self):
        """Sanity: tổng ký tự lời đọc đủ để video vượt 90 phút ở mọi nhịp đọc."""
        total = sum(len(s.narrate[0]) for s in self.scenes)
        self.assertGreaterEqual(
            total, 70000,
            f"lời đọc chỉ {total} ký tự — nguy cơ video < 90 phút",
        )

    def test_poem_and_models_present(self):
        joined = " ".join(s.title + " " + " ".join(s.body) for s in self.scenes)
        self.assertIn("Bậc thềm sau mưa".lower(), joined.lower())
        self.assertIn("bài mẫu 1", joined.lower())
        self.assertIn("bài mẫu 3", joined.lower())


if __name__ == "__main__":
    unittest.main()

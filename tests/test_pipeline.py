"""Guard rails for the video pipeline.

These tests are cheap and they protect the two requirements that are easy to
break silently: every exam question appears, and the film stays above the
duration floor.
"""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from videogen import palette as P  # noqa: E402
from videogen.content import load_acts, word_count  # noqa: E402
from videogen.render import RENDERERS, render_page  # noqa: E402
import check_coverage  # noqa: E402


class TestContent(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.acts = load_acts()
        cls.pages = [p for _, _, ps in cls.acts for p in ps]

    def test_every_question_has_prompt_and_answer(self):
        by_number = {}
        for p in self.pages:
            if p.number is not None:
                by_number.setdefault(p.number, set()).add(p.kind)
        for n in range(1, 12):
            self.assertIn(n, by_number, f"câu {n} không có trang nào")
            self.assertEqual({"question", "answer"}, by_number[n],
                             f"câu {n} thiếu trang đề hoặc trang đáp án")

    def test_exam_coverage_passes(self):
        self.assertEqual(check_coverage.main([]), 0)

    def test_narration_length_projects_above_floor(self):
        words = word_count(self.pages)
        narration_min = words / 205
        holds_min = sum(6.5 + (2.0 if len(p.body) > 4 else 0) for p in self.pages) / 60
        self.assertGreater(narration_min + holds_min, 86,
                           "narration quá ngắn để đạt >90 phút sau khi kéo giãn")

    def test_no_untranslated_artifacts(self):
        blob = " ".join(p.spoken for p in self.pages).lower()
        for bad in ("zwei", "drei", "lorem", "todo", "tbd", "xxx"):
            self.assertNotIn(bad, blob)


class TestRendering(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.acts = load_acts()
        cls.pages = [p for _, _, ps in cls.acts for p in ps]

    def test_all_page_kinds_have_a_renderer(self):
        for p in self.pages:
            self.assertIn(p.kind, RENDERERS, f"page kind {p.kind!r} không có renderer")

    def test_frames_are_exact_stage_size(self):
        for p in self.pages[:6]:
            img = render_page(p, 1, len(self.pages))
            self.assertEqual((P.STAGE_W, P.STAGE_H), img.size)

    def test_palette_comes_from_design_tokens(self):
        self.assertIn("--accent", P.RAW_TOKENS)
        self.assertEqual(P.STAGE_W, 1920)
        self.assertEqual(P.FPS, 25)


if __name__ == "__main__":
    unittest.main()

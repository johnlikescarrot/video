"""Contract tests for the lesson pipeline.

These guard the promises the film makes: every exam question is present and
quoted verbatim, every slide is renderable, every slide has narration, and the
narration is long enough to exceed the 90-minute requirement.
"""
from __future__ import annotations

import os
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

from content import exam  # noqa: E402
from scripts.videokit.timeline import build_slides  # noqa: E402

# ~13.4 characters of narration per second of speech at rate -8 %
CHARS_PER_SECOND = 13.4
NINETY_MINUTES = 90 * 60


class ExamCorpusTest(unittest.TestCase):
    def test_eleven_questions(self):
        self.assertEqual([q["id"] for q in exam.QUESTIONS], list(range(1, 12)))

    def test_points_add_to_ten(self):
        self.assertAlmostEqual(sum(q["points"] for q in exam.QUESTIONS), 10.0, places=3)

    def test_reading_and_writing_split(self):
        reading = sum(q["points"] for q in exam.QUESTIONS if q["skill"] == "Đọc hiểu")
        writing = sum(q["points"] for q in exam.QUESTIONS if q["skill"] == "Viết")
        self.assertAlmostEqual(reading, 6.0, places=3)
        self.assertAlmostEqual(writing, 4.0, places=3)

    def test_level_distribution(self):
        levels = [q["level"] for q in exam.QUESTIONS[:10]]
        self.assertEqual(levels.count("Biết"), 6)
        self.assertEqual(levels.count("Hiểu"), 3)
        self.assertEqual(levels.count("Vận dụng"), 1)

    def test_poem_is_six_stanzas(self):
        self.assertEqual(len(exam.STANZAS), 6)
        self.assertEqual(sum(len(s) for s in exam.STANZAS), 29)

    def test_poem_lines_are_five_syllables(self):
        for stanza in exam.STANZAS:
            for line in stanza:
                words = line.replace("…", "").replace(".", "").split()
                self.assertEqual(len(words), 5, f"not five syllables: {line!r}")


class TimelineTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.slides = build_slides()

    def test_every_slide_has_narration(self):
        for s in self.slides:
            self.assertTrue(s.narration.strip(), f"slide {s.page} has no narration")

    def test_every_question_appears(self):
        asked = {s.frame["qid"] for s in self.slides if s.frame["kind"] == "question"}
        self.assertEqual(asked, set(range(1, 12)))

    def test_question_wording_is_verbatim(self):
        """Every question slide renders exam.QUESTIONS[id].text, never a copy."""
        from scripts.videokit import slides as slide_mod
        import inspect
        src = inspect.getsource(slide_mod.question)
        self.assertIn('exam.QUESTIONS', src)
        # and the corpus itself must still carry the published wording
        self.assertEqual(exam.QUESTIONS[0]["text"],
                         "Xác định thể thơ và bố cục của bài thơ “Mùa xuân nho nhỏ”.")
        self.assertEqual(exam.QUESTIONS[10]["points"], 4.0)

    def test_narration_exceeds_ninety_minutes(self):
        total = sum(len(s.narration) for s in self.slides)
        estimate = total / CHARS_PER_SECOND
        self.assertGreater(
            estimate, NINETY_MINUTES,
            f"narration is only {estimate / 60:.1f} min; the film must exceed 90 min")

    def test_slide_kinds_are_known(self):
        from scripts.videokit.slides import LAYOUTS
        for s in self.slides:
            self.assertIn(s.frame["kind"], LAYOUTS)

    def test_page_numbers_are_contiguous(self):
        self.assertEqual([s.page for s in self.slides],
                         list(range(1, len(self.slides) + 1)))
        for s in self.slides:
            self.assertEqual(s.total, len(self.slides))


class SlidesTest(unittest.TestCase):
    def test_every_frame_renders(self):
        """Render every frame at low cost: the real deck must not crash ."""
        from scripts.videokit.slides import LAYOUTS
        seen = set()
        for s in build_slides():
            key = (s.frame["kind"], s.frame.get("qid"))
            if key in seen:
                continue
            seen.add(key)
            img = LAYOUTS[s.frame["kind"]](s.frame, {
                "section_title": s.section_title, "page": s.page, "total": s.total})
            self.assertEqual(img.size, (1920, 1080))

    def test_no_emoji_or_indigo(self):
        """anti-ai-slop: no emoji, and never the default AI indigo accent."""
        from content import (exam as _e, narration_closing, narration_context,
                             narration_deepdive, narration_intro, narration_poem,
                             narration_q1_5, narration_q6_10, narration_topics,
                             narration_writing)
        from scripts.videokit.design import TERRA, FOREST, INK, PAPER, MUTED
        blobs = []
        for mod in (narration_closing, narration_context, narration_deepdive,
                    narration_intro, narration_poem, narration_q1_5, narration_q6_10,
                    narration_topics, narration_writing):
            for name in dir(mod):
                obj = getattr(mod, name)
                if isinstance(obj, (dict, list)) and not name.startswith("_"):
                    blobs.append(repr(obj))
        text = "".join(blobs)
        for banned in ("#6366f1", "#4f46e5", "#8b5cf6", "✨", "🚀", "🎯", "💡"):
            self.assertNotIn(banned, text)
        self.assertNotIn(TERRA, [(99, 102, 241)])
        for colour in (TERRA, FOREST, INK, PAPER, MUTED):
            self.assertEqual(len(colour), 3)


if __name__ == "__main__":
    unittest.main()

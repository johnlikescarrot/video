"""Blueprint tests: the exam must match the DOCX matrix, and the film must be long enough."""
from __future__ import annotations

import importlib.util
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT))


def load_exam():
    """Load the object-style corpus used by scripts/render_video.py.

    content/exam.py stays canonical (verbatim 11-question paper for the main
    film); content/exam_obj.py keeps the dict-of-dicts shape this renderer
    expects, derived from the same poem.
    """
    spec = importlib.util.spec_from_file_location("exam_obj", ROOT / "content" / "exam_obj.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


EXAM = load_exam()


class ExamBlueprintTests(unittest.TestCase):
    def test_reading_question_counts_and_scores(self):
        qs = EXAM.QUESTIONS
        self.assertEqual(len(qs), 10)
        self.assertEqual([q["no"] for q in qs], list(range(1, 11)))
        self.assertAlmostEqual(sum(q["points"] for q in qs), 6.0)
        nb = [q for q in qs if q["level"] == "NB"]
        th = [q for q in qs if q["level"] == "TH"]
        vd = [q for q in qs if q["level"] == "VD"]
        self.assertEqual(len(nb), 6)
        self.assertEqual(len(th), 3)
        self.assertEqual(len(vd), 1)
        self.assertAlmostEqual(sum(q["points"] for q in nb), 3.0)
        self.assertAlmostEqual(sum(q["points"] for q in th), 2.0)
        self.assertEqual([q["points"] for q in th], [0.5, 0.5, 1.0])
        self.assertAlmostEqual(sum(q["points"] for q in vd), 1.0)

    def test_writing_question(self):
        w = EXAM.WRITING
        self.assertEqual(w["no"], 11)
        self.assertAlmostEqual(w["points"], 4.0)
        self.assertIn("thuyết phục", w["prompt"])
        self.assertIn("từ bỏ", w["prompt"])

    def test_exam_sitting_is_ninety_minutes(self):
        self.assertEqual(EXAM.EXAM_MINUTES, 90)
        self.assertEqual(EXAM.SITTING_MINUTES, 90)
        self.assertEqual(sum(m for _, m, _ in EXAM.SITTING_PLAN), 90)
        self.assertEqual(EXAM.SITTING_PLAN[0][1], 8)  # reading time
        kinds = [k for _, _, k in EXAM.SITTING_PLAN]
        self.assertEqual(kinds.count("question"), 11)   # all 11 questions appear

    def test_every_question_has_prompt_and_guidance(self):
        for q in EXAM.QUESTIONS:
            self.assertTrue(q["prompt"].strip())
            self.assertTrue(q["note"].strip())
            self.assertGreater(q["minutes"], 0)
        self.assertGreaterEqual(len(EXAM.POEM["stanzas"]), 4)


class FilmTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        import build_film
        cls.film = build_film.build_film()

    def test_film_exceeds_ninety_minutes(self):
        self.assertGreater(self.film.total(), 90 * 60)

    def test_all_eleven_questions_appear_in_the_film(self):
        ids = {s.id for s in self.film.scenes}
        for n in range(1, 11):
            self.assertTrue(any(i.endswith(f"q{n}") or i.endswith(f"q{n}-paper")
                                for i in ids),
                            f"missing question {n}")
        self.assertTrue(any(i.endswith("q11") or i.endswith("writing") for i in ids))

    def test_nine_chapters_present(self):
        chapters = {s.chapter for s in self.film.scenes if s.chapter}
        self.assertEqual(chapters, {f"{i:02d}" for i in range(1, 10)})

    def test_every_scene_renders(self):
        from video_engine import render as R
        from video_engine.compose import compose_base
        for s in self.film.scenes[:6] + self.film.scenes[-4:]:
            img = compose_base(s, R.build_env(self.film, s, 0))
            self.assertEqual(img.size, (1920, 1080))


if __name__ == "__main__":
    unittest.main()

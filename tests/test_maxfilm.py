import json
import unittest
from pathlib import Path
from maxfilm import content, slides

ROOT = Path(__file__).resolve().parents[1]


class MaxFilmContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = content.load_data()

    def test_six_parts_cover_all_eleven_questions(self):
        prompts = content.all_question_prompts(self.data)
        for part in range(1, 7):
            plan = content.build_part(part)
            self.assertEqual(plan["question_ids"], list(range(1, 12)))
            self.assertEqual(len(plan["slides"]), 33)
            narration = "\n".join(s["narration"] for s in plan["slides"])
            for prompt in prompts:
                self.assertIn(prompt, narration)
            self.assertEqual(plan["duration_seconds"], 19800)

    def test_total_architecture_is_33_hours(self):
        total = sum(content.build_part(p)["duration_seconds"] for p in range(1, 7))
        self.assertEqual(total, 118800)
        self.assertGreater(total, 90 * 60)
        self.assertEqual(self.data["study_architecture"]["total_human"], "33:00:00")

    def test_narration_chunks_are_bounded(self):
        for part in range(1, 7):
            for slide in content.build_part(part)["slides"]:
                self.assertLessEqual(len(slide["narration"]), content.MAX_NARRATION_CHARS)

    def test_smoke_part_is_short_and_still_contains_question_one(self):
        plan = content.build_part(3, smoke=True)
        self.assertEqual(len(plan["slides"]), 3)
        self.assertEqual(plan["duration_seconds"], sum(content.SMOKE_DURATIONS))
        self.assertEqual(plan["question_ids"], [1])

    def test_bundled_fonts_and_tokens_exist(self):
        for path in slides.FONT_FILES.values():
            self.assertTrue(path.exists(), f"Thiếu {path}")
        self.assertEqual(slides.C["accent"], (154, 90, 47))

    def test_matrix_and_question_invariants(self):
        m = self.data["matrix"]
        self.assertEqual(m["question_total"], 11)
        self.assertEqual(m["exam_minutes"], 90)
        self.assertEqual(m["total_points"], 10.0)


if __name__ == "__main__":
    unittest.main()

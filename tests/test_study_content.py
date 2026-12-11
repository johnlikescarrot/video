import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class StudyContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads((ROOT / "data" / "exam_study_content.json").read_text(encoding="utf-8"))
        cls.exam = json.loads((ROOT / "content" / "exam_vi.json").read_text(encoding="utf-8"))

    def test_all_eleven_questions_present(self):
        self.assertEqual(len(self.data["questions"]), 11)
        self.assertEqual([q["id"] for q in self.data["questions"]], list(range(1, 12)))

    def test_prompts_match_existing_mock_exam(self):
        for study, exam in zip(self.data["questions"][:10], self.exam["questions"]):
            self.assertEqual(study["prompt"], exam["prompt"])
        self.assertEqual(self.data["questions"][10]["prompt"], self.exam["essay"]["prompt"])

    def test_matrix_invariants(self):
        m = self.data["matrix"]
        self.assertEqual(m["question_total"], 11)
        self.assertEqual(m["exam_minutes"], 90)
        self.assertEqual(m["total_points"], 10.0)
        self.assertEqual(m["cognitive_ratio"], {"Biết": 4.0, "Hiểu": 3.0, "Vận dụng": 3.0})
        self.assertEqual(m["skill_ratio"], {"Đọc hiểu": 60, "Viết": 40})
        self.assertEqual(sum(q["points"] for q in self.data["questions"][:10]), 6.0)
        self.assertEqual(self.data["questions"][10]["points"], 4.0)

    def test_every_question_has_long_form_study_fields(self):
        for q in self.data["questions"]:
            for key in ("expected", "strategy", "rubric", "extension", "keywords", "misreadings", "practice"):
                self.assertTrue(q.get(key), f"Câu {q['id']} thiếu {key}")

    def test_six_pass_architecture_is_33_hours(self):
        a = self.data["study_architecture"]
        self.assertEqual(len(self.data["passes"]), 6)
        self.assertEqual(a["chapters_total"], 66)
        self.assertEqual(a["part_seconds"], 5 * 3600 + 30 * 60)
        self.assertEqual(a["total_seconds"], 33 * 3600)
        self.assertGreater(a["total_seconds"], 90 * 60)
        self.assertEqual(a["total_human"], "33:00:00")

    def test_sample_essay_is_substantive(self):
        essay = self.data["questions"][10]["sample_essay"]
        self.assertGreaterEqual(len(essay.split()), 450)
        self.assertIn("Mình hiểu", essay)
        self.assertIn("băn khoăn", essay)


if __name__ == "__main__":
    unittest.main()

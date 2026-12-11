import unittest

from scripts.render_video import build_timeline, load_content, validate_content


class ExamVideoContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = load_content()

    def test_matrix_counts_and_points(self):
        validate_content(self.data)
        questions = self.data["questions"]
        self.assertEqual(len(questions), 10)
        self.assertEqual(sum(q["level"] == "Biết" for q in questions), 6)
        self.assertEqual(sum(q["level"] == "Hiểu" for q in questions), 3)
        self.assertEqual(sum(q["level"] == "Vận dụng" for q in questions), 1)
        self.assertEqual(sum(float(q["points"]) for q in questions), 6.0)
        self.assertEqual(float(self.data["essay"].get("points", 4.0)), 4.0)

    def test_full_video_is_two_hours_with_a_90_minute_exam(self):
        timeline = build_timeline(self.data)
        self.assertEqual(sum(s["duration_seconds"] for s in timeline), 7200)
        self.assertEqual(
            sum(s["duration_seconds"] for s in timeline if s["phase"] == "exam"),
            5400,
        )
        self.assertEqual(
            sum(s["duration_seconds"] for s in timeline if s["phase"] == "opening"),
            300,
        )
        self.assertEqual(
            sum(s["duration_seconds"] for s in timeline if s["phase"] == "review"),
            1200,
        )
        self.assertEqual(
            sum(s["duration_seconds"] for s in timeline if s["phase"] == "closing"),
            300,
        )

    def test_each_reading_question_has_one_timed_scene(self):
        timeline = build_timeline(self.data)
        displayed_ids = [
            int(s["question"]["id"])
            for s in timeline
            if s["kind"] == "question"
        ]
        self.assertEqual(displayed_ids, list(range(1, 11)))

    def test_exam_countdown_offsets_are_continuous(self):
        timeline = build_timeline(self.data)
        exam_scenes = [s for s in timeline if s["phase"] == "exam"]
        elapsed = 0
        for scene in exam_scenes:
            self.assertEqual(scene["exam_elapsed_start_seconds"], elapsed)
            elapsed += scene["duration_seconds"]
        self.assertEqual(elapsed, 5400)

    def test_smoke_timeline_exercises_question_poem_essay_and_closing(self):
        timeline = build_timeline(self.data, smoke_test=True)
        self.assertEqual(sum(s["duration_seconds"] for s in timeline), 30)
        self.assertEqual(
            {s["id"] for s in timeline},
            {
                "opening-title",
                "read-poem",
                "question-10",
                "essay-draft",
                "review-reading-evidence",
                "closing-card",
            },
        )


if __name__ == "__main__":
    unittest.main()

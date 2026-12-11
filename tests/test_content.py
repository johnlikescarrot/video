import copy
import unittest

from scripts.validate_content import ContentError, load_exam, validate_exam
from scripts.build_video import build_scenes, eif_countdown_text, timer_filter


class ExamContentTests(unittest.TestCase):
    def setUp(self):
        self.exam = load_exam()

    def test_full_matrix_is_present(self):
        self.assertEqual(len(self.exam["reading_questions"]), 10)
        self.assertEqual(self.exam["writing_question"]["number"], 11)
        self.assertEqual(self.exam["total_points"], 10)

    def test_cognitive_distribution_matches_matrix(self):
        levels = [question["level"] for question in self.exam["reading_questions"]]
        self.assertEqual(levels.count("Biết"), 6)
        self.assertEqual(levels.count("Hiểu"), 3)
        self.assertEqual(levels.count("Vận dụng"), 1)

    def test_practice_paper_discloses_missing_official_questions(self):
        note = self.exam["source_note"].casefold()
        self.assertIn("không có", note)
        self.assertIn("không phải đề chính thức", note)

    def test_complete_video_exceeds_ninety_minutes_without_extending_exam_timer(self):
        schedule = self.exam["video_schedule_seconds"]
        self.assertEqual(schedule["timed_exam"], 90 * 60)
        self.assertGreater(sum(schedule.values()), 90 * 60)

    def test_storyboard_matches_declared_video_duration(self):
        scenes = build_scenes(self.exam)
        self.assertEqual(sum(scene.duration for scene in scenes), sum(self.exam["video_schedule_seconds"].values()))
        self.assertEqual(sum(scene.duration for scene in scenes if scene.kind == "timer"), 90 * 60)
        self.assertEqual(sum(scene.duration for scene in scenes if scene.section in {
            "TỰ THỬ TRƯỚC KHI XEM GỢI Ý",
            "GỢI Ý SAU KHI LÀM",
            "GỢI Ý CÂU VIẾT 4 ĐIỂM",
            "PHÒNG LUYỆN VIẾT",
            "TỰ ĐÁNH GIÁ",
        }), 50 * 60)

    def test_timer_filter_displays_live_minutes_and_seconds(self):
        text = eif_countdown_text(90 * 60, 0)
        self.assertEqual(text.count("%{eif"), 2)
        self.assertIn("phút · ", text)
        self.assertIn("giây", text)
        timer = next(scene for scene in build_scenes(self.exam) if scene.kind == "timer")
        self.assertIn("enable=", timer_filter(timer, 0))

    def test_validator_rejects_wrong_question_count(self):
        broken = copy.deepcopy(self.exam)
        broken["reading_questions"].pop()
        with self.assertRaises(ContentError):
            validate_exam(broken)

    def test_validator_rejects_claim_that_simulation_is_official(self):
        broken = copy.deepcopy(self.exam)
        broken["source_note"] = "Đây là đề chính thức."
        with self.assertRaises(ContentError):
            validate_exam(broken)


if __name__ == "__main__":
    unittest.main()

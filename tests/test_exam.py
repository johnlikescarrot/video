import json
import re
import unittest
from pathlib import Path

DATA = json.loads(Path("content/exam.json").read_text(encoding="utf-8"))


class ExamBlueprintTests(unittest.TestCase):
    """Bản minh hoạ 13 câu phải bám đúng ma trận & bản đặc tả chính thức."""

    def test_reading_blueprint_counts_and_scores(self):
        qs = DATA["reading_questions"]
        self.assertEqual(len(qs), 10)
        self.assertEqual([q["id"] for q in qs], list(range(1, 11)))
        self.assertEqual(sum(q["points"] for q in qs), 6.0)
        self.assertEqual(sum(q["points"] for q in qs if q["level"] == "Biết"), 3.0)
        self.assertEqual(sum(q["points"] for q in qs if q["level"] == "Hiểu"), 2.0)
        self.assertEqual([q["points"] for q in qs if q["level"] == "Hiểu"], [0.5, 0.5, 1.0])
        self.assertEqual(sum(q["points"] for q in qs if q["level"] == "Vận dụng"), 1.0)

    def test_writing_split_matches_matrix_distribution(self):
        subs = DATA["writing"]["subquestions"]
        self.assertEqual([s["id"] for s in subs], [11, 12, 13])
        self.assertEqual(DATA["writing"]["points"], 4.0)
        self.assertEqual([s["points"] for s in subs], [1.0, 1.0, 2.0])
        self.assertEqual([s["level"] for s in subs], ["Biết", "Hiểu", "Vận dụng"])
        # Chuẩn化 nhận thức toàn đề: 40% Biết – 30% Hiểu – 30% Vận dụng.
        all_levels = [q["level"] for q in DATA["reading_questions"]] + [s["level"] for s in subs]
        all_points = [q["points"] for q in DATA["reading_questions"]] + [s["points"] for s in subs]
        dist = {lvl: round(sum(p for l, p in zip(all_levels, all_points) if l == lvl), 2)
                for lvl in ("Biết", "Hiểu", "Vận dụng")}
        self.assertEqual(dist, {"Biết": 4.0, "Hiểu": 3.0, "Vận dụng": 3.0})

    def test_clock_is_exactly_ninety_minutes(self):
        clock = DATA["clock"]
        self.assertEqual(DATA["exam_minutes"], 90)
        self.assertEqual(sum(clock["reading_split_minutes"]), clock["reading_minutes"])
        self.assertEqual(len(clock["reading_split_minutes"]), 10)
        self.assertEqual(clock["overview_minutes"] + clock["reading_minutes"] + clock["writing_minutes"], 90)
        self.assertEqual(sum(seg["minutes"] for seg in clock["writing_segments"]), clock["writing_minutes"])
        self.assertTrue(all(seg["cue"].strip() for seg in clock["writing_segments"]))

    def test_every_question_has_prompt_hint_and_points(self):
        for q in DATA["reading_questions"]:
            self.assertTrue(q["text"].strip(), f"câu {q['id']} thiếu đề bài")
            self.assertTrue(q["hint"].strip(), f"câu {q['id']} thiếu gợi ý")
            self.assertGreater(q["minutes"], 0)
            self.assertGreater(q["points"], 0)
        for s in DATA["writing"]["subquestions"]:
            self.assertTrue(s["text"].strip())
        self.assertTrue(DATA["writing"]["prompt"].strip())

    def test_poem_is_canonical_twelve_lines_of_seven_syllables(self):
        stanzas = DATA["poem"]["stanzas"]
        self.assertEqual(len(stanzas), 3)
        self.assertTrue(all(len(s) == 4 for s in stanzas))
        for stanza in stanzas:
            for line in stanza:
                words = re.findall(r"[^\s.,?!…“”–-]+", line)
                self.assertEqual(len(words), 7, f"dòng không phải 7 chữ: {line!r} ({len(words)})")
        self.assertIn("thất ngôn", DATA["poem"]["form"].lower())

    def test_narration_manifest_is_complete_and_ordered(self):
        files = DATA["narration_files"]
        self.assertEqual(len(files), 21)
        self.assertEqual(files, sorted(files))
        self.assertEqual(len(set(files)), len(files))
        self.assertTrue(files[0].startswith("00_"))
        self.assertTrue(files[-1].startswith("30_"))
        for name in files:
            self.assertRegex(name, r"^\d{2}_[a-z0-9-]+\.md$")

    def test_tts_configuration(self):
        tts = DATA["tts"]
        self.assertTrue(tts["voice"].startswith("vi-VN-"))
        self.assertGreater(tts["chars_per_second"], 8)
        self.assertLessEqual(tts["chars_per_second"], 20)


if __name__ == "__main__":
    unittest.main()

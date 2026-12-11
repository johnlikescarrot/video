"""Content contract tests: the exam must stay aligned with the blueprint."""
import json
import os
import re
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

EXAM = json.loads((ROOT / "content" / "exam.json").read_text(encoding="utf-8"))


class ExamBlueprintTests(unittest.TestCase):
    def test_points_follow_the_matrix(self):
        qs = EXAM["questions"]
        self.assertEqual(len(qs), 11)
        self.assertEqual(sum(q["points"] for q in qs), 10.0)
        by_level = {}
        for q in qs:
            by_level[q["level"]] = by_level.get(q["level"], 0) + q["points"]
        self.assertEqual(by_level["Nhận biết"], 3.0)       # 6 questions x 0,5
        self.assertEqual(by_level["Thông hiểu"], 2.0)      # 0,5 + 0,5 + 1,0
        self.assertEqual(by_level["Vận dụng"], 1.0)
        self.assertEqual(by_level["Biết · Hiểu · Vận dụng"], 4.0)  # writing

    def test_question_counts_by_cognitive_level(self):
        qs = EXAM["questions"]
        self.assertEqual(sum(1 for q in qs if q["level"] == "Nhận biết"), 6)
        self.assertEqual(sum(1 for q in qs if q["level"] == "Thông hiểu"), 3)
        self.assertEqual(sum(1 for q in qs if q["level"] == "Vận dụng"), 1)
        self.assertEqual([q["id"] for q in qs], list(range(1, 12)))

    def test_writing_question_integrates_three_levels(self):
        writing = EXAM["questions"][-1]
        self.assertEqual(writing["points"], 4.0)
        self.assertEqual([r[0].split(" ·")[0] for r in writing["rubric"]],
                         ["Biết", "Hiểu", "Vận dụng"])
        self.assertEqual(sum(float(r[0].split("·")[1].replace("điểm", "").replace(",", ".").strip())
                             for r in writing["rubric"]), 4.0)
        self.assertTrue(writing["outline"])
        self.assertIn("trì hoãn", writing["prompt"])

    def test_poem_is_complete_and_original(self):
        poem = EXAM["poem"]
        self.assertGreaterEqual(len(poem["stanzas"]), 5)
        self.assertTrue(all(len(st) == 2 for st in poem["stanzas"]))
        self.assertIn("bình an", " ".join(l for st in poem["stanzas"] for l in st))

    def test_exam_metadata(self):
        self.assertEqual(EXAM["duration_minutes"], 90)
        self.assertEqual(EXAM["format"], "Tự luận 100%")
        self.assertEqual(EXAM["school_year"], "Năm học 2026 – 2027")


class DeckTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from plan import build_deck
        cls.deck = build_deck()

    def test_every_question_gets_a_slide(self):
        ids = {s["question_id"] for s in self.deck["segments"] if s["kind"] == "question"}
        self.assertEqual(ids, set(range(1, 12)))

    def test_question_prompt_text_is_verbatim(self):
        for q in EXAM["questions"]:
            seg = next(s for s in self.deck["segments"] if s["kind"] == "question" and s["question_id"] == q["id"])
            self.assertEqual(seg["question"]["prompt"], q["prompt"])

    def test_every_segment_is_narrated(self):
        for seg in self.deck["segments"]:
            self.assertTrue(seg["narration"].strip(), f"segment {seg['index']} has no narration")

    def test_layouts_are_known(self):
        from slides import LAYOUTS
        for seg in self.deck["segments"]:
            self.assertIn(seg["layout"], LAYOUTS)

    def test_no_markdown_leaks_into_speech(self):
        for seg in self.deck["segments"]:
            self.assertNotIn("**", seg["narration"])
            self.assertNotIn("[[", seg["narration"])

    def test_runtime_projection(self):
        chars = sum(len(s["narration"]) for s in self.deck["segments"])
        timers = sum(s["seconds"] or 0 for s in self.deck["segments"])
        # 17 chars/s is the measured pace of vi-VN-HoaiMyNeural at rate -12%
        minutes = chars / 17.0 / 60 + timers / 60
        self.assertGreater(minutes, 30, "deck is too thin to reach feature length")


class SlideRenderTests(unittest.TestCase):
    def test_every_layout_renders(self):
        import tempfile
        from pathlib import Path as P
        from plan import build_deck
        from slides import render
        deck = build_deck()
        seen = set()
        with tempfile.TemporaryDirectory() as tmp:
            for seg in deck["segments"]:
                if seg["layout"] in seen:
                    continue
                seen.add(seg["layout"])
                out = P(tmp) / f"{seg['layout']}.png"
                render(seg, deck, out)
                self.assertTrue(out.exists() and out.stat().st_size > 20000)


class ConcatListTests(unittest.TestCase):
    def test_concat_entries_resolve_from_list_directory(self):
        """ffmpeg resolves concat entries against the list file's directory.

        Regression: CWD-relative entries made the mux job fail with
        'Impossible to open dist/dist/segments/seg-0000.mp4'. Entries must be
        absolute so they resolve no matter where the list lives.
        """
        from render import write_concat_list

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "dist" / "segments").mkdir(parents=True)
            clip = root / "dist" / "segments" / "seg-0000.mp4"
            clip.write_bytes(b"x")
            lst = root / "dist" / "concat.txt"
            # simulate the CI layout: CWD is the repo root, list sits in dist/
            prev_cwd = Path.cwd()
            os.chdir(root)
            try:
                write_concat_list(lst, [Path("dist/segments/seg-0000.mp4")])
            finally:
                os.chdir(prev_cwd)
            entry = lst.read_text(encoding="utf-8").strip()
            self.assertTrue(entry.startswith("file '"), entry)
            path = entry[len("file '"):-1]
            self.assertTrue(Path(path).is_absolute(), path)
            self.assertTrue(Path(path).exists(), path)


if __name__ == "__main__":
    unittest.main()

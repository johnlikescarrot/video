import json
import os
import tempfile
import time
import unittest
from pathlib import Path
from maxfilm import audio, content, slides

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


class MaxFilmAudioTests(unittest.TestCase):
    def test_mock_audio_is_instant_and_deterministic(self):
        with tempfile.TemporaryDirectory() as d:
            out = audio.synthesize("Không cần mạng.", Path(d) / "n.wav", mock=True)
            self.assertTrue(Path(out).exists())
            self.assertGreater(Path(out).stat().st_size, 1000)

    def test_online_tts_is_bounded_by_timeout(self):
        """A stalled speech endpoint must never hold a 6-hour render job."""
        previous = {
            "MAXFILM_EDGE_TIMEOUT": os.environ.get("MAXFILM_EDGE_TIMEOUT"),
            "MAXFILM_TTS_BACKEND": os.environ.get("MAXFILM_TTS_BACKEND"),
        }
        os.environ["MAXFILM_EDGE_TIMEOUT"] = "0.01"
        os.environ["MAXFILM_TTS_BACKEND"] = "auto"
        try:
            import importlib
            importlib.reload(audio)
            with tempfile.TemporaryDirectory() as d:
                started = time.monotonic()
                out = audio.synthesize("Xin chào các em học sinh lớp mười.", Path(d) / "n.wav")
                self.assertLess(time.monotonic() - started, 15)
                self.assertTrue(Path(out).exists())
                self.assertGreater(Path(out).stat().st_size, 1000)
        finally:
            for key, value in previous.items():
                if value is None:
                    os.environ.pop(key, None)
                else:
                    os.environ[key] = value
            import importlib
            importlib.reload(audio)

    def test_silence_backend_never_touches_the_network(self):
        previous = os.environ.get("MAXFILM_TTS_BACKEND")
        os.environ["MAXFILM_TTS_BACKEND"] = "silence"
        try:
            import importlib
            importlib.reload(audio)
            self.assertEqual(audio.TTS_BACKEND, "silence")
            with tempfile.TemporaryDirectory() as d:
                started = time.monotonic()
                out = audio.synthesize("Bất kỳ văn bản nào.", Path(d) / "n.wav")
                self.assertLess(time.monotonic() - started, 10)
                self.assertTrue(out.endswith(".wav"))
                self.assertTrue(Path(out).exists())
        finally:
            if previous is None:
                os.environ.pop("MAXFILM_TTS_BACKEND", None)
            else:
                os.environ["MAXFILM_TTS_BACKEND"] = previous
            import importlib
            importlib.reload(audio)


if __name__ == "__main__":
    unittest.main()

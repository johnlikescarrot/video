#!/usr/bin/env python3
"""Measure Piper's real speaking rate at several length scales."""
from __future__ import annotations

import argparse
import wave
from pathlib import Path

from piper import PiperVoice, SynthesisConfig

TEXT = (
    "Đây là một đoạn văn kiểm tra tốc độ đọc. Piper tổng hợp giọng nói cục bộ, "
    "nên thời lượng âm thanh phụ thuộc vào mô hình và thang độ dài. Đo thời lượng "
    "ở các mức khác nhau giúp chúng tôi chọn nhịp đọc phù hợp cho một video bài giảng dài."
)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", required=True)
    parser.add_argument("--config", required=True)
    args = parser.parse_args()
    voice = PiperVoice.load(args.model, args.config)
    lines = []
    for scale in (1.0, 1.3, 1.6, 2.0):
        path = Path(f"build/rate-{scale:.1f}.wav")
        path.parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(path), "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(voice.config.sample_rate)
            voice.synthesize_wav(
                TEXT,
                wav,
                SynthesisConfig(length_scale=scale),
                set_wav_format=False,
            )
        with wave.open(str(path), "rb") as wav:
            seconds = wav.getnframes() / float(wav.getframerate())
        chars = len(TEXT.replace(" ", ""))
        lines.append(f"scale={scale:.1f} seconds={seconds:.2f} chars_per_min={chars / seconds * 60:.0f}")
    report = "TTS rate measurement\n" + "\n".join(lines)
    Path("build/tts-rate.log").write_text(report + "\n", encoding="utf-8")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

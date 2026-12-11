#!/usr/bin/env python3
"""Smoke-test loading the Piper Vietnamese voice and synthesizing one line."""

from __future__ import annotations

import argparse
import wave
from pathlib import Path

from piper import PiperVoice, SynthesisConfig


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", required=True)
    parser.add_argument("--config", required=True)
    args = parser.parse_args()

    voice = PiperVoice.load(args.model, args.config)
    with wave.open("/tmp/smoke-voice.wav", "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(voice.config.sample_rate)
        voice.synthesize_wav(
            "Xin chào, đây là một bản kiểm tra giọng đọc tiếng Việt.",
            wav,
            SynthesisConfig(),
        )
    frames = wave.open("/tmp/smoke-voice.wav", "rb").getnframes()
    seconds = frames / float(voice.config.sample_rate)
    print(f"Piper voice OK ({seconds:.2f}s, {voice.config.sample_rate} Hz)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

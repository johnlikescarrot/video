#!/usr/bin/env python3
"""
Generate Vietnamese narration audio for each script section using edge-tts.

Reads all markdown files in content/script/ (sorted), and produces one MP3
per section in output/audio/. Uses a Vietnamese neural voice at a slightly
slowed rate for clarity (educational pacing) which also extends duration.
"""
import asyncio
import os
import re
import sys

import edge_tts

SCRIPT_DIR = os.path.join(os.path.dirname(__file__), "..", "content", "script")
AUDIO_DIR = os.path.join(os.path.dirname(__file__), "..", "output", "audio")

# Vietnamese neural voice (female, clear). Fallback list tried in order.
VOICES = ["vi-VN-HoaiMyNeural", "vi-VN-ThuLyNeural"]
# Slightly slowed rate for educational clarity and longer duration.
RATE = "-15%"
VOLUME = "+0%"


def clean_text(md: str) -> str:
    """Strip markdown-ish formatting, keep plain speakable text."""
    text = md
    # Remove headings markers
    text = re.sub(r"^#+\s*", "", text, flags=re.MULTILINE)
    # Remove bold/italic markers
    text = text.replace("**", "").replace("*", "")
    # Collapse whitespace
    text = re.sub(r"\s+", " ", text).strip()
    return text


def list_sections():
    files = sorted(f for f in os.listdir(SCRIPT_DIR) if f.endswith(".md"))
    sections = []
    for fname in files:
        path = os.path.join(SCRIPT_DIR, fname)
        with open(path, encoding="utf-8") as fh:
            raw = fh.read()
        text = clean_text(raw)
        stem = os.path.splitext(fname)[0]
        sections.append((stem, text))
    return sections


async def synth_one(stem: str, text: str) -> str:
    out_path = os.path.join(AUDIO_DIR, f"{stem}.mp3")
    last_err = None
    for voice in VOICES:
        try:
            communicate = edge_tts.Communicate(text, voice, rate=RATE, volume=VOLUME)
            await communicate.save(out_path)
            print(f"[audio] {stem}: OK ({len(text)} chars, voice={voice})")
            return out_path
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            print(f"[audio] {stem}: voice {voice} failed: {exc}")
    raise RuntimeError(f"All voices failed for {stem}: {last_err}")


async def main():
    os.makedirs(AUDIO_DIR, exist_ok=True)
    sections = list_sections()
    print(f"Found {len(sections)} sections")
    for stem, text in sections:
        await synth_one(stem, text)
    print("Audio generation complete.")


if __name__ == "__main__":
    asyncio.run(main())

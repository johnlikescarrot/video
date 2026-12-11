"""Local neural TTS via Piper.

Piper is deterministic and runs entirely on the GitHub Actions runner, so the
build has no external API rate limits.  The voice model used here is the
Vietnamese ``vi_VN-vais1000-medium`` model (CC BY 4.0).
"""

from __future__ import annotations

import logging
import wave
from pathlib import Path
from typing import Any, Sequence

LOG = logging.getLogger("tts")


def split_script(script: str) -> list[str]:
    """Split a narration script on ``|`` (hard pauses)."""
    parts = [part.strip() for part in str(script).split("|")]
    return [part for part in parts if part]


def synthesize_slide(
    voice: Any,
    script: str,
    output_path: Path,
    *,
    length_scale: float = 1.0,
    sentence_silence: float = 0.12,
    hard_pause: float = 0.38,
    lead_in: float = 0.35,
    tail: float = 0.85,
) -> Path:
    """Synthesize one slide's narration to a mono 16-bit WAV file."""
    from piper import SynthesisConfig
    output_path.parent.mkdir(parents=True, exist_ok=True)
    rate = int(voice.config.sample_rate)
    parts = split_script(script)
    if not parts:
        raise ValueError("Empty narration script")

    with wave.open(str(output_path), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(rate)

        def silence(seconds: float) -> None:
            frames = max(0, int(round(rate * seconds)))
            if frames:
                wav.writeframes(b"\x00\x00" * frames)

        silence(lead_in)
        for index, part in enumerate(parts):
            if index > 0:
                silence(hard_pause)
            config = SynthesisConfig(
                length_scale=float(length_scale),
                sentence_silence=float(sentence_silence),
                normalize_audio=True,
                volume=1.0,
            )
            voice.synthesize_wav(part, wav, syn_config=config, set_wav_format=False)
        silence(tail)
    LOG.info("Synthesized %s (%.1fs)", output_path.name, duration_seconds(output_path))
    return output_path


def duration_seconds(path: Path) -> float:
    with wave.open(str(path), "rb") as wav:
        frames = wav.getnframes()
        rate = wav.getframerate()
        return frames / float(rate)


def probe_durations(paths: Sequence[Path]) -> list[float]:
    return [duration_seconds(path) for path in paths]

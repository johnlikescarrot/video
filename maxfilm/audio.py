from __future__ import annotations
import asyncio
import math
import struct
import subprocess
import wave
from pathlib import Path
from .util import find_ffmpeg, run

VOICE = "vi-VN-HoaiMyNeural"
RATE = "-8%"


def _write_silence(path: Path, seconds: float = 1.0) -> None:
    ffmpeg = find_ffmpeg()
    run([ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", f"anullsrc=r=44100:cl=mono", "-t", str(seconds), "-c:a", "pcm_s16le", str(path)])


def _espeak(text: str, path: Path) -> bool:
    import shutil
    exe = shutil.which("espeak-ng") or shutil.which("espeak")
    if not exe:
        return False
    text_file = path.with_suffix(".txt")
    text_file.write_text(text, encoding="utf-8")
    try:
        run([exe, "-v", "vi", "-s", "135", "-f", str(text_file), "-w", str(path)])
        return path.exists() and path.stat().st_size > 1000
    except Exception:
        return False


def synthesize(text: str, out_path: Path, *, mock: bool = False, voice: str = VOICE, rate: str = RATE) -> str:
    """Return the narration file actually produced (mp3/wav)."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if mock or not text.strip():
        wav = out_path.with_suffix(".wav")
        _write_silence(wav, 1.0)
        return str(wav)
    mp3 = out_path.with_suffix(".mp3")

    async def edge() -> None:
        import edge_tts
        communicate = edge_tts.Communicate(text, voice, rate=rate)
        await communicate.save(str(mp3))

    for attempt in range(3):
        try:
            asyncio.run(edge())
            if mp3.exists() and mp3.stat().st_size > 1000:
                return str(mp3)
        except Exception as exc:
            print(f"[audio] edge-tts attempt {attempt + 1} failed: {exc}", flush=True)
    wav = out_path.with_suffix(".wav")
    if _espeak(text, wav):
        print("[audio] using espeak-ng Vietnamese fallback", flush=True)
        return str(wav)
    print("[audio] WARNING: no TTS backend; using silence", flush=True)
    _write_silence(wav, 1.0)
    return str(wav)


def make_ambience(wav_path: Path, seconds: int = 60, sample_rate: int = 22050) -> Path:
    """Write a quiet, deterministic 60-second chord bed with the stdlib only."""
    wav_path.parent.mkdir(parents=True, exist_ok=True)
    chords = [(110.0, 164.81, 220.0), (98.0, 146.83, 196.0), (123.47, 185.0, 246.94), (110.0, 164.81, 220.0)]
    with wave.open(str(wav_path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        chunk = bytearray()
        for i in range(seconds * sample_rate):
            t = i / sample_rate
            chord = chords[min(3, int(t // 15))]
            env = 0.16 + 0.04 * math.sin(2 * math.pi * t / 30)
            value = sum(math.sin(2 * math.pi * f * t + 0.15 * math.sin(2 * math.pi * 0.07 * t)) for f in chord)
            value *= env / 3
            sample = max(-1.0, min(1.0, value))
            chunk += struct.pack("<h", int(sample * 32767 * 0.32))
            if len(chunk) >= sample_rate * 2:
                w.writeframes(chunk)
                chunk.clear()
        if chunk:
            w.writeframes(chunk)
    return wav_path


def encode_ambience(wav_path: Path, m4a_path: Path) -> None:
    ffmpeg = find_ffmpeg()
    run([ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", str(wav_path), "-c:a", "aac", "-b:a", "40k", "-ac", "1", "-ar", "44100", str(m4a_path)])


def mix_slide_audio(narration: str | Path, ambience_m4a: Path, duration: int, out_path: Path) -> None:
    ffmpeg = find_ffmpeg()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    filt = (
        f"[0:a]volume=0.32,atrim=duration={duration},asetpts=N/SR/TB[a0];"
        f"[1:a]volume=1.0,apad,atrim=duration={duration},asetpts=N/SR/TB[a1];"
        "[a0][a1]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[a]"
    )
    run([
        ffmpeg, "-y", "-hide_banner", "-loglevel", "error",
        "-stream_loop", "-1", "-i", str(ambience_m4a),
        "-i", str(narration),
        "-filter_complex", filt,
        "-map", "[a]", "-t", str(duration),
        "-c:a", "aac", "-b:a", "40k", "-ac", "1", "-ar", "44100",
        str(out_path),
    ])

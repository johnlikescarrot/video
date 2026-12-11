#!/usr/bin/env python3
"""Vietnamese TTS for slide narration.

Preference chain:
  1. edge-tts  — natural neural voices (vi-VN-NamMinhNeural), needs network
  2. espeak-ng — offline robotic voice, needs the espeak-ng binary
  3. silence   — narration omitted (slide keeps its minimum duration)

Any produced audio is converted to 44100 Hz mono 16-bit WAV.
"""
from __future__ import annotations

import asyncio
import os
import shutil
import subprocess
import tempfile
import wave

VOICE = os.environ.get("TTS_VOICE", "vi-VN-NamMinhNeural")
EDGE_RATE = os.environ.get("TTS_RATE", "+0%")
ESPEAK_RATE = os.environ.get("ESPEAK_RATE", "150")


def ffmpeg_exe() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def wav_duration(path: str) -> float:
    with wave.open(path, "rb") as w:
        return w.getnframes() / float(w.getframerate())


def _to_wav(src: str, dst: str) -> None:
    subprocess.run(
        [ffmpeg_exe(), "-y", "-i", src, "-ar", "44100", "-ac", "1", "-f", "wav", dst],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def _edge_tts(text: str, out_mp3: str) -> None:
    import edge_tts

    async def run() -> None:
        comm = edge_tts.Communicate(text, VOICE, rate=EDGE_RATE)
        await asyncio.wait_for(comm.save(out_mp3), timeout=120)

    last_err: Exception | None = None
    for attempt in range(3):
        try:
            asyncio.run(run())
            if os.path.getsize(out_mp3) > 1000:
                return
            raise RuntimeError("edge-tts produced empty audio")
        except Exception as e:  # noqa: BLE001 — retry any network/SDK failure
            last_err = e
            import time
            time.sleep(2 * (attempt + 1))
    raise RuntimeError(f"edge-tts failed after 3 attempts: {last_err}")


def _espeak(text: str, out_wav: str) -> None:
    exe = shutil.which("espeak-ng") or shutil.which("espeak")
    if not exe:
        raise RuntimeError("espeak-ng not installed")
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
        f.write(text)
        txt = f.name
    try:
        subprocess.run(
            [exe, "-v", "vi", "-s", ESPEAK_RATE, "-w", out_wav, "-f", txt],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
    finally:
        os.unlink(txt)
    if os.path.getsize(out_wav) <= 1000:
        raise RuntimeError("espeak produced empty audio")


def synthesize(text: str, out_wav: str) -> str:
    """Synthesize `text` to 44100 Hz mono wav at `out_wav`.

    Returns the backend used: 'edge-tts' | 'espeak' | 'silence'.
    On 'silence' no file is written (caller pads with silence itself).
    """
    text = (text or "").strip()
    if not text:
        return "silence"
    os.makedirs(os.path.dirname(out_wav) or ".", exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        # 1) edge-tts
        try:
            mp3 = os.path.join(td, "n.mp3")
            _edge_tts(text, mp3)
            _to_wav(mp3, out_wav)
            if wav_duration(out_wav) > 0.3:
                return "edge-tts"
        except Exception as e:  # noqa: BLE001
            print(f"    [tts] edge-tts unavailable ({e}); trying espeak-ng")
        # 2) espeak-ng
        try:
            wav = os.path.join(td, "n.wav")
            _espeak(text, wav)
            _to_wav(wav, out_wav)
            if wav_duration(out_wav) > 0.3:
                return "espeak"
        except Exception as e:  # noqa: BLE001
            print(f"    [tts] espeak unavailable ({e}); using silent narration")
    return "silence"


def pad_wav(src_wav: str, dst_wav: str, total_seconds: float) -> None:
    """Copy src audio and pad with silence to exactly total_seconds."""
    rate = 44100
    total_frames = int(round(total_seconds * rate))
    with wave.open(src_wav, "rb") as w:
        params = w.getparams()
        frames = w.readframes(w.getnframes())
    # ensure params match 44100/mono/16 (synthesize already converts)
    with wave.open(dst_wav, "wb") as out:
        out.setparams(params._replace(framerate=rate, nframes=total_frames))
        out.writeframes(frames)
        remaining = total_frames - len(frames) // (params.sampwidth * params.nchannels)
        if remaining > 0:
            out.writeframes(b"\x00" * (remaining * params.sampwidth * params.nchannels))


def silence_wav(dst_wav: str, total_seconds: float) -> None:
    rate = 44100
    total_frames = int(round(total_seconds * rate))
    with wave.open(dst_wav, "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(rate)
        out.writeframes(b"\x00" * total_frames * 2)

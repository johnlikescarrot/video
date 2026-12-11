"""Audio pipeline: Vietnamese narration with layered fallbacks + score.

Narration providers are tried in order and the first one that produces a
non-trivial MP3 wins for the whole run (so the voice stays consistent):

1. ``edge-tts`` (Microsoft Edge neural voices; needs outbound access to
   ``speech.platform.bing.com`` — allowed on GitHub-hosted runners).
2. ``gTTS`` (translate.google.com).
3. Silent narration (the video still renders; subtitles carry the text).

The background score is synthesised locally with numpy (a slow, sparse
pad with a soft bell motif), so no external asset or licence is needed.
"""
from __future__ import annotations

import asyncio
import hashlib
import math
import random
import shutil
import subprocess
import tempfile
import wave
from dataclasses import dataclass
from pathlib import Path

import numpy as np

VOICE = "vi-VN-HoaiMyNeural"   # warm female, standard reading voice
RATE = "-8%"                    # slower than default: teaching pace
AUDIO_SR = 44100


def run(cmd: list[str]) -> None:
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if p.returncode:
        raise RuntimeError("command failed: %s\n%s" % (" ".join(cmd), p.stderr[-3000:]))


def ffmpeg_exe() -> str:
    if shutil.which("ffmpeg"):
        return "ffmpeg"
    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:  # pragma: no cover
        raise RuntimeError("ffmpeg not found")


def duration_of(path: Path) -> float:
    exe = ffmpeg_exe().replace("ffmpeg", "ffprobe") if False else None
    # probe via ffmpeg's stderr banner keeps the dependency list short
    p = subprocess.run(
        [ffmpeg_exe(), "-hide_banner", "-i", str(path)],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
    )
    for line in p.stderr.splitlines():
        if "Duration:" in line:
            hh, mm, ss = line.split("Duration:")[1].split(",")[0].strip().split(":")
            return int(hh) * 3600 + int(mm) * 60 + float(ss)
    raise RuntimeError(f"cannot read duration of {path}")


# ---------------------------------------------------------------- providers


def _edge_tts(text: str, out: Path, voice: str = VOICE, rate: str = RATE) -> None:
    import edge_tts

    async def go():
        com = edge_tts.Communicate(text, voice, rate=rate)
        await com.save(str(out))

    asyncio.run(go())


def _gtts(text: str, out: Path) -> None:
    from gtts import gTTS

    gTTS(text, lang="vi", slow=False).save(str(out))


PROVIDERS = [("edge-tts", _edge_tts), ("gTTS", _gtts)]


def synthesise(text: str, out: Path, provider: str) -> None:
    fn = dict(PROVIDERS)[provider]
    out.parent.mkdir(parents=True, exist_ok=True)
    fn(text, out)
    if not out.exists() or out.stat().st_size < 2048:
        raise RuntimeError(f"{provider} produced no audio for {len(text)} chars")
    duration_of(out)  # raises on a broken file


def pick_provider(sample_text: str, tmp: Path) -> str | None:
    """Probe each provider with a short sample; return the first that works."""
    for name, _ in PROVIDERS:
        try:
            synthesise(sample_text, tmp / f"probe-{name}.mp3", name)
            print(f"[audio] provider available: {name}", flush=True)
            return name
        except Exception as exc:  # noqa: BLE001 - network/profile varies
            print(f"[audio] provider {name} unavailable: {type(exc).__name__}: {exc}", flush=True)
    return None


# ---------------------------------------------------------------- cache key


def cache_name(text: str) -> str:
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:20]


# ---------------------------------------------------------------- score


def _note_hz(midi: float) -> float:
    return 440.0 * 2 ** ((midi - 69) / 12)


def _adsr(n: int, a: float, d: float, s: float, r: float, sr: int) -> np.ndarray:
    env = np.ones(n, dtype=np.float32)
    ai, di, ri = int(a * sr), int(d * sr), int(r * sr)
    ai = min(ai, n)
    if ai:
        env[:ai] = np.linspace(0, 1, ai, dtype=np.float32)
    di = min(di, max(0, n - ai))
    if di:
        env[ai:ai + di] = np.linspace(1, s, di, dtype=np.float32)
    env[ai + di:] = s
    ri = min(ri, n)
    if ri:
        env[n - ri:] *= np.linspace(1, 0, ri, dtype=np.float32)
    return env


def synth_bed(seconds: float, seed: int = 7) -> np.ndarray:
    """A quiet, slow D-major pad: detuned sines, soft swells, long tails.

    Designed to sit ~22 dB under narration: it should be felt, not heard.
    """
    sr = AUDIO_SR
    n = int(seconds * sr)
    rng = random.Random(seed)
    out = np.zeros(n, dtype=np.float32)
    # chord progression: Dmaj9, Bm7, Gmaj7, A(sus4)
    chords = [
        [50, 57, 62, 64, 66],
        [47, 54, 59, 62, 66],
        [43, 50, 55, 59, 62],
        [45, 52, 57, 59, 64],
    ]
    bar = 7.2
    t = 0.0
    while t < seconds:
        ch = chords[int(t / bar) % len(chords)]
        for midi in ch:
            f = _note_hz(midi + 12)
            for detune in (-0.7, 0.0, 0.9):
                ff = f * (1 + detune / 1200)
                start = t + rng.uniform(0, 0.35)
                dur = bar * rng.uniform(1.0, 1.30)
                i0 = int(start * sr)
                nn = int(dur * sr)
                if i0 >= n:
                    continue
                nn = min(nn, n - i0)
                tt = np.arange(nn, dtype=np.float32) / sr
                env = _adsr(nn, 2.4, 1.2, 0.62, 3.0, sr) * 0.032
                out[i0:i0 + nn] += (np.sin(2 * np.pi * ff * tt + rng.random() * 6.28)
                                    * env).astype(np.float32)
        t += bar
    # sparse bell motif every 2 bars, soft and bell-like
    motif = [74, 76, 78, 81, 78, 76]
    k = 0
    t = 1.6
    while t < seconds:
        midi = motif[k % len(motif)]
        f = _note_hz(midi)
        dur = 3.4
        i0 = int(t * sr)
        nn = min(int(dur * sr), n - i0)
        if nn > 0:
            tt = np.arange(nn, dtype=np.float32) / sr
            env = np.exp(-tt * 1.5).astype(np.float32) * 0.020
            tone = (np.sin(2 * np.pi * f * tt) + 0.36 * np.sin(2 * np.pi * f * 2.01 * tt)
                    + 0.14 * np.sin(2 * np.pi * f * 3.02 * tt)).astype(np.float32)
            out[i0:i0 + nn] += tone * env
        t += bar * 2 + rng.uniform(-0.4, 0.4)
        k += 1
    # gentle low-pass (one-pole) and dither
    a = math.exp(-2 * math.pi * 2600 / sr)
    y = 0.0
    for i in range(0, n, 1):  # numba-free: pure Python on purpose, ~7s for 2h
        y = (1 - a) * out[i] + a * y
        out[i] = y
    out += np.random.default_rng(seed).normal(0, 0.0006, n).astype(np.float32)
    peak = float(np.max(np.abs(out))) or 1.0
    return (out / peak * 0.30).astype(np.float32)


def write_wav(path: Path, mono: np.ndarray, sr: int = AUDIO_SR) -> None:
    data = (np.clip(mono, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(data.tobytes())


def build_bed(seconds: float, path: Path) -> Path:
    mono = synth_bed(seconds)
    # stereo with a touch of width (delayed right channel)
    delay = int(0.018 * AUDIO_SR)
    right = np.concatenate([np.zeros(delay, dtype=np.float32), mono[:-delay]]) * 0.92
    st = np.stack([mono, right], axis=1)
    data = (np.clip(st, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(AUDIO_SR)
        w.writeframes(data.tobytes())
    return path

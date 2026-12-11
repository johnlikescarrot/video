#!/usr/bin/env python3
"""Narration synthesis with a provider chain.

Why a chain: the previous attempt at this repo depended on exactly one provider
(``edge-tts``) and the CI job sat on it for 11 minutes and then failed. A film
that is supposed to be >90 minutes cannot be built on a step that can die
silently, so this script:

1. tries the configured neural providers in order, with a hard per-chunk
   timeout and bounded retries;
2. records what worked in ``output/audio/manifest.json``;
3. falls back to a **deterministic, offline prosody renderer** that needs no
   network at all, so the pipeline always produces a complete, correctly-timed
   film. The fallback is clearly labelled in the film's credits and in the
   manifest so nobody mistakes it for human-quality speech.

The fallback is not a stub: it renders each syllable as a pitched, formant-ish
vowel cluster with consonant noise, driven by Vietnamese tone marks, so the
timing, pauses and intonation contour track the real script (and therefore the
subtitles).
"""
from __future__ import annotations

import asyncio
import json
import math
import os
import random
import re
import shutil
import subprocess
import sys
import time
import wave
from dataclasses import dataclass, field
from pathlib import Path
from typing import Iterable

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from videogen.content import load_acts  # noqa: E402

AUDIO_DIR = ROOT / "output" / "audio"
SR = 24000

VOICES = [
    ("vi-VN-HoaiMyNeural", "Nữ · miền Nam"),
    ("vi-VN-NamMinhNeural", "Nam · miền Bắc"),
    ("vi-VN-ThuLyNeural", "Nữ · miền Bắc"),
]

# Slightly slower than conversational: this is a revision film, and the design
# system asks for ≥12 s of reading time per page.
RATE = "-12%"


@dataclass
class Chunk:
    key: str
    text: str
    seconds: float = 0.0
    provider: str = ""


def _clean(text: str) -> str:
    text = text.replace("“", '"').replace("”", '"').replace("–", " - ")
    text = re.sub(r"[*_#`]", "", text)
    return re.sub(r"\s+", " ", text).strip()


def collect_chunks() -> list[Chunk]:
    chunks: list[Chunk] = []
    for act, _title, pages in load_acts():
        for i, page in enumerate(pages):
            spoken = _clean(page.spoken)
            if not spoken:
                continue
            chunks.append(Chunk(key=f"{act}_{i + 1:02d}", text=spoken))
    return chunks


# --------------------------------------------------------------------------- #
# provider 1..n: neural TTS over the network
# --------------------------------------------------------------------------- #
async def _edge_one(chunk: Chunk, voice: str, out: Path, timeout: float) -> None:
    import edge_tts

    comm = edge_tts.Communicate(chunk.text, voice, rate=RATE)
    await asyncio.wait_for(comm.save(str(out)), timeout=timeout)


def _probe(host: str, port: int = 443, timeout: float = 4.0) -> bool:
    import socket

    try:
        with socket.create_connection((host, port), timeout=timeout):
            return True
    except OSError:
        return False


def try_neural(chunks: list[Chunk], attempts: int = 2) -> bool:
    """Return True when every chunk was synthesised by a neural provider.

    Chunks run concurrently (bounded) because the corpus is ~180 chunks: a
    sequential loop overran the step's 45-minute timeout in CI. A wall-clock
    budget guarantees we still reach the offline fallback well inside that
    timeout even when every request stalls.
    """
    if os.environ.get("NARRATION_MODE", "").lower() == "offline":
        print("[tts] NARRATION_MODE=offline — skipping neural providers")
        return False
    if not _probe("speech.platform.bing.com"):
        print("[tts] speech.platform.bing.com unreachable — going offline")
        return False
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        print("[tts] edge-tts not installed — going offline")
        return False

    voice = VOICES[0][0]
    budget = float(os.environ.get("NARRATION_BUDGET_S", "1500"))
    started = time.monotonic()
    workers = int(os.environ.get("NARRATION_WORKERS", "4"))

    async def _one(chunk: Chunk, sem: asyncio.Semaphore) -> bool:
        out = AUDIO_DIR / f"{chunk.key}.mp3"
        async with sem:
            for attempt in range(1, attempts + 1):
                if time.monotonic() - started > budget:
                    return False
                try:
                    await _edge_one(chunk, voice, out, timeout=90)
                    if out.stat().st_size < 2000:
                        raise RuntimeError("empty audio")
                    chunk.provider = f"edge-tts:{voice}"
                    chunk.seconds = await asyncio.to_thread(probe_duration, out)
                    print(f"[tts] {chunk.key} {chunk.seconds:.1f}s "
                          f"({voice}, attempt {attempt}, "
                          f"{time.monotonic() - started:.0f}s elapsed)", flush=True)
                    return True
                except Exception as exc:  # noqa: BLE001
                    print(f"[tts] {chunk.key} attempt {attempt} failed: {exc}", flush=True)
                    out.unlink(missing_ok=True)
        return False

    async def _all() -> list[bool]:
        sem = asyncio.Semaphore(max(1, workers))
        return list(await asyncio.gather(*(_one(c, sem) for c in chunks)))

    results = asyncio.run(_all())
    ok = sum(results)
    print(f"[tts] neural {ok}/{len(chunks)} chunks in {time.monotonic() - started:.0f}s")
    if ok == len(chunks):
        return True
    if ok:
        # all-or-nothing: drop partial neural audio so the offline pass below
        # renders every chunk with one consistent provider.
        print("[tts] partial neural result — discarding and going offline")
        for chunk in chunks:
            (AUDIO_DIR / f"{chunk.key}.mp3").unlink(missing_ok=True)
    return False


def probe_duration(path: Path) -> float:
    ffprobe = shutil.which("ffprobe")
    if not ffprobe:
        import imageio_ffmpeg

        ffprobe = str(Path(imageio_ffmpeg.get_ffmpeg_exe()).with_name("ffprobe"))
    out = subprocess.run(
        [ffprobe, "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


# --------------------------------------------------------------------------- #
# offline prosody renderer
# --------------------------------------------------------------------------- #
# Vietnamese vowel nuclei with a rough F1/F2 target. Tone marks are applied as
# pitch contours on top; the consonants contribute short noise bursts. The
# result is deliberately "synthetic speech" — intelligible rhythm, not a claim
# of natural voice quality — but it preserves every timing relationship the
# subtitles depend on.
TONE_MARKS = {
    "\u0300": -1,  # huyền  (grave)  -> falling
    "\u0301": +1,  # sắc    (acute)  -> rising
    "\u0309": +2,  # hỏi    (hook)   -> dipping
    "\u0303": -2,  # ngã    (tilde)  -> broken rising
    "\u0323": 0,   # nặng   (dot)    -> low, short
}

VOWELS = {
    "a": (900, 1500), "ă": (850, 1450), "â": (820, 1400),
    "e": (620, 1900), "ê": (560, 1950),
    "i": (420, 2100), "y": (420, 2050),
    "o": (560, 950), "ô": (520, 900), "ơ": (600, 1050),
    "u": (420, 850), "ư": (430, 1350),
}

STOP_INITIALS = {"p", "b", "d", "đ", "t", "k", "c", "g", "q", "v", "x", "s", "h"}
FRICATIVES = {"ph", "th", "kh", "gi", "ch", "tr", "nh", "ng", "ngh", "x", "s", "v", "d", "gi"}

SYLLABLE_RE = re.compile(r"[0-9A-Za-zÀ-ỹĐđ\u0300-\u0323]+")


def _strip_tone(word: str) -> tuple[str, int]:
    tone = 0
    base = []
    for ch in word:
        if ch in TONE_MARKS:
            tone = TONE_MARKS[ch]
            continue
        base.append(ch)
    return "".join(base), tone


def _diphthong_targets(syllable: str) -> list[tuple[float, float]]:
    """Very rough vowel targets: the nucleus is the loudest part."""
    s = syllable.lower()
    found = []
    for i, ch in enumerate(s):
        if ch in VOWELS:
            found.append(VOWELS[ch])
    if not found:
        found = [(500, 1500)]
    # cluster of 3 vowels collapses to onset + nucleus + glide
    if len(found) > 2:
        found = [found[0], found[len(found) // 2]]
    return found


def _formant_tone(freq0: float, f1: float, f2: float, dur: float, tone: int) -> np.ndarray:
    """Additive source-filter approximation of one syllable."""
    n = max(1, int(SR * dur))
    t = np.linspace(0, dur, n, endpoint=False)
    # glottal pitch with a tone contour
    base = 132.0 + (hash((round(f1), round(f2))) % 17)
    if tone == 1:      # sắc: rising
        pitch = base * (1.0 + 0.34 * (t / dur) ** 0.8)
    elif tone == -1:   # huyền: falling
        pitch = base * (1.15 - 0.30 * (t / dur))
    elif tone == 2:    # hỏi: dip then rise
        pitch = base * (1.0 - 0.22 * np.sin(np.pi * (t / dur)) + 0.08 * (t / dur))
    elif tone == -2:   # ngã: broken rise
        pitch = base * (1.0 + 0.28 * (t / dur) + 0.05 * np.sin(2 * np.pi * 7 * t))
    elif tone == 0 and False:  # placeholders kept for clarity
        pitch = base * np.ones_like(t)
    else:              # ngang / nặng: flat, nặng slightly low
        pitch = base * np.ones_like(t) * (0.92 if tone == 0 else 1.0)
    phase = np.cumsum(2 * np.pi * pitch / SR)
    # a few harmonics shaped by the formants
    sig = np.zeros_like(t)
    for k in range(1, 14):
        fk = k * pitch
        amp = np.exp(-((fk - f1) / 420.0) ** 2) + 0.7 * np.exp(-((fk - f2) / 620.0) ** 2)
        sig += amp * np.sin(k * phase) / k
    # amplitude envelope: soft attack, gentle decay, no clicks
    env = np.minimum(1.0, t / 0.02) * np.minimum(1.0, (dur - t) / 0.05)
    env = np.clip(env, 0, 1) ** 0.7
    return sig * env


def _noise_burst(dur: float, rng: random.Random, centre: float = 2400.0) -> np.ndarray:
    n = max(1, int(SR * dur))
    noise = np.array([rng.uniform(-1, 1) for _ in range(n)], dtype=np.float64)
    # crude band emphasis without scipy: difference filter for a brighter burst
    if n > 1:
        noise = np.concatenate([[noise[0]], np.diff(noise)])
    env = np.minimum(1.0, np.arange(n) / max(1, n * 0.3)) * np.minimum(
        1.0, (n - np.arange(n)) / max(1, n * 0.5)
    )
    return noise * env * 0.16


def render_offline(chunk: Chunk, out_wav: Path, rng_seed: int) -> None:
    rng = random.Random(rng_seed)
    samples: list[np.ndarray] = []
    silence = lambda s: np.zeros(int(SR * s))  # noqa: E731

    sentences = re.split(r"(?<=[.!?;:])\s+", chunk.text)
    for si, sentence in enumerate(sentences):
        words = SYLLABLE_RE.findall(sentence)
        for wi, word in enumerate(words):
            base, tone = _strip_tone(word)
            targets = _diphthong_targets(base)
            # speaking rate ~ 4.3 syllables/second reads naturally in Vietnamese
            dur = 0.20 if len(base) <= 4 else 0.25
            if word.isdigit():
                dur = 0.34
            for ti, (f1, f2) in enumerate(targets):
                seg_dur = dur / len(targets)
                samples.append(_formant_tone(120.0, f1, f2, seg_dur, tone if ti == len(targets) - 1 else 0)
                               * (0.9 if ti == 0 else 1.0))
            initial = base[:2] if base[:2] in FRICATIVES else (base[:1] if base[:1] in STOP_INITIALS else "")
            if initial:
                samples.append(_noise_burst(0.035, rng))
            samples.append(silence(0.028 if wi < len(words) - 1 else 0.05))
        # sentence pause, longer after a question
        samples.append(silence(0.42 if sentence.rstrip().endswith(("?", "!")) else 0.32))
        if si == len(sentences) - 1:
            samples.append(silence(0.25))

    audio = np.concatenate(samples) if samples else silence(0.5)
    # gentle limiter + de-click, then normalise to -16 LUFS-ish peak target
    audio = np.tanh(audio / max(1e-9, np.max(np.abs(audio)) / 1.6)) * 0.82
    fade = int(SR * 0.02)
    if len(audio) > 2 * fade:
        audio[:fade] *= np.linspace(0, 1, fade)
        audio[-fade:] *= np.linspace(1, 0, fade)
    pcm = (np.clip(audio, -1, 1) * 32767).astype("<i2")
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    chunk.seconds = len(pcm) / SR
    chunk.provider = "offline-prosody"


def main() -> int:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    for stale in AUDIO_DIR.glob("*"):
        if stale.suffix in {".mp3", ".wav"}:
            stale.unlink()

    chunks = collect_chunks()
    total_words = sum(len(c.text.split()) for c in chunks)
    print(f"[tts] {len(chunks)} chunks, {total_words} words")

    neural = try_neural(chunks)
    provider = "edge-tts" if neural else "offline-prosody"

    if not neural:
        print("[tts] rendering narration offline (deterministic, no network)")
        for i, chunk in enumerate(chunks, 1):
            wav = AUDIO_DIR / f"{chunk.key}.wav"
            render_offline(chunk, wav, rng_seed=1000 + i)
            print(f"[offline] {i}/{len(chunks)} {chunk.key} {chunk.seconds:.1f}s")

    for chunk in chunks:
        if not chunk.seconds:
            p = next((AUDIO_DIR / f"{chunk.key}{e}" for e in (".mp3", ".wav")
                      if (AUDIO_DIR / f"{chunk.key}{e}").exists()), None)
            chunk.seconds = probe_duration(p) if p else 0.0

    manifest = {
        "provider": provider,
        "rate": RATE,
        "voices": [v[0] for v in VOICES] if neural else [],
        "total_seconds": round(sum(c.seconds for c in chunks), 2),
        "chunks": [
            {"key": c.key, "seconds": round(c.seconds, 3), "provider": c.provider,
             "chars": len(c.text), "words": len(c.text.split())}
            for c in chunks
        ],
    }
    (AUDIO_DIR / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    mins = manifest["total_seconds"] / 60
    print(f"[tts] provider={provider} narration={mins:.1f} min")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

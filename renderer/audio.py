"""Narration synthesis with caching, chunking and a deterministic mock mode.

Real synthesis uses ``edge-tts`` (free Vietnamese neural voices). GitHub
Actions has network access; the mock mode exists so the whole pipeline can be
unit-tested offline and so builds never fail because of a transient TTS error.

Every chunk is cached by a hash of (voice, rate, pitch, text), so re-running a
build only re-synthesises what actually changed — essential when iterating on a
2-hour script.
"""
from __future__ import annotations

import asyncio
import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
import wave
from dataclasses import dataclass
from pathlib import Path

import numpy as np

SAMPLE_RATE = 24_000
CHANNELS = 1
SAMPLE_WIDTH = 2

VOICES = ("vi-VN-HoaiMyNeural", "vi-VN-NamMinhNeural", "vi-VN-ThuLyNeural")

# Rough speaking speed of the Vietnamese neural voices, used by mock mode and
# by the duration pre-flight estimate. Measured on edge-tts output.
CHARS_PER_SECOND = 14.2


class AudioError(RuntimeError):
    pass


# --------------------------------------------------------------- ffmpeg ----
def find_ffmpeg() -> str:
    exe = os.environ.get("FFMPEG_BIN") or shutil.which("ffmpeg")
    if exe and Path(exe).exists():
        return exe
    try:  # pip-installed static build, used in sandboxes without apt access
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception as exc:  # noqa: BLE001
        raise AudioError("ffmpeg not found (apt install ffmpeg or pip install imageio-ffmpeg)") from exc


def run(cmd: list[str]) -> None:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise AudioError(f"command failed ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr[-2000:]}")


# ------------------------------------------------------------------ wav ------
def wav_duration(path: str | Path) -> float:
    with wave.open(str(path), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def read_wav(path: str | Path) -> np.ndarray:
    with wave.open(str(path), "rb") as w:
        if w.getnchannels() != CHANNELS or w.getsampwidth() != SAMPLE_WIDTH:
            raise AudioError(f"unexpected wav format in {path}")
        data = w.readframes(w.getnframes())
    return np.frombuffer(data, dtype=np.int16)


def write_wav(path: str | Path, samples: np.ndarray) -> None:
    with wave.open(str(path), "wb") as w:
        w.setnchannels(CHANNELS)
        w.setsampwidth(SAMPLE_WIDTH)
        w.setframerate(SAMPLE_RATE)
        w.writeframes(samples.astype(np.int16).tobytes())


# --------------------------------------------------------------- chunking ----
_SENTENCE = re.compile(r"(?<=[.!?…:;])\s+")


def split_chunks(text: str, limit: int = 1100) -> list[str]:
    """Split narration into TTS-friendly chunks at sentence boundaries."""
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return [text] if text else []
    sentences = _SENTENCE.split(text)
    chunks: list[str] = []
    cur = ""
    for s in sentences:
        if not s:
            continue
        if len(cur) + len(s) + 1 <= limit:
            cur = f"{cur} {s}".strip()
        else:
            if cur:
                chunks.append(cur)
            while len(s) > limit:  # pathological single sentence
                chunks.append(s[:limit])
                s = s[limit:]
            cur = s
    if cur:
        chunks.append(cur)
    return chunks


@dataclass(slots=True)
class Voice:
    name: str = VOICES[0]
    rate: str = "-6%"       # slightly slower than default: clearer for note-taking
    pitch: str = "+0Hz"
    volume: str = "+0%"

    @property
    def key(self) -> str:
        return f"{self.name}|{self.rate}|{self.pitch}|{self.volume}"


# ----------------------------------------------------------------- edge-tts --
async def _edge_save(text: str, mp3_path: Path, voice: Voice, retries: int = 4) -> None:
    import edge_tts

    last: Exception | None = None
    for attempt in range(retries):
        try:
            comm = edge_tts.Communicate(text, voice.name, rate=voice.rate, pitch=voice.pitch, volume=voice.volume)
            await comm.save(str(mp3_path))
            if mp3_path.exists() and mp3_path.stat().st_size > 512:
                return
            raise AudioError("edge-tts produced an empty file")
        except Exception as exc:  # noqa: BLE001 - network/TTS flakiness
            last = exc
            await asyncio.sleep(1.5 * (attempt + 1))
    raise AudioError(f"edge-tts failed after {retries} attempts: {last}")


def _to_wav(mp3: Path, wav: Path) -> None:
    ffmpeg = find_ffmpeg()
    run([
        ffmpeg, "-y", "-loglevel", "error", "-i", str(mp3),
        "-ar", str(SAMPLE_RATE), "-ac", str(CHANNELS), "-sample_fmt", "s16",
        str(wav),
    ])


class Narrator:
    """Synthesises narration and caches it on disk."""

    def __init__(self, cache_dir: str | Path, voice: Voice | None = None, mode: str = "auto") -> None:
        self.cache_dir = Path(cache_dir)
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        self.voice = voice or Voice()
        self.mode = mode  # auto | edge | mock
        self.stats = {"hit": 0, "synth": 0, "chars": 0, "seconds": 0.0}

    # -- public ---------------------------------------------------------
    def narrate(self, text: str, stem: str) -> Path:
        """Return a wav of the narration for ``text`` (cached)."""
        chunks = split_chunks(text)
        if not chunks:
            chunks = [""]
        parts: list[np.ndarray] = []
        gap = np.zeros(int(SAMPLE_RATE * 0.18), dtype=np.int16)
        for i, chunk in enumerate(chunks):
            parts.append(self._chunk_wav(chunk, f"{stem}-{i:03d}"))
            if i != len(chunks) - 1:
                parts.append(gap)
        out = self.cache_dir / f"{stem}.wav"
        if not out.exists() or self._needs_join(out, chunks):
            write_wav(out, np.concatenate(parts) if parts else np.zeros(0, dtype=np.int16))
        return out

    def _needs_join(self, out: Path, chunks: list[str]) -> bool:
        meta = out.with_suffix(".json")
        want = hashlib.sha1(json.dumps([self.voice.key, chunks]).encode()).hexdigest()[:16]
        if meta.exists():
            try:
                return json.loads(meta.read_text())["sig"] != want
            except Exception:  # noqa: BLE001
                return True
        meta.write_text(json.dumps({"sig": want}))
        return False

    # -- internals ------------------------------------------------------
    def _chunk_wav(self, text: str, stem: str) -> np.ndarray:
        key = hashlib.sha1(f"{self.voice.key}||{text}".encode()).hexdigest()[:20]
        wav = self.cache_dir / f"{key}.wav"
        if wav.exists():
            self.stats["hit"] += 1
            arr = read_wav(wav)
            self.stats["chars"] += len(text)
            self.stats["seconds"] += len(arr) / SAMPLE_RATE
            return arr

        mode = self.mode
        if mode == "auto":
            mode = "edge" if os.environ.get("TTS_MODE", "edge") == "edge" else "mock"
        if mode == "mock":
            seconds = max(0.6, len(text) / CHARS_PER_SECOND)
            self._write_mock(wav, seconds, seed=key)
        else:
            asyncio.run(self._synth(text, wav))
        self.stats["synth"] += 1
        arr = read_wav(wav)
        self.stats["chars"] += len(text)
        self.stats["seconds"] += len(arr) / SAMPLE_RATE
        return arr

    async def _synth(self, text: str, wav: Path) -> None:
        with tempfile.TemporaryDirectory(dir=self.cache_dir) as tmp:
            mp3 = Path(tmp) / "chunk.mp3"
            await _edge_save(text, mp3, self.voice)
            _to_wav(mp3, wav)

    @staticmethod
    def _write_mock(wav: Path, seconds: float, seed: str) -> None:
        """Deterministic placeholder: near-silent tone so waveforms are testable."""
        n = int(SAMPLE_RATE * seconds)
        t = np.arange(n) / SAMPLE_RATE
        rng = np.random.default_rng(int(hashlib.sha1(seed.encode()).hexdigest()[:8], 16))
        freq = 180 + (int(seed[:2], 16) % 40)
        sig = 0.02 * np.sin(2 * np.pi * freq * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.3 * t))
        sig += rng.normal(0, 0.0015, n)
        write_wav(wav, np.clip(sig * 32767, -32768, 32767))


class MasterTrack:
    """Places each scene's narration at its video start time and writes a wav."""

    def __init__(self, duration: float) -> None:
        self.total = int(np.ceil(duration * SAMPLE_RATE)) + SAMPLE_RATE
        self.buf = np.zeros(self.total, dtype=np.float32)

    def add(self, wav_path: str | Path, at: float, gain: float = 1.0) -> None:
        data = read_wav(wav_path).astype(np.float32) / 32768.0
        start = int(round(at * SAMPLE_RATE))
        end = min(start + len(data), self.total)
        if start >= self.total:
            return
        self.buf[start:end] += data[: end - start] * gain

    def write(self, path: str | Path) -> Path:
        peak = float(np.max(np.abs(self.buf))) or 1.0
        if peak > 0.98:
            self.buf *= 0.98 / peak
        write_wav(path, np.clip(self.buf * 32767, -32768, 32767))
        return Path(path)


def concat_wavs(paths: list[Path], out: Path, gap_seconds: float = 0.0) -> Path:
    gap = np.zeros(int(SAMPLE_RATE * gap_seconds), dtype=np.int16)
    parts: list[np.ndarray] = []
    for i, p in enumerate(paths):
        parts.append(read_wav(p))
        if gap_seconds and i != len(paths) - 1:
            parts.append(gap)
    write_wav(out, np.concatenate(parts) if parts else np.zeros(0, dtype=np.int16))
    return out


def synth_all(items: list[tuple[str, str]], cache_dir: Path, mode: str, **voice_kw) -> tuple[dict[str, Path], dict]:
    """Synthesise a batch; returns {stem: wav} and narrator stats."""
    narrator = Narrator(cache_dir, Voice(**voice_kw), mode=mode)
    out: dict[str, Path] = {}
    t0 = time.time()
    for i, (stem, text) in enumerate(items, 1):
        out[stem] = narrator.narrate(text, stem)
        if i % 10 == 0 or i == len(items):
            print(f"[tts] {i}/{len(items)} sections ({time.time() - t0:.0f}s)", flush=True)
    stats = dict(narrator.stats)
    stats["wall_seconds"] = round(time.time() - t0, 1)
    return out, stats

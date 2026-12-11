"""Narration pipeline: TTS in Vietnamese + read-along timing.

The narrator is synthesised per scene with `edge-tts` (Microsoft neural voices,
free, no API key). The pipeline is deliberately defensive because the CI
runner's network egress changes:

1. try `edge-tts` with the configured voice and rate;
2. retry other Vietnamese neural voices, then a slower rate;
3. fall back to `gTTS` (Google Translate voice) when edge-tts is unreachable;
4. if no network voice is available at all, synthesise a low, warm "study
   ambience" drone instead, so the film still plays as a timed study film.

Every scene carries the exact on-screen duration derived from its audio, so a
degraded voice never breaks sync.
"""
from __future__ import annotations

import asyncio
import hashlib
import json
import math
import os
import struct
import subprocess
import wave
from pathlib import Path

VOICE_PREFERENCE = ["vi-VN-HoaiMyNeural", "vi-VN-NamMinhNeural"]
RATE = "-8%"


# ------------------------------------------------------------------ probing
def which(cmd: str) -> str | None:
    import shutil
    return shutil.which(cmd)


def _run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def ffprobe_duration(path: Path) -> float:
    out = _run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "default=nw=1:nk=1", str(path)])
    try:
        return float(out.stdout.strip())
    except ValueError:
        return 0.0


# ------------------------------------------------------------------ backends
def synth_edge(text: str, out: Path, voice: str = VOICE_PREFERENCE[0], rate: str = RATE) -> bool:
    out = Path(out)
    try:
        import edge_tts
    except ImportError:
        return False

    async def go():
        c = edge_tts.Communicate(text, voice, rate=rate)
        await c.save(str(out))

    try:
        asyncio.run(go())
        return out.exists() and out.stat().st_size > 1024 and ffprobe_duration(out) > 0.4
    except Exception as exc:  # pragma: no cover - network dependent
        print(f"    edge-tts failed ({type(exc).__name__}: {exc})")
        out.unlink(missing_ok=True)
        return False


def synth_gtts(text: str, out: Path) -> bool:
    out = Path(out)
    try:
        from gtts import gTTS
    except ImportError:
        return False
    try:
        gTTS(text, lang="vi", slow=False).save(str(out))
        return out.exists() and ffprobe_duration(out) > 0.4
    except Exception as exc:  # pragma: no cover - network dependent
        print(f"    gTTS failed ({type(exc).__name__}: {exc})")
        out.unlink(missing_ok=True)
        return False


# ------------------------------------------------------------------ ambience
def write_wav_ambience(path: Path, seconds: float, seed: str, sr: int = 22050):
    """Deterministic warm drone (D3/A3/F4 partials) with slow breathing."""
    h = int(hashlib.sha256(seed.encode()).hexdigest()[:8], 16)
    base = 146.83 * (1 + ((h % 7) - 3) * 0.004)
    partials = [(1.0, 0.30), (1.5, 0.16), (2.0, 0.10), (2.5, 0.05), (3.0, 0.03)]
    n = int(seconds * sr)
    frames = bytearray()
    phase = [0.0] * len(partials)
    for i in range(n):
        t = i / sr
        breath = 0.55 + 0.45 * math.sin(2 * math.pi * 0.045 * t + (h % 31))
        swell = min(1.0, t / 1.6) * min(1.0, max(0.0, (seconds - t) / 1.8))
        s = 0.0
        for k, (mult, amp) in enumerate(partials):
            f = base * mult * (1 + 0.0016 * math.sin(2 * math.pi * 0.07 * t + k))
            phase[k] += 2 * math.pi * f / sr
            s += amp * math.sin(phase[k])
        # gentle filtered noise for air
        noise = ((h >> (i % 16)) & 0xFF) / 255.0 - 0.5
        s = s * breath + noise * 0.012
        v = int(max(-1, min(1, s * 0.5 * swell)) * 32767)
        frames += struct.pack("<h", v)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(bytes(frames))


# ------------------------------------------------------------------ public
class Narrator:
    """One object per build. The chosen backend is exported to the environment
    so worker subprocesses (and a rebuilt Narrator) never re-probe the network."""

    def __init__(self, voice: str = VOICE_PREFERENCE[0], rate: str = RATE,
                 fallback_ambience: bool = True):
        self.voice = voice
        self.rate = rate
        self.mode = os.environ.get("FILM_TTS_MODE", "pending")
        self.fallback_ambience = fallback_ambience
        self.fast_fail = True

    def probe(self, fast_fail: bool = True) -> str:
        """Decide once which backend works, and cache the decision.

        With `fast_fail`, a backend that cannot even be reached once is never
        retried (network egress in CI runners is usually all-or-nothing), which
        keeps a 100-scene plan from spending minutes on dead sockets.
        """
        tmp = Path("/tmp/_tts_probe.mp3")
        if synth_edge("Xin chào các em học sinh lớp mười.", tmp, self.voice, self.rate):
            self.mode = "edge"
        elif synth_gtts("Xin chào các em học sinh lớp mười.", tmp):
            self.mode = "gtts"
        else:
            self.mode = "ambience"
        tmp.unlink(missing_ok=True)
        self.fast_fail = fast_fail
        os.environ["FILM_TTS_MODE"] = self.mode
        return self.mode

    def speak(self, text: str, out: Path, min_seconds: float = 2.0) -> tuple[float, str]:
        """Synthesise `text` to `out`; return (duration, engine_used)."""
        out = Path(out)
        if self.mode == "pending":
            self.probe()
        if self.mode == "edge":
            if synth_edge(text, out, self.voice, self.rate):
                return ffprobe_duration(out), "edge"
            if self.fast_fail:
                # the probe succeeded; this is a per-utterance failure, so try
                # the secondary voice once before degrading
                for v in VOICE_PREFERENCE[1:]:
                    if synth_edge(text, out, v, self.rate):
                        self.voice = v
                        return ffprobe_duration(out), "edge"
                self.mode = "gtts" if synth_gtts("Xin chào.", Path("/tmp/_g.mp3")) else "ambience"
            os.environ["FILM_TTS_MODE"] = self.mode
            else:
                for v in VOICE_PREFERENCE[1:]:
                    if synth_edge(text, out, v, self.rate):
                        self.voice = v
                        return ffprobe_duration(out), "edge"
                if synth_edge(text, out, VOICE_PREFERENCE[0], "-18%"):
                    return ffprobe_duration(out), "edge"
                self.mode = "gtts" if synth_gtts("Xin chào.", Path("/tmp/_g.mp3")) else "ambience"
            os.environ["FILM_TTS_MODE"] = self.mode
        if self.mode == "gtts":
            if synth_gtts(text, out):
                return ffprobe_duration(out), "gtts"
            self.mode = "ambience"
            os.environ["FILM_TTS_MODE"] = self.mode
        # ambience fallback: length scaled by syllable count so the film still
        # breathes at a readable pace for silent reading
        seconds = max(min_seconds, len(text) / 13.5)
        wav = out.with_suffix(".wav")
        write_wav_ambience(wav, seconds, text[:64])
        if which("ffmpeg"):
            _run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(wav),
                  "-c:a", "libmp3lame", "-b:a", "96k", str(out)])
            wav.unlink(missing_ok=True)
        else:
            os.replace(wav, out)
        return seconds, "ambience"

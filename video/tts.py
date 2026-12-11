# -*- coding: utf-8 -*-
"""tts.py — Vietnamese narration synthesis.

Primary: edge-tts (vi-VN neural voices) — Language Rule from open-design
captions.md: NEVER use `.en` models for non-English audio.
Fallback: espeak-ng (`-v vi`) — offline, deterministic.
Last resort: tone engine (silence + soft blip) for smoke tests without
audio engines — durations from the estimator only.
"""
import asyncio
import math
import os
import shutil
import subprocess
import wave

CHARS_PER_SEC = 12.9  # vi narration at rate -10%, rough estimate for tone/plan

VOICE = os.environ.get("VN_VOICE", "vi-VN-NamMinhNeural")
RATE = os.environ.get("VN_RATE", "-12%")


def estimate_seconds(text):
    t = (text or "").strip()
    if not t:
        return 0.6
    return max(1.2, len(t) / CHARS_PER_SEC)


def measure_seconds(path):
    ext = os.path.splitext(path)[1].lower()
    if ext == ".wav":
        try:
            with wave.open(path, "rb") as w:
                return w.getnframes() / float(w.getframerate())
        except Exception:
            pass
    try:
        import ffutil
        return ffutil.duration(path)
    except Exception:
        return estimate_seconds("")


def _edge_sync(text, out_path, voice, rate):
    import edge_tts

    async def run():
        for attempt in range(4):
            try:
                com = edge_tts.Communicate(text, voice, rate=rate)
                await com.save(out_path)
                if os.path.getsize(out_path) > 1000:
                    return
            except Exception as e:
                if attempt == 3:
                    raise
                await asyncio.sleep(2.0 * (attempt + 1))
        raise RuntimeError("edge-tts produced empty audio")

    asyncio.run(run())


def _espeak(text, out_path):
    wav = out_path if out_path.lower().endswith(".wav") else out_path + ".espeak.wav"
    cmd = ["espeak-ng", "-v", "vi", "-s", "148", "-p", "42", "-a", "185",
           "-g", "6", "-w", wav, text]
    subprocess.run(cmd, check=True, capture_output=True)
    if wav != out_path:
        import ffutil
        subprocess.run([ffutil.ffmpeg_exe(), "-y", "-v", "error", "-i", wav, "-ar", "44100",
                        "-ac", "1", out_path], check=True)
        os.remove(wav)


def _tone(text, out_path, fps_hint=25):
    dur = estimate_seconds(text)
    n = int(44100 * dur)
    with wave.open(out_path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(44100)
        frames = bytearray()
        # near-silence with two soft blips so the track is audible-but-quiet
        for i in range(n):
            v = 0
            if 0.3 * 44100 < i < 0.34 * 44100 or (dur > 3 and dur * 0.72 * 44100 < i < dur * 0.72 * 44100 + 0.04 * 44100):
                v = int(2400 * math.sin(2 * math.pi * 520 * i / 44100))
            frames += int(v).to_bytes(2, "little", signed=True)
        w.writeframes(bytes(frames))


def synthesize(text, out_path, engine="auto"):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    engines = {
        "edge": lambda: _edge_sync(text, out_path, VOICE, RATE),
        "espeak": lambda: _espeak(text, out_path),
        "tone": lambda: _tone(text, out_path),
    }
    if engine == "auto":
        order = []
        if shutil.which("espeak-ng"):
            order.append("edge")
            order.append("espeak")
        else:
            order.append("edge")
        order.append("tone")
    else:
        order = [engine]
    last = None
    for eng in order:
        try:
            if eng == "edge":
                try:
                    import edge_tts  # noqa
                except ImportError:
                    continue
            if eng == "espeak" and not shutil.which("espeak-ng"):
                continue
            engines[eng]()
            dur = measure_seconds(out_path)
            if dur and dur > 0.4:
                return eng, dur
        except Exception as e:
            last = e
            print(f"[tts] engine {eng} failed: {e}")
    if last:
        raise last
    raise RuntimeError("no TTS engine available")

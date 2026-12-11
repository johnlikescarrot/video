"""Narration synthesis with a three-tier fallback chain.

1. edge-tts  — Microsoft Edge neural voices (vi-VN-HoaiMyNeural). Best quality,
   free, no API key, works from GitHub-hosted runners.
2. gTTS      — Google Translate voice. Lower quality but a reliable backup.
3. espeak-ng — offline robotic voice. Absolute last resort so a build never dies
   silently without a video.

Everything is cached by (text fingerprint, voice, rate) so re-runs only pay for
what changed — a 2 hour script is ~30k characters and we do not want to
re-synthesise it on every push.
"""
from __future__ import annotations

import asyncio
import hashlib
import json
import os
import shutil
import subprocess
from dataclasses import dataclass

VOICE = os.environ.get("VIDEO_VOICE", "vi-VN-HoaiMyNeural")
VOICE_FALLBACKS = ["vi-VN-NamMinhNeural", "vi-VN-HoaiMyNeural"]
RATE = os.environ.get("VIDEO_RATE", "-10%")
CONCURRENCY = int(os.environ.get("VIDEO_TTS_CONCURRENCY", "6"))
ESTIMATED_CPS = float(os.environ.get("VIDEO_ESTIMATED_CPS", "5.0"))


@dataclass
class Clip:
    index: int
    path: str
    duration: float
    provider: str


def _hash(text: str) -> str:
    return hashlib.sha1(f"{VOICE}|{RATE}|{text}".encode("utf-8")).hexdigest()[:16]


def probe_duration(path: str) -> float:
    ffprobe = shutil.which("ffprobe")
    if ffprobe:
        out = subprocess.run(
            [ffprobe, "-v", "error", "-show_entries", "format=duration",
             "-of", "default=noprint_wrappers=1:nokey=1", path],
            capture_output=True, text=True,
        )
        try:
            return float(out.stdout.strip())
        except ValueError:
            pass
    ffmpeg = shutil.which("ffmpeg") or _imageio_ffmpeg()
    out = subprocess.run([ffmpeg, "-i", path], capture_output=True, text=True)
    for line in out.stderr.splitlines():
        if "Duration:" in line:
            stamp = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = stamp.split(":")
            return int(h) * 3600 + int(m) * 60 + float(s)
    raise RuntimeError(f"Cannot read duration of {path}")


def _imageio_ffmpeg():
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:  # pragma: no cover
        return None


# ------------------------------------------------------------------ edge ----

async def _edge_one(text: str, out_path: str, sem: asyncio.Semaphore) -> None:
    import edge_tts

    async with sem:
        last = None
        for voice in VOICE_FALLBACKS:
            for attempt in range(4):
                try:
                    com = edge_tts.Communicate(text, voice, rate=RATE)
                    await com.save(out_path)
                    if os.path.getsize(out_path) > 800:
                        return
                    last = RuntimeError("empty audio")
                except Exception as exc:  # noqa: BLE001
                    last = exc
                    await asyncio.sleep(1.5 * (attempt + 1))
        raise RuntimeError(f"edge-tts failed: {last}")


async def synth_edge(items: list[tuple[str, str]]) -> None:
    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = [_edge_one(text, path, sem) for text, path in items]
    results = await asyncio.gather(*tasks, return_exceptions=True)
    errors = [r for r in results if isinstance(r, Exception)]
    if errors:
        raise RuntimeError(f"{len(errors)} edge-tts clips failed; first: {errors[0]}")


# ------------------------------------------------------------------- gTTS ---

def synth_gtts(items: list[tuple[str, str]]) -> None:
    from gtts import gTTS

    for text, path in items:
        gTTS(text=text, lang="vi", slow=False).save(path)


# --------------------------------------------------------------- espeak -----

def synth_espeak(items: list[tuple[str, str]]) -> None:
    exe = shutil.which("espeak-ng") or shutil.which("espeak")
    if not exe:
        raise RuntimeError("espeak-ng not installed")
    for text, path in items:
        wav = path + ".wav"
        subprocess.run([exe, "-v", "vi", "-s", "140", "-w", wav, text], check=True)
        ffmpeg = shutil.which("ffmpeg") or _imageio_ffmpeg()
        subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", wav, "-c:a", "libmp3lame",
                        "-q:a", "4", path], check=True)
        os.remove(wav)


# ------------------------------------------------------------------ main ----

def synthesise(slides, workdir: str, *, silent: bool = False, log=print) -> dict:
    audio_dir = os.path.join(workdir, "audio")
    os.makedirs(audio_dir, exist_ok=True)
    index_path = os.path.join(workdir, "audio_index_silent.json" if silent else "audio_index.json")
    cache = {}
    if os.path.exists(index_path):
        with open(index_path, encoding="utf-8") as fh:
            cache = json.load(fh)

    items, clips, missing = [], [], []
    for i, slide in enumerate(slides):
        key = f"{i:04d}_{_hash(slide.narration)}"
        path = os.path.join(audio_dir, key + ".mp3")
        cached = cache.get(key)
        if cached and os.path.exists(path):
            clips.append({"index": i, "path": path, "duration": cached["duration"],
                          "provider": cached.get("provider", "cache")})
            continue
        items.append((slide.narration, path, i, key))
        clips.append({"index": i, "path": path, "duration": None, "provider": None})

    if silent:
        log(f"[speech] silent mode: synthesising {len(items)} placeholder clips")
        ffmpeg = shutil.which("ffmpeg") or _imageio_ffmpeg()
        for text, path, i, key in items:
            dur = max(4.0, len(text) / ESTIMATED_CPS)
            subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-f", "lavfi",
                            "-i", f"anullsrc=r=24000:cl=mono", "-t", f"{dur:.2f}",
                            "-c:a", "libmp3lame", "-q:a", "6", path], check=True)
            clip = next(c for c in clips if c["index"] == i)
            clip["duration"], clip["provider"] = dur, "silent"
            cache[key] = {"duration": dur, "provider": "silent"}
    elif items:
        log(f"[speech] synthesising {len(items)} clips with {VOICE} (rate {RATE})")
        pairs = [(text, path) for text, path, _, _ in items]
        provider = "edge-tts"
        try:
            asyncio.run(synth_edge(pairs))
        except Exception as exc:  # noqa: BLE001
            log(f"[speech] edge-tts unavailable ({exc}); falling back to gTTS")
            provider = "gtts"
            try:
                synth_gtts(pairs)
            except Exception as exc2:  # noqa: BLE001
                log(f"[speech] gTTS failed ({exc2}); falling back to espeak-ng")
                provider = "espeak"
                synth_espeak(pairs)
        for text, path, i, key in items:
            clip = next(c for c in clips if c["index"] == i)
            clip["duration"], clip["provider"] = probe_duration(path), provider
            cache[key] = {"duration": clip["duration"], "provider": provider}

    total = 0.0
    for clip in clips:
        if clip["duration"] is None:
            clip["duration"] = probe_duration(clip["path"])
        total += clip["duration"]

    with open(index_path, "w", encoding="utf-8") as fh:
        json.dump(cache, fh, ensure_ascii=False, indent=2)

    log(f"[speech] narration total: {total/60:.1f} min across {len(clips)} clips")
    return {"clips": clips, "total": total,
            "provider": clips[0]["provider"] if clips else "none"}

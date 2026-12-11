"""Narration synthesis with edge-tts + duration probing with mutagen."""
import asyncio
import os
import subprocess
import sys

import edge_tts
from mutagen.mp3 import MP3

VOICE_MALE = "vi-VN-NamMinhNeural"
VOICE_FEMALE = "vi-VN-HoaiMyNeural"


async def _synth(text, voice, rate, out):
    comm = edge_tts.Communicate(text, voice, rate=rate)
    await comm.save(out)


def synth(text, out_path, voice=VOICE_FEMALE, rate="-4%", retries=4):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    if os.path.exists(out_path) and os.path.getsize(out_path) > 2000:
        return duration(out_path)
    for attempt in range(retries):
        try:
            asyncio.run(_synth(text, voice, rate, out_path))
            if os.path.getsize(out_path) > 2000:
                return duration(out_path)
        except Exception as exc:  # network hiccup -> retry
            print(f"tts retry {attempt+1}: {exc}", file=sys.stderr)
            asyncio.run(asyncio.sleep(1.5 * (attempt + 1)))
    raise RuntimeError(f"TTS failed for {out_path}")


def duration(path):
    try:
        return MP3(path).info.length
    except Exception:
        return probe(path)


def silence(seconds, out_path):
    """Create a silent MP3 of the given duration (for timed practice scenes)."""
    from .ffmpeg_util import ff
    subprocess.run([ff(), "-y", "-f", "lavfi", "-i",
                    f"anullsrc=r=48000:cl=stereo", "-t", f"{seconds:.3f}",
                    "-c:a", "libmp3lame", "-b:a", "64k", out_path],
                   capture_output=True, text=True, check=True)
    return seconds


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=nw=1:nk=1", path],
        capture_output=True, text=True)
    return float(out.stdout.strip() or 0.0)

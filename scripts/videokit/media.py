"""ffmpeg helpers: probe, normalise, concat, and mux."""
from __future__ import annotations

import json
import shutil
import subprocess

FFMPEG = shutil.which("ffmpeg") or "ffmpeg"
FFPROBE = shutil.which("ffprobe") or "ffprobe"


def run(args: list[str], **kw) -> subprocess.CompletedProcess:
    return subprocess.run(args, check=True, capture_output=True, text=True, **kw)


def probe_duration(path: str) -> float:
    out = run([FFPROBE, "-v", "error", "-show_entries", "format=duration",
               "-of", "json", path]).stdout
    return float(json.loads(out)["format"]["duration"])


def probe_streams(path: str) -> dict:
    return json.loads(run([FFPROBE, "-v", "error", "-show_streams",
                           "-of", "json", path]).stdout)


def to_wav(src: str, dst: str, sample_rate: int = 48000) -> float:
    """Decode/normalise any TTS clip to a mono 48 kHz PCM WAV; return duration."""
    run([FFMPEG, "-v", "error", "-y", "-i", src,
         "-ac", "1", "-ar", str(sample_rate),
         "-af", "loudnorm=I=-17:TP=-2.5:LRA=11,aresample=48000",
         "-c:a", "pcm_s16le", dst])
    return probe_duration(dst)


def silence(dst: str, seconds: float, sample_rate: int = 48000) -> None:
    run([FFMPEG, "-v", "error", "-y", "-f", "lavfi",
         "-i", f"anullsrc=r={sample_rate}:cl=mono",
         "-t", f"{seconds:.3f}", "-c:a", "pcm_s16le", dst])


def concat_wavs(parts: list[str], dst: str, list_path: str) -> float:
    with open(list_path, "w", encoding="utf-8") as fh:
        for p in parts:
            fh.write(f"file '{p}'\n")
    run([FFMPEG, "-v", "error", "-y", "-f", "concat", "-safe", "0",
         "-i", list_path, "-c:a", "pcm_s16le", dst])
    return probe_duration(dst)


def still_video(image: str, audio: str, dst: str, seconds: float,
                fps: int = 30, crf: int = 21, preset: str = "medium") -> None:
    """One slide: a still image held for exactly the audio's length."""
    run([FFMPEG, "-v", "error", "-y",
         "-loop", "1", "-framerate", str(fps), "-i", image,
         "-i", audio,
         "-t", f"{seconds:.3f}",
         "-vf", "scale=1920:1080:flags=lanczos,format=yuv420p",
         "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
         "-profile:v", "high", "-level", "4.1",
         "-g", str(fps * 4), "-keyint_min", str(fps * 4), "-sc_threshold", "0",
         "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2",
         "-movflags", "+faststart", "-shortest", dst])


def concat_segments(list_path: str, dst: str, threads: int = 2) -> None:
    """Stream-copy concat of identically-encoded segments, then re-encode audio.

    Video is copied (bit-identical); audio is decoded and re-encoded once so
    AAC framing discontinuities between segments cannot drift the mix.
    """
    run([FFMPEG, "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list_path,
         "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2",
         "-movflags", "+faststart", dst])

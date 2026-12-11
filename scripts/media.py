#!/usr/bin/env python3
"""ffmpeg helpers shared by the narration and render stages."""
from __future__ import annotations

import shutil
import subprocess
from pathlib import Path


def ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception as exc:  # pragma: no cover
        raise SystemExit(f"ffmpeg not found: {exc}")


def ffprobe() -> str | None:
    exe = shutil.which("ffprobe")
    if exe:
        return exe
    guess = Path(ffmpeg()).with_name("ffprobe")
    return str(guess) if guess.exists() else None


def seconds(path: Path) -> float:
    """Duration of any audio/video file, with ffmpeg-only fallback.

    Runners do not always ship ffprobe; decoding to null and reading
    `out_time_us` is slower but always available wherever ffmpeg is.
    """
    probe = ffprobe()
    if probe:
        proc = subprocess.run([probe, "-v", "error", "-show_entries", "format=duration",
                               "-of", "default=nw=1:nk=1", str(path)], capture_output=True, text=True)
        try:
            value = float(proc.stdout.strip())
            if value > 0:
                return round(value, 3)
        except ValueError:
            pass
    decode = subprocess.run([ffmpeg(), "-hide_banner", "-i", str(path), "-f", "null", "-",
                             "-progress", "pipe:1"], capture_output=True, text=True)
    best = 0.0
    for line in decode.stdout.splitlines():
        if line.startswith("out_time_us="):
            raw = line.split("=", 1)[1]
            if raw.isdigit():
                best = int(raw) / 1_000_000
    return round(best, 3)


def run(cmd: list, quiet: bool = True) -> None:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode:
        raise RuntimeError("command failed: " + " ".join(map(str, cmd)) + "\n" + proc.stderr[-4000:])

"""Duration probe without a system ffprobe.

GitHub Actions runners have ffprobe; the local dev sandbox does not, so fall
back to `ffmpeg -i` stderr parsing. Both paths return float seconds.
"""
import json
import os
import re
import shutil
import subprocess

_PATTERNS = [
    re.compile(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)"),
    re.compile(r"time=(\d+):(\d+):(\d+\.\d+)"),
]


def duration(path: str) -> float:
    if shutil.which("ffprobe"):
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                              "format=duration", "-of", "json", path],
                             capture_output=True, text=True)
        try:
            return float(json.loads(out.stdout)["format"]["duration"])
        except Exception:
            pass
    # mp3 fast path
    if path.lower().endswith(".mp3"):
        try:
            from mutagen.mp3 import MP3
            return float(MP3(path).info.length)
        except Exception:
            pass
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", path],
                         capture_output=True, text=True).stderr
    for pat in _PATTERNS:
        m = pat.search(err)
        if m:
            h, mnt, s = m.groups()
            return int(h) * 3600 + int(mnt) * 60 + float(s)
    raise RuntimeError(f"cannot probe duration of {path}")

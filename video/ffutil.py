# -*- coding: utf-8 -*-
"""ffutil.py — resolve ffmpeg/ffprobe (PATH or imageio-ffmpeg wheel), parse durations."""
import json
import os
import re
import shutil
import subprocess

_FFMPEG = None

def ffmpeg_exe():
    global _FFMPEG
    if _FFMPEG:
        return _FFMPEG
    p = shutil.which("ffmpeg")
    if p:
        _FFMPEG = p
        return p
    import imageio_ffmpeg
    _FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
    return _FFMPEG

def ffprobe_exe():
    return shutil.which("ffprobe")

def _parse_duration_stderr(text):
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", text)
    if not m:
        return None
    h, mi, s = int(m.group(1)), int(m.group(2)), float(m.group(3))
    return h * 3600 + mi * 60 + s

def duration(path):
    pr = ffprobe_exe()
    if pr:
        out = subprocess.run([pr, "-v", "quiet", "-show_entries", "format=duration",
                              "-of", "csv=p=0", path], capture_output=True, text=True)
        try:
            return float(out.stdout.strip())
        except ValueError:
            pass
    out = subprocess.run([ffmpeg_exe(), "-i", path], capture_output=True, text=True)
    d = _parse_duration_stderr(out.stderr)
    if d:
        return d
    raise RuntimeError(f"cannot measure duration of {path}")

def probe(path):
    """Return (duration_seconds, size_bytes)."""
    size = os.path.getsize(path)
    return duration(path), size

def write_concat_and_join(files, out_path, reencode=True, ar=44100, ac=1):
    listp = out_path + ".concat.txt"
    with open(listp, "w") as fh:
        for f in files:
            fh.write(f"file '{os.path.abspath(f)}'\n")
    cmd = [ffmpeg_exe(), "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", listp]
    if reencode:
        cmd += ["-ar", str(ar), "-ac", str(ac)]
    else:
        cmd += ["-c", "copy"]
    cmd += ["-movflags", "+faststart", out_path]
    subprocess.run(cmd, check=True)
    return out_path

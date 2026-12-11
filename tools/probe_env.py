#!/usr/bin/env python3
"""Environment probe: Vietnamese TTS (edge-tts) + x264 encode throughput.

Run inside GitHub Actions to learn, before committing to a 100+ minute
render, (a) which Vietnamese neural voices actually exist, (b) how fast
TTS generation is, and (c) how fast libx264 can encode on the runner.
"""
from __future__ import annotations

import asyncio
import os
import shutil
import subprocess
import sys
import time

TEXT = (
    "Xin chào các em học sinh lớp mười. Đây là bản thử nghiệm giọng đọc "
    "tiếng Việt cho video ôn tập Ngữ văn, bài thơ Mùa xuân nho nhỏ của "
    "nhà thơ Thanh Hải, một tác phẩm trữ tình hiện đại giàu hình ảnh."
)


async def probe_tts(outdir: str) -> None:
    import edge_tts

    voices = await edge_tts.list_voices()
    vi = sorted(v["ShortName"] for v in voices if v["Locale"].startswith("vi-"))
    print("Vietnamese voices:", vi)
    if not vi:
        print("!! no Vietnamese voice available")
        return
    for name in vi[:3]:
        t0 = time.time()
        comm = edge_tts.Communicate(TEXT, name, rate="-10%")
        path = os.path.join(outdir, f"tts_{name}.mp3")
        await comm.save(path)
        dur = probe_duration(path)
        print(f"{name}: {os.path.getsize(path)} bytes, {dur:.2f}s audio, "
              f"generated in {time.time() - t0:.2f}s")


def probe_duration(path: str) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=nw=1:nk=1", path],
        capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


def probe_encode(outdir: str) -> None:
    """Encode 60 s of 1080p from a still image and report the speed."""
    img = os.path.join(outdir, "still.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi",
                    "-i", "color=c=0xFAF7F2:s=1920x1080:d=1",
                    "-frames:v", "1", img], check=True)
    out = os.path.join(outdir, "enc.mp4")
    t0 = time.time()
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", img,
         "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
         "-t", "60", "-r", "30",
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "23",
         "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
         "-shortest", out], check=True)
    dt = time.time() - t0
    print(f"x264 veryfast 1080p30: {dt:.2f}s for 60s -> {60 / dt:.1f}x realtime")
    print(f"encoder size: {os.path.getsize(out) / 1e6:.2f} MB/min")


if __name__ == "__main__":
    os.makedirs("probe-out", exist_ok=True)
    print("cores:", os.cpu_count(), "ffmpeg:", shutil.which("ffmpeg"))
    probe_encode("probe-out")
    asyncio.run(probe_tts("probe-out"))
    print("PROBE OK")

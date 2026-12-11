#!/usr/bin/env python3
"""
Assemble per-section videos (slides + narration) with ffmpeg, then concat
them into a single final video.

For each section:
  - Slides are shown sequentially; total slide time matches the audio length.
  - Audio is the section MP3.
Output: output/segments/<stem>.mp4, then output/final_video.mp4
"""
import glob
import os
import subprocess
import sys

BASE = os.path.join(os.path.dirname(__file__), "..")
AUDIO_DIR = os.path.join(BASE, "output", "audio")
SLIDES_DIR = os.path.join(BASE, "output", "slides")
SEG_DIR = os.path.join(BASE, "output", "segments")
FINAL = os.path.join(BASE, "output", "final_video.mp4")
FPS = 30


def run(cmd):
    print("+", " ".join(cmd))
    subprocess.run(cmd, check=True)


def audio_duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", path],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


def build_segment(stem):
    audio = os.path.join(AUDIO_DIR, f"{stem}.mp3")
    slides = sorted(glob.glob(os.path.join(SLIDES_DIR, stem, "*.png")))
    if not slides:
        raise FileNotFoundError(f"No slides for {stem}")
    dur = audio_duration(audio)
    per = dur / len(slides)
    out = os.path.join(SEG_DIR, f"{stem}.mp4")

    # Build a concat list file for images with per-image durations.
    list_path = os.path.join(SEG_DIR, f"{stem}.txt")
    with open(list_path, "w", encoding="utf-8") as fh:
        for s in slides:
            fh.write(f"file '{s}'\n")
            fh.write(f"duration {per}\n")
        # Repeat last frame to cover rounding.
        fh.write(f"file '{slides[-1]}'\n")

    run([
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", list_path,
        "-i", audio,
        "-vf", f"fps={FPS},format=yuv420p",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20",
        "-c:a", "aac", "-b:a", "160k",
        "-shortest", "-movflags", "+faststart",
        out,
    ])
    print(f"[segment] {stem}: {dur:.1f}s -> {out}")
    return out


def main():
    os.makedirs(SEG_DIR, exist_ok=True)
    audios = sorted(glob.glob(os.path.join(AUDIO_DIR, "*.mp3")))
    stems = [os.path.splitext(os.path.basename(a))[0] for a in audios]
    print(f"Building {len(stems)} segments")
    segments = [build_segment(s) for s in stems]

    # Concat all segments.
    list_path = os.path.join(SEG_DIR, "concat.txt")
    with open(list_path, "w", encoding="utf-8") as fh:
        for seg in segments:
            fh.write(f"file '{seg}'\n")
    run([
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", list_path,
        "-c", "copy", "-movflags", "+faststart",
        FINAL,
    ])
    total = audio_duration(FINAL)
    print(f"FINAL VIDEO: {FINAL}")
    print(f"TOTAL DURATION: {total:.1f}s = {total/60:.1f} minutes")


if __name__ == "__main__":
    main()

"""Compose one slide segment: still + slide art -> mp4 with narration baked in.

Encoding is done with 1fps still inputs + filter timing, then libx264 at a
long GOP so a 3-hour film stays small and renders fast.
"""
import os
import subprocess
import sys

from renderer import slides
from renderer.tokens import FPS, W, H
from .ffmpeg_util import ff


def render_still(scene, progress, poster_dir, chapter_meta):
    meta = dict(scene)
    meta["progress"] = progress
    meta["chapter_title"] = chapter_meta
    img = slides.render(meta, None, progress)
    path = os.path.join(poster_dir, scene["id"] + ".png")
    img.save(path, optimize=False)
    return path


def make_segment(scene, still_path, out_path, crf=28, preset="ultrafast"):
    dur = scene["duration"]
    fade_out_start = max(0.0, dur - 0.55)
    vf = (
        f"[0:v]scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS},"
        f"fade=t=in:st=0:d=0.42,fade=t=out:st={fade_out_start:.3f}:d=0.55,"
        f"format=yuv420p[v]"
    )
    args = [
        "-y", "-loop", "1", "-framerate", "1", "-t", f"{dur:.3f}", "-i", still_path,
        "-i", scene["audio"],
        "-filter_complex", vf,
        "-map", "[v]", "-map", "1:a",
        "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
        "-tune", "stillimage", "-pix_fmt", "yuv420p",
        "-g", "120", "-keyint_min", "24", "-sc_threshold", "0",
        "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
        "-af", f"adelay={int(scene['start_pad']*1000)}|{int(scene['start_pad']*1000)},"
               f"apad,atrim=0:{dur:.3f}",
        "-t", f"{dur:.3f}",
        "-movflags", "+faststart",
        out_path,
    ]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"segment {scene['id']} failed:\n{proc.stderr[-2500:]}")
    return out_path


def concat_segments(segments, out_path, workdir):
    list_path = os.path.join(workdir, "concat.txt")
    with open(list_path, "w", encoding="utf-8") as fh:
        for seg in segments:
            fh.write(f"file '{seg}'\n")
    args = ["-y", "-f", "concat", "-safe", "0", "-i", list_path,
            "-c", "copy", "-movflags", "+faststart", out_path]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError("concat failed:\n" + proc.stderr[-2500:])
    return out_path

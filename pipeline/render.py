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


COUNT_FONT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                           "assets", "fonts", "be-vietnam-pro-700.ttf")
_GOLD = "0xC9A227"


def _practice_still(scene, still_root):
    meta = dict(scene)
    meta["no_digits"] = True          # digits are drawn by ffmpeg each second
    meta["elapsed"] = 0
    from renderer import slides as _slides
    img = _slides.render(meta, None, scene.get("progress", 0.5))
    path = os.path.join(still_root, scene["id"] + "_hold.png")
    img.save(path)
    return path


def render_hold_segment(scene, still_root, out_path, crf=28, preset="ultrafast"):
    """Spoken instruction, then a live per-second countdown drawn by ffmpeg."""
    hold = float(scene["hold"])
    intro = float(scene["audio_dur"]) + 0.9
    total = intro + hold + 0.6
    still = _practice_still(scene, still_root)
    remaining = f"max(0\,{hold}-(t-{intro}))"
    mins = f"floor(({remaining})/60)"
    secs = f"mod(floor({remaining})\,60)"
    txt = f"%{{eif\\:{mins}\\:d\\:2}}\\:%{{eif\\:{secs}\\:d\\:2}}"
    # ring centre must match renderer/slides.practice()
    cx, cy = 1920 - 250, 690
    vf = (
        f"[0:v]scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS},"
        f"drawtext=fontfile='{COUNT_FONT}':text='{txt}':fontcolor=0xF5EFE2:fontsize=46:"
        f"x={cx}-(text_w/2):y={cy}-34:enable='gte(t,{intro})',"
        f"drawbox=x={cx-110}:y={cy+90}:w='220*max(0\,min(1\,({hold}-(t-{intro}))/{hold}))':"
        f"h=6:color={_GOLD}@0.85:t=fill:enable='gte(t,{intro})',"
        f"fade=t=in:st=0:d=0.42,fade=t=out:st={max(0, total-0.55):.3f}:d=0.55,"
        f"format=yuv420p[v]"
    )
    af = (f"adelay={int(scene['start_pad']*1000)}|{int(scene['start_pad']*1000)},"
          f"apad,atrim=0:{total:.3f}")
    args = ["-y", "-loop", "1", "-framerate", "1", "-t", f"{total:.3f}", "-i", still,
            "-i", scene["audio"],
            "-filter_complex", vf,
            "-map", "[v]", "-map", "1:a",
            "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
            "-tune", "stillimage", "-pix_fmt", "yuv420p",
            "-g", "120", "-keyint_min", "24", "-sc_threshold", "0",
            "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
            "-af", af, "-t", f"{total:.3f}", "-movflags", "+faststart", out_path]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"hold segment {scene['id']} failed:\n{proc.stderr[-2500:]}")
    return out_path

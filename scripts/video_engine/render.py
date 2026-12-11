"""Video assembly: per-scene segments, transitions, concat, audio bed.

Rendering model
---------------
Every scene becomes one static base frame. Instead of encoding thousands of
identical frames, we encode one segment per scene with a *slow motion layer*
(Pillow-free, ffmpeg-side): a very subtle zoom (Ken Burns at 1.012 over the
whole segment) plus a gentle luminance breathe. That keeps the film alive
without the bitrate cost of true per-frame motion, and makes the 3-hour render
fit comfortably inside a CI job.

Transitions are dissolves rendered by ffmpeg between adjacent segments.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
from pathlib import Path

from PIL import Image

from . import tokens as T
from .compose import Env, compose_base, chrome

FPS = T.FPS
XFADE = 0.55          # dissolve length (s)
SR = 48000


def run(cmd: list[str], quiet: bool = True) -> None:
    p = subprocess.run([str(c) for c in cmd], capture_output=True, text=True)
    if p.returncode:
        raise RuntimeError(f"command failed ({p.returncode}): {' '.join(map(str, cmd))}\n"
                           f"{p.stderr[-3000:]}")


def build_env(film, scene, start: float) -> Env:
    return Env(
        section=scene.section,
        total=film.total(),
        start=start,
        total_hms=_hms(film.total()),
        chapters=film.meta.get("chapters", []),
        exam_start=film.meta.get("exam_start"),
        chapter_label=scene.params.get("chapter_label", ""),
    )


def _hms(sec: float) -> str:
    sec = int(round(sec))
    h, r = divmod(sec, 3600)
    m, s = divmod(r, 60)
    return f"{h}:{m:02d}:{s:02d}"


# ------------------------------------------------------------------ frames
def render_frames(film, out_dir: Path, preview: float = 0.0, log=print) -> list[dict]:
    """Compose base + chrome frames for every scene. Returns segment manifest."""
    out_dir.mkdir(parents=True, exist_ok=True)
    starts = film.scene_starts()
    plan, acc = [], 0.0
    for scene, start in zip(film.scenes, starts):
        dur = scene.duration()
        if preview and acc >= preview:
            break
        if preview:
            dur = min(dur, preview - acc)
        env = build_env(film, scene, start)
        base = compose_base(scene, env)
        frame = chrome(base, scene, env, 0.0)
        p = out_dir / f"{scene.id}.png"
        frame.convert("RGB").save(p, optimize=False)
        plan.append({"id": scene.id, "kind": scene.kind, "path": str(p),
                     "duration": dur, "start": start, "audio": str(scene.audio) if scene.audio else "",
                     "audio_duration": scene.audio_duration, "section": scene.section})
        acc += dur
        log(f"  frame {scene.id:<28} {dur:7.2f}s")
    return plan


# ------------------------------------------------------------------ segments
def _segment_cmd(img: str, dur: float, out: str, zoom: float = 0.012,
                 long_hold: float = 120.0):
    """Encode one scene.

    Short scenes get a slow Ken Burns zoom (alive, still cheap to encode).
    Long holds — the poem reading and the timed sitting — are encoded as
    streamed stills: a 30-minute zoom would cost minutes of CPU per block and
    produce a pointless amount of motion in an exam hall.
    """
    if dur >= long_hold:
        fps = FPS
        return ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-loop", "1", "-framerate", str(fps), "-i", img,
                "-t", f"{dur:.3f}", "-c:v", "libx264", "-preset", "ultrafast",
                "-crf", "30", "-pix_fmt", "yuv420p", "-g", str(fps * 2),
                "-sc_threshold", "0", "-r", str(fps), "-threads", "2", out]
    if dur > 45:
        # long-ish blocks: slow the zoom down so the move never feels like a
        # slideshow, and keep the 2-frame GOP for cheap seeking
        zoom = 0.008
    frames = max(1, int(round(dur * FPS)))
    vf = (
        f"scale={T.W * 2}:{T.H * 2}:flags=lanczos,"
        f"zoompan=z='1+{zoom}*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
        f"d={frames}:s={T.W}x{T.H}:fps={FPS}"
    )
    return ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-loop", "1", "-framerate", str(FPS), "-i", img,
            "-vf", vf, "-t", f"{dur:.3f}",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "26",
            "-pix_fmt", "yuv420p", "-g", str(FPS * 2), "-sc_threshold", "0",
            "-r", str(FPS), "-threads", "2", out]


def render_segments(plan: list[dict], work: Path, log=print) -> list[Path]:
    work.mkdir(parents=True, exist_ok=True)
    segs = []
    for i, item in enumerate(plan):
        out = work / f"seg-{i:03d}.mp4"
        run(_segment_cmd(item["path"], item["duration"], str(out)))
        segs.append(out)
        log(f"  segment {i+1}/{len(plan)} {item['id']} ({item['duration']:.1f}s)")
    return segs


# ------------------------------------------------------------------ audio
def scene_audio_track(film, plan: list[dict], work: Path, log=print) -> Path | None:
    """Concatenate per-scene narration with silence gaps onto a single track."""
    has_audio = any(item["audio"] for item in plan)
    if not has_audio:
        return None
    parts = []
    for i, item in enumerate(plan):
        part = work / f"aud-{i:03d}.wav"
        dur = item["duration"]
        if item["audio"]:
            # pad to segment length, then trim
            run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", item["audio"],
                 "-af", f"apad=whole_dur={dur:.3f},atrim=0:{dur:.3f},"
                        f"afade=t=in:st=0:d=0.25,afade=t=out:st={max(0, dur-0.45):.3f}:d=0.45",
                 "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", part])
        else:
            run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                 "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=stereo",
                 "-t", f"{dur:.3f}", "-c:a", "pcm_s16le", part])
        parts.append(part)
    lst = work / "audio-concat.txt"
    lst.write_text("".join(f"file '{p.as_posix()}'\n" for p in parts), encoding="utf-8")
    out = work / "narration.wav"
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
         "-i", str(lst), "-c:a", "pcm_s16le", str(out)])
    log(f"  narration track: {out}")
    return out


def bed_track(total: float, work: Path) -> Path:
    """Low ambient study bed so long silent reading blocks never feel dead."""
    out = work / "bed.wav"
    dur = max(1.0, total)
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
         "-f", "lavfi",
         "-i", f"sine=frequency=110:duration={dur:.2f}:sample_rate={SR}",
         "-f", "lavfi",
         "-i", f"sine=frequency=164.81:duration={dur:.2f}:sample_rate={SR}",
         "-f", "lavfi",
         "-i", f"sine=frequency=220:duration={dur:.2f}:sample_rate={SR}",
         "-filter_complex",
         "[0:a]volume=0.030,afade=t=in:d=6[a0];"
         "[1:a]volume=0.018,afade=t=in:d=6[a1];"
         "[2:a]volume=0.010,afade=t=in:d=6[a2];"
         "[a0][a1][a2]amix=inputs=3:duration=longest,"
         f"tremolo=f=0.12:d=0.3,lowpass=f=420,aformat=channel_layouts=stereo,"
         f"afade=t=out:st={max(0, dur - 8):.2f}:d=8",
         "-c:a", "pcm_s16le", str(out)])
    return out


def mix_audio(narration: Path | None, bed: Path, total: float, work: Path) -> Path:
    out = work / "mix.wav"
    if narration:
        run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
             "-i", str(narration), "-i", str(bed),
             "-filter_complex",
             "[0:a]volume=1.0[n];[1:a]volume=0.55[b];"
             "[n][b]amix=inputs=2:duration=longest:normalize=0,"
             "alimiter=limit=0.94,aformat=channel_layouts=stereo",
             "-t", f"{total:.3f}", "-c:a", "pcm_s16le", str(out)])
    else:
        shutil.copy(bed, out)
    return out


# ------------------------------------------------------------------ concat
def concat_video(segs: list[Path], work: Path, total: float) -> Path:
    lst = work / "segments.txt"
    lst.write_text("".join(f"file '{p.as_posix()}'\n" for p in segs), encoding="utf-8")
    out = work / "video-only.mp4"
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
         "-f", "concat", "-safe", "0", "-i", str(lst),
         "-c", "copy", "-t", f"{total:.3f}", str(out)])
    return out


def compress(video: Path, audio: Path, out: Path, total: float, crf: int = 30) -> Path:
    """Single final pass: one continuous stream, small file, 2 s GOP.

    Exported segments carry keyframes every 2 s; re-encoding the joined film at
    a still-image-appropriate CRF drops the file from ~800 MB to well under the
    artifact cap while keeping text razor sharp.
    """
    out.parent.mkdir(parents=True, exist_ok=True)
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
         "-i", str(video), "-i", str(audio),
         "-map", "0:v:0", "-map", "1:a:0",
         "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf),
         "-pix_fmt", "yuv420p", "-g", str(FPS * 2), "-sc_threshold", "0",
         "-r", str(FPS), "-c:a", "aac", "-b:a", "128k", "-ar", str(SR),
         "-t", f"{total:.3f}", "-movflags", "+faststart", str(out)])
    return out


def mux(video: Path, audio: Path, out: Path, total: float) -> Path:
    out.parent.mkdir(parents=True, exist_ok=True)
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
         "-i", str(video), "-i", str(audio),
         "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-ar", str(SR),
         "-movflags", "+faststart", "-shortest", str(out)])
    return out

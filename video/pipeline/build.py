"""Render slides + assemble the final MP4, chapters included.

Timeline model: one slide == one narration clip. The slide is held for the clip
duration plus a small breathing gap, so the cut always lands *after* a sentence
finishes. Audio is normalised to 24 kHz mono PCM and concatenated in Python
(deterministic, no drift), then encoded once with the video.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import wave

from design import (render_cover, render_divider, render_outro, render_pause,
                    render_slide, resolved_fonts)
from theme import FPS, HEIGHT, WIDTH

SAMPLE_RATE = 24000
GAP = {"default": 1.5, "verse": 2.4, "cover": 2.8, "divider": 2.6, "pause": 1.5}
MAX_EXTRA_HOLD = 6.0   # seconds a slide may be held beyond its narration


def _ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def run(cmd, quiet=True):
    if not quiet:
        print("+", " ".join(cmd))
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        tail = "\n".join((proc.stderr or "").splitlines()[-25:])
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{tail}")
    return proc


def pcm_of(path: str) -> bytes:
    proc = subprocess.run(
        [_ffmpeg(), "-v", "error", "-i", path, "-ar", str(SAMPLE_RATE), "-ac", "1",
         "-f", "s16le", "-"],
        capture_output=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Cannot decode {path}: {proc.stderr[-400:]!r}")
    return proc.stdout


def write_wav(path: str, data: bytes) -> None:
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(data)


def render_slides(slides, workdir: str, log=print) -> list[str]:
    out_dir = os.path.join(workdir, "slides")
    os.makedirs(out_dir, exist_ok=True)
    total = len(slides)
    paths = []
    section_num = {}
    counter = 0
    for i, slide in enumerate(slides):
        counter += 1
        path = os.path.join(out_dir, f"{i:04d}.png")
        label = slide.section_short or slide.section
        kind = slide.kind
        if kind == "cover":
            render_cover(slide.title, " ".join(slide.quote), slide.chips, path)
        elif kind == "divider":
            num = section_num.setdefault(slide.section, len(section_num) + 1)
            render_divider(f"{num:02d}", slide.title, slide.kicker, path)
        elif kind == "outro":
            render_outro(slide.title, slide.bullets, path)
        elif kind == "pause":
            render_pause(slide.title, slide.bullets, slide.pause,
                         slide.quote_meta or "Tự làm trước, rồi so với đáp án phía sau", path)
        else:
            render_slide(slide, path, section_label=label, index=counter,
                         total=total, counter=f"{counter:03d} / {total:03d}")
        paths.append(path)
        if i % 10 == 0 or i == total - 1:
            log(f"[slides] {i + 1}/{total} rendered")
    log(f"[slides] fonts: {resolved_fonts()}")
    return paths


def build(slides, clips, workdir: str, output_path: str, *, target_seconds: float = 0.0,
          log=print) -> dict:
    image_paths = render_slides(slides, workdir, log=log)

    # ---- timeline -----------------------------------------------------
    # Pacing: if the narration track lands short of the target runtime, hold each
    # slide a little longer instead of padding one place. Capped, so the film
    # still breathes like a lecture rather than a slideshow on a timer.
    def span_of(slide, clip_dur, extra=0.0):
        if slide.kind == "pause" and slide.pause > 0:
            return max(clip_dur + GAP["pause"], slide.pause)
        return clip_dur + GAP.get(slide.kind, GAP["default"]) + extra

    base = sum(span_of(s, c["duration"]) for s, c in zip(slides, clips))
    extra_hold = 0.0
    if target_seconds and base < target_seconds and slides:
        extra_hold = min(MAX_EXTRA_HOLD, (target_seconds - base) / len(slides))
        log(f"[pacing] base {base/60:.1f} min < target {target_seconds/60:.1f} min "
            f"-> +{extra_hold:.2f}s hold per slide")

    timeline, audio_chunks, cursor = [], [], 0.0
    for slide, clip, image in zip(slides, clips, image_paths):
        dur = clip["duration"]
        span = span_of(slide, dur, extra_hold)
        gap = span - dur
        timeline.append({
            "index": len(timeline),
            "title": slide.title,
            "section": slide.section,
            "section_short": slide.section_short,
            "start": round(cursor, 3),
            "end": round(cursor + span, 3),
            "duration": round(span, 3),
            "image": image,
            "provider": clip.get("provider"),
        })
        cursor += span
        audio_chunks.append((clip["path"], gap))

    # ---- audio --------------------------------------------------------
    log("[audio] concatenating narration (24 kHz mono PCM)")
    pcm = bytearray()
    silence_cache = {}
    for path, gap in audio_chunks:
        pcm += pcm_of(path)
        nbytes = int(gap * SAMPLE_RATE) * 2
        pcm += silence_cache.setdefault(nbytes, b"\x00" * nbytes)
    wav_path = os.path.join(workdir, "narration.wav")
    write_wav(wav_path, bytes(pcm))
    total = len(pcm) / 2 / SAMPLE_RATE
    log(f"[audio] narration track: {total/60:.1f} min")

    # ---- video --------------------------------------------------------
    # One short clip per slide, then a stream-copy concat. Encoding the whole
    # two hours in a single ffmpeg pass makes the filter graph buffer thousands
    # of 1080p frames at once (OOM on a GitHub runner); per-slide clips keep
    # memory flat and give us progress we can log.
    seg_dir = os.path.join(workdir, "segments")
    os.makedirs(seg_dir, exist_ok=True)
    concat_path = os.path.join(workdir, "segments.txt")
    fade_out_start = max(0.0, total - 3.0)

    log(f"[video] encoding {len(timeline)} clips")
    with open(concat_path, "w", encoding="utf-8") as fh:
        for i, entry in enumerate(timeline):
            seg = os.path.join(seg_dir, f"{i:04d}.mp4")
            vf = [f"fps={FPS}", "format=yuv420p"]
            if i == 0:
                vf.append("fade=t=in:st=0:d=1.4")
            if i == len(timeline) - 1:
                fade_st = max(0.0, fade_out_start - entry["start"])
                vf.append(f"fade=t=out:st={fade_st:.3f}:d=3.0")
            run([
                _ffmpeg(), "-y", "-hide_banner", "-loglevel", "error",
                "-loop", "1", "-framerate", str(FPS), "-i", entry["image"],
                "-t", f"{entry['duration']:.3f}",
                "-vf", ",".join(vf),
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
                "-tune", "stillimage", "-g", str(FPS * 10),
                "-pix_fmt", "yuv420p", "-an", "-r", str(FPS),
                seg,
            ])
            fh.write(f"file '{seg}'\n")
            if i % 10 == 0 or i == len(timeline) - 1:
                log(f"[video] {i + 1}/{len(timeline)} clips encoded")

    chapters_path = os.path.join(workdir, "chapters.ffmeta")
    write_chapters(timeline, chapters_path)

    video_only = os.path.join(workdir, "video_only.mp4")
    log("[video] concatenating clips (stream copy)")
    run([_ffmpeg(), "-y", "-hide_banner", "-loglevel", "error",
         "-f", "concat", "-safe", "0", "-i", concat_path,
         "-c", "copy", "-fflags", "+genpts", "-movflags", "+faststart",
         video_only])

    log("[video] muxing narration + chapter markers")
    run([_ffmpeg(), "-y", "-hide_banner", "-loglevel", "error",
         "-i", video_only, "-i", wav_path,
         "-f", "ffmetadata", "-i", chapters_path,
         "-map", "0:v", "-map", "1:a",
         "-af", f"afade=t=in:st=0:d=1.0,afade=t=out:st={fade_out_start:.2f}:d=3.0",
         "-c:v", "copy",
         "-c:a", "aac", "-b:a", "96k", "-ac", "1", "-ar", "44100",
         "-map_metadata", "2", "-map_chapters", "2",
         "-movflags", "+faststart", "-shortest",
         output_path])

    manifest = {
        "title": "Ngữ văn 10 — Ôn tập & giải đề kiểm tra cuối học kì I (2026–2027)",
        "width": WIDTH, "height": HEIGHT, "fps": FPS,
        "duration_seconds": round(total, 2),
        "duration_minutes": round(total / 60, 1),
        "chapters": chapters_of(timeline),
        "slides": timeline,
    }
    with open(os.path.join(workdir, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)
    with open(os.path.join(workdir, "chapters.txt"), "w", encoding="utf-8") as fh:
        for ch in manifest["chapters"]:
            fh.write(f"{stamp(ch['start'])}  {ch['title']}\n")
    log(f"[done] {output_path}  {manifest['duration_minutes']} min, "
        f"{os.path.getsize(output_path)/1e6:.1f} MB")
    return manifest


def chapters_of(timeline) -> list[dict]:
    out = []
    for entry in timeline:
        if out and out[-1]["title"] == entry["section"]:
            out[-1]["end"] = entry["end"]
            continue
        if not out or out[-1]["title"] != entry["section"]:
            out.append({"title": entry["section"], "start": entry["start"],
                        "end": entry["end"]})
    return out


def write_chapters(timeline, path: str) -> None:
    lines = [";FFMETADATA1"]
    for ch in chapters_of(timeline):
        lines += [
            "[CHAPTER]", "TIMEBASE=1/1000",
            f"START={int(ch['start'] * 1000)}", f"END={int(ch['end'] * 1000)}",
            f"title={ch['title']}",
        ]
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")


def stamp(seconds: float) -> str:
    seconds = int(seconds)
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{s:02d}" if h else f"{m:02d}:{s:02d}"

"""FFmpeg assembly helpers: per-slide segments, concatenation, captions."""

from __future__ import annotations

import json
import logging
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Mapping, Sequence

LOG = logging.getLogger("assemble")

FFMPEG = (
    "/usr/bin/ffmpeg"
    if Path("/usr/bin/ffmpeg").exists()
    else (shutil.which("ffmpeg") or "ffmpeg")
)

FPS = 24
CRF = 18
PRESET = "veryfast"


def _run(command: Sequence[str], *, quiet: bool = False) -> subprocess.CompletedProcess:
    if not quiet:
        LOG.debug("Running: %s", " ".join(str(part) for part in command))
    result = subprocess.run(
        [str(part) for part in command],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    if result.returncode != 0:
        raise RuntimeError(
            "Command failed (%s):\n%s\n%s" % (result.returncode, " ".join(map(str, command)), result.stderr[-3000:])
        )
    return result


def make_segment(
    slide_png: Path,
    output_mp4: Path,
    duration: float,
    *,
    index: int,
    total: int,
    audio_wav: Path | None = None,
    fps: int = FPS,
    crf: int = CRF,
    preset: str = PRESET,
    timed: bool = False,
) -> Path:
    """Encode one still image (and optional narration) into a video segment."""
    filters = ["format=yuv420p"]
    if timed:
        filters.append(
            f"drawbox=x=0:y=ih-6:w='iw*t/{duration:.3f}':h=6:color=0xF2B45C@0.85:t=fill"
        )
    if index == 1:
        filters.append("fade=t=in:st=0:d=0.7")
    if index == total:
        start = max(0.0, duration - 1.1)
        filters.append(f"fade=t=out:st={start:.3f}:d=1.1")
    vf = ",".join(filters)

    audio_filters = ["highpass=f=70"]
    if audio_wav is not None and duration > 0.25:
        audio_filters.append("afade=t=in:st=0:d=0.02")
        audio_filters.append(f"afade=t=out:st={max(0.0, duration - 0.08):.3f}:d=0.08")
    af = ",".join(audio_filters)

    output_mp4.parent.mkdir(parents=True, exist_ok=True)
    command = [
        FFMPEG,
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-loop",
        "1",
        "-framerate",
        str(fps),
        "-i",
        str(slide_png),
    ]
    if audio_wav is not None:
        command += ["-i", str(audio_wav)]
    else:
        command += ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
    command += [
        "-vf",
        vf,
        "-c:v",
        "libx264",
        "-preset",
        preset,
        "-crf",
        str(crf),
        "-tune",
        "stillimage",
        "-pix_fmt",
        "yuv420p",
        "-r",
        str(fps),
        "-c:a",
        "aac",
        "-b:a",
        "160k",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-t",
        f"{duration:.3f}",
        "-movflags",
        "+faststart",
        str(output_mp4),
    ]
    _run(command)
    return output_mp4


def concat_segments(segment_paths: Sequence[Path], output_mp4: Path) -> Path:
    """Concatenate segments with the concat demuxer (stream copy)."""
    output_mp4.parent.mkdir(parents=True, exist_ok=True)
    list_path = output_mp4.parent / "concat.txt"
    with list_path.open("w", encoding="utf-8") as handle:
        for segment in segment_paths:
            handle.write(f"file '{segment.as_posix()}'\n")
    command = [
        FFMPEG,
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        str(list_path),
        "-c",
        "copy",
        "-movflags",
        "+faststart",
        str(output_mp4),
    ]
    _run(command)
    return output_mp4


def concat_segments_reencode(segment_paths: Sequence[Path], output_mp4: Path) -> Path:
    """Fallback: re-encode the concatenated stream."""
    output_mp4.parent.mkdir(parents=True, exist_ok=True)
    list_path = output_mp4.parent / "concat.txt"
    with list_path.open("w", encoding="utf-8") as handle:
        for segment in segment_paths:
            handle.write(f"file '{segment.as_posix()}'\n")
    command = [
        FFMPEG,
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        str(list_path),
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "19",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "160k",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-movflags",
        "+faststart",
        str(output_mp4),
    ]
    _run(command)
    return output_mp4


# ---------------------------------------------------------------------------
# captions / metadata
# ---------------------------------------------------------------------------

_SENTENCE_RE = re.compile(r"(?<=[.!?])\s+(?=[A-ZÀ-Ỹ0-9\"«])")


def _split_script(script: str) -> list[str]:
    parts: list[str] = []
    for hard_part in str(script).split("|"):
        hard_part = hard_part.strip()
        if not hard_part:
            continue
        pieces = _SENTENCE_RE.split(hard_part)
        for piece in pieces:
            piece = piece.strip()
            if piece:
                parts.append(piece)
    return parts


def _srt_timestamp(seconds: float) -> str:
    total_ms = max(0, int(round(seconds * 1000)))
    hours, remainder = divmod(total_ms, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    secs, millis = divmod(remainder, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{millis:03d}"


def write_srt(
    slides: Sequence[Mapping[str, Any]],
    durations: Sequence[float],
    output_path: Path,
) -> Path:
    cues: list[str] = []
    cursor = 0.0
    for slide, duration in zip(slides, durations):
        sentences = _split_script(str(slide.get("script", "")))
        if not sentences:
            cursor += duration
            continue
        weights = [max(1, len(s.replace("|", ""))) for s in sentences]
        total_weight = sum(weights)
        local = 0.0
        for sentence, weight in zip(sentences, weights):
            share = duration * weight / total_weight
            start = cursor + local
            end = start + share
            if end - start < 0.35:
                end = start + 0.35
            cues.append(f"{len(cues) + 1}\n{_srt_timestamp(start)} --> {_srt_timestamp(end)}\n{sentence}\n")
            local += share
        cursor += duration

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(cues), encoding="utf-8")
    return output_path


def write_manifest(
    output_path: Path,
    *,
    meta: Mapping[str, Any],
    slides: Sequence[Mapping[str, Any]],
    durations: Sequence[float],
    sections: Sequence[Mapping[str, Any]],
) -> Path:
    cursor = 0.0
    rows = []
    for slide, duration in zip(slides, durations):
        rows.append(
            {
                "index": len(rows) + 1,
                "id": slide.get("id", ""),
                "section": slide.get("_section_label", ""),
                "title": slide.get("title", ""),
                "start": round(cursor, 3),
                "duration": round(duration, 3),
                "script": slide.get("script", ""),
            }
        )
        cursor += duration
    payload = {
        "title": meta.get("title", ""),
        "subtitle": meta.get("subtitle", ""),
        "exam": meta.get("exam", ""),
        "language": meta.get("language", "vi"),
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "duration_seconds": round(cursor, 3),
        "slide_count": len(rows),
        "sections": list(sections),
        "slides": rows,
    }
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return output_path


def write_chapters(
    output_path: Path,
    *,
    title: str,
    chapters: Sequence[Mapping[str, Any]],
) -> Path:
    """Write an FFmpeg metadata file with one chapter per section."""
    lines = [
        ";FFMETADATA1",
        f"title={title}",
        f"artist={title}",
    ]
    for chapter in chapters:
        lines.extend(
            [
                "[CHAPTER]",
                "TIMEBASE=1/1000",
                f"START={int(round(float(chapter['start']) * 1000))}",
                f"END={int(round(float(chapter['end']) * 1000))}",
                f"TITLE={chapter.get('label', '')}",
            ]
        )
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return output_path

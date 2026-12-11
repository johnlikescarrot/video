from __future__ import annotations
import argparse
import json
import shutil
import sys
import time
from pathlib import Path
from typing import Any
from . import content, slides
from .audio import encode_ambience, make_ambience, mix_slide_audio, synthesize
from .util import find_ffmpeg, format_hms, probe_duration, run, sha256_file, srt_time, write_json

ROOT = Path(__file__).resolve().parents[1]


def _drawtext_filter(duration: int) -> str:
    # The static chapter-progress bar lives in the PNG; FFmpeg adds a live clock.
    # drawbox's `eval` option is not available in every FFmpeg build, so the only
    # per-frame filter here is drawtext (universally supported).
    fontfile = slides.FONT_FILES["semibold"]
    return (
        f"drawtext=fontfile={fontfile}:text='%{{pts\\:hms}}':"
        "x=1510:y=82:fontsize=40:fontcolor=0xEAF2F4"
    )


def _encode_segment(png: Path, audio: Path, duration: int, out_path: Path, ffmpeg: str) -> None:
    run([
        ffmpeg, "-y", "-hide_banner", "-loglevel", "error",
        "-loop", "1", "-framerate", "1", "-i", str(png),
        "-i", str(audio),
        "-vf", _drawtext_filter(duration),
        "-c:v", "libx264", "-preset", "veryfast", "-tune", "stillimage",
        "-b:v", "70k", "-minrate", "50k", "-maxrate", "100k", "-bufsize", "200k",
        "-qmin", "26", "-qmax", "40", "-pix_fmt", "yuv420p",
        "-r", "1", "-g", "60", "-keyint_min", "60", "-sc_threshold", "0",
        "-frames:v", str(duration),
        "-c:a", "aac", "-b:a", "40k", "-ac", "1", "-ar", "44100",
        "-t", str(duration), "-video_track_timescale", "1000",
        "-metadata", "title=Ngữ văn 10 · phim ôn tập 33 giờ",
        str(out_path),
    ])


def _write_srt(slides_list: list[dict[str, Any]], path: Path) -> None:
    blocks: list[str] = []
    idx = 1
    for slide in slides_list:
        start = int(slide["start_seconds"])
        dur = int(slide["duration_seconds"])
        caption = " ".join(slide["narration"].split())[:150]
        blocks.append(f"{idx}\n{srt_time(start)} --> {srt_time(start + min(20, dur))}\n{caption}\n")
        idx += 1
        if dur > 30:
            mid = start + dur // 2
            blocks.append(
                f"{idx}\n{srt_time(mid)} --> {srt_time(mid + 14)}\n"
                f"Khoảng lặng luyện tập · Câu {slide['question_id']:02d} · Lượt {slide['part']}\n"
            )
            idx += 1
            end = start + dur - 18
            blocks.append(f"{idx}\n{srt_time(end)} --> {srt_time(end + 12)}\nChuẩn bị chuyển chương…\n")
            idx += 1
    path.write_text("\n".join(blocks), encoding="utf-8")


def render_part(part: int, out_dir: Path, *, smoke: bool = False, mock: bool = False, chapters: int | None = None) -> dict[str, Any]:
    ffmpeg = find_ffmpeg()
    plan = content.build_part(part, smoke=smoke, chapters=chapters)
    out_dir.mkdir(parents=True, exist_ok=True)
    slide_dir, audio_dir, seg_dir = out_dir / "slides", out_dir / "audio", out_dir / "segments"
    for d in (slide_dir, audio_dir, seg_dir):
        d.mkdir(parents=True, exist_ok=True)
    ambience_wav = audio_dir / "ambience.wav"
    ambience_m4a = audio_dir / "ambience.m4a"
    make_ambience(ambience_wav)
    encode_ambience(ambience_wav, ambience_m4a)
    background = slides.make_background()
    part_name = f"part-{part}"
    concat_lines: list[str] = []
    transcripts: list[str] = []
    print(f"[part {part}] {len(plan['slides'])} slides · {format_hms(plan['duration_seconds'])}", flush=True)
    started = time.monotonic()
    for i, slide in enumerate(plan["slides"], start=1):
        slide_started = time.monotonic()
        png = slide_dir / f"{i:03d}-{slide['kind']}.png"
        slides.render_slide(slide, png, background)
        narration_base = audio_dir / f"{i:03d}-narration"
        narration = synthesize(slide["narration"], narration_base, mock=mock)
        mixed = audio_dir / f"{i:03d}-mixed.m4a"
        mix_slide_audio(narration, ambience_m4a, int(slide["duration_seconds"]), mixed)
        segment = seg_dir / f"{i:03d}.mp4"
        _encode_segment(png, mixed, int(slide["duration_seconds"]), segment, ffmpeg)
        concat_lines.append(f"file '{segment.resolve()}'")
        transcripts.append(f"[{format_hms(slide['start_seconds'])}] Câu {slide['question_id']:02d} · {slide['kind']}\n{slide['narration']}\n")
        elapsed_slide = time.monotonic() - slide_started
        print(
            f"[part {part}] slide {i}/{len(plan['slides'])} · chương {slide['chapter']:02d} "
            f"· {slide['kind']} · {slide['duration_seconds']}s cảnh · "
            f"render {elapsed_slide:.1f}s · tổng {time.monotonic() - started:.0f}s",
            flush=True,
        )
    concat_file = out_dir / "concat.txt"
    concat_file.write_text("\n".join(concat_lines) + "\n", encoding="utf-8")
    part_mp4 = out_dir / f"{part_name}.mp4"
    run([ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(concat_file), "-c", "copy", "-movflags", "+faststart", str(part_mp4)])
    duration = probe_duration(part_mp4, ffmpeg)
    expected = int(plan["duration_seconds"])
    if abs(duration - expected) > 1.0:
        raise RuntimeError(f"Part {part} dài {duration:.2f}s, yêu cầu {expected}s")
    srt_path = out_dir / f"{part_name}.srt"
    transcript_path = out_dir / f"{part_name}.transcript.txt"
    manifest_path = out_dir / f"{part_name}.manifest.json"
    _write_srt(plan["slides"], srt_path)
    transcript_path.write_text("\n".join(transcripts), encoding="utf-8")
    manifest = {
        "part": part,
        "pass": plan["pass"],
        "smoke": smoke,
        "duration_seconds": expected,
        "duration_human": format_hms(expected),
        "probed_duration_seconds": round(duration, 3),
        "slide_count": len(plan["slides"]),
        "question_ids": plan["question_ids"],
        "resolution": "1920x1080",
        "fps": 1,
        "video_bitrate_target": "70 kbit/s",
        "audio_bitrate": "40 kbit/s AAC mono",
        "file_bytes": part_mp4.stat().st_size,
        "mp4_sha256": sha256_file(part_mp4),
        "files": [part_mp4.name, srt_path.name, manifest_path.name, transcript_path.name],
    }
    write_json(manifest_path, manifest)
    print(f"[part {part}] done: {part_mp4} ({part_mp4.stat().st_size:,} bytes)", flush=True)
    return manifest


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Render one 5h30m part of the maximum-length lecture film.")
    ap.add_argument("--part", type=int, required=True, choices=range(1, 7))
    ap.add_argument("--out-dir", type=Path, default=None)
    ap.add_argument("--smoke", action="store_true")
    ap.add_argument("--mock-audio", action="store_true")
    ap.add_argument("--chapters", type=int, default=None)
    args = ap.parse_args(argv)
    out_dir = args.out_dir or ROOT / "build" / "max" / f"part-{args.part}"
    try:
        manifest = render_part(args.part, out_dir, smoke=args.smoke, mock=args.mock_audio or args.smoke, chapters=args.chapters)
        print(json.dumps({"ok": True, **{k: manifest[k] for k in ("part", "duration_seconds", "file_bytes")}}, ensure_ascii=False))
        return 0
    except Exception as exc:
        print(f"LỖI: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())

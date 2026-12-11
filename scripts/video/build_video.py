#!/usr/bin/env python3
"""Build video ôn tập Ngữ văn 10 (≥90 phút) từ content/script/*.md.

Luồng:
  1) parse + chia scene  2) kiểm tra phủ toàn bộ câu hỏi (exam.json)
  3) TTS (edge-tts → espeak)  4) nếu thiếu thời lượng → TTS lại chậm hơn
  5) nối audio có đệm nghỉ giữa scene  6) render slide PNG (headless Chrome)
  7) encode MP4 1080p30 (h264 + aac)  8) kiểm tra duration ≥ yêu cầu
"""
from __future__ import annotations

import argparse
import json
import math
import os
import re
import shutil
import subprocess
import sys
import time
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from script_parser import expand_scenes, normalized_for_match, parse_dir  # noqa: E402
from slide_renderer import render_all  # noqa: E402
from tts_engine import run_synth_all  # noqa: E402

REPO_ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))


def sh(cmd: list[str], **kw) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def ffprobe_duration(path: str) -> float:
    proc = sh([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "csv=p=0", path,
    ])
    if proc.returncode != 0:
        raise RuntimeError(f"ffprobe lỗi {path}: {proc.stderr.strip()[:300]}")
    return float(proc.stdout.strip())


def check_coverage(scenes, exam_json: str) -> dict:
    with open(exam_json, encoding="utf-8") as fh:
        exam = json.load(fh)
    corpus = normalized_for_match(
        " ".join(s.title + " " + " ".join(s.body) + " " + s.narrate[0] for s in scenes)
    )
    missing = []
    for q in exam.get("reading_questions", []):
        if normalized_for_match(q["text"]) not in corpus:
            missing.append(f"câu {q['id']}")
    writing = exam.get("writing", {})
    if writing and normalized_for_match(writing["prompt"]) not in corpus:
        missing.append("bài viết")
    if missing:
        raise SystemExit(f"COVER-FAIL: kịch bản thiếu câu hỏi: {', '.join(missing)}")
    return {
        "reading_questions": len(exam.get("reading_questions", [])),
        "writing": bool(writing),
    }


def tts_pass(scenes, raw_dir: str, rate: str, jobs: int) -> list[dict]:
    if os.path.isdir(raw_dir):
        shutil.rmtree(raw_dir)
    narrations = [s.narrate[0] for s in scenes]
    t0 = time.time()
    results = run_synth_all(narrations, raw_dir, rate, jobs=jobs)
    print(f"[tts] xong {len(results)} scene ở rate {rate} ({time.time()-t0:.0f}s)", flush=True)
    return results


def measure_raw(raw_files: list[str]) -> tuple[list[float], float]:
    durs = [ffprobe_duration(f) for f in raw_files]
    return durs, sum(durs)


def build_padded_audio(raw_files: list[str], pad_dir: str, pad: float) -> list[str]:
    if os.path.isdir(pad_dir):
        shutil.rmtree(pad_dir)
    os.makedirs(pad_dir, exist_ok=True)
    padded = []
    for i, raw in enumerate(raw_files):
        out = os.path.join(pad_dir, f"{i:04d}.wav")
        proc = sh([
            "ffmpeg", "-y", "-v", "error", "-i", raw,
            "-af", f"apad=pad_dur={pad}",
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", out,
        ])
        if proc.returncode != 0:
            raise RuntimeError(f"pad audio scene {i} lỗi: {proc.stderr.strip()[:300]}")
        padded.append(out)
    return padded


def concat_wavs(paths: list[str], out_path: str) -> None:
    list_path = out_path + ".txt"
    with open(list_path, "w", encoding="utf-8") as fh:
        for p in paths:
            fh.write(f"file '{os.path.abspath(p)}'\n")
    proc = sh(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
               "-i", list_path, "-c", "copy", out_path])
    if proc.returncode != 0:
        raise RuntimeError(f"nối audio lỗi: {proc.stderr.strip()[:400]}")


def encode_video(pngs: list[str], durs: list[float], audio_path: str, out_path: str) -> None:
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    list_path = out_path + ".slides.txt"
    with open(list_path, "w", encoding="utf-8") as fh:
        for png, d in zip(pngs, durs):
            frame_d = math.ceil(d * 30) / 30.0  # làm tròn lên theo frame 30fps
            fh.write(f"file '{os.path.abspath(png)}'\n")
            fh.write(f"duration {frame_d:.6f}\n")
        fh.write(f"file '{os.path.abspath(pngs[-1])}'\n")  # quirk của concat demuxer
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-f", "concat", "-safe", "0", "-i", list_path,
        "-i", audio_path,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-tune", "stillimage", "-pix_fmt", "yuv420p", "-r", "30",
        "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
        "-movflags", "+faststart", "-shortest",
        out_path,
    ]
    print("[encode] bắt đầu encode…", flush=True)
    t0 = time.time()
    proc = sh(cmd)
    if proc.returncode != 0:
        raise RuntimeError(f"encode lỗi: {proc.stderr.strip()[:800]}")
    print(f"[encode] xong ({time.time()-t0:.0f}s)", flush=True)


def main() -> int:
    ap = argparse.ArgumentParser(description="Build video Ngữ văn 10 ≥90 phút")
    ap.add_argument("--content-dir", default=os.path.join(REPO_ROOT, "content", "script"))
    ap.add_argument("--exam-json", default=os.path.join(REPO_ROOT, "content", "exam.json"))
    ap.add_argument("--work-dir", default=os.path.join(REPO_ROOT, "build"))
    ap.add_argument("--output", default=os.path.join(REPO_ROOT, "dist", "de-ngu-van-10-hki-2026-2027.mp4"))
    ap.add_argument("--rate", default="-12%", help="edge-tts rate, ví dụ -12%%")
    ap.add_argument("--pad", type=float, default=1.2, help="giây nghỉ sau mỗi scene")
    ap.add_argument("--min-minutes", type=float, default=95.0,
                    help="thời lượng tối thiểu (phút) — phải > 90")
    ap.add_argument("--jobs", type=int, default=8)
    ap.add_argument("--preview", type=int, default=0,
                    help="chỉ build N scene đầu (test nhanh)")
    ap.add_argument("--chrome", default=None)
    args = ap.parse_args()

    work = args.work_dir
    os.makedirs(work, exist_ok=True)

    # 1) parse
    scenes = expand_scenes(parse_dir(args.content_dir))
    total_chars = sum(len(s.narrate[0]) for s in scenes)
    print(f"[parse] {len(scenes)} scene, {total_chars} ký tự lời đọc", flush=True)

    # 2) phủ câu hỏi
    cov = check_coverage(scenes, args.exam_json)
    print(f"[coverage] OK — {cov}", flush=True)

    if args.preview:
        scenes = scenes[: args.preview]
        print(f"[preview] giới hạn {len(scenes)} scene", flush=True)

    # 3)+4) TTS, tự điều chỉnh rate nếu thiếu thời lượng
    raw_dir = os.path.join(work, "audio", "raw")
    rate = args.rate
    for attempt in (1, 2, 3):
        results = tts_pass(scenes, raw_dir, rate, args.jobs)
        raw_files = [r["file"] for r in sorted(results, key=lambda r: r["index"])]
        durs, total_s = measure_raw(raw_files)
        minutes = total_s / 60.0
        print(f"[tts] tổng thời lượng audio: {minutes:.1f} phút (rate {rate})", flush=True)
        if args.preview or minutes >= args.min_minutes:
            break
        if attempt == 3:
            raise SystemExit(f"FAIL: audio {minutes:.1f} phút < yêu cầu {args.min_minutes} phút")
        factor = args.min_minutes / max(minutes, 0.1)
        slow_pct = min((1.0 - 1.0 / factor) * 100.0 + 3.0, 55.0)
        rate = f"-{slow_pct:.0f}%"
        print(f"[tts] thiếu thời lượng → thử lại với rate {rate}", flush=True)

    engines = Counter(r["engine"].split(":")[0] for r in results)

    # 5) audio có đệm
    pad_dir = os.path.join(work, "audio", "padded")
    padded = build_padded_audio(raw_files, pad_dir, args.pad)
    pad_durs = [ffprobe_duration(p) for p in padded]
    audio_total = sum(pad_durs)
    print(f"[audio] sau đệm {args.pad}s: {audio_total/60.0:.1f} phút", flush=True)

    full_audio = os.path.join(work, "audio", "full.wav")
    concat_wavs(padded, full_audio)

    # 6) slide
    html_dir = os.path.join(work, "slides", "html")
    png_dir = os.path.join(work, "slides", "png")
    t0 = time.time()
    pngs = render_all(scenes, html_dir, png_dir, chrome=args.chrome, workers=4)
    print(f"[slides] {len(pngs)} slide ({time.time()-t0:.0f}s)", flush=True)

    # 7) encode
    encode_video(pngs, pad_durs, full_audio, args.output)

    # 8) kiểm tra duration
    dur = ffprobe_duration(args.output)
    size = os.path.getsize(args.output)
    if not args.preview and dur < args.min_minutes * 60:
        raise SystemExit(f"FAIL: video {dur/60:.1f} phút < {args.min_minutes} phút")

    hhmm = time.strftime("%H:%M:%S", time.gmtime(dur))
    report = {
        "output": os.path.abspath(args.output),
        "duration_seconds": round(dur, 2),
        "duration_hhmmss": hhmm,
        "duration_minutes": round(dur / 60.0, 2),
        "size_bytes": size,
        "scenes": len(scenes),
        "narration_chars": total_chars,
        "rate": rate,
        "pad_seconds": args.pad,
        "tts_engines": dict(engines),
        "coverage": cov,
        "preview": bool(args.preview),
        "min_minutes_required": args.min_minutes,
    }
    report_path = os.path.join(os.path.dirname(args.output), "report.json")
    os.makedirs(os.path.dirname(args.output), exist_ok=True)
    with open(report_path, "w", encoding="utf-8") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=2)
    print(json.dumps(report, ensure_ascii=False, indent=2), flush=True)

    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as fh:
            fh.write("## Video Ngữ văn 10 — kết quả build\n\n")
            fh.write(f"- **Thời lượng: {hhmm} ({report['duration_minutes']} phút)**\n")
            fh.write(f"- Dung lượng: {size / 1e6:.1f} MB\n")
            fh.write(f"- Scene: {len(scenes)} · ký tự lời đọc: {total_chars}\n")
            fh.write(f"- TTS: {dict(engines)} · rate: {rate}\n")
            fh.write(f"- Yêu cầu tối thiểu: {args.min_minutes} phút → {'ĐẠT' if dur >= args.min_minutes*60 else 'KHÔNG ĐẠT'}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())

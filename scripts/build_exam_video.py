#!/usr/bin/env python3
"""Build the full exam video end-to-end.

deck (content/*.json) → slides (PNG) → narration (TTS) → padded audio →
per-slide MP4 segments → concat → dist/*.mp4 with a hard duration floor.

Usage:
  python scripts/build_video.py [--min-total 18000] [--skip-tts]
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

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import build_deck  # noqa: E402
import render_exam_slides as render  # noqa: E402
import tts_exam_slides as tts_mod  # noqa: E402

ROOT = os.path.normpath(os.path.join(HERE, ".."))
BUILD = os.path.join(ROOT, "build")
SLIDES = os.path.join(BUILD, "slides")
NARR = os.path.join(BUILD, "narration")
PAD = os.path.join(BUILD, "padded")
SEG = os.path.join(BUILD, "seg")
DIST = os.path.join(ROOT, "dist")
OUTPUT_NAME = "De-kiem-tra-cuoi-HKI-Ngu-van-10-2026-2027.mp4"

FPS = "5"
CRF = "21"
PRESET = "veryfast"
AUDIO_BITRATE = "80k"
NARRATION_PAD = 10  # extra seconds after narration


def sh(args: list[str], **kw) -> subprocess.CompletedProcess:
    return subprocess.run(args, check=True, **kw)


def encode_segment(png: str, wav: str, out: str, seconds: int) -> None:
    sh([
        tts_mod.ffmpeg_exe(), "-y",
        "-loop", "1", "-framerate", FPS, "-i", png,
        "-i", wav,
        "-c:v", "libx264", "-preset", PRESET, "-crf", CRF, "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", AUDIO_BITRATE, "-ar", "44100", "-ac", "1",
        "-t", str(seconds), "-movflags", "+faststart",
        out,
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def concat_segments(segs: list[str], out: str) -> None:
    lst = os.path.join(BUILD, "concat.txt")
    with open(lst, "w", encoding="utf-8") as f:
        f.write("ffconcat version 1.0\n")
        for s in segs:
            f.write(f"file '{os.path.abspath(s)}'\n")
    sh([
        tts_mod.ffmpeg_exe(), "-y", "-f", "concat", "-safe", "0",
        "-i", lst, "-c", "copy", "-movflags", "+faststart", out,
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def probe_duration(path: str) -> float:
    """Duration in seconds via ffprobe if present, else ffmpeg header parse."""
    ffprobe = shutil.which("ffprobe")
    if ffprobe:
        r = sh([ffprobe, "-v", "error", "-show_entries", "format=duration",
                "-of", "csv=p=0", path], capture_output=True, text=True)
        return float(r.stdout.strip())
    r = subprocess.run([tts_mod.ffmpeg_exe(), "-i", path],
                       capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", r.stderr)
    if not m:
        raise RuntimeError("could not parse duration")
    h, mnt, s = m.groups()
    return int(h) * 3600 + int(mnt) * 60 + float(s)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--min-total", type=float,
                    default=float(os.environ.get("MIN_TOTAL_SECONDS", 18000)),
                    help="hard floor for total video duration (seconds)")
    ap.add_argument("--skip-tts", action="store_true",
                    help="skip speech synthesis (silent narration)")
    ap.add_argument("--skip-encode", action="store_true",
                    help="stop after slides+narration (deck diagnostics)")
    ap.add_argument("--max-slides", type=int, default=0,
                    help="smoke test: only use the first N slides")
    ap.add_argument("--min-slide-seconds", type=float, default=0,
                    help="smoke test: override every slide's minimum duration")
    ap.add_argument("--allow-short", action="store_true",
                    help="smoke test: skip the 90-minute hard assertion")
    args = ap.parse_args()

    t0 = time.time()
    os.makedirs(DIST, exist_ok=True)

    # 1) deck ----------------------------------------------------------------
    print("[1/6] building deck from content/*.json …")
    deck = build_deck.build_deck()
    if args.max_slides:
        deck = deck[:args.max_slides]
    if args.min_slide_seconds:
        for s in deck:
            s["min_seconds"] = args.min_slide_seconds
    os.makedirs(BUILD, exist_ok=True)
    with open(os.path.join(BUILD, "deck.json"), "w", encoding="utf-8") as f:
        json.dump(deck, f, ensure_ascii=False, indent=1)
    print(f"      {len(deck)} slides")

    # 2) slides --------------------------------------------------------------
    print("[2/6] rendering slides …")
    if os.path.isdir(SLIDES):
        shutil.rmtree(SLIDES)
    render.render_deck(deck, SLIDES)
    print(f"      {len(os.listdir(SLIDES))} PNGs in {SLIDES}")

    # 3) narration -----------------------------------------------------------
    print("[3/6] synthesizing narration …")
    for d in (NARR, PAD, SEG):
        os.makedirs(d, exist_ok=True)
    backends: dict[str, int] = {}
    narr_dur: list[float] = []
    for i, spec in enumerate(deck, 1):
        text = spec.get("narration", "")
        raw = os.path.join(NARR, f"slide_{i:03d}.wav")
        if args.skip_tts:
            backend = "silence"
        else:
            backend = tts_mod.synthesize(text, raw)
        backends[backend] = backends.get(backend, 0) + 1
        if backend == "silence" or not os.path.exists(raw):
            narr_dur.append(0.0)
        else:
            narr_dur.append(tts_mod.wav_duration(raw))
        if i % 10 == 0 or i == len(deck):
            print(f"      {i}/{len(deck)} … ({backend})")
    print(f"      backends: {backends}")

    # 4) durations -----------------------------------------------------------
    print("[4/6] planning durations …")
    durations = [
        max(int(s.get("min_seconds", 120)), int(math.ceil(nd + NARRATION_PAD)))
        for s, nd in zip(deck, narr_dur)
    ]
    total = sum(durations)
    if total < args.min_total:
        factor = args.min_total / total
        durations = [int(math.ceil(d * factor)) for d in durations]
        total = sum(durations)
    print(f"      total planned: {total}s ({total / 3600:.2f} h) "
          f"[floor {int(args.min_total)}s]")

    # pad audio to final durations
    for i, (spec, nd, d) in enumerate(zip(deck, narr_dur, durations), 1):
        raw = os.path.join(NARR, f"slide_{i:03d}.wav")
        dst = os.path.join(PAD, f"slide_{i:03d}.wav")
        if nd > 0 and os.path.exists(raw):
            tts_mod.pad_wav(raw, dst, float(d))
        else:
            tts_mod.silence_wav(dst, float(d))

    if args.skip_encode:
        print("[skip-encode] done after planning.")
        return

    # 5) segments ------------------------------------------------------------
    print("[5/6] encoding segments …")
    segs: list[str] = []
    t_enc = time.time()
    for i, spec in enumerate(deck, 1):
        png = os.path.join(SLIDES, f"slide_{i:03d}.png")
        wav = os.path.join(PAD, f"slide_{i:03d}.wav")
        seg = os.path.join(SEG, f"slide_{i:03d}.mp4")
        encode_segment(png, wav, seg, durations[i - 1])
        segs.append(seg)
        if i % 10 == 0 or i == len(deck):
            el = time.time() - t_enc
            print(f"      {i}/{len(deck)} encoded ({el:.0f}s elapsed)")
    print(f"      segments done in {time.time() - t_enc:.0f}s")

    # 6) concat + verify -----------------------------------------------------
    print("[6/6] concatenating …")
    out_path = os.path.join(DIST, OUTPUT_NAME)
    concat_segments(segs, out_path)

    final_dur = probe_duration(out_path)
    size = os.path.getsize(out_path)
    if not args.allow_short:
        assert final_dur >= 5400, f"FAIL: final duration {final_dur:.0f}s < 90 min"
    assert final_dur >= args.min_total * 0.99, \
        f"FAIL: final duration {final_dur:.0f}s below floor {args.min_total}"

    stats = {
        "slides": len(deck),
        "planned_total_seconds": total,
        "final_duration_seconds": round(final_dur, 2),
        "final_duration_human": f"{int(final_dur // 3600)}h {int((final_dur % 3600) // 60)}m",
        "file": out_path,
        "size_bytes": size,
        "tts_backends": backends,
        "elapsed_seconds": round(time.time() - t0, 1),
    }
    with open(os.path.join(BUILD, "stats.json"), "w", encoding="utf-8") as f:
        json.dump(stats, f, ensure_ascii=False, indent=2)
    print(json.dumps(stats, ensure_ascii=False, indent=2))
    print("OK")


if __name__ == "__main__":
    main()

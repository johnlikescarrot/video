#!/usr/bin/env python3
"""Build the full lesson video: audio → slides → segments → mp4.

Stages are independently resumable so a failed GitHub Actions run can be
re-run without redoing work:

    python scripts/build.py --stage all          # everything
    python scripts/build.py --stage audio        # TTS only
    python scripts/build.py --stage slides       # PNGs only
    python scripts/build.py --stage render       # video segments only
    python scripts/build.py --stage assemble      # concat + report

Environment switches used by CI:
    LIMIT_SLIDES   render only the first N slides (smoke test)
    SKIP_VIDEO     audio + slides only
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import shutil
import sys
import time
from concurrent.futures import ProcessPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

from scripts.videokit import media  # noqa: E402
from scripts.videokit import slides as slide_mod  # noqa: E402
from scripts.videokit.design import FPS  # noqa: E402
from scripts.videokit.timeline import Slide, build_slides  # noqa: E402

WORK = os.path.join(ROOT, "work")
OUT = os.path.join(ROOT, "dist")
AUDIO_DIR = os.path.join(WORK, "audio")
SLIDE_DIR = os.path.join(WORK, "slides")
SEG_DIR = os.path.join(WORK, "segments")

LEAD = 0.45      # silence before speech on a slide
TAIL = 1.15      # silence after speech on a slide
MIN_SLIDE = 3.2  # never flash a slide for less than this


def log(msg: str) -> None:
    print(f"[{time.strftime('%H:%M:%S')}] {msg}", flush=True)


def slide_path(i: int) -> str:
    return os.path.join(SLIDE_DIR, f"slide-{i:04d}.png")


def wav_path(i: int) -> str:
    return os.path.join(AUDIO_DIR, f"slide-{i:04d}.wav")


def seg_path(i: int) -> str:
    return os.path.join(SEG_DIR, f"seg-{i:04d}.mp4")


# ---------------------------------------------------------------- audio -----
def stage_audio(slides: list[Slide]) -> list[float]:
    """Synthesise missing narration, then join each slide's audio with padding."""
    """Synthesise, normalise and join each slide's narration. Returns durations."""
    from scripts.videokit import tts

    os.makedirs(AUDIO_DIR, exist_ok=True)
    jobs = []
    for s in slides:
        i = s.page
        if os.path.exists(wav_path(i)) and media.probe_duration(wav_path(i)) > 0.2:
            continue
        jobs.append((s.narration, os.path.join(AUDIO_DIR, f"raw-{i:04d}.mp3")))
    log(f"TTS: {len(jobs)} clips to synthesise ({len(slides) - len(jobs)} already on disk)")
    failed: list[str] = []
    if jobs:
        log(f"TTS voice={tts.VOICE} rate={tts.RATE} per-clip timeout={tts.CLIP_TIMEOUT}s")
        failed = asyncio.run(tts.synth_all(jobs, os.path.join(WORK, "tts-cache")))
    if failed:
        with open(os.path.join(WORK, "tts-failed.json"), "w", encoding="utf-8") as fh:
            json.dump([os.path.basename(f) for f in failed], fh, indent=2)
        log(f"!! {len(failed)} clips still missing; they must be re-run")
        return []

    durs: list[float] = []
    silence_lead = os.path.join(WORK, "sil-lead.wav")
    silence_tail = os.path.join(WORK, "sil-tail.wav")
    if not os.path.exists(silence_lead):
        media.silence(silence_lead, LEAD)
    if not os.path.exists(silence_tail):
        media.silence(silence_tail, TAIL)
    for s in slides:
        i = s.page
        if not (os.path.exists(wav_path(i)) and media.probe_duration(wav_path(i)) > 0.2):
            raw = os.path.join(AUDIO_DIR, f"raw-{i:04d}.mp3")
            body = os.path.join(AUDIO_DIR, f"body-{i:04d}.wav")
            media.to_wav(raw, body)
            lst = os.path.join(AUDIO_DIR, f"list-{i:04d}.txt")
            media.concat_wavs([silence_lead, body, silence_tail], wav_path(i), lst)
        durs.append(max(media.probe_duration(wav_path(i)), MIN_SLIDE))
    log(f"audio ready: {sum(durs) / 60:.1f} min across {len(durs)} slides")
    return durs


# ---------------------------------------------------------------- slides ----
def _render_one(args) -> tuple[int, float]:
    i, frame, ctx = args
    img = slide_mod.LAYOUTS[frame["kind"]](frame, ctx)
    p = slide_path(i)
    img.save(p, optimize=False)
    return i, os.path.getsize(p)


def stage_slides(slides: list[Slide]) -> None:
    os.makedirs(SLIDE_DIR, exist_ok=True)
    todo = []
    for s in slides:
        if os.path.exists(slide_path(s.page)):
            continue
        todo.append((s.page, s.frame,
                     {"section_title": s.section_title, "page": s.page, "total": s.total}))
    log(f"slides: {len(todo)} to render, {len(slides) - len(todo)} cached")
    if not todo:
        return
    t0 = time.time()
    with ProcessPoolExecutor(max_workers=min(4, os.cpu_count() or 2)) as ex:
        for n, (i, size) in enumerate(ex.map(_render_one, todo), start=1):
            if n % 20 == 0 or n == len(todo):
                log(f"  rendered {n}/{len(todo)} ({time.time() - t0:.0f}s)")


# ----------------------------------------------------------------- render ---
def _render_seg(args) -> tuple[int, float]:
    i, dur, crf, preset = args
    media.still_video(slide_path(i), wav_path(i), seg_path(i), dur,
                      fps=FPS, crf=crf, preset=preset)
    return i, media.probe_duration(seg_path(i))


def stage_render(slides: list[Slide], durs: list[float], crf: int, preset: str) -> None:
    os.makedirs(SEG_DIR, exist_ok=True)
    todo = []
    for s, d in zip(slides, durs):
        if os.path.exists(seg_path(s.page)) and abs(media.probe_duration(seg_path(s.page)) - d) < 0.5:
            continue
        todo.append((s.page, d, crf, preset))
    log(f"render: {len(todo)} segments to encode, {len(slides) - len(todo)} cached")
    if not todo:
        return
    t0 = time.time()
    total = sum(x[1] for x in todo)
    done = 0.0
    with ProcessPoolExecutor(max_workers=max(1, (os.cpu_count() or 2) // 1)) as ex:
        for i, d in ex.map(_render_seg, todo):
            done += d
            if int(done) % 300 < 60:
                log(f"  encoded {done / 60:.1f} min of {total / 60:.1f} "
                    f"({time.time() - t0:.0f}s, {done / max(time.time() - t0, 1):.2f}x realtime)")
    log(f"render done in {time.time() - t0:.0f}s")


# --------------------------------------------------------------- assemble ---
def stage_assemble(slides: list[Slide], target: str) -> dict:
    os.makedirs(OUT, exist_ok=True)
    lst = os.path.join(WORK, "segments.txt")
    with open(lst, "w", encoding="utf-8") as fh:
        for s in slides:
            fh.write(f"file '{seg_path(s.page)}'\n")
    log(f"assembling {len(slides)} segments")
    media.concat_segments(lst, target)
    dur = media.probe_duration(target)
    size = os.path.getsize(target)
    info = {
        "minutes": round(dur / 60, 2),
        "seconds": round(dur, 1),
        "size_mb": round(size / 1e6, 1),
        "slides": len(slides),
        "fps": FPS,
    }
    log(f"FINAL: {info['minutes']} min, {info['size_mb']} MB, {len(slides)} slides")
    return info


# -------------------------------------------------------------------- main --
def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--stage", default="all",
                    choices=["all", "audio", "slides", "render", "assemble", "plan"])
    ap.add_argument("--out", default=os.path.join(OUT, "bai-giang-ngu-van-10-hki.mp4"))
    ap.add_argument("--crf", type=int, default=int(os.environ.get("VIDEO_CRF", "21")))
    ap.add_argument("--preset", default=os.environ.get("VIDEO_PRESET", "veryfast"))
    ap.add_argument("--limit", type=int, default=int(os.environ.get("LIMIT_SLIDES", "0")))
    args = ap.parse_args()

    slides = build_slides()
    if args.limit:
        slides = slides[:args.limit]
    log(f"plan: {len(slides)} slides, "
        f"{sum(len(s.narration) for s in slides):,} characters of narration")

    plan_path = os.path.join(WORK, "plan.json")
    os.makedirs(WORK, exist_ok=True)
    with open(plan_path, "w", encoding="utf-8") as fh:
        json.dump({"slides": len(slides),
                   "characters": sum(len(s.narration) for s in slides),
                   "sections": sorted({s.section_id for s in slides})}, fh, ensure_ascii=False, indent=2)

    if args.stage == "plan":
        for s in slides:
            print(f"{s.page:04d}  {s.frame['kind']:<10} {s.section_title[:34]:<36} "
                  f"{len(s.narration):5d}  {s.narration[:60]}")
        return 0
    if args.stage == "slides":
        stage_slides(slides)
        return 0
    if os.environ.get("AUDIO_ONLY") == "1":
        stage_audio(slides)
        return 0
    if os.environ.get("SKIP_VIDEO") == "1":
        durs = stage_audio(slides)
        stage_slides(slides)
        return 0

    if args.stage in ("all", "audio"):
        durs = stage_audio(slides)
        if not durs:
            log("audio incomplete — stopping before render")
            return 2
    else:
        durs = [media.probe_duration(wav_path(s.page)) for s in slides]
    if args.stage in ("all", "slides", "render"):
        stage_slides(slides)
    if args.stage in ("all", "render"):
        stage_render(slides, durs, args.crf, args.preset)
    if args.stage in ("all", "assemble"):
        info = stage_assemble(slides, args.out)
        with open(os.path.join(OUT, "video-info.json"), "w", encoding="utf-8") as fh:
            json.dump(info, fh, ensure_ascii=False, indent=2)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

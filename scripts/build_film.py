#!/usr/bin/env python3
"""Build the full film end-to-end: narration → frames → segments → mux.

Examples
--------
python scripts/build_film.py --timeline dist/timeline.json
python scripts/build_film.py --preview 120 --out dist/preview.mp4
python scripts/build_film.py --render --out dist/film.mp4 --cache .cache/audio
"""
from __future__ import annotations

import argparse
import importlib
import importlib.util
import json
import shutil
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT))

from video_engine import tokens as T  # noqa: E402
from video_engine.core import Film  # noqa: E402

CHAPTERS = ["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09"]


def load_exam():
    spec = importlib.util.spec_from_file_location("exam", ROOT / "content" / "exam.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def build_film(only: list[str] | None = None) -> Film:
    exam = load_exam()
    film = Film(title="Ngữ văn 10 — Cuối học kì I · 2026–2027")
    titles: dict[str, str] = {}
    for name in CHAPTERS:
        if only and name not in only:
            continue
        mod = importlib.import_module(f"content.lessons.{name}")
        titles[getattr(mod, "CHAPTER", name[-2:])] = getattr(mod, "TITLE", name)
        fn = getattr(mod, "all_scenes", None) or mod.scenes
        for scene in (fn(exam, T.WORDS_PER_MINUTE) or []):
            film.add(scene)
    chapters, seen = [], set()
    for s in film.scenes:
        if s.chapter and s.chapter not in seen and s.kind != "cover":
            seen.add(s.chapter)
            chapters.append({"no": s.chapter, "title": titles.get(s.chapter, s.section)})
    film.meta = {"chapters": chapters}
    # the sitting window (chapter 09) drives the on-screen exam clock
    exam_start, acc = None, 0.0
    for s in film.scenes:
        if s.chapter == "09" and exam_start is None:
            exam_start = acc
        acc += s.duration()
    film.meta["exam_start"] = exam_start
    total = film.total()
    for s in film.scenes:
        if s.kind == "cover":
            s.params.setdefault("film_meta", {})["total_hms"] = hms(total)
    return film


def write_manifest(film: Film, path: Path) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "scenes": [
            {
                "id": s.id,
                "audio_duration": s.duration(),
                "narration_words": len(s.narration.split()),
                "audio": str(s.audio) if s.audio else "",
            }
            for s in film.scenes
        ],
        "total": film.total(),
    }
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return path


def hms(sec: float) -> str:
    sec = int(round(sec))
    h, r = divmod(sec, 3600)
    m, s = divmod(r, 60)
    return f"{h}:{m:02d}:{s:02d}"


def narrate(film: Film, cache: Path, log=print, manifest: Path | None = None) -> None:
    """Synthesise narration per scene.

    When `manifest` exists it is used as the source of truth for durations (and
    audio paths when present), so the expensive render job can run without a
    TTS network round-trip per scene.
    """
    if manifest and Path(manifest).exists():
        data = json.loads(Path(manifest).read_text(encoding="utf-8"))
        by_id = {s.id: s for s in film.scenes}
        for item in data.get("scenes", []):
            scene = by_id.get(item["id"])
            if not scene:
                continue
            scene.audio_duration = float(item["audio_duration"])
            audio = item.get("audio")
            scene.audio = Path(audio) if audio and Path(audio).exists() else None
        log(f"  narration manifest: {manifest} ({len(data.get('scenes', []))} scenes)")
        return
    from video_engine.narration import Narrator
    cache.mkdir(parents=True, exist_ok=True)
    narrator = Narrator()
    mode = narrator.probe()
    log(f"  TTS mode: {mode} · voice {narrator.voice}")
    for i, scene in enumerate(film.scenes):
        if not scene.narration.strip():
            continue
        out = cache / f"{scene.id}.mp3"
        if out.exists() and out.stat().st_size > 4096:
            from video_engine.narration import ffprobe_duration
            scene.audio, scene.audio_duration = out, ffprobe_duration(out)
            log(f"  [{i+1}/{len(film.scenes)}] {scene.id:<28} cached {scene.audio_duration:6.2f}s")
            continue
        t0 = time.time()
        dur, engine = narrator.speak(scene.narration, out)
        scene.audio, scene.audio_duration = out, dur
        log(f"  [{i+1}/{len(film.scenes)}] {scene.id:<28} {dur:6.2f}s "
            f"({len(scene.narration.split())}w, {engine}, {time.time()-t0:.1f}s)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--timeline", default="")
    ap.add_argument("--render", action="store_true")
    ap.add_argument("--preview", type=float, default=0, help="render only the first N seconds")
    ap.add_argument("--out", default="dist/film.mp4")
    ap.add_argument("--only", default="")
    ap.add_argument("--cache", default=".cache/audio")
    ap.add_argument("--work", default="/tmp/film-work")
    ap.add_argument("--target", type=float, default=0, help="target runtime in minutes")
    ap.add_argument("--manifest", default="", help="narration manifest (in: skip TTS, out: write)")
    ap.add_argument("--no-tts", action="store_true",
                    help="plan with estimated durations only (no network)")
    ap.add_argument("--crf", default="0",
                    help="re-encode the joined film at this CRF (0 = stream-copy mux)")
    args = ap.parse_args()

    only = [x.strip() for x in args.only.split(",") if x.strip()] or None
    t_start = time.time()
    film = build_film(only)

    if args.timeline:
        if args.no_tts:
            for scene in film.scenes:
                scene.audio_duration = scene.estimated_speech()
        else:
            narrate(film, Path(args.cache), manifest=Path(args.manifest) if args.manifest else None)
        if args.manifest:
            write_manifest(film, Path(args.manifest))
            print(f"MANIFEST {args.manifest}")
        Path(args.timeline).parent.mkdir(parents=True, exist_ok=True)
        film.write_timeline(args.timeline)
        words = sum(len(s.narration.split()) for s in film.scenes)
        print(f"TIMELINE {hms(film.total())} · {len(film.scenes)} scenes · {words} words "
              f"· {film.total()/60:.1f} min")
        if args.target and film.total() / 60 < args.target:
            print(f"WARNING: {film.total()/60:.1f} min < target {args.target:.0f} min", file=sys.stderr)
        return

    narrate(film, Path(args.cache), manifest=Path(args.manifest) if args.manifest else None)
    if args.manifest and not args.render:
        write_manifest(film, Path(args.manifest))
    if not args.render:
        print(f"PLAN {hms(film.total())} · {len(film.scenes)} scenes")
        return

    from video_engine import render as R
    work = Path(args.work)
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True, exist_ok=True)
    total = film.total() if not args.preview else min(args.preview, film.total())
    print(f"RENDERING {hms(total)} of {hms(film.total())}")
    plan = R.render_frames(film, work / "frames", preview=args.preview)
    plan = plan[:max(1, len(plan))]
    segs = R.render_segments(plan, work / "segments")
    video = R.concat_video(segs, work, total)
    narr = R.scene_audio_track(film, plan, work)
    bed = R.bed_track(total, work)
    mix = R.mix_audio(narr, bed, total, work)
    out = Path(args.out)
    if int(args.crf) > 0:
        R.compress(video, mix, out, total, crf=int(args.crf))
    else:
        R.mux(video, mix, out, total)
    size = out.stat().st_size / 1e6
    print(f"DONE {out} · {hms(total)} · {size:.1f} MB · {time.time()-t_start:.0f}s")


if __name__ == "__main__":
    main()

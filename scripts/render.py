#!/usr/bin/env python3
"""Build the full MP4: slides → per-segment video → concat → voice-over bed → mux.

Stages (each stage can run on its own so the workflow can parallelise):
  slides   render PNG stills + segment_plan.json
  segment  encode a single slide to mp4 (with Ken Burns, progress, countdown)
  concat   concat all segment videos, build the mixed audio track, mux
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from slides import render as render_slide  # noqa: E402
from theme import hours_clock  # noqa: E402

FPS = 30
GAP = 0.45        # presentation padding added after each clip's own tail
TITLE_FADE = 0.55


# ── helpers ──────────────────────────────────────────────────────────────
def ffmpeg() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception as exc:  # pragma: no cover
        raise SystemExit(f"ffmpeg not found: {exc}")


def ffprobe() -> str:
    exe = shutil.which("ffprobe")
    if exe:
        return exe
    guess = Path(ffmpeg()).with_name("ffprobe")
    if guess.exists():
        return str(guess)
    return "ffprobe"


def run(cmd: list, quiet=True) -> None:
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode:
        raise RuntimeError("command failed: " + " ".join(map(str, cmd)) + "\n" + p.stderr[-4000:])


def probe_seconds(path: Path) -> float:
    out = subprocess.run([ffprobe(), "-v", "error", "-show_entries", "format=duration",
                          "-of", "default=nw=1:nk=1", str(path)], capture_output=True, text=True)
    try:
        return float(out.stdout.strip())
    except ValueError:
        raise RuntimeError(f"cannot probe duration of {path}\n{out.stderr}")


# ── stage: slides ────────────────────────────────────────────────────────
def stage_slides(deck_path: Path, out_dir: Path, audio_manifest: Path, preview: bool) -> dict:
    deck = json.loads(deck_path.read_text(encoding="utf-8"))
    audio = json.loads(audio_manifest.read_text(encoding="utf-8")) if audio_manifest.exists() else {}
    slides_dir = out_dir / "slides"
    slides_dir.mkdir(parents=True, exist_ok=True)
    plan = []
    now = 0.0
    for seg in deck["segments"]:
        idx = seg["index"]
        png = slides_dir / f"seg-{idx:04d}.png"
        t0 = time.time()
        render_slide(seg, deck, png)
        a = audio.get(str(idx), {})
        audio_secs = float(a.get("seconds", 0) or 0)
        if seg["layout"] == "practice":
            dur = max(float(seg.get("seconds") or 0), audio_secs + 1.2)
        else:
            dur = max(3.2, audio_secs + GAP)
        if preview:
            dur = min(dur, 2.2)
        plan.append({**seg, "audio_file": a.get("file"), "start": round(now, 3), "duration": round(dur, 3),
                     "png": str(png.relative_to(out_dir))})
        now += dur
        print(f"[slides] {idx+1:03d}/{len(deck['segments'])} {seg['layout']:<10} {dur:6.1f}s "
              f"(render {time.time()-t0:.2f}s)", flush=True)
    (out_dir / "segment_plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"[slides] total {hours_clock(now)} · segments {len(plan)}")
    return {"plan": plan, "total": now}


# ── stage: one segment ───────────────────────────────────────────────────
def drawtext_escape(text: str) -> str:
    return text.replace("\\", "\\\\").replace(":", "\\:").replace("'", "\u2019").replace("%", "\\%")


def segment_filters(seg: dict) -> str:
    dur = float(seg["duration"])
    zoom = seg.get("zoom", 0.035)
    filters = [
        f"scale={int(1920*1.15)}:-2",
        f"zoompan=z='min(1+{zoom}*on/{max(1, int(dur*FPS))},{1+zoom})':"
        f"x='iw/2-(iw/zoom/2)+{int(18)}*sin(on/240)':y='ih/2-(ih/zoom/2)+{int(10)}*cos(on/300)':"
        f"d=1:s=1920x1080:fps={FPS}",
        "format=yuv420p",
        "noise=alls=4:allf=t",
        f"fade=t=in:st=0:d={TITLE_FADE}",
    ]
    # progress bar + clock live in the safe area under the cards
    bar_y = 1042
    filters.append(f"drawbox=x=128:y={bar_y}:w=1664:h=4:color=0xCEBFA6@0.55:t=fill")
    filters.append(f"drawbox=x=128:y={bar_y}:w='1664*(t/{dur:.3f})':h=4:color=0xB04E3D@0.9:t=fill")
    if seg["layout"] == "practice":
        # big countdown centred inside the timer plate (plate: x 1380-1792, y 296-640)
        filters.append(
            "drawtext=fontfile='%s':text='%%{eif\\:trunc(max(0\\,%.3f-t)/60)\\:d\\:02}"
            "\\:%%{eif\\:trunc(mod(max(0\\,%.3f-t)\\,60))\\:d\\:02}':"
            "x=(1380+1760-tw)/2:y=368:fontsize=132:fontcolor=0xF6F1E4:enable='gte(t,0)'"
            % (str(ROOT / "assets/fonts/Lora.ttf"), dur, dur)
        )
    filters.append("format=yuv420p")
    return ",".join(filters)


def stage_segment(plan_path: Path, out_dir: Path, indices: list[int] | None, preset: str, crf: int) -> None:
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    seg_dir = out_dir / "segments"
    seg_dir.mkdir(parents=True, exist_ok=True)
    todo = [s for s in plan if indices is None or s["index"] in indices]

    def one(seg):
        out = seg_dir / f"seg-{seg['index']:04d}.mp4"
        png = out_dir / seg["png"]
        tmp = seg_dir / f"seg-{seg['index']:04d}.tmp.mp4"
        cmd = [ffmpeg(), "-hide_banner", "-loglevel", "error", "-y",
               "-loop", "1", "-framerate", str(FPS), "-i", str(png),
               "-t", f"{seg['duration']:.3f}",
               "-vf", segment_filters(seg),
               "-c:v", "libx264", "-preset", preset, "-tune", "stillimage", "-crf", str(crf),
               "-pix_fmt", "yuv420p", "-g", str(FPS * 2), "-r", str(FPS), "-an", str(tmp)]
        t0 = time.time()
        run(cmd)
        os.replace(tmp, out)
        return seg["index"], seg["duration"], time.time() - t0

    mode = os.environ.get("SEGMENT_MODE", "serial")
    t_all = time.time()
    if mode == "parallel":
        workers = int(os.environ.get("SEGMENT_WORKERS", "2"))
        with ThreadPoolExecutor(max_workers=workers) as pool:
            results = list(pool.map(one, todo))
    else:
        results = [one(s) for s in todo]
        print(f"[segment] {len(results)} clips in {time.time()-t_all:.1f}s", flush=True)
    for idx, dur, dt in results:
        print(f"[segment] seg {idx+1:03d} · {dur:6.1f}s video · {dt:5.2f}s wall · {dur/dt:5.1f}x", flush=True)
    total = sum(r[1] for r in results)
    wall = time.time() - t_all
    print(f"[segment] encoded {hours_clock(total)} of video in {wall/60:.1f} min ({total/wall:.1f}x realtime)")


# ── stage: concat + audio + mux ──────────────────────────────────────────
def build_audio(plan: list[dict], audio_dir: Path, out: Path, sample_rate: int = 48000) -> None:
    """One continuous narration bed: each clip placed at its segment start."""
    inputs = []
    filters = []
    labels = []
    for i, seg in enumerate(plan):
        start_ms = int(round(seg["start"] * 1000))
        file = audio_dir / (seg.get("audio_file") or "")
        if seg.get("audio_file") and file.exists():
            inputs += ["-i", str(file)]
            delay = start_ms
            filters.append(f"[{i}:a]aresample={sample_rate},aformat=channel_layouts=stereo,"
                           f"adelay={delay}|{delay}[a{i}]")
            labels.append(f"[a{i}]")
        else:
            duration = seg["duration"]
            inputs += ["-f", "lavfi", "-t", f"{duration:.3f}", "-i",
                       f"anullsrc=r={sample_rate}:cl=stereo"]
            filters.append(f"[{i}:a]adelay={start_ms}|{start_ms}[a{i}]")
            labels.append(f"[a{i}]")
    total = plan[-1]["start"] + plan[-1]["duration"] + 1.2
    filters.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0:dropout_transition=0,"
                   f"apad,atrim=0:{total:.3f},asetpts=N/SR/TB[voice]")
    # warm room tone: deep drone + soft high pad, both synthesised (no external assets)
    filters.append(f"anoisesrc=color=brown:sample_rate={sample_rate}:amplitude=0.055:duration={total:.3f},"
                   f"lowpass=f=520,volume=0.42[tone]")
    filters.append(f"sine=frequency=110:sample_rate={sample_rate}:duration={total:.3f},"
                   f"volume=0.075,tremolo=f=0.09:d=0.45[drone]")
    filters.append(f"sine=frequency=164.81:sample_rate={sample_rate}:duration={total:.3f},"
                   f"volume=0.040,tremolo=f=0.07:d=0.5[pad]")
    filters.append("[tone][drone][pad]amix=inputs=3:normalize=0,afade=t=in:st=0:d=4,"
                   f"afade=t=out:st={max(0, total-6):.3f}:d=6[bed]")
    filters.append("[voice][bed]amix=inputs=2:normalize=0:weights=1 0.55[mixed]")
    filters.append("[mixed]loudnorm=I=-16:TP=-1.5:LRA=11[aout]")
    run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", *inputs,
         "-filter_complex", ";".join(filters), "-map", "[aout]",
         "-c:a", "aac", "-b:a", "192k", "-ar", str(sample_rate), "-ac", "2", str(out)])
    print(f"[audio] mixed bed {hours_clock(probe_seconds(out))} → {out}")


def stage_concat(plan_path: Path, out_dir: Path, output: Path, audio_dir: Path, preview: bool) -> None:
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    seg_dir = out_dir / "segments"
    missing = [s["index"] for s in plan if not (seg_dir / f"seg-{s['index']:04d}.mp4").exists()]
    if missing:
        raise SystemExit(f"missing segment encodes: {missing[:8]}…")
    lst = out_dir / "concat.txt"
    lst.write_text("".join(f"file '{(seg_dir / f'seg-{s['index']:04d}.mp4').as_posix()}'\n" for s in plan),
                   encoding="utf-8")
    silent = out_dir / "video-silent.mp4"
    run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
         "-i", str(lst), "-c", "copy", str(silent)])
    video_secs = probe_seconds(silent)
    # re-time plan to the actual concatenated video (copy concat is frame exact per segment)
    print(f"[concat] video {hours_clock(video_secs)}")

    audio = out_dir / "audio-mix.m4a"
    build_audio(plan, audio_dir, audio)

    output.parent.mkdir(parents=True, exist_ok=True)
    chapters_md = out_dir / "chapters.txt"
    chapters_md.write_text(build_chapters(plan), encoding="utf-8")
    if preview:
        shutil.copyfile(silent, output)
        return
    run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-i", str(silent), "-i", str(audio),
         "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "copy",
         "-shortest", "-movflags", "+faststart", str(output)])
    print(f"[mux] {output} · {hours_clock(probe_seconds(output))}")


def build_chapters(plan: list[dict]) -> str:
    lines = [";FFMETADATA1"]
    for seg in plan:
        if seg.get("kind") != "chapter":
            continue
        start = int(seg["start"] * 1000)
        end = int((seg["start"] + seg["duration"]) * 1000)
        title = f"{seg.get('number','')}. {seg['title']}".strip(" .")
        lines += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={start}", f"END={end}",
                  "title=" + escape(title)]
    return "\n".join(lines) + "\n"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("stage", choices=["slides", "segment", "concat", "all"])
    ap.add_argument("--deck", default="dist/deck.json")
    ap.add_argument("--plan", default="dist/segment_plan.json")
    ap.add_argument("--out-dir", default="dist")
    ap.add_argument("--audio", default="dist/audio/manifest.json")
    ap.add_argument("--audio-dir", default="dist/audio")
    ap.add_argument("--output", default="dist/de-ngu-van-10-hki-2026-2027.mp4")
    ap.add_argument("--indices", default="", help="comma separated segment indices")
    ap.add_argument("--preset", default="medium")
    ap.add_argument("--crf", type=int, default=22)
    ap.add_argument("--preview", action="store_true")
    args = ap.parse_args()
    out_dir = Path(args.out_dir)
    indices = [int(x) for x in args.indices.split(",") if x.strip()] or None

    if args.stage == "slides":
        stage_slides(Path(args.deck), out_dir, Path(args.audio), args.preview)
    elif args.stage == "segment":
        stage_segment(out_dir / "segment_plan.json", out_dir, indices, args.preset, args.crf)
    elif args.stage == "concat":
        stage_concat(out_dir / "segment_plan.json", out_dir, Path(args.output), Path(args.audio_dir), args.preview)
    else:
        stage_slides(Path(args.deck), out_dir, Path(args.audio), args.preview)
        stage_segment(out_dir / "segment_plan.json", out_dir, indices, args.preset, args.crf)
        stage_concat(out_dir / "segment_plan.json", out_dir, Path(args.output), Path(args.audio_dir), args.preview)


if __name__ == "__main__":
    main()

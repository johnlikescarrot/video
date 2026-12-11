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

FPS = 24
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


def write_concat_list(list_path: Path, entries) -> None:
    """Write an ffmpeg concat-demuxer list with absolute entries.

    ffmpeg resolves relative ``file`` entries against the *list file's*
    directory, not the process CWD, so CWD-relative paths like
    ``dist/segments/x.mp4`` become ``dist/dist/segments/x.mp4`` and the
    concat fails with "Impossible to open". Absolute paths are always safe
    with ``-safe 0``.
    """
    list_path = Path(list_path)
    list_path.parent.mkdir(parents=True, exist_ok=True)
    list_path.write_text(
        "".join(f"file '{Path(e).resolve().as_posix()}'\n" for e in entries),
        encoding="utf-8",
    )


def probe_seconds(path: Path) -> float:
    """Read a container duration without ffprobe, so the box needs only ffmpeg."""
    try:
        proc = subprocess.run([ffprobe(), "-v", "error", "-show_entries", "format=duration",
                               "-of", "default=nw=1:nk=1", str(path)], capture_output=True, text=True)
        return float(proc.stdout.strip())
    except (ValueError, FileNotFoundError, OSError):
        pass
    decode = subprocess.run([ffmpeg(), "-hide_banner", "-i", str(path), "-f", "null", "-",
                             "-progress", "pipe:1"], capture_output=True, text=True)
    for line in decode.stdout.splitlines():
        if line.startswith("out_time_us=") or line.startswith("out_time_ms="):
            us = line.split("=", 1)[1]
            if us.isdigit():
                last = int(us)
    return round(getattr(locals().get("last", 0), "__float__", lambda: 0)() / 1_000_000, 3)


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
            dur = max(float(seg.get("seconds") or 0), audio_secs + 1.6)
        else:
            dur = max(3.6, audio_secs + GAP)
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
    zoom = seg.get("zoom", 0.03)
    filters = [
        f"scale={int(1920*1.15)}:-2",
        f"zoompan=z='min(1+{zoom}*on/{max(1, int(dur*FPS))},{1 + zoom:.4f})':"
        f"x='iw/2-(iw/zoom/2)+{int(18)}*sin(on/240)':y='ih/2-(ih/zoom/2)+{int(10)}*cos(on/300)':"
        f"d=1:s=1920x1080:fps={FPS}",
        "format=yuv420p",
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


def select_shard(plan: list[dict], shard: str) -> list[dict]:
    """Greedy balance by video duration so every CI shard does the same amount of work."""
    k, n = (int(x) for x in shard.split("/"))
    if not 1 <= k <= n:
        raise SystemExit(f"bad shard {shard}")
    bins = [[] for _ in range(n)]
    loads = [0.0] * n
    for seg in sorted(plan, key=lambda s: -(s.get("duration") or 0)):
        target = loads.index(min(loads))
        bins[target].append(seg)
        loads[target] += seg.get("duration") or 0
    chosen = {s["index"] for s in bins[k - 1]}
    return [s for s in plan if s["index"] in chosen]


def stage_segment(plan_path: Path, out_dir: Path, indices: list[int] | None, preset: str, crf: int,
                  shard: str | None = None) -> None:
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    seg_dir = out_dir / "segments"
    seg_dir.mkdir(parents=True, exist_ok=True)
    todo = [s for s in plan if indices is None or s["index"] in indices]
    if shard:
        todo = select_shard(todo, shard)
    if todo:
        print(f"[segment] shard workload {sum(s['duration'] for s in todo)/60:.1f} min "
              f"across {len(todo)} segments", flush=True)

    def one(seg):
        out = seg_dir / f"seg-{seg['index']:04d}.mp4"
        png = out_dir / seg["png"]
        tmp = seg_dir / f"seg-{seg['index']:04d}.tmp.mp4"
        cmd = [ffmpeg(), "-hide_banner", "-loglevel", "error", "-y",
               "-loop", "1", "-framerate", str(FPS), "-i", str(png),
               "-t", f"{seg['duration']:.3f}",
               "-vf", segment_filters(seg),
               "-c:v", "libx264", "-preset", preset, "-tune", "stillimage", "-crf", str(crf),
               "-profile:v", "high", "-level", "4.1",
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
    """One continuous narration bed.

    Each clip is padded/trimmed to exactly its segment duration, then all chunks are
    concatenated. That keeps speech and picture frame-aligned without a 300-input amix.
    """
    work = out.parent / "audiochunks"
    work.mkdir(parents=True, exist_ok=True)
    chunks: list[Path] = []
    silence = work / "silence.wav"
    if not silence.exists():
        run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
             "-i", f"anullsrc=r={sample_rate}:cl=stereo", "-t", "1",
             "-c:a", "pcm_s16le", str(silence)])

    silence_cache: dict[int, Path] = {}

    def silence_of(seconds: float) -> Path:
        key = int(seconds * 1000)
        path = silence_cache.get(key)
        if path is None:
            path = work / f"sil-{key:08d}.wav"
            if not path.exists():
                run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
                     "-i", f"anullsrc=r={sample_rate}:cl=stereo", "-t", f"{seconds:.3f}",
                     "-c:a", "pcm_s16le", str(path)])
            silence_cache[key] = path
        return path

    for seg in plan:
        name = seg.get("audio_file")
        src = audio_dir / name if name else None
        chunk = work / f"chunk-{seg['index']:04d}.wav"
        dur = max(0.1, float(seg["duration"]))
        if src and src.exists():
            run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-i", str(src),
                 "-af", f"aresample={sample_rate},aformat=channel_layouts=stereo,apad,atrim=0:{dur:.3f}",
                 "-c:a", "pcm_s16le", str(chunk)])
        else:
            shutil.copyfile(silence_of(dur), chunk)
        chunks.append(chunk)

    lst = work / "concat.txt"
    write_concat_list(lst, chunks)
    voice = work / "voice.wav"
    run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
         "-i", str(lst), "-c", "copy", str(voice)])
    total = probe_seconds(voice)
    print(f"[audio] voice bed {hours_clock(total)} from {len(chunks)} chunks")

    # warm room tone, synthesised (no external assets): brown noise + two soft sines
    filters = [
        f"anoisesrc=color=brown:sample_rate={sample_rate}:amplitude=0.05:duration={total:.3f},"
        f"lowpass=f=480,volume=0.40[tone]",
        f"sine=frequency=110:sample_rate={sample_rate}:duration={total:.3f},volume=0.06,"
        f"vibrato=f=0.2:d=0.4[drone]",
        f"sine=frequency=164.81:sample_rate={sample_rate}:duration={total:.3f},volume=0.032,"
        f"vibrato=f=0.14:d=0.35[pad]",
        "[tone][drone][pad]amix=inputs=3:normalize=0,afade=t=in:st=0:d=4,"
        f"afade=t=out:st={max(0, total-6):.3f}:d=6[bed]",
        "[0:a][bed]amix=inputs=2:normalize=0:weights=1 0.5,"
        "loudnorm=I=-16:TP=-1.5:LRA=11[aout]",
    ]
    run([ffmpeg(), "-hide_banner", "-loglevel", "error", "-y", "-i", str(voice),
         "-f", "lavfi", "-i", f"anullsrc=r={sample_rate}:cl=stereo",
         "-filter_complex", ";".join(filters), "-map", "[aout]",
         "-c:a", "aac", "-b:a", "160k", "-ar", str(sample_rate), "-ac", "2", str(out)])
    print(f"[audio] mixed bed {hours_clock(probe_seconds(out))} → {out}")


def stage_concat(plan_path: Path, out_dir: Path, output: Path, audio_dir: Path, preview: bool) -> None:
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    seg_dir = out_dir / "segments"
    missing = [s["index"] for s in plan if not (seg_dir / f"seg-{s['index']:04d}.mp4").exists()]
    if missing:
        raise SystemExit(f"missing segment encodes: {missing[:8]}…")
    lst = out_dir / "concat.txt"
    clips = [seg_dir / ("seg-%04d.mp4" % seg["index"]) for seg in plan]
    write_concat_list(lst, clips)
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
    ap.add_argument("--preset", default="veryfast")
    ap.add_argument("--crf", type=int, default=23)
    ap.add_argument("--shard", default="", help="k/N — encode only this shard")
    ap.add_argument("--preview", action="store_true")
    args = ap.parse_args()
    out_dir = Path(args.out_dir)
    indices = [int(x) for x in args.indices.split(",") if x.strip()] or None

    if args.stage == "slides":
        stage_slides(Path(args.deck), out_dir, Path(args.audio), args.preview)
    elif args.stage == "segment":
        stage_segment(out_dir / "segment_plan.json", out_dir, indices, args.preset, args.crf, args.shard or None)
    elif args.stage == "concat":
        stage_concat(out_dir / "segment_plan.json", out_dir, Path(args.output), Path(args.audio_dir), args.preview)
    else:
        stage_slides(Path(args.deck), out_dir, Path(args.audio), args.preview)
        stage_segment(out_dir / "segment_plan.json", out_dir, indices, args.preset, args.crf, args.shard or None)
        stage_concat(out_dir / "segment_plan.json", out_dir, Path(args.output), Path(args.audio_dir), args.preview)


if __name__ == "__main__":
    main()

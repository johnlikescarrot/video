#!/usr/bin/env python3
"""
film.py — turn scene plates into an MP4 segment.

  plan      read the content modules, resolve scenes and timings, write plans
  images    render every scene plate to disk (parallel across processes)
  encode    encode one reel to MP4 (silent film track, optional narration mix)
  shots     render a handful of scenes as PNGs for design review
  concat    stitch reel MP4s + chapter metadata into the final film
  report    write a human-readable build report

The render is intentionally CPU-only and deterministic: same plates + same
timings produce a byte-comparable film modulo encoder threads.

Motion grammar (from OpenDesign motion-design craft notes):
  * every scene gets a slow camera drift (Ken Burns) so a still never reads as
    a dead slide; drift direction alternates per scene index,
  * a 0.7 s fade-in and 0.9 s fade-out bridge scenes (fades are also the
    scene-change structure),
  * film grain at low strength keeps large cream areas from banding,
  * the last 1.6 s of a scene is a "reading hold": drift slows, no cuts.
"""

from __future__ import annotations

import argparse
import concurrent.futures as cf
import hashlib
import importlib
import json
import math
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT))

from render.scenes import build_cache, render_scene  # noqa: E402
from film_modules import load_reels, reel_total  # noqa: E402

PLATE_W, PLATE_H = 2560, 1440
OUT_W, OUT_H = 1920, 1080
FPS = 25

# ---------------------------------------------------------------------------
# ffmpeg discovery
# ---------------------------------------------------------------------------
def ffmpeg_bin() -> str:
    env = os.environ.get("FFMPEG_BIN")
    if env and Path(env).exists():
        return env
    for cand in ("ffmpeg", "/tmp/ffmpeg"):
        p = shutil.which(cand) if not cand.startswith("/") else cand
        if p and Path(p).exists():
            return p
    raise RuntimeError("ffmpeg not found (set FFMPEG_BIN)")


def ffprobe_bin() -> str:
    env = os.environ.get("FFPROBE_BIN")
    if env and Path(env).exists():
        return env
    p = shutil.which("ffprobe")
    if p:
        return p
    # imageio-ffmpeg ships ffmpeg only; fall back to parsing ffmpeg stderr
    return ""


def run(cmd: list[str], quiet: bool = False) -> None:
    if not quiet:
        print("$", " ".join(str(c) for c in cmd[:12]), "..." if len(cmd) > 12 else "",
              flush=True)
    p = subprocess.run([str(c) for c in cmd], capture_output=True, text=True)
    if p.returncode != 0:
        raise RuntimeError(f"command failed ({p.returncode}): {' '.join(map(str, cmd))}\n"
                           f"{(p.stderr or '')[-6000:]}")


def probe_duration(path: str | Path) -> float:
    path = str(path)
    probe = ffprobe_bin()
    if probe:
        p = subprocess.run([probe, "-v", "error", "-show_entries", "format=duration",
                            "-of", "default=nw=1:nk=1", path],
                           capture_output=True, text=True)
        try:
            return float(p.stdout.strip())
        except ValueError:
            pass
    p = subprocess.run([ffmpeg_bin(), "-hide_banner", "-i", path, "-f", "null", "-"],
                       capture_output=True, text=True)
    for line in (p.stderr or "").splitlines():
        if "Duration:" in line:
            hms = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = hms.split(":")
            return int(h) * 3600 + int(m) * 60 + float(s)
    return 0.0


# ---------------------------------------------------------------------------
# plan
# ---------------------------------------------------------------------------
def sha(text: str) -> str:
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:16]


def load_audio_dir(path: Path) -> dict[str, float]:
    out: dict[str, float] = {}
    if not path.exists():
        return out
    for f in sorted(path.glob("*.json")):
        try:
            meta = json.loads(f.read_text(encoding="utf-8"))
            out[meta["scene_id"]] = float(meta["seconds"])
        except Exception:
            continue
    return out


def cmd_plan(args) -> None:
    reels = load_reels()
    audio_dirs = [Path(x) for x in args.audio.split(",") if x]
    measured: dict[str, float] = {}
    for d in audio_dirs:
        measured.update(load_audio_dir(d))
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    index = []
    grand = 0.0
    offset = 0.0
    audio_queue: list[dict] = []
    for reel in reels:
        scenes = []
        total = 0.0
        for sc in reel.scenes:
            dur = float(sc.get("duration") or 0) or None
            if dur is None:
                m = measured.get(sc["id"])
                from content.film.common import scene_duration
                dur = scene_duration(sc, measured=m)
            dur = round(dur, 3)
            scenes.append({"id": sc["id"], "kind": sc.get("kind"), "seconds": dur,
                           "start": round(offset + total, 3),
                           "measured": sc["id"] in measured,
                           "caption": sc.get("caption") or sc.get("title", "")[:90],
                           "progress": sc.get("progress", 0.0)})
            total += dur
        grand += total
        plan = {
            "key": reel.key, "title": reel.title, "order": reel.order,
            "scenes": scenes, "total_seconds": round(total, 3),
            "start_seconds": round(offset, 3),
            "end_seconds": round(offset + total, 3),
        }
        (out_dir / f"reel-{reel.order:02d}.json").write_text(
            json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
        index.append({k: plan[k] for k in ("key", "title", "order", "total_seconds",
                                           "start_seconds", "end_seconds")})
        # per-scene content hash: plate rendering must be cached by content
        for sc in reel.scenes:
            sc["_hash"] = sha(json.dumps(sc, ensure_ascii=False, sort_keys=True,
                                         default=str))
        (out_dir / f"scenes-{reel.order:02d}.json").write_text(
            json.dumps({"key": reel.key, "scenes": reel.scenes}, ensure_ascii=False,
                       indent=1), encoding="utf-8")
        for sc in reel.scenes:
            if sc.get("narration"):
                audio_queue.append({
                    "id": sc["id"], "reel": reel.key, "narration": sc["narration"],
                    "header_right": sc.get("header_right", ""),
                })
        offset += total
    (out_dir / "index.json").write_text(
        json.dumps({"generated": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                    "total_seconds": round(grand, 3),
                    "reels": index,
                    "measured_scenes": len(measured)}, ensure_ascii=False, indent=1),
        encoding="utf-8")
    (out_dir / "audio-queue.json").write_text(
        json.dumps({"scenes": audio_queue}, ensure_ascii=False, indent=1),
        encoding="utf-8")
    # global playlist: scene timings for subtitles and YouTube chapters
    playlist = {"total_seconds": round(grand, 3), "scenes": []}
    for plan in sorted((json.loads(p.read_text(encoding="utf-8"))
                        for p in out_dir.glob("reel-*.json")),
                       key=lambda p: p["order"]):
        for sc in plan["scenes"]:
            playlist["scenes"].append({"id": sc["id"], "start": sc["start"],
                                       "seconds": sc["seconds"]})
    (out_dir / "playlist.json").write_text(json.dumps(playlist, ensure_ascii=False,
                                                      indent=1), encoding="utf-8")
    print(f"planned {len(index)} reels · {grand / 60:.1f} min "
          f"({grand / 3600:.2f} h) · {len(measured)} measured narrations · "
          f"{len(audio_queue)} narrations queued")


def cmd_list(args) -> None:
    reels = load_reels()
    for r in reels:
        print(f"{r.order:02d}  {r.key:<18} {reel_total(r) / 60:7.2f} min  "
              f"{len(r.scenes):3d} scenes  {r.title}")
    print(f"total {sum(reel_total(r) for r in reels) / 60:.2f} min")


# ---------------------------------------------------------------------------
# images
# ---------------------------------------------------------------------------
def _render_one(job: tuple) -> tuple:
    path, scene, scale = job
    cache = build_cache()
    img = render_scene(scene, cache)
    if scale != 1.0:
        img = img.resize((int(PLATE_W * scale), int(PLATE_H * scale)), 1)
    img.save(path, "JPEG", quality=93, optimize=False) if str(path).endswith(".jpg") \
        else img.save(path)
    return path, img.size


def cmd_images(args) -> None:
    reels = load_reels()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    jobs = []
    for reel in reels:
        if args.reel and args.reel != reel.key and str(reel.order) != args.reel:
            continue
        for idx, sc in enumerate(reel.scenes):
            name = f"{reel.order:02d}-{idx:04d}-{sc['id']}.jpg"
            path = out / name
            if path.exists() and not args.force:
                continue
            jobs.append((path, sc, args.scale))
    print(f"rendering {len(jobs)} plates with {args.workers} workers")
    t0 = time.time()
    with cf.ProcessPoolExecutor(max_workers=args.workers) as ex:
        for i, (path, size) in enumerate(ex.map(_render_one, jobs), 1):
            if i % 20 == 0 or i == len(jobs):
                print(f"  {i}/{len(jobs)} plates · {time.time() - t0:.1f}s", flush=True)
    print(f"plates done in {time.time() - t0:.1f}s")


# ---------------------------------------------------------------------------
# encode
# ---------------------------------------------------------------------------
ZOOM_EXPR = [
    # (zoom direction, pan direction) — cycled per scene index
    ("in", "right"), ("out", "left"), ("in", "up"), ("out", "down"),
    ("in", "left"), ("out", "right"), ("in", "down"), ("out", "up"),
]


def camera_filter(index: int, seconds: float) -> str:
    """Ken Burns over the 2560x1440 plate using crop expressions in `t`.

    crop is evaluated per frame from real timestamps (zoompan cannot read t),
    so the plate never looks frozen and the motion is deterministic.
    """
    zoom_dir, pan_dir = ZOOM_EXPR[index % len(ZOOM_EXPR)]
    zoom_amt = 0.030 + 0.004 * (index % 4)      # 3.0–4.2 % over the scene
    pan = 26 + 6 * (index % 3)                  # plate pixels of drift
    d = max(0.8, seconds - 0.2)
    ease = f"(0.5-0.5*cos(PI*min(t/{d:.3f}\\,1)))"
    if zoom_dir == "in":
        z = f"(1-{zoom_amt:.4f}*{ease})"
    else:
        z = f"(1-{zoom_amt:.4f}*(1-{ease}))"
    dx, dy = {"right": (f"{pan}*(2*{ease}-1)", "0"),
              "left": (f"-{pan}*(2*{ease}-1)", "0"),
              "up": ("0", f"-{pan}*(2*{ease}-1)"),
              "down": ("0", f"{pan}*(2*{ease}-1)")}[pan_dir]
    fade_in = 0.7 if index > 0 else 1.4
    fade_out = 0.9
    fade_at = max(0.2, seconds - fade_out - 0.1)
    return ",".join([
        f"crop=w='trunc(iw*{z}/2)*2':h='trunc(ih*{z}/2)*2'"
        f":x='(iw-ow)/2+{dx}':y='(ih-oh)/2+{dy}'",
        f"scale={OUT_W}:{OUT_H}:flags=bicubic",
        "noise=alls=3:allf=t",
        f"fade=t=in:st=0:d={fade_in}",
        f"fade=t=out:st={fade_at:.3f}:d={fade_out}",
        "format=yuv420p",
    ])


def encode_scene(img: Path, seconds: float, index: int, out: Path,
                 preset: str, crf: int) -> None:
    vf = camera_filter(index, seconds)
    run([
        ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
        "-loop", "1", "-framerate", str(FPS), "-i", str(img),
        "-t", f"{seconds:.3f}",
        "-vframes", str(max(1, int(round(seconds * FPS)))),
        "-vf", vf, "-an",
        "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
        "-tune", "stillimage", "-x264-params", "keyint=250:min-keyint=25:scenecut=0",
        "-r", str(FPS), "-pix_fmt", "yuv420p",
        "-threads", "2", str(out),
    ])


def concat_copy(parts: list[Path], out: Path, audio: Path | None = None) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    lst = out.with_suffix(".txt")
    lst.write_text("".join(f"file '{p.as_posix()}'\n" for p in parts), encoding="utf-8")
    cmd = [ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
           "-f", "concat", "-safe", "0", "-i", str(lst)]
    if audio:
        cmd += ["-i", str(audio), "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
                "-shortest"]
    else:
        cmd += ["-map", "0:v:0", "-c:v", "copy", "-an"]
    cmd += ["-movflags", "+faststart", str(out)]
    run(cmd)


def build_silence(seconds: float, out: Path) -> Path:
    run([ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
         "-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo",
         "-t", f"{seconds:.3f}", "-c:a", "aac", "-b:a", "64k", str(out)])
    return out


def cmd_encode(args) -> None:
    plan_path = Path(args.plan)
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    plate_dir = Path(args.plates)
    reel = plan["key"]
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    preset = args.preset
    crf = args.crf

    # optional narration tracks (one per scene) → chapter file for mixing
    audio_dir = Path(args.audio) if args.audio else None
    audio_files = {}
    if audio_dir and audio_dir.exists():
        for f in audio_dir.iterdir():
            if f.suffix in (".mp3", ".wav", ".m4a", ".opus"):
                audio_files[f.stem.split("--")[0]] = f

    parts_dir = out / f"parts-{reel}"
    parts_dir.mkdir(exist_ok=True)

    def one(i_scene):
        i, sc = i_scene
        img = plate_dir / f"{plan['order']:02d}-{i:04d}-{sc['id']}.jpg"
        if not img.exists():
            cands = list(plate_dir.glob(f"*-{sc['id']}.jpg")) + \
                    list(plate_dir.glob(f"*-{sc['id']}.png"))
            if not cands:
                raise FileNotFoundError(f"missing plate for {sc['id']} in {plate_dir}")
            img = cands[0]
        part = parts_dir / f"{i:04d}.mp4"
        if not (part.exists() and not args.force):
            encode_scene(img, sc["seconds"], i, part, preset, crf)
        return i, part

    todo = list(enumerate(plan["scenes"]))
    with cf.ThreadPoolExecutor(max_workers=args.workers) as ex:
        for i, part in ex.map(one, todo):
            if i % 10 == 0:
                print(f"  encoded scene {i + 1}/{len(todo)}", flush=True)

    parts = [parts_dir / f"{i:04d}.mp4" for i in range(len(plan["scenes"]))]
    silent = out / f"silent-{reel}.mp4"
    if audio_files:
        # build per-scene audio, pad/trim to the scene duration, then concat
        a_parts = []
        mix_dir = out / f"audio-{reel}"
        mix_dir.mkdir(exist_ok=True)
        for i, sc in enumerate(plan["scenes"]):
            dest = mix_dir / f"{i:04d}.m4a"
            a = audio_files.get(sc["id"])
            dur = sc["seconds"]
            if a is None:
                build_silence(dur, dest)
            elif not dest.exists() or args.force:
                run([ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
                     "-i", str(a), "-af",
                     f"aresample=48000,apad,atrim=0:{dur:.3f},aformat=channel_layouts=stereo",
                     "-c:a", "aac", "-b:a", "128k", str(dest)])
            a_parts.append(dest)
        a_lst = mix_dir / "concat.txt"
        a_lst.write_text("".join(f"file '{p.as_posix()}'\n" for p in a_parts),
                         encoding="utf-8")
        full_audio = out / f"narration-{reel}.m4a"
        run([ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
             "-f", "concat", "-safe", "0", "-i", str(a_lst), "-c:a", "copy",
             str(full_audio)])
        concat_copy(parts, silent, full_audio)
    else:
        concat_copy(parts, silent)
    print(f"reel {reel}: {plan['total_seconds'] / 60:.2f} min → {silent}")


# ---------------------------------------------------------------------------
# concat reels into the film
# ---------------------------------------------------------------------------
def cmd_concat(args) -> None:
    index = json.loads(Path(args.index).read_text(encoding="utf-8"))
    out = Path(args.out)
    parts = [Path(args.dir) / f"silent-{r['key']}.mp4" for r in sorted(index["reels"], key=lambda r: r["order"])]
    missing = [p for p in parts if not p.exists()]
    if missing:
        raise FileNotFoundError(f"missing reels: {missing}")
    concat_copy(parts, out)
    print(f"film: {out} · {probe_duration(out) / 60:.2f} min")


def cmd_report(args) -> None:
    index = json.loads(Path(args.index).read_text(encoding="utf-8"))
    plan_dir = Path(args.plan)
    lines = ["# Build report", "",
             f"- generated: {index['generated']}",
             f"- planned runtime: {index['total_seconds'] / 60:.2f} min "
             f"({index['total_seconds'] / 3600:.2f} h)",
             f"- measured narrations: {index['measured_scenes']}",
             "", "| # | reel | scenes | start | length |", "|---|---|---|---|---|"]
    for r in sorted(index["reels"], key=lambda r: r["order"]):
        scenes = json.loads((plan_dir / f"scenes-{r['order']:02d}.json")
                            .read_text(encoding="utf-8"))["scenes"]
        lines.append(f"| {r['order']:02d} | {r['title']} | {len(scenes)} | "
                     f"{r['start_seconds'] / 60:.1f} min | {r['total_seconds'] / 60:.1f} min |")
    Path(args.out).write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))


# ---------------------------------------------------------------------------
# shots (design review)
# ---------------------------------------------------------------------------
def cmd_shots(args) -> None:
    reels = load_reels()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    cache = build_cache()
    wanted = set(args.scene)
    for reel in reels:
        for i, sc in enumerate(reel.scenes):
            if wanted and sc["id"] not in wanted and str(i) not in wanted:
                continue
            img = render_scene(sc, cache)
            if args.scale != 1.0:
                img = img.resize((int(img.width * args.scale), int(img.height * args.scale)), 1)
            img.save(out / f"{reel.order:02d}-{i:04d}-{sc['id']}.png")
            print("shot", sc["id"])


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("plan")
    p.add_argument("--out", default="build/plan")
    p.add_argument("--audio", default="", help="comma separated audio meta dirs")
    p.set_defaults(func=cmd_plan)

    p = sub.add_parser("list")
    p.set_defaults(func=cmd_list)

    p = sub.add_parser("images")
    p.add_argument("--out", default="build/plates")
    p.add_argument("--reel", default="")
    p.add_argument("--scale", type=float, default=1.0)
    p.add_argument("--workers", type=int, default=os.cpu_count() or 2)
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_images)

    p = sub.add_parser("encode")
    p.add_argument("--plan", required=True)
    p.add_argument("--plates", default="build/plates")
    p.add_argument("--out", default="build/reels")
    p.add_argument("--audio", default="")
    p.add_argument("--preset", default="ultrafast")
    p.add_argument("--crf", type=int, default=23)
    p.add_argument("--workers", type=int, default=2)
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_encode)

    p = sub.add_parser("concat")
    p.add_argument("--index", default="build/plan/index.json")
    p.add_argument("--dir", default="build/reels")
    p.add_argument("--out", default="dist/film.mp4")
    p.set_defaults(func=cmd_concat)

    p = sub.add_parser("report")
    p.add_argument("--index", default="build/plan/index.json")
    p.add_argument("--plan", default="build/plan")
    p.add_argument("--out", default="build/report.md")
    p.set_defaults(func=cmd_report)

    p = sub.add_parser("shots")
    p.add_argument("--scene", nargs="*", default=[])
    p.add_argument("--out", default="build/shots")
    p.add_argument("--scale", type=float, default=0.5)
    p.set_defaults(func=cmd_shots)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()

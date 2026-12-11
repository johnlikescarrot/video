"""Stage C — animate stills, mux narration, concatenate to final.mp4.

Per block:
  ffmpeg zoompan (Ken Burns; motion target chosen deterministically per block)
  + xfade into the next block (the transition IS the exit — no fade-outs)
  + narration concatenated with exact silence padding

Chapter files are cut at ~13-minute marks so no single ffmpeg process has to
hold 90+ minutes of runtime state, and so a failed chapter can be retried alone.
"""
from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_scenes as bs  # noqa: E402
from ffprobe_lite import duration as probe_duration  # noqa: E402

STILLS = os.path.join(bs.CACHE, "stills")
WORK = bs.WORK_DIR
OUT = os.path.join(bs.ROOT, "output")
FPS = bs.FPS
TAIL = 1.1          # seconds of air after narration ends, per block
HEAD = 0.35         # seconds of air before narration starts
XFADE = 0.5         # crossfade length between blocks
CHAPTER_SECONDS = 13 * 60

ENCODE = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
          "-pix_fmt", "yuv420p", "-profile:v", "high", "-g", "50",
          "-x264-params", "keyint=50:min-keyint=25:scenecut=0"]


def ffmpeg(args, **kw):
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"] + args
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


def chapter_index(plan):
    """Split the plan into chapters that respect block boundaries."""
    chapters, cur, acc = [], [], 0.0
    for b in plan:
        cur.append(b)
        acc += b["duration"] + TAIL + HEAD
        if acc >= CHAPTER_SECONDS:
            chapters.append(cur)
            cur, acc = [], 0.0
    if cur:
        chapters.append(cur)
    return chapters


def ken_burns(block: dict, still: str, dest: str) -> float:
    dur = block["duration"] + TAIL + HEAD
    frames = max(2, int(round(dur * FPS)))
    # deterministic motion variety keyed off the block identity
    h = int.from_bytes(block["scene"].encode()[:4], "big") + block["index"] * 7
    zrate = 0.00016 + 0.00006 * (h % 3)          # 1.0 → ~1.06 over a minute
    zoom = f"min(1.0+{zrate:.6f}*on,1.10)"
    style = h % 4
    if style == 0:
        x, y = "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
    elif style == 1:
        x, y = f"(iw-iw/zoom)*(on/{frames})", "ih/2-(ih/zoom/2)"
    elif style == 2:
        x, y = "iw/2-(iw/zoom/2)", f"(ih-ih/zoom)*(on/{frames})"
    else:
        x, y = f"(iw-iw/zoom)*(1-on/{frames})", f"(ih-ih/zoom)*(on/{frames})"
    vf = (f"zoompan=z='{zoom}':d={frames}:x='{x}':y='{y}':s=1920x1080:fps={FPS},"
          f"format=yuv420p")
    ffmpeg(["-loop", "1", "-framerate", str(FPS), "-i", still, "-vf", vf,
            "-t", f"{dur:.3f}", "-an", *ENCODE, dest])
    return dur


def audio_block(block: dict, dest: str, meta: dict) -> float:
    dur = block["duration"] + TAIL + HEAD
    info = meta.get(f"{block['scene']}_{block['index']:02d}", {})
    src = info.get("audio", "")
    if src and os.path.exists(src):
        pad = dur - info.get("duration", 0)
        ffmpeg(["-i", src, "-af",
                f"adelay={int(HEAD*1000)}|{int(HEAD*1000)},apad=pad_dur={max(0.0, pad):.2f}",
                "-t", f"{dur:.3f}", "-ar", "48000", "-ac", "1", "-c:a", "aac", "-b:a", "128k", dest])
    else:
        ffmpeg(["-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono",
                "-t", f"{dur:.3f}", "-ar", "48000", "-ac", "1", "-c:a", "aac", "-b:a", "96k", dest])
    return dur


def build_chapter(idx: int, blocks, meta) -> str:
    os.makedirs(WORK, exist_ok=True)
    segs, audio_segs = [], []
    for j, b in enumerate(blocks):
        still = os.path.join(STILLS, f"{b['scene']}_{b['index']:02d}.png")
        if not os.path.exists(still):
            raise SystemExit(f"missing still {still} — run render_stills.py first")
        v = os.path.join(WORK, f"ch{idx:02d}_seg{j:02d}.mp4")
        a = os.path.join(WORK, f"ch{idx:02d}_seg{j:02d}.m4b")
        if not os.path.exists(v) or not os.path.exists(a):
            ken_burns(b, still, v)
            audio_block(b, a, meta)
        segs.append(v)
        audio_segs.append(a)

    # video: xfade chain (the crossfade is the scene exit)
    listing = os.path.join(WORK, f"ch{idx:02d}_video.txt")
    with open(listing, "w") as fh:
        for s in segs:
            fh.write(f"file '{os.path.abspath(s)}'\n")
    audio_list = os.path.join(WORK, f"ch{idx:02d}_audio.txt")
    with open(audio_list, "w") as fh:
        for s in audio_segs:
            fh.write(f"file '{os.path.abspath(s)}'\n")

    if len(segs) == 1:
        video_only = segs[0]
    else:
        # simple, robust approach: concat with 0.5s crossfades via xfade chain
        inputs, filters = [], []
        total = 0.0
        for k, s in enumerate(segs):
            inputs += ["-i", s]
            total += max(0.1, sum(1 for _ in []) or _mp4_duration(s))
        cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
        for s in segs:
            cmd += ["-i", s]
        durs = [_mp4_duration(s) for s in segs]
        fc, last = [], None
        for k in range(len(segs) - 1):
            off = sum(durs[:k + 1]) - XFADE * (k + 1)
            a_in = f"[{k}:v]" if k == 0 else f"[v{k}]"
            fc.append(f"{a_in}[{k+1}:v]xfade=transition=fade:duration={XFADE}:offset={max(0.0, off):.3f}[v{k+1}]")
            last = f"[v{k+1}]"
        cmd += ["-filter_complex", ";".join(fc), "-map", last, *ENCODE, "-an",
                "-t", f"{sum(durs) - XFADE * (len(segs) - 1):.3f}",
                os.path.join(WORK, f"ch{idx:02d}_video.mp4")]
        subprocess.run(cmd, check=True, capture_output=True, text=True)
        video_only = os.path.join(WORK, f"ch{idx:02d}_video.mp4")

    chapter_audio = os.path.join(WORK, f"ch{idx:02d}_audio.m4b")
    ffmpeg(["-f", "concat", "-safe", "0", "-i", audio_list, "-c", "copy", chapter_audio])

    chapter = os.path.join(WORK, f"chapter_{idx:02d}.mp4")
    ffmpeg(["-i", video_only, "-i", chapter_audio,
            "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ac", "1", "-ar", "48000",
            "-shortest", "-movflags", "+faststart", chapter])
    # free the per-segment intermediates: a 150-block film would otherwise keep
    # ~1.5 GB of segments on disk while the later chapters render
    for f in segs + audio_segs:
        try:
            os.remove(f)
        except OSError:
            pass
    return chapter


def _mp4_duration(path: str) -> float:
    return probe_duration(path)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", type=int, default=None, help="build a single chapter index")
    ap.add_argument("--max-chapter-seconds", type=int, default=None,
                    help="match the value used by the planner job")
    ap.add_argument("--no-final", action="store_true")
    args = ap.parse_args()
    meta_path = os.path.join(bs.CACHE, "audio_meta.json")
    meta = json.load(open(meta_path)) if os.path.exists(meta_path) else {}
    plan = json.load(open(os.path.join(bs.CACHE, "plan.json"))) if os.path.exists(
        os.path.join(bs.CACHE, "plan.json")) else bs.build_plan()
    if args.max_chapter_seconds:
        globals()["CHAPTER_SECONDS"] = args.max_chapter_seconds
    chapters = chapter_index(plan)
    print(f"[assemble] {len(chapters)} chapters, {len(plan)} blocks, "
          f"{sum(b['duration'] for b in plan)/60:.1f} min of narration")
    built = []
    for i, blocks in enumerate(chapters):
        if args.only is not None and i != args.only:
            continue
        t0 = time.time()
        path = build_chapter(i, blocks, meta)
        built.append(path)
        print(f"[assemble] chapter {i:02d}  {len(blocks):>2} blocks  "
              f"{_mp4_duration(path)/60:5.1f} min  ({time.time()-t0:.0f}s)")
    if args.no_final or len(built) <= 1:
        return 0
    listing = os.path.join(WORK, "final.txt")
    with open(listing, "w") as fh:
        for p in sorted(built):
            fh.write(f"file '{os.path.abspath(p)}'\n")
    os.makedirs(OUT, exist_ok=True)
    final = os.path.join(OUT, "final.mp4")
    ffmpeg(["-f", "concat", "-safe", "0", "-i", listing, "-c", "copy",
            "-movflags", "+faststart", final])
    print(f"[assemble] final: {final}  {_mp4_duration(final)/60:.1f} min  "
          f"{os.path.getsize(final)/1e6:.0f} MB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

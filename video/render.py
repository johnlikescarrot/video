# -*- coding: utf-8 -*-
"""render.py — deterministic frame renderer → ffmpeg (rawvideo pipe).

Composition clock model (HyperFrames philosophy): every frame is a pure
function of global time t; audio duration drives the timeline.

Usage:
  python3 video/render.py --seg 1 [--fps 25] [--out dist/seg1.mp4] [--limit 50]
"""
import argparse
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image  # noqa: E402
from scenes import build_scene  # noqa: E402
from theme import W, H  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def render_segment(seg_no, fps=25, out_path=None, limit_frames=None):
    seg_dir = os.path.join(ROOT, "build", f"seg{seg_no}")
    with open(os.path.join(seg_dir, "blocks.json"), encoding="utf-8") as fh:
        meta = json.load(fh)
    blocks = meta["blocks"]
    total = meta["total_dur"]
    n_frames = int(round(total * fps))
    if limit_frames:
        n_frames = min(n_frames, limit_frames)
    out_path = out_path or os.path.join(ROOT, "dist", f"seg{seg_no}.mp4")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    narration = os.path.join(seg_dir, "narration.wav")

    import ffutil
    total_s = n_frames / fps
    cmd = [ffutil.ffmpeg_exe(), "-y", "-v", "error",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(fps), "-i", "-",
           "-i", narration,
           "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-tune", "stillimage",
           "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-af", "apad",
           "-t", f"{total_s:.3f}", "-movflags", "+faststart", out_path]
    err_log = out_path + ".ffmpeg.log"
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=open(err_log, "wb"))

    scene = None
    cur_idx = None
    n = len(blocks)
    for i in range(n_frames):
        t = i / fps
        # locate block (timeline is sorted & contiguous)
        lo, hi = 0, n - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if blocks[mid]["start"] <= t:
                lo = mid
            else:
                hi = mid - 1
        b = blocks[lo]
        if cur_idx != b["idx"]:
            cur_idx = b["idx"]
            fields = dict(b["fields"])
            fields.setdefault("bullets", [])
            scene = build_scene({"type": b["type"], "say": b.get("say", ""), **fields},
                                {"seg_no": seg_no, "blk_no": f"{b['idx'] + 1}/{n}"})
        local_t = t - b["start"]
        progress = (b["idx"] + min(1.0, local_t / b["dur"] if b["dur"] else 1)) / n
        frame = scene.compose(local_t, progress=progress, footer=True)
        try:
            proc.stdin.write(frame.tobytes())
        except BrokenPipeError:
            tail = open(err_log, "rb").read()[-2000:] if os.path.exists(err_log) else b""
            raise RuntimeError(f"ffmpeg pipe broke at frame {i}: {tail!r}")
        if i % 500 == 0:
            print(f"[render] seg{seg_no} frame {i}/{n_frames} ({t/60:.1f}/{total/60:.1f} min)",
                  flush=True)
    proc.stdin.close()
    ret = proc.wait()
    if ret != 0:
        tail = open(err_log, "rb").read()[-2000:] if os.path.exists(err_log) else b""
        raise RuntimeError(f"ffmpeg exited {ret}: {tail!r}")
    print(f"[render] seg{seg_no} done → {out_path}")
    return out_path


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--seg", type=int, required=True)
    ap.add_argument("--fps", type=int, default=25)
    ap.add_argument("--out", default=None)
    ap.add_argument("--limit", type=int, default=None, help="smoke: only N frames")
    a = ap.parse_args()
    render_segment(a.seg, fps=a.fps, out_path=a.out, limit_frames=a.limit)

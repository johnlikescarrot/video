"""Stage A — render one still per block at full 1920×1080 quality.

Stills are content-addressed: re-running after a content edit only re-renders
the blocks that actually changed, which is what makes the PR-per-concern
workflow cheap on Actions minutes.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import time
from concurrent.futures import ProcessPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_scenes as bs  # noqa: E402
import palette_renderer as pr  # noqa: E402

STILLS = os.path.join(bs.CACHE, "stills")


def still_path(block: dict) -> str:
    return os.path.join(STILLS, f"{block['scene']}_{block['index']:02d}.png")


def _signature(block: dict) -> str:
    """Hash the block content after the scene has entered its hold state."""
    scene = bs.scene_for(block)
    payload = repr((scene.scene_id, scene.eyebrow, scene.footer, scene.date,
                    scene.tier, scene.ghost, [repr(e) for e in scene.elements]))
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:20]


def _render_one(item) -> tuple:
    block, force = item
    path = still_path(block)
    sig_path = path + ".sig"
    sig = _signature(block)
    if not force and os.path.exists(path) and os.path.exists(sig_path):
        if open(sig_path).read().strip() == sig:
            return path, "cached"
    scene = bs.scene_for(block)
    t0 = time.time()
    # hold state: everything has entered (last element may start late)
    t = max([e.start + e.dur for e in scene.elements] or [1.0]) + 0.15
    img = pr.compose(scene, t)
    pr.save_png(img, path)
    open(sig_path, "w").write(sig)
    return path, f"{time.time() - t0:.2f}s"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--jobs", type=int, default=int(os.environ.get("JOBS", os.cpu_count() or 2)))
    ap.add_argument("--limit", type=int, default=0, help="render only the first N blocks (CI smoke)")
    args = ap.parse_args()
    os.makedirs(STILLS, exist_ok=True)
    plan = bs.build_plan()
    if args.limit:
        plan = plan[:args.limit]
    pr.background()  # build the paper texture once, before forking
    work = [(b, args.force) for b in plan]
    order = {f"{b['scene']}_{b['index']:02d}": i for i, b in enumerate(plan)}
    done = 0
    if args.jobs > 1:
        with ProcessPoolExecutor(max_workers=args.jobs) as ex:
            for path, note in ex.map(_render_one, work):
                done += 1
                print(f"[stills] {done:>3}/{len(work)}  {os.path.basename(path):<26} {note}")
    else:
        for item in work:
            path, note = _render_one(item)
            done += 1
            print(f"[stills] {done:>3}/{len(work)}  {os.path.basename(path):<26} {note}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

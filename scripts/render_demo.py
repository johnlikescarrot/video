#!/usr/bin/env python3
"""Render sample plates from a module, for visual design review."""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT))

from render.scenes import build_cache, render_scene  # noqa: E402


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--module", default="content.demo")
    ap.add_argument("--out", default="dist/demo")
    ap.add_argument("--scale", type=float, default=0.5)
    args = ap.parse_args()

    import importlib
    mod = importlib.import_module(args.module)
    reel = mod.REEL
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    cache = build_cache()
    for i, scene in enumerate(reel):
        scene["_index"] = i
        img = render_scene(scene, cache)
        if args.scale != 1.0:
            img = img.resize((int(img.width * args.scale), int(img.height * args.scale)),
                             resample=1)
        name = f"{i:02d}-{scene['kind']}-{scene['id']}.png"
        img.save(out / name)
        print("wrote", out / name)


if __name__ == "__main__":
    main()

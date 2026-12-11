"""Load the content modules that make up the film.

`content/film/__init__.py` exposes REELS — the ordered list of Reel objects.
The loader is intentionally forgiving while content is being written: a reel
module that does not exist yet is skipped with a warning, but a module that
raises fails loudly (content bugs must not ship silently).
"""
from __future__ import annotations

import importlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load_reels():
    sys.path.insert(0, str(ROOT))
    mod = importlib.import_module("content.film")
    reels = list(mod.REELS)
    if not reels:
        raise RuntimeError("no reels found in content/film")
    keys = [r.key for r in reels]
    if len(set(keys)) != len(keys):
        raise RuntimeError(f"duplicate reel keys: {keys}")
    orders = [r.order for r in reels]
    if len(set(orders)) != len(orders):
        raise RuntimeError(f"duplicate reel orders: {orders}")
    return sorted(reels, key=lambda r: r.order)


def reel_total(reel) -> float:
    return reel.total_seconds()


def list_scenes():
    out = []
    for r in load_reels():
        for i, sc in enumerate(r.scenes):
            out.append({"reel": r.key, "reel_order": r.order, "index": i,
                        "id": sc["id"], "kind": sc.get("kind"),
                        "narration": sc.get("narration", ""),
                        "header_right": sc.get("header_right", ""),
                        "caption": sc.get("caption") or sc.get("title", "")[:90]})
    return out

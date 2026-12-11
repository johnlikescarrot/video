"""Frame composition: static scene base + live chrome (time, rail, countdown)."""
from __future__ import annotations

import math

from PIL import Image, ImageDraw

from . import canvas as C
from . import tokens as T
from . import scenes  # noqa: F401  (registers scene families)
from .core import RENDERERS as REGISTRY, Scene
from .typography import sans, serif, text_w, tracked, wrap


class Env(dict):
    def __getattr__(self, k):
        return self[k]


def _clock(seconds: float) -> str:
    seconds = int(round(seconds))
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}"


def compose_base(scene: Scene, env: Env) -> Image.Image:
    fn = REGISTRY.get(scene.kind)
    if fn is None:
        raise KeyError(f"unknown scene kind: {scene.kind}")
    return fn(scene, env)


def chrome(base: Image.Image, scene: Scene, env: Env, local_t: float) -> Image.Image:
    """Draw the bottom rail + timecode for the frame at `local_t` seconds."""
    if scene.params.get("no_chrome"):
        return base
    im = base.copy()
    d = ImageDraw.Draw(im)
    on_paper = scene.params.get("on_paper", True) and scene.kind not in (
        "cover", "chapter", "statement", "stat", "points", "compare", "timeline", "closing",
        "countdown", "agenda")
    total = env["total"]
    elapsed = env["start"] + local_t
    y = T.H - 46
    fg = T.TEXT_SOFT if on_paper else T.TEXT_ON_INK_SOFT
    rail = T.PAPER_3 if on_paper else (44, 64, 82)
    fill = T.AMBER_DEEP if on_paper else T.AMBER
    x1, x2 = T.MARGIN, T.W - T.MARGIN
    d.rounded_rectangle((x1, y, x2, y + 4), radius=2, fill=rail)
    pct = max(0.0, min(1.0, elapsed / total)) if total else 0
    if pct > 0:
        d.rounded_rectangle((x1, y, x1 + max(4, int((x2 - x1) * pct)), y + 4), radius=2, fill=fill)
    f = sans(18, "medium")
    label = env.get("chapter_label") or scene.section
    d.text((x1, y - 30), label, font=f, fill=fg)
    d.text((x2, y - 30), f"{_clock(elapsed)} / {_clock(total)}", font=f, fill=fg, anchor="ra")
    # 90-minute exam clock, shown only during the sitting
    if env.get("exam_start") is not None and elapsed >= env["exam_start"] - 1:
        remain = max(0.0, 90 * 60 - (elapsed - env["exam_start"]))
        cx = T.W - T.MARGIN - 470
        d.rounded_rectangle((cx, y - 74, cx + 300, y - 22), radius=16,
                            fill=T.INK if on_paper else T.INK_2,
                            outline=T.AMBER if not on_paper else None, width=1)
        d.text((cx + 18, y - 66), "GIỜ THI CÒN", font=sans(15, "bold"), fill=T.AMBER)
        mm, ss = divmod(int(remain), 60)
        d.text((cx + 282, y - 70), f"{mm:02d}:{ss:02d}", font=sans(30, "bold"), fill=T.PAPER,
               anchor="ra")
    return im


def title_card(text: str, sub: str = "") -> Image.Image:
    im = C.backdrop("ink")
    d = ImageDraw.Draw(im)
    f = serif(84, weight=700)
    d.text((T.MARGIN, 430), text, font=f, fill=T.PAPER)
    if sub:
        d.text((T.MARGIN, 560), sub, font=sans(32, "medium"), fill=T.TEXT_ON_INK_SOFT)
    return im

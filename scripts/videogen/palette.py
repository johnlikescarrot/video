"""Token-driven palette + typography for the Ngữ văn Editorial system.

Reads ``design/ngu-van-editorial/tokens.css`` at import time so the renderer can
never drift from the design-system package. Only the small subset of CSS this
project actually uses is parsed (custom properties, hex colours, px sizes).
"""
from __future__ import annotations

import re
from pathlib import Path
from typing import Dict

ROOT = Path(__file__).resolve().parents[2]
TOKENS_PATH = ROOT / "design" / "ngu-van-editorial" / "tokens.css"
FONT_DIR = ROOT / "assets" / "fonts"

_VAR_RE = re.compile(r"^\s*(--[a-z0-9-]+)\s*:\s*(.+?);\s*$", re.IGNORECASE)
_HEX_RE = re.compile(r"^#([0-9a-fA-F]{6})$")


def _parse_tokens(path: Path) -> Dict[str, str]:
    tokens: Dict[str, str] = {}
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line.startswith("--") or ":" not in line:
            continue
        m = _VAR_RE.match(raw)
        if not m:
            continue
        tokens[m.group(1)] = m.group(2).strip()
    return tokens


RAW_TOKENS = _parse_tokens(TOKENS_PATH)


def hex_to_rgb(value: str) -> tuple[int, int, int]:
    m = _HEX_RE.match(value.strip())
    if not m:
        raise ValueError(f"not a 6-digit hex colour: {value!r}")
    h = m.group(1)
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def color(name: str) -> tuple[int, int, int]:
    """Colour token by short name, e.g. ``color('accent')``."""
    key = f"--{name}"
    if key not in RAW_TOKENS:
        raise KeyError(f"colour token {key} missing from {TOKENS_PATH.name}")
    return hex_to_rgb(RAW_TOKENS[key])


def px(name: str) -> int:
    key = f"--{name}" if not name.startswith("--") else name
    if key not in RAW_TOKENS:
        raise KeyError(f"size token {key} missing from {TOKENS_PATH.name}")
    raw = RAW_TOKENS[key]
    if raw.endswith("px"):
        return int(round(float(raw[:-2])))
    if raw.endswith("ms"):
        return int(raw[:-2])
    return int(float(raw))


def num(name: str) -> float:
    key = f"--{name}" if not name.startswith("--") else name
    return float(RAW_TOKENS[key])


class Palette:
    """Semantic aliases used by the slide renderers."""

    bg = color("bg")
    surface = color("surface")
    surface_warm = color("surface-warm")
    surface_deep = color("surface-deep")
    fg = color("fg")
    fg2 = color("fg-2")
    muted = color("muted")
    meta = color("meta")
    border = color("border")
    border_soft = color("border-soft")
    accent = color("accent")
    accent_on = color("accent-on")
    forest = color("forest")
    forest_soft = color("forest-soft")
    success = color("success")
    warn = color("warn")
    danger = color("danger")

    # Convenience blends (alpha over the warm paper) — kept explicit so the
    # contrast story stays visible in code review.
    @staticmethod
    def ink(alpha: float, base: tuple[int, int, int] = fg2) -> tuple[int, int, int]:
        bg = Palette.bg
        return tuple(  # type: ignore[return-value]
            int(round(b * (1 - alpha) + f * alpha)) for b, f in zip(bg, base)
        )


STAGE_W = px("stage-w")
STAGE_H = px("stage-h")
MARGIN_TOP = px("margin-top")
MARGIN_BOTTOM = px("margin-bottom")
MARGIN_LEFT = px("margin-left")
MARGIN_RIGHT = px("margin-right")
SPINE_W = px("spine-w")
MEASURE = px("measure")

FPS = px("fps")

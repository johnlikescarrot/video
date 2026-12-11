"""Parse design-systems/ngu-van-10/tokens.css into Python tokens.

The CSS file is the single source of truth for the look of the video; the
renderer never hard-codes colours. This mirrors the OpenDesign rule
"use semantic variables instead of repeating raw colors".
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS_CSS = ROOT / "design-systems" / "ngu-van-10" / "tokens.css"
FONT_DIR = ROOT / "assets" / "fonts"

_DECL = re.compile(r"(--[a-z0-9-]+)\s*:\s*([^;]+);", re.I)


def _hex_to_rgb(value: str) -> tuple[int, int, int]:
    value = value.strip()
    m = re.fullmatch(r"#([0-9a-f]{6})", value, re.I)
    if not m:
        raise ValueError(f"Unsupported colour token value: {value!r}")
    h = m.group(1)
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def _px(value: str) -> float:
    m = re.fullmatch(r"([0-9.]+)px", value.strip())
    if not m:
        raise ValueError(f"Unsupported dimension token value: {value!r}")
    return float(m.group(1))


def _apply_alpha(rgb: tuple[int, int, int], alpha: float) -> tuple[int, int, int, int]:
    return (rgb[0], rgb[1], rgb[2], max(0, min(255, int(round(alpha * 255)))))


class Tokens:
    """Typed view over tokens.css."""

    # colours (RGB)
    bg: tuple[int, int, int]
    surface: tuple[int, int, int]
    surface_warm: tuple[int, int, int]
    fg: tuple[int, int, int]
    fg_2: tuple[int, int, int]
    muted: tuple[int, int, int]
    meta: tuple[int, int, int]
    border: tuple[int, int, int]
    border_soft: tuple[int, int, int]
    accent: tuple[int, int, int]
    accent_on: tuple[int, int, int]
    success: tuple[int, int, int]
    warn: tuple[int, int, int]
    danger: tuple[int, int, int]
    highlight: tuple[int, int, int]
    board: tuple[int, int, int]
    board_fg: tuple[int, int, int]
    progress_track: tuple[int, int, int]

    # type
    font_display: str
    font_body: str
    font_serif: str
    text_xs: int
    text_sm: int
    text_base: int
    text_lg: int
    text_xl: int
    text_2xl: int
    text_3xl: int
    text_4xl: int

    # layout
    stage_w: int
    stage_h: int
    gutter: int
    content_max: int

    def __init__(self, css_path: Path = TOKENS_CSS) -> None:
        raw = css_path.read_text(encoding="utf-8")
        decl = {name.lower(): value.strip() for name, value in _DECL.findall(raw)}
        missing = [
            n
            for n in (
                "--bg", "--surface", "--fg", "--accent", "--accent-on",
                "--font-body", "--text-base", "--stage-w", "--stage-h",
            )
            if n not in decl
        ]
        if missing:
            raise ValueError(f"tokens.css is missing required slots: {missing}")

        colour_slots = {
            "--bg": "bg",
            "--surface": "surface",
            "--surface-warm": "surface_warm",
            "--fg": "fg",
            "--fg-2": "fg_2",
            "--muted": "muted",
            "--meta": "meta",
            "--border": "border",
            "--border-soft": "border_soft",
            "--accent": "accent",
            "--accent-on": "accent_on",
            "--success": "success",
            "--warn": "warn",
            "--danger": "danger",
            "--highlight": "highlight",
            "--board": "board",
            "--board-fg": "board_fg",
            "--progress-track": "progress_track",
        }
        for slot, attr in colour_slots.items():
            setattr(self, attr, _hex_to_rgb(decl[slot]))

        size_slots = {
            "--text-xs": "text_xs",
            "--text-sm": "text_sm",
            "--text-base": "text_base",
            "--text-lg": "text_lg",
            "--text-xl": "text_xl",
            "--text-2xl": "text_2xl",
            "--text-3xl": "text_3xl",
            "--text-4xl": "text_4xl",
        }
        for slot, attr in size_slots.items():
            setattr(self, attr, int(_px(decl[slot])))

        self.font_display = decl["--font-display"].strip('"')
        self.font_body = decl["--font-body"].strip('"')
        self.font_serif = decl["--font-serif"].strip('"')
        self.stage_w = int(_px(decl["--stage-w"]))
        self.stage_h = int(_px(decl["--stage-h"]))
        self.gutter = int(_px(decl["--container-gutter-desktop"]))
        self.content_max = int(_px(decl["--container-max"]))
        self.leading_body = float(decl["--leading-body"])
        self.leading_tight = float(decl["--leading-tight"])

    # -- helpers ---------------------------------------------------------
    def over(self, colour: tuple[int, int, int], alpha: float) -> tuple[int, int, int, int]:
        """RGBA of a colour at a given opacity (for soft panels/watermarks)."""
        return _apply_alpha(colour, alpha)

    def rgb(self, colour: tuple[int, int, int]) -> str:
        return "#{:02x}{:02x}{:02x}".format(*colour)


def luminance(rgb: tuple[int, int, int]) -> float:
    def channel(c: int) -> float:
        s = c / 255.0
        return s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4

    r, g, b = (channel(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast_ratio(a: tuple[int, int, int], b: tuple[int, int, int]) -> float:
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


T = Tokens()

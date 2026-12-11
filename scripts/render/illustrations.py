"""Deterministic ink illustrations drawn on the same cream paper.
They keep long scenes alive without stock photography: monoline geometry,
limited to the film palette. Every function draws into a box and returns it.
"""

from __future__ import annotations

import math

from PIL import ImageDraw

from .paper import (
    CHALK, GOLD, INK, PENCIL, RUBRIC, SAGE, face, s, text_w,
)


def _ink(color, a=200):
    return (*color, a)


def ink_stroke(d: ImageDraw.ImageDraw, pts, color=INK, width=3.0, alpha=210,
               closed: bool = False) -> None:
    d.line(pts + ([pts[0]] if closed else []), fill=_ink(color, alpha),
           width=max(1, int(width)), joint="curve")


def notebook(d: ImageDraw.ImageDraw, box, lines: int = 8, title: str = "",
             color=PENCIL) -> None:
    """A small notebook/pad with ruled lines and a margin."""
    x0, y0, x1, y1 = box
    d.rounded_rectangle(box, radius=s(8), fill=(252, 248, 239, 235),
                        outline=_ink(color, 120), width=max(1, s(1.4)))
    d.line((x0 + s(34), y0 + s(10), x0 + s(34), y1 - s(10)), fill=(*RUBRIC, 90),
           width=max(1, s(1.4)))
    if title:
        d.text((x0 + s(48), y0 + s(18)), title, font=face("sans_bold", s(15)),
               fill=(*color, 210))
    y = y0 + s(52)
    i = 0
    while y < y1 - s(16):
        d.line((x0 + s(44), y, x1 - s(18), y), fill=(*color, 70), width=1)
        y += s(28)
        i += 1


def compass(d: ImageDraw.ImageDraw, center, r: float, color=GOLD) -> None:
    """Classical compass rose — maps reading directions to questions."""
    cx, cy = center
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=_ink(color, 150),
              width=max(1, s(1.6)))
    d.ellipse((cx - r * 0.62, cy - r * 0.62, cx + r * 0.62, cy + r * 0.62),
              outline=_ink(color, 80), width=1)
    for ang in range(0, 360, 45):
        a = math.radians(ang)
        long = r if ang % 90 == 0 else r * 0.55
        d.line((cx + math.cos(a) * r * 0.12, cy + math.sin(a) * r * 0.12,
                cx + math.cos(a) * long, cy + math.sin(a) * long),
               fill=_ink(color, 150), width=max(1, s(1.3)))
    d.ellipse((cx - r * 0.06, cy - r * 0.06, cx + r * 0.06, cy + r * 0.06),
              fill=_ink(color, 200))


def steps_stair(d: ImageDraw.ImageDraw, box, n: int = 5, color=GOLD) -> None:
    """A staircase in perspective — the closing motif of the poem."""
    x0, y0, x1, y1 = box
    w = (x1 - x0) / n
    h = (y1 - y0) / n
    for i in range(n):
        top = y1 - (i + 1) * h
        d.rectangle((x0 + i * w, top, x0 + (i + 1) * w, y1),
                    outline=_ink(color, 120), fill=(*CHALK, 24), width=max(1, s(1.4)))
    d.line((x0, y0 + 6, x1, y0 + 6), fill=_ink(color, 60), width=1)


def pen(d: ImageDraw.ImageDraw, tip, angle: float, length: float = 190,
        color=INK) -> None:
    """A fountain pen, drawn as tapered geometry."""
    tx, ty = tip
    ca, sa = math.cos(angle), math.sin(angle)
    def pt(along, across):
        return (tx + ca * along - sa * across, ty + sa * along + ca * across)
    body = [pt(0, 0), pt(length * 0.16, -length * 0.035), pt(length * 0.9, -length * 0.045),
            pt(length, 0), pt(length * 0.9, length * 0.045), pt(length * 0.16, length * 0.035)]
    d.polygon(body, fill=(*color, 235))
    d.polygon([pt(length * 0.16, -length * 0.035), pt(length * 0.9, -length * 0.045),
               pt(length * 0.9, 0), pt(length * 0.16, 0)], fill=(*GOLD, 220))
    d.polygon([pt(0, 0), pt(length * 0.16, -length * 0.035), pt(length * 0.16, 0)],
              fill=(*color, 235))


def quote_marks(d: ImageDraw.ImageDraw, xy, size: float, color=GOLD) -> None:
    x, y = xy
    f = face("display", int(size), weight=900)
    d.text((x, y), "\u201c", font=f, fill=_ink(color, 170))


def tree(d: ImageDraw.ImageDraw, base, height: float, color=SAGE, alpha=190) -> None:
    """Simple botanical line: stem + alternating leaves, for poem pages."""
    bx, by = base
    pts = [(bx + math.sin(i * 0.7) * height * 0.06, by - i * height / 12) for i in range(13)]
    ink_stroke(d, pts, color, width=max(1, s(2.0)), alpha=alpha)
    for i in range(2, 12, 2):
        px, py = pts[i]
        side = -1 if i % 4 == 0 else 1
        span = height * 0.14
        leaf = [(px, py), (px + side * span * 0.7, py - span * 0.42),
                (px + side * span, py - span * 0.1), (px, py)]
        ink_stroke(d, leaf, color, width=max(1, s(1.6)), alpha=alpha)


def bubbles(d: ImageDraw.ImageDraw, xy, r: float, n: int = 5, color=PENCIL) -> None:
    """Concentric speech bubbles — conversation / persuasion scenes."""
    x, y = xy
    for i in range(n):
        rr = r * (1 - i / (n + 2))
        d.ellipse((x - rr + i * 12, y - rr + i * 8, x + rr + i * 12, y + rr + i * 8),
                  outline=_ink(color, 120 - i * 15), width=max(1, s(1.4)))


def clock(d: ImageDraw.ImageDraw, center, r: float, minutes: float = 90,
          color=RUBRIC) -> None:
    cx, cy = center
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=_ink(color, 180),
              width=max(2, s(2.2)))
    for i in range(12):
        a = math.radians(i * 30 - 90)
        inner = r * (0.86 if i % 3 == 0 else 0.92)
        d.line((cx + math.cos(a) * inner, cy + math.sin(a) * inner,
                cx + math.cos(a) * r * 0.97, cy + math.sin(a) * r * 0.97),
               fill=_ink(color, 150), width=max(1, s(1.2)))
    # minute hand shows elapsed time out of 180 / 90 depending on caller
    a = math.radians(minutes / 90 * 360 - 90)
    d.line((cx, cy, cx + math.cos(a) * r * 0.66, cy + math.sin(a) * r * 0.66),
           fill=_ink(color, 210), width=max(2, s(2.6)))
    d.line((cx, cy, cx, cy - r * 0.42), fill=_ink(color, 150), width=max(1, s(2.2)))
    d.ellipse((cx - s(5), cy - s(5), cx + s(5), cy + s(5)), fill=_ink(color, 220))


def scales(d: ImageDraw.ImageDraw, center, w: float, color=GOLD) -> None:
    """Balance scale — used to weigh two positions in a compare scene."""
    cx, cy = center
    ink_stroke(d, [(cx, cy - w * 0.5), (cx, cy + w * 0.42)], INK, s(2.6), 200)
    ink_stroke(d, [(cx - w * 0.5, cy - w * 0.38), (cx + w * 0.5, cy - w * 0.38)],
               INK, s(2.6), 200)
    for sx in (cx - w * 0.5, cx + w * 0.5):
        ink_stroke(d, [(sx, cy - w * 0.38), (sx - w * 0.14, cy + w * 0.06),
                       (sx + w * 0.14, cy + w * 0.06), (sx, cy - w * 0.38)], color, s(1.8), 190)
    ink_stroke(d, [(cx - w * 0.16, cy + w * 0.42), (cx + w * 0.16, cy + w * 0.42)],
               INK, s(2.6), 200)


def arrow_path(d: ImageDraw.ImageDraw, pts, color=PENCIL, width: float = 2.4,
               dash: bool = False) -> None:
    ink_stroke(d, pts, color, width, 170)
    # arrowhead on the last segment
    (x0, y0), (x1, y1) = pts[-2], pts[-1]
    ang = math.atan2(y1 - y0, x1 - x0)
    for side in (-0.45, 0.45):
        d.line((x1, y1, x1 - s(20) * math.cos(ang + side),
                y1 - s(20) * math.sin(ang + side)),
               fill=_ink(color, 170), width=max(1, int(width)))


def grading_list(d: ImageDraw.ImageDraw, box, rows: int = 6, title: str = "",
                 color=INK) -> None:
    """A marking sheet with checkboxes — rubric/self-check scenes."""
    x0, y0, x1, y1 = box
    d.rounded_rectangle(box, radius=s(10), fill=(252, 248, 239, 240),
                        outline=_ink(color, 110), width=max(1, s(1.3)))
    if title:
        d.text((x0 + s(26), y0 + s(20)), title, font=face("sans_bold", s(16)),
               fill=_ink(color, 200))
    rh = (y1 - y0 - s(72)) / max(1, rows)
    for i in range(rows):
        y = y0 + s(60) + i * rh
        d.rectangle((x0 + s(26), y + s(6), x0 + s(26) + s(20), y + s(6) + s(20)),
                    outline=_ink(color, 140), width=1)
        d.line((x0 + s(60), y + s(16), x1 - s(24), y + s(16)),
               fill=_ink(color, 55), width=1)

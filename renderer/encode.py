"""Frame generation + ffmpeg encoding.

Frames are generated at `--fps` (default 12) and piped as raw RGB to ffmpeg,
which encodes 1920×1080 H.264 with a light grain filter. Slides are static for
most of their life, so we only re-render when *something changes*:

* during a cross-dissolve: a new blended frame every 2nd frame;
* otherwise: the cached static slide is re-sent, and only the bottom progress
  bar is redrawn (cheap) every `PROGRESS_EVERY` frames.

This keeps a 2-hour encode inside a 2-core GitHub runner budget.
"""
from __future__ import annotations

import math
import subprocess
import sys
from pathlib import Path

from PIL import Image

from .audio import find_ffmpeg
from .slides import W, H, Scene, render_static, render_with_entrance
from .tokens import T
from .timeline import Timeline

PROGRESS_EVERY = 6          # frames between progress-bar refreshes (~0.5 s @ 12 fps)
ENTRANCE_SECONDS = 0.4

# bottom progress bar geometry (must match slides._progress)
_BAR_Y = H - 58
_BAR_X0, _BAR_X1 = T.gutter, W - T.gutter


class FrameSource:
    def __init__(self, timeline: Timeline, fps: int) -> None:
        self.tl = timeline
        self.fps = fps
        self.total_frames = int(round(timeline.duration * fps))
        self._cache: dict[int, Image.Image] = {}
        self._bar_base: Image.Image | None = None

    # -- helpers ------------------------------------------------------
    def _static(self, i: int) -> Image.Image:
        img = self._cache.get(i)
        if img is None:
            if len(self._cache) > 6:
                self._cache.pop(next(iter(self._cache)))
            span = self.tl.spans[i]
            chapter_idx = self._chapter_index(span.chapter)
            img = render_static(
                span.scene,
                idx=i + 1,
                total=len(self.tl.spans),
                left=span.chapter,
                right=f"{chapter_idx}".strip() or "",
            )
            self._cache[i] = img
        return img

    def _chapter_index(self, chapter: str) -> str:
        if not chapter:
            return ""
        n = self.tl.chapters.index(chapter) + 1 if chapter in self.tl.chapters else 0
        return f"Chương {n}" if n else ""

    def _bar(self, i: int) -> Image.Image:
        if self._bar_base is None:
            self._bar_base = Image.new("RGB", (W, 18), T.bg)
        img = self._bar_base.copy()
        from PIL import ImageDraw

        d = ImageDraw.Draw(img)
        d.rectangle([0, 0, W, 17], fill=T.border_soft)
        x = _BAR_X0 + int((_BAR_X1 - _BAR_X0) * ((i + 1) / max(len(self.tl.spans), 1)))
        d.rectangle([_BAR_X0, 0, x, 17], fill=T.accent)
        return img

    # -- public -------------------------------------------------------
    def frame(self, f: int) -> bytes:
        t = f / self.fps
        i = self.tl.scene_at(t)
        span = self.tl.spans[i]
        local = t - span.start

        if span.scene.kind in {"chapter", "outro"}:
            img = self._static(i) if local > ENTRANCE_SECONDS else render_with_entrance(
                span.scene, max(0.0, local / ENTRANCE_SECONDS), idx=i + 1,
                total=len(self.tl.spans),
                left=span.chapter_label or "NGỮ VĂN 10",
                right=f"{i + 1} / {len(self.tl.spans)}",
            )
            return img.tobytes()

        # crossfade with the previous scene
        if i > 0 and local < span.xfade_in:
            prev = self.tl.spans[i - 1]
            if f % 2 == 0:
                a = self._static(i - 1)
                b = self._static(i)
                from .slides import render_crossfade

                return render_crossfade(a, b, local / span.xfade_in).tobytes()
            return self.frame(max(0, f - 1))

        img = self._static(i)
        if f % PROGRESS_EVERY == 0:
            img = img.copy()
            img.paste(self._bar(i), (0, _BAR_Y))
        return img.tobytes()


def encode(
    timeline: Timeline,
    audio_wav: Path,
    out_path: Path,
    *,
    fps: int = 12,
    crf: int = 23,
    preset: str = "veryfast",
    threads: int = 0,
    limit_seconds: float | None = None,
    log_every: float = 30.0,
) -> dict:
    """Render the whole timeline to an MP4; returns stats."""
    ffmpeg = find_ffmpeg()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    src = FrameSource(timeline, fps)
    total = src.total_frames
    if limit_seconds:
        total = min(total, int(limit_seconds * fps))

    vf = "noise=alls=4:allf=t+u,format=yuv420p"
    cmd = [
        ffmpeg, "-y", "-loglevel", "error", "-stats_period", "20",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(fps), "-i", "pipe:0",
        "-i", str(audio_wav),
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
        "-profile:v", "high", "-level", "4.1", "-pix_fmt", "yuv420p",
        "-g", str(fps * 10), "-keyint_min", str(fps * 5), "-sc_threshold", "0",
        "-vf", vf,
        "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "44100",
        "-shortest", "-movflags", "+faststart",
        str(out_path),
    ]
    if threads:
        cmd[cmd.index("-preset"):cmd.index("-preset")] = ["-threads", str(threads)]

    print("[encode] " + " ".join(cmd), flush=True)
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE, text=False)
    assert proc.stdin is not None

    import time

    t0 = time.time()
    last_log = t0
    try:
        for f in range(total):
            proc.stdin.write(src.frame(f))
            now = time.time()
            if f and f % (fps * 120) == 0:
                pct = 100.0 * f / total
                eta = (now - t0) / (f / total) * (1 - f / total)
                print(f"[encode] {f}/{total} frames ({pct:5.1f}%) eta {eta / 60:.1f} min", flush=True)
                last_log = now
        proc.stdin.close()
        err = proc.stderr.read().decode("utf-8", "ignore") if proc.stderr else ""
        code = proc.wait()
    except BrokenPipeError:
        err = proc.stderr.read().decode("utf-8", "ignore") if proc.stderr else ""
        code = proc.wait()
        print(err[-4000:], file=sys.stderr)
        raise RuntimeError("ffmpeg closed the input pipe (encoder error)")
    if code != 0:
        print(err[-4000:], file=sys.stderr)
        raise RuntimeError(f"ffmpeg exited with {code}")

    elapsed = time.time() - t0
    return {
        "frames": total,
        "fps": fps,
        "encode_seconds": round(elapsed, 1),
        "frames_per_second": round(total / elapsed, 2) if elapsed else 0,
        "video_seconds": round(total / fps, 1),
        "file_mb": round(out_path.stat().st_size / 1e6, 2) if out_path.exists() else 0,
    }

"""Export sample frames ("posters") from the timeline for visual review."""
from __future__ import annotations

import json
from pathlib import Path

from .encode import FrameSource
from .build import BUILD, _load_timeline


def export_posters(count: int = 12, out_dir: Path = BUILD / "posters") -> dict:
    out_dir.mkdir(parents=True, exist_ok=True)
    timeline = _load_timeline(BUILD / "timeline.json")
    fps = 12
    src = FrameSource(timeline, fps)
    n = len(timeline.spans)
    picks = sorted({int(i * (n - 1) / max(count - 1, 1)) for i in range(min(count, n))})
    written = []
    for k in picks:
        span = timeline.spans[k]
        frame = int((span.start + span.duration * 0.6) * fps)
        from PIL import Image
        img = Image.frombytes("RGB", (src._static(0).width, src._static(0).height), src.frame(frame))
        path = out_dir / f"{k:04d}_{span.scene.kind}.png"
        img.save(path)
        written.append(str(path))
    return {"posters": len(written), "dir": str(out_dir), "files": written}

"""End-to-end build: scripts → narration → timeline → frames → MP4.

Usage
-----
    python -m renderer build --limit-seconds 180     # fast smoke build
    python -m renderer build                          # full build
    python -m renderer build --mock                   # no network (unit test)

The build writes into ``build/`` (git-ignored) and produces:
    build/audio/*.wav     per-section narration cache
    build/master.wav      mixed soundtrack
    build/timeline.json   exact scene timings (used by tests + poster sheet)
    build/final_video.mp4 the deliverable
"""
from __future__ import annotations

import json
import os
import shutil
import time
from dataclasses import asdict
from pathlib import Path

from . import timeline as tl
from .audio import Voice, synth_all, MasterTrack, wav_duration, Voice as _V
from .encode import encode
from .slides import Scene, narratable_text, parse_script
from . import subtitles

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
BUILD = ROOT / "build"


# --------------------------------------------------------------- helpers ----
def load_scripts(script_dir: Path) -> list:
    """Parse and concatenate all markdown files in lexical filename order."""
    files = sorted(p for p in script_dir.glob("*.md") if not p.name.startswith("_"))
    if not files:
        raise FileNotFoundError(f"no script files in {script_dir}")
    sections = []
    for path in files:
        text = path.read_text(encoding="utf-8")
        sections.extend(parse_script(text, fallback_chapter=path.stem))
    return sections


def estimates(scripts_dir: Path) -> dict:
    """Cheap pre-flight: total narration characters and expected minutes."""
    from .audio import CHARS_PER_SECOND

    sections = load_scripts(scripts_dir)
    chars = sum(len(narratable_text(s.scene)) for s in sections)
    narration = chars / CHARS_PER_SECOND
    # video ≈ narration + per-scene lead/tail + transition overlap
    video = narration + len(sections) * 1.5 - len(sections) * 0.45
    return {
        "sections": len(sections),
        "characters": chars,
        "narration_seconds": round(narration),
        "estimated_video_seconds": round(video),
        "estimated_video_minutes": round(video / 60, 1),
        "kinds": _kind_counts(sections),
    }


def _kind_counts(sections) -> dict[str, int]:
    counts: dict[str, int] = {}
    for s in sections:
        counts[s.scene.kind] = counts.get(s.scene.kind, 0) + 1
    return counts


def _load_timeline(path: Path) -> tl.Timeline:
    raw = json.loads(path.read_text(encoding="utf-8"))
    spans = []
    for item in raw["spans"]:
        sc = Scene(**{k: v for k, v in item["scene"].items() if k in Scene.__dataclass_fields__})
        span = tl.Span(scene=sc, narration="", audio=item["audio"], audio_duration=item["audio_duration"], chapter=item.get("chapter", ""))
        span.chapter_label = item.get("chapter_label", "")
        span.start, span.end, span.xfade_in = item["start"], item["end"], item["xfade_in"]
        spans.append(span)
    return tl.Timeline(spans=spans, chapters=raw.get("chapters", []))


def _save_timeline(timeline: tl.Timeline, path: Path, audio_stats: dict) -> None:
    payload = {
        "duration": timeline.duration,
        "chapters": timeline.chapters,
        "audio_stats": audio_stats,
        "spans": [
            {
                "scene": asdict(s.scene),
                "audio": str(Path(s.audio).name),
                "audio_duration": s.audio_duration,
                "start": s.start,
                "end": s.end,
                "xfade_in": s.xfade_in,
                "chapter": s.chapter,
                "chapter_label": s.chapter_label,
            }
            for s in timeline.spans
        ],
    }
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")


# ------------------------------------------------------------------ build ----
def run_build(
    *,
    scripts_dir: Path = CONTENT / "script",
    out_dir: Path = BUILD,
    fps: int = 12,
    crf: int = 23,
    preset: str = "veryfast",
    mock: bool = False,
    limit_seconds: float | None = None,
    voice_name: str = "vi-VN-HoaiMyNeural",
    rate: str = "-6%",
    reuse_timeline: bool = False,
    threads: int = 0,
) -> dict:
    t0 = time.time()
    out_dir.mkdir(parents=True, exist_ok=True)
    audio_dir = out_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    print(f"[build] parsing {scripts_dir}", flush=True)
    sections = load_scripts(scripts_dir)
    if not sections:
        raise RuntimeError("no sections parsed from scripts")
    print(f"[build] {len(sections)} sections", flush=True)

    timeline_path = out_dir / "timeline.json"
    master_path = out_dir / "master.wav"
    video_path = out_dir / "final_video.mp4"

    if reuse_timeline and timeline_path.exists() and not limit_seconds:
        print("[build] reusing timeline.json", flush=True)
        timeline = _load_timeline(timeline_path)
        audio_stats = {}
    else:
        print("[build] synthesising narration", flush=True)
        # Section names are human-readable and may repeat (e.g. two "Chúc các em
        # thi tốt!" cards); audio keys must be stable and unique, so we key by
        # file order + slug instead of by section name.
        items: list[tuple[str, str]] = []
        keys: list[str] = []
        for i, sec in enumerate(sections):
            key = f"{i:04d}_{_slug(sec.name)}"
            keys.append(key)
            items.append((key, narratable_text(sec.scene)))
        wavs, audio_stats = synth_all(
            items, audio_dir, "mock" if mock else "edge", name=voice_name, rate=rate
        )
        files = {key: wavs[key] for key in keys}
        spans = tl.spans_from_sections(
            sections, files, {key: text for key, (_, text) in zip(keys, items)}
        )
        timeline = tl.build(spans)
        _save_timeline(timeline, timeline_path, audio_stats)
        print(f"[build] narration audio: {timeline.duration / 60:.1f} min estimated video", flush=True)

    if not master_path.exists() or not (reuse_timeline and timeline_path.exists()):
        print("[build] mixing master track", flush=True)
        master = MasterTrack(timeline.duration + 2.0)
        for span in timeline.spans:
            voice_at = span.start + tl.LEAD_IN
            gap = 0.7 if span.scene.kind in {"chapter", "outro"} else 0.35
            # centre each scene's voice slightly inside its window
            offset = max(0.0, (span.audio_duration and (span.end - span.start - span.audio_duration) / 2 - 0.2) or 0.0)
            master.add(span.audio, voice_at + min(offset, gap))
        master.write(master_path)

    print(f"[build] total video: {timeline.duration / 60:.2f} min", flush=True)
    stats = encode(
        timeline, master_path, video_path,
        fps=fps, crf=crf, preset=preset, threads=threads, limit_seconds=limit_seconds,
    )
    stats.update(
        {
            "sections": len(sections),
            "timeline_seconds": round(timeline.duration, 1),
            "timeline_minutes": round(timeline.duration / 60, 1),
            "wall_seconds": round(time.time() - t0, 1),
            "audio": audio_stats,
            "video": str(video_path),
        }
    )
    subtitles.write_srt(timeline, out_dir / "final_video.srt")
    subtitles.write_vtt(timeline, out_dir / "final_video.vtt")
    subtitles.write_chapters(timeline, out_dir / "chapters.txt")
    stats["subtitle_cues"] = len(timeline.spans)
    (out_dir / "build-stats.json").write_text(json.dumps(stats, indent=1), encoding="utf-8")
    print("[build] done: " + json.dumps(stats, indent=1), flush=True)
    return stats


def _slug(name: str) -> str:
    import re
    import unicodedata

    name = unicodedata.normalize("NFD", name)
    name = "".join(c for c in name if unicodedata.category(c) != "Mn")
    name = re.sub(r"[^a-zA-Z0-9]+", "-", name).strip("-").lower()
    return name[:48] or "section"

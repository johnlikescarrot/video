#!/usr/bin/env python3
"""Build the lecture video from JSON content.

Pipeline
--------
1. Load and validate ``content/*.json``.
2. Render each slide to a 1920x1080 PNG with headless Chromium.
3. Synthesize each slide's narration with the local Piper voice.
4. Encode one MP4 segment per slide and concatenate them.
5. Write SRT captions, a manifest and chapter metadata.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import logging
import shutil
import sys
from pathlib import Path
from typing import Any, Mapping, Sequence

from assemble import (
    concat_segments,
    concat_segments_reencode,
    make_segment,
    write_chapters,
    write_manifest,
    write_srt,
)
from layouts import render_slide
from render import render_slides, write_metrics
from tts import duration_seconds, split_script, synthesize_slide

LOG = logging.getLogger("build")

ROOT = Path(__file__).resolve().parents[1]
CONTENT_DIR = ROOT / "content"
BUILD_DIR = ROOT / "build"
DIST_DIR = ROOT / "dist"

VALID_KINDS = {
    "title",
    "section",
    "bullets",
    "two_col",
    "question",
    "analysis",
    "quote",
    "table",
    "steps",
    "sample",
    "closing",
}


# ---------------------------------------------------------------------------
# content
# ---------------------------------------------------------------------------

def load_content() -> tuple[dict[str, Any], list[dict[str, Any]], list[dict[str, Any]]]:
    meta_path = CONTENT_DIR / "meta.json"
    if not meta_path.exists():
        raise SystemExit(f"Missing {meta_path}")
    meta = json.loads(meta_path.read_text(encoding="utf-8"))

    sections: list[dict[str, Any]] = []
    for path in sorted(CONTENT_DIR.glob("*.json")):
        if path.name == "meta.json":
            continue
        data = json.loads(path.read_text(encoding="utf-8"))
        raw_sections = data.get("sections") if isinstance(data, dict) else None
        if not raw_sections:
            LOG.debug("Skipping %s: no sections array", path.name)
            continue
        for raw_section in raw_sections:
            if not raw_section.get("slides"):
                LOG.debug("Skipping empty section in %s", path.name)
                continue
            section = dict(raw_section)
            section.setdefault("id", path.stem)
            section.setdefault("label", section["id"])
            section["_source"] = path.name
            section["slides"] = [dict(slide) for slide in section.get("slides", [])]
            for slide in section["slides"]:
                slide.setdefault("kind", "bullets")
                slide["_section_label"] = section["label"]
                slide["_section_id"] = section["id"]
            sections.append(section)

    slides = [slide for section in sections for slide in section["slides"]]
    validate(meta, sections, slides)
    return meta, sections, slides


def validate(meta: Mapping[str, Any], sections: Sequence[Mapping[str, Any]], slides: Sequence[Mapping[str, Any]]) -> None:
    if not slides:
        raise SystemExit("No slides found in content/*.json")
    seen: set[str] = set()
    for slide in slides:
        slide_id = str(slide.get("id", ""))
        if not slide_id:
            raise SystemExit("Every slide needs an id")
        if slide_id in seen:
            raise SystemExit(f"Duplicate slide id: {slide_id}")
        seen.add(slide_id)
        kind = str(slide.get("kind", ""))
        if kind not in VALID_KINDS:
            raise SystemExit(f"Slide {slide_id}: unknown kind {kind!r}")
        script = str(slide.get("script", "")).strip()
        if not script and not slide.get("duration"):
            raise SystemExit(f"Slide {slide_id}: missing narration script or duration")
        if script and len(script) < 25:
            raise SystemExit(f"Slide {slide_id}: script too short ({len(script)} chars)")
        if script and len(script) > 1800:
            LOG.warning("Slide %s has a long script (%d chars)", slide_id, len(script))
    for section in sections:
        if not section.get("slides"):
            LOG.warning("Section %s has no slides", section.get("id"))


# ---------------------------------------------------------------------------
# steps
# ---------------------------------------------------------------------------

def render_all(slides: Sequence[Mapping[str, Any]], *, strict: bool = True, check_only: bool = False) -> None:
    LOG.info("Rendering %d slides", len(slides))
    results = render_slides(
        slides,
        BUILD_DIR / "slides",
        strict=strict,
        check_only=check_only,
        log_every=20,
    )
    write_metrics(BUILD_DIR / "render-metrics.json", results)
    overflow = [row for row in results if row.get("overflow")]
    if overflow:
        LOG.warning("%d slides overflow; review the metrics file", len(overflow))
        for row in overflow[:10]:
            LOG.warning("  slide %s: %s", row.get("id"), row.get("overflowing"))


def _script_hash(script: str, length_scale: float) -> str:
    payload = f"{script}\x00{length_scale:.4f}".encode("utf-8")
    return hashlib.sha256(payload).hexdigest()[:20]


def synthesize_all(
    slides: Sequence[Mapping[str, Any]],
    voice,
    *,
    length_scale: float,
    skip_existing: bool = True,
) -> list[float]:
    LOG.info("Synthesizing narration with %s", getattr(voice.config, "espeak_voice", "voice"))
    audio_dir = BUILD_DIR / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    durations: list[float] = []
    for index, slide in enumerate(slides, start=1):
        script = str(slide.get("script", ""))
        digest = _script_hash(script, length_scale)
        stem = f"{index:03d}_{slide.get('id', 'slide')}"
        wav_path = audio_dir / f"{stem}.wav"
        sidecar = audio_dir / f"{stem}.json"
        if skip_existing and wav_path.exists() and sidecar.exists():
            try:
                meta = json.loads(sidecar.read_text(encoding="utf-8"))
                if meta.get("hash") == digest:
                    durations.append(duration_seconds(wav_path))
                    continue
            except Exception:
                pass
        synthesize_slide(voice, script, wav_path, length_scale=length_scale)
        durations.append(duration_seconds(wav_path))
        sidecar.write_text(
            json.dumps({"hash": digest, "length_scale": length_scale}, ensure_ascii=False),
            encoding="utf-8",
        )
        if index % 5 == 0 or index == len(slides):
            LOG.info("  audio %d/%d", index, len(slides))
    return durations


def build_segments(
    slides: Sequence[Mapping[str, Any]],
    durations: Sequence[float],
    *,
    force: bool = False,
    timed: bool = False,
) -> list[Path]:
    LOG.info("Encoding %d video segments", len(slides))
    segment_dir = BUILD_DIR / "segments"
    segment_dir.mkdir(parents=True, exist_ok=True)
    segments: list[Path] = []
    for index, (slide, duration) in enumerate(zip(slides, durations), start=1):
        stem = f"{index:03d}_{slide.get('id', 'slide')}"
        png = BUILD_DIR / "slides" / f"{stem}.png"
        wav = BUILD_DIR / "audio" / f"{stem}.wav"
        mp4 = segment_dir / f"{stem}.mp4"
        if not force and mp4.exists() and mp4.stat().st_size > 0:
            segments.append(mp4)
            continue
        if not png.exists():
            raise SystemExit(f"Missing rendered slide: {png}")
        wav = None if timed else BUILD_DIR / "audio" / f"{stem}.wav"
        if wav is not None and not wav.exists():
            raise SystemExit(f"Missing narration: {wav}")
        make_segment(
            png,
            mp4,
            duration,
            index=index,
            total=len(slides),
            audio_wav=wav,
            timed=timed,
        )
        segments.append(mp4)
        if index % 10 == 0 or index == len(slides):
            LOG.info("  video %d/%d", index, len(slides))
    return segments


def assemble(
    slides: Sequence[Mapping[str, Any]],
    durations: Sequence[float],
    sections: Sequence[Mapping[str, Any]],
    meta: Mapping[str, Any],
    *,
    timed: bool = False,
) -> Path:
    DIST_DIR.mkdir(parents=True, exist_ok=True)
    filename = str(meta.get("filename") or "ngu-van-10-ky-i-2026-2027.mp4")
    final_path = DIST_DIR / filename
    LOG.info("Concatenating %d segments", len(slides))
    try:
        concat_segments(build_segments(slides, durations, timed=timed), final_path)
    except Exception as exc:
        LOG.warning("Stream-copy concatenation failed (%s); falling back to re-encode", exc)
        concat_segments_reencode(build_segments(slides, durations, timed=timed), final_path)

    if any(str(slide.get("script", "")).strip() for slide in slides):
        write_srt(slides, durations, DIST_DIR / "captions.srt")
    write_manifest(
        DIST_DIR / "manifest.json",
        meta=meta,
        slides=slides,
        durations=durations,
        sections=sections,
    )

    chapter_rows = []
    cursor = 0.0
    for section in sections:
        section_slides = [s for s in slides if s.get("_section_id") == section.get("id")]
        if not section_slides:
            continue
        start = cursor
        end = cursor + sum(
            durations[slides.index(slide)] for slide in section_slides
        )
        chapter_rows.append({"label": section.get("label", ""), "start": start, "end": end})
        cursor = end
    write_chapters(DIST_DIR / "chapters.ffmetadata", title=str(meta.get("title", "")), chapters=chapter_rows)

    size_mb = final_path.stat().st_size / (1024 * 1024)
    total = sum(durations)
    LOG.info("Video: %s", final_path)
    LOG.info("Duration: %.1f min (%.1f s), size: %.1f MB", total / 60.0, total, size_mb)
    if total < 90 * 60:
        LOG.warning("Video is shorter than 90 minutes (%.1f min)", total / 60.0)
    return final_path


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def parse_args(argv: Sequence[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Build the Ngữ văn 10 lecture video")
    parser.add_argument("--voice-model", default=None, help="Path to the Piper .onnx model (narrated mode)")
    parser.add_argument("--voice-config", help="Path to the Piper .onnx.json config")
    parser.add_argument("--length-scale", type=float, default=1.0, help="Piper length scale (>1 slower)")
    parser.add_argument("--max-slides", type=int, default=0, help="Render only the first N slides (0 = all)")
    parser.add_argument("--skip-render", action="store_true", help="Reuse existing PNG slides")
    parser.add_argument("--skip-audio", action="store_true", help="Reuse existing WAV narration")
    parser.add_argument("--skip-video", action="store_true", help="Stop after audio")
    parser.add_argument("--mode", choices=("narrated", "timed"), default="narrated", help="narrated = TTS-driven; timed = fixed-duration exam slides")
    parser.add_argument("--check", action="store_true", help="Render and report overflow, then exit")
    parser.add_argument("--no-strict", action="store_true", help="Do not fail on slide overflow")
    parser.add_argument("--force-audio", action="store_true", help="Re-synthesize all narration")
    parser.add_argument("--force-video", action="store_true", help="Re-encode all segments")
    return parser.parse_args(argv)


def main(argv: Sequence[str] | None = None) -> int:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    args = parse_args(argv)

    meta, sections, slides = load_content()
    if args.max_slides and args.max_slides > 0:
        slides = slides[: args.max_slides]
        # Keep only sections that still have slides.
        ids = {s.get("id") for s in slides}
        sections = [s for s in sections if any(sl.get("id") in ids for sl in s.get("slides", []))]

    if args.check:
        render_all(slides, strict=not args.no_strict, check_only=True)
        LOG.info("Check complete: %d slides", len(slides))
        return 0

    if args.skip_render:
        LOG.info("Skipping slide rendering")
    else:
        render_all(slides, strict=not args.no_strict)

    if args.mode == "timed":
        durations = []
        for slide in slides:
            value = slide.get("duration")
            if value is None:
                value = slide.get("duration_seconds", 60)
            durations.append(float(value))
        total = sum(durations)
        LOG.info("Timed mode: %d slides, %.1f minutes", len(slides), total / 60.0)
        if total < 90 * 60:
            LOG.warning("Timed video is shorter than 90 minutes (%.1f min)", total / 60.0)
        assemble(slides, durations, sections, meta, timed=True)
        return 0

    if not args.skip_audio:
        if not args.voice_model:
            raise SystemExit("--voice-model is required in narrated mode")
        from piper import PiperVoice

        model = Path(args.voice_model)
        config = Path(args.voice_config) if args.voice_config else model.with_suffix(model.suffix + ".json")
        if not model.exists():
            raise SystemExit(f"Voice model not found: {model}")
        if not config.exists():
            raise SystemExit(f"Voice config not found: {config}")
        LOG.info("Loading voice model %s", model.name)
        voice = PiperVoice.load(str(model), str(config))
        durations = synthesize_all(
            slides,
            voice,
            length_scale=args.length_scale,
            skip_existing=not args.force_audio,
        )
    else:
        audio_dir = BUILD_DIR / "audio"
        durations = []
        for index, slide in enumerate(slides, start=1):
            stem = f"{index:03d}_{slide.get('id', 'slide')}"
            path = audio_dir / f"{stem}.wav"
            if not path.exists():
                raise SystemExit(f"Missing narration: {path}")
            durations.append(duration_seconds(path))

    if args.skip_video:
        LOG.info("Skipping video assembly; total narration %.1f min", sum(durations) / 60.0)
        return 0

    assemble(slides, durations, sections, meta, timed=False)
    return 0


if __name__ == "__main__":
    sys.exit(main())

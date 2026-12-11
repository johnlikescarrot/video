#!/usr/bin/env python3
"""Vietnamese voice-over for every narration segment (edge-tts, with silence fallback).

Output:
  dist/audio/seg-0001.mp3 ...       one clip per segment
  dist/audio/manifest.json          {segment_index: {file, seconds, chars}}
"""
from __future__ import annotations

import argparse
import asyncio
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICE = "vi-VN-HoaiMyNeural"
LEAD = 0.55      # silence before speech inside each clip
TAIL = 1.05      # silence after speech (breathing room before the next slide)


from media import seconds as ffprobe_seconds  # robust: ffprobe or ffmpeg fallback


def make_silence(path: Path, seconds: float) -> None:
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
         "-i", "anullsrc=r=48000:cl=mono", "-t", f"{seconds:.3f}",
         "-c:a", "libmp3lame", "-b:a", "128k", str(path)],
        check=True,
    )


async def synth(text: str, path: Path, rate: str, voice: str, tries: int = 4) -> None:
    import edge_tts
    last: Exception | None = None
    for attempt in range(1, tries + 1):
        try:
            await edge_tts.Communicate(text, voice, rate=rate).save(str(path))
            if path.exists() and path.stat().st_size > 2000:
                return
        except Exception as exc:  # network hiccoughs are expected on shared runners
            last = exc
        await asyncio.sleep(1.6 * attempt)
    raise RuntimeError(f"edge-tts failed for {path.name}: {last}")


async def run(deck: dict, audio_dir: Path, rate: str, voice: str, jobs: int, only: set[int] | None) -> dict:
    audio_dir.mkdir(parents=True, exist_ok=True)
    manifest: dict = {}
    queue = [s for s in deck["segments"] if only is None or s["index"] in only]
    sem = asyncio.Semaphore(jobs)
    done = {"n": 0}
    total = len(queue)

    async def one(seg: dict) -> None:
        idx = seg["index"]
        out = audio_dir / f"seg-{idx:04d}.mp3"
        async with sem:
            if seg["layout"] == "practice" and not seg.get("narration"):
                make_silence(out, float(seg["seconds"]))
            elif not seg.get("narration"):
                make_silence(out, 1.2)
            else:
                await synth(seg["narration"], out, rate, voice)
            try:
                secs = ffprobe_seconds(out)
            except Exception as exc:
                print(f"[audio] probe failed for seg {idx}: {exc}", flush=True)
                secs = max(float(seg.get("seconds") or 0), 1.0)
            if secs < 0.5 and seg.get("narration"):
                raise RuntimeError(f"empty narration clip for segment {idx}")
            manifest[str(idx)] = {"file": out.name, "seconds": secs, "chars": len(seg.get("narration", ""))}
        done["n"] += 1
        print(f"[audio] {done['n']}/{total} seg {idx:04d} · {secs:6.1f}s", flush=True)

    await asyncio.gather(*(one(s) for s in queue))
    return manifest


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--deck", default="dist/deck.json")
    ap.add_argument("--out", default="dist/audio")
    ap.add_argument("--rate", default="-12%")
    ap.add_argument("--voice", default=VOICE)
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--only", default="", help="comma separated segment indices (debug)")
    args = ap.parse_args()

    deck = json.loads(Path(args.deck).read_text(encoding="utf-8"))
    only = {int(x) for x in args.only.split(",") if x.strip()} or None
    audio_dir = Path(args.out)
    try:
        manifest = asyncio.run(run(deck, audio_dir, args.rate, args.voice, args.jobs, only))
    except Exception as exc:
        print(f"[audio] edge-tts unavailable ({exc}); falling back to estimated silences", file=sys.stderr)
        manifest = {}
        for seg in deck["segments"]:
            idx = seg["index"]
            if only is not None and idx not in only:
                continue
            out = audio_dir / f"seg-{idx:04d}.mp3"
            chars = len(seg.get("narration", ""))
            secs = float(seg.get("seconds") or 0) or max(4.0, chars / 13.0)
            make_silence(out, secs)
            manifest[str(idx)] = {"file": out.name, "seconds": secs, "chars": chars}

    # keep previous entries when running a subset
    mpath = audio_dir / "manifest.json"
    if mpath.exists() and only is not None:
        old = json.loads(mpath.read_text(encoding="utf-8"))
        old.update(manifest)
        manifest = old
    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(v["seconds"] for v in manifest.values())
    chars = sum(v.get("chars", 0) for v in manifest.values())
    print(f"[audio] clips={len(manifest)} audio_total={total/60:.1f} min chars={chars} "
          f"rate={chars/total if total else 0:.2f} chars/s")


if __name__ == "__main__":
    main()

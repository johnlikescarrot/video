"""Stage B1 — Vietnamese narration via edge-tts (Microsoft neural voices).

Runs on GitHub Actions (open egress). Locally the sandbox blocks
speech.platform.bing.com, so `--allow-silent` lets us still smoke-test the rest
of the pipeline with synthetic timing.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import subprocess
import sys
import time

START = time.time()

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_scenes as bs  # noqa: E402

AUDIO_DIR = bs.AUDIO_DIR
DEFAULT_VOICE = os.environ.get("TTS_VOICE", "vi-VN-HoaiMyNeural")
DEFAULT_RATE = os.environ.get("TTS_RATE", "+5%")
CHUNK = 1400  # characters per request — keep well inside edge-tts limits


def duration_of(path: str) -> float:
    from ffprobe_lite import duration
    return duration(path)


def _diagnose(voice: str) -> str:
    """One-line probe so a failed build says *why* in the log tail."""
    import socket
    notes = []
    for host in ("speech.platform.bing.com", "api.msedgeservices.com"):
        try:
            socket.create_connection((host, 443), timeout=8).close()
            notes.append(f"{host}: reachable")
        except Exception as exc:
            notes.append(f"{host}: {type(exc).__name__}")
    try:
        import edge_tts
        notes.append(f"edge-tts {getattr(edge_tts, '__version__', '?')}")
    except Exception as exc:
        notes.append(f"import failed: {exc}")
    return " · ".join(notes)


async def _speak(text: str, out: str, voice: str, rate: str, attempts: int = 5) -> None:
    import edge_tts
    last = None
    for i in range(attempts):
        try:
            comm = edge_tts.Communicate(text, voice, rate=rate)
            await comm.save(out)
            if os.path.exists(out) and os.path.getsize(out) > 1024:
                return
            last = RuntimeError("edge-tts returned an empty audio stream")
        except Exception as exc:  # network hiccups, 401/403 endpoint moved, 429s
            last = exc
            print(f"[tts] attempt {i+1} failed ({type(exc).__name__}): {exc}", flush=True)
        await asyncio.sleep(min(20.0, 2.0 * (i + 1) ** 2))
    raise RuntimeError(
        f"edge-tts failed for {os.path.basename(out)} after {attempts} attempts: "
        f"{type(last).__name__}: {last} || probe: {_diagnose(voice)}"
    )


def _chunks(text: str, limit: int = CHUNK):
    sentences = []
    buf = ""
    for part in text.replace("\n", " ").split(". "):
        candidate = (buf + ". " + part).strip() if buf else part
        if len(candidate) > limit and buf:
            sentences.append(buf.strip())
            buf = part
        else:
            buf = candidate
    if buf.strip():
        sentences.append(buf.strip())
    return [s if s.endswith((".", "!", "?", "…")) else s + "." for s in sentences if s]


TTS_LOG: list[tuple[str, float]] = []


async def synth_block(block: dict, voice: str, rate: str) -> dict:
    stem = f"{block['scene']}_{block['index']:02d}"
    out = os.path.join(AUDIO_DIR, stem + ".mp3")
    os.makedirs(AUDIO_DIR, exist_ok=True)
    if not (os.path.exists(out) and os.path.getsize(out) > 2048):
        parts = _chunks(block["say"])
        if len(parts) == 1:
            await _speak(parts[0], out, voice, rate)
        else:
            temp = []
            for i, chunk in enumerate(parts):
                tp = os.path.join(AUDIO_DIR, f".{stem}.part{i}.mp3")
                await _speak(chunk, tp, voice, rate)
                temp.append(tp)
            listing = os.path.join(AUDIO_DIR, f".{stem}.txt")
            with open(listing, "w", encoding="utf-8") as fh:
                for tp in temp:
                    fh.write(f"file '{os.path.abspath(tp)}'\n")
            subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                            "-f", "concat", "-safe", "0", "-i", listing,
                            "-c", "copy", out], check=True)
            for tp in temp:
                os.remove(tp)
            os.remove(listing)
    dur = duration_of(out)
    TTS_LOG.append((stem, round(dur, 3)))
    return {"audio": out, "duration": round(dur, 3)}


def silent_block(block: dict) -> dict:
    """Local smoke test: no network, just synthesised timing."""
    return {"audio": "", "duration": bs.estimate_duration(block["say"])}


async def main_async(args) -> int:
    if args.probe_only:
        tmp = os.path.join(AUDIO_DIR, "_probe.mp3")
        os.makedirs(AUDIO_DIR, exist_ok=True)
        await _speak("Xin chào các em học sinh lớp Mười. Hôm nay chúng ta ôn tập Ngữ văn.",
                     tmp, args.voice, args.rate)
        print(f"[probe] OK {duration_of(tmp):.2f}s {os.path.getsize(tmp)} bytes")
        os.remove(tmp)
        return 0
    plan = bs.build_plan()
    existing = {}
    meta_path = os.path.join(bs.CACHE, "audio_meta.json")
    if os.path.exists(meta_path) and not args.force:
        existing = json.load(open(meta_path, encoding="utf-8"))

    async def one(i, block):
        key = f"{block['scene']}_{block['index']:02d}"
        if args.allow_silent:
            info = silent_block(block)
        else:
            try:
                info = await synth_block(block, args.voice, args.rate)
            except Exception as exc:
                print(f"[tts] FAILED {key}: {exc}", file=sys.stderr, flush=True)
                if args.strict:
                    raise
                print(f"[tts] falling back to estimated timing for {key}", flush=True)
                info = silent_block(block)
        info["words"] = block["words"]
        return i, key, info

    # edge-tts is network-bound; a handful of concurrent requests saturates the
    # link without tripping rate limits (measured: 6 workers ≈ 4× serial).
    sem = asyncio.Semaphore(args.workers)
    results = []

    async def guarded(i, block):
        async with sem:
            out = await one(i, block)
            print(f"[tts] {out[0]+1:>3}/{len(plan)}  {out[1]:<30} {out[2]['duration']:7.1f}s", flush=True)
            return out

    for i, key, info in await asyncio.gather(*(guarded(i, b) for i, b in enumerate(plan))):
        existing[key] = info
        results.append((key, info["duration"]))

    os.makedirs(bs.CACHE, exist_ok=True)
    json.dump(existing, open(meta_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    total = sum(d for _, d in results)
    print(f"[tts] total narration: {total/60:.1f} min across {len(results)} blocks")
    real = len(TTS_LOG)
    print(f"[tts] blocks synthesized from network: {real}/{len(results)} "
          f"({100*real/max(1,len(results)):.0f}%)")
    print(f"[tts] elapsed: {time.time() - START:.1f}s")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default=DEFAULT_VOICE)
    ap.add_argument("--rate", default=DEFAULT_RATE)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--allow-silent", action="store_true",
                    help="fall back to estimated timing if the network blocks TTS")
    ap.add_argument("--strict", action="store_true",
                    help="fail the build on the first block that cannot be synthesized")
    ap.add_argument("--workers", type=int, default=int(os.environ.get("TTS_WORKERS", "6")))
    ap.add_argument("--probe-only", action="store_true",
                    help="synthesize one sentence, report duration, exit")
    args = ap.parse_args()
    return asyncio.run(main_async(args))


if __name__ == "__main__":
    raise SystemExit(main())

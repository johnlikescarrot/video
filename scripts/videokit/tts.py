"""Vietnamese neural TTS with a deterministic, resumable disk cache.

edge-tts hits Microsoft's public endpoint, so the build must be resilient:
each clip is cached by a hash of (voice, rate, text) and re-requested with
backoff on transient failures. Concurrency is bounded so GitHub runners are
polite to the endpoint.
"""
from __future__ import annotations

import asyncio
import hashlib
import json
import os
import sys
import time

VOICE = os.environ.get("TTS_VOICE", "vi-VN-NamMinhNeural")
RATE = os.environ.get("TTS_RATE", "-8%")
PITCH = os.environ.get("TTS_PITCH", "-2Hz")
CONCURRENCY = int(os.environ.get("TTS_CONCURRENCY", "5"))
RETRIES = int(os.environ.get("TTS_RETRIES", "5"))


def cache_key(text: str) -> str:
    h = hashlib.sha256(f"{VOICE}|{RATE}|{PITCH}|{text}".encode()).hexdigest()[:24]
    return h


async def _synth_one(text: str, out_path: str, sem: asyncio.Semaphore) -> None:
    import edge_tts

    async with sem:
        for attempt in range(1, RETRIES + 1):
            try:
                comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
                tmp = out_path + ".part"
                with open(tmp, "wb") as fh:
                    async for chunk in comm.stream():
                        if chunk["type"] == "audio":
                            fh.write(chunk["data"])
                if os.path.getsize(tmp) < 1024:
                    raise RuntimeError("audio too small")
                os.replace(tmp, out_path)
                return
            except Exception as exc:  # noqa: BLE001 - network flake is expected
                wait = min(2 ** attempt, 30)
                print(f"  retry {attempt}/{RETRIES} in {wait}s: {exc}", file=sys.stderr)
                await asyncio.sleep(wait)
        raise RuntimeError(f"TTS failed after {RETRIES} attempts: {text[:60]!r}")


async def synth_all(jobs: list[tuple[str, str]], cache_dir: str) -> dict[str, str]:
    """jobs: (text, out_path). Returns mapping out_path -> cache_key."""
    os.makedirs(cache_dir, exist_ok=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    pending: list[tuple[str, str]] = []
    mapping: dict[str, str] = {}
    for text, out in jobs:
        key = cache_key(text)
        cached = os.path.join(cache_dir, key + ".mp3")
        mapping[out] = key
        if os.path.exists(cached) and os.path.getsize(cached) > 1024:
            os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
            if not os.path.exists(out):
                os.link(cached, out)
            continue
        pending.append((text, out))
    print(f"TTS: {len(jobs)} clips, {len(pending)} to synthesise, {len(jobs) - len(pending)} cached")
    t0 = time.time()

    async def run(text: str, out: str):
        key = cache_key(text)
        await _synth_one(text, out, sem)
        os.makedirs(cache_dir, exist_ok=True)
        try:
            os.link(out, os.path.join(cache_dir, key + ".mp3"))
        except OSError:
            pass

    for i in range(0, len(pending), 40):
        batch = pending[i:i + 40]
        await asyncio.gather(*(run(t, o) for t, o in batch))
        print(f"  {min(i + 40, len(pending))}/{len(pending)} done "
              f"({time.time() - t0:.0f}s)", flush=True)
    return mapping

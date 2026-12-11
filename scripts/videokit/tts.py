"""Vietnamese neural TTS with a deterministic, resumable disk cache.

edge-tts talks to Microsoft's public endpoint, which throttles aggressive
clients. A long build must therefore be *patient per clip* but *parallel across
clips*: one hung connection can otherwise stall a 100-minute render forever.
Strategy:

* every clip is cached by hash(voice, rate, pitch, text) so re-runs are free;
* a small pool runs many clips concurrently, each with a short timeout;
* a clip that times out is retried, and if it keeps failing it is appended to
  ``failed.json`` while the rest of the build continues;
* at the end, failures are retried in slow sequential mode before giving up.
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
CONCURRENCY = int(os.environ.get("TTS_CONCURRENCY", "6"))
CLIP_TIMEOUT = float(os.environ.get("TTS_CLIP_TIMEOUT", "45"))
RETRIES = int(os.environ.get("TTS_RETRIES", "4"))
SLOW_ROUNDS = int(os.environ.get("TTS_SLOW_ROUNDS", "6"))


def cache_key(text: str) -> str:
    return hashlib.sha256(f"{VOICE}|{RATE}|{PITCH}|{text}".encode()).hexdigest()[:24]


async def _one(text: str, out: str, timeout: float) -> None:
    import edge_tts

    comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    tmp = out + ".part"
    with open(tmp, "wb") as fh:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                fh.write(chunk["data"])
    if os.path.getsize(tmp) < 512:
        os.unlink(tmp)
        raise RuntimeError("audio too small")
    os.replace(tmp, out)


async def _with_retries(text: str, out: str, sem: asyncio.Semaphore,
                        rounds: int = RETRIES, timeout: float = CLIP_TIMEOUT) -> bool:
    for attempt in range(1, rounds + 1):
        async with sem:
            try:
                await asyncio.wait_for(_one(text, out, timeout), timeout=timeout)
                return True
            except Exception as exc:  # noqa: BLE001 - network flake is expected
                last = exc
        await asyncio.sleep(min(1.8 ** attempt, 20))
    print(f"  giving up for now ({type(last).__name__}): {text[:48]!r}", file=sys.stderr)
    return False


async def synth_all(jobs: list[tuple[str, str]], cache_dir: str) -> list[str]:
    """jobs: list of (text, out_path). Returns the out_paths that failed."""
    os.makedirs(cache_dir, exist_ok=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    pending: list[tuple[str, str]] = []
    for text, out in jobs:
        key = cache_key(text)
        cached = os.path.join(cache_dir, key + ".mp3")
        if os.path.exists(cached) and os.path.getsize(cached) > 512:
            os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
            if not os.path.exists(out):
                try:
                    os.link(cached, out)
                except OSError:
                    import shutil
                    shutil.copyfile(cached, out)
            continue
        pending.append((text, out))

    print(f"TTS: {len(jobs)} clips · {len(jobs) - len(pending)} cached · "
          f"{len(pending)} to synthesise · concurrency {CONCURRENCY}", flush=True)
    if not pending:
        return []

    t0 = time.time()
    failed: list[tuple[str, str]] = []

    async def run(text: str, out: str) -> None:
        ok = await _with_retries(text, out, sem)
        if ok:
            key = cache_key(text)
            try:
                os.link(out, os.path.join(cache_dir, key + ".mp3"))
            except OSError:
                pass
        else:
            failed.append((text, out))

    for i in range(0, len(pending), 24):
        batch = pending[i:i + 24]
        await asyncio.gather(*(run(t, o) for t, o in batch))
        ok = sum(1 for _, o in pending[:i + 24] if os.path.exists(o))
        print(f"STATUS ok={ok}/{len(pending)} failed={len(failed)} "
              f"elapsed={time.time() - t0:.0f}s", flush=True)

    # slow, sequential rescue rounds for whatever is left
    stalled = [j for j in failed]
    for rnd in range(1, SLOW_ROUNDS + 1):
        if not stalled:
            break
        print(f"  rescue round {rnd}: {len(stalled)} clips, sequential", flush=True)
        still: list[tuple[str, str]] = []
        slow_sem = asyncio.Semaphore(1)
        for text, out in stalled:
            ok = await _with_retries(text, out, slow_sem, rounds=2, timeout=CLIP_TIMEOUT * 2)
            if ok:
                key = cache_key(text)
                try:
                    os.link(out, os.path.join(cache_dir, key + ".mp3"))
                except OSError:
                    pass
            else:
                still.append((text, out))
        stalled = still
        await asyncio.sleep(5 * rnd)
    return [o for _, o in stalled]


def synth_sync(jobs: list[tuple[str, str]], cache_dir: str) -> list[str]:
    return asyncio.run(synth_all(jobs, cache_dir))

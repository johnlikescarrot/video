"""TTS engine: edge-tts (chính) → espeak-ng (dự phòng).

Mỗi scene được tổng hợp thành một file âm thanh thô trong build/audio/raw/.
Trả về đường dẫn file (mp3 hoặc wav) + metadata engine.
"""
from __future__ import annotations

import asyncio
import os
import shutil
import subprocess
import sys


async def _edge_synth(text: str, out_path: str, voice: str, rate: str) -> None:
    import edge_tts

    communicate = edge_tts.Communicate(text, voice=voice, rate=rate)
    await communicate.save(out_path)
    if not os.path.exists(out_path) or os.path.getsize(out_path) < 1024:
        raise RuntimeError(f"edge-tts rỗng: {out_path}")


def _espeak_synth(text: str, out_path: str) -> None:
    binary = shutil.which("espeak-ng") or shutil.which("espeak")
    if not binary:
        raise RuntimeError("espeak-ng không khả dụng")
    wav_path = out_path if out_path.endswith(".wav") else out_path + ".wav"
    cmd = [binary, "-v", "vi", "-s", "155", "-w", wav_path, text]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0 or not os.path.exists(wav_path) or os.path.getsize(wav_path) < 1024:
        raise RuntimeError(f"espeak thất bại: {proc.stderr[:300]}")
    if wav_path != out_path:
        shutil.move(wav_path, out_path)


async def synth_one(
    index: int,
    text: str,
    raw_dir: str,
    rate: str,
    voices: list[str],
    retries: int = 3,
) -> dict:
    """Tổng hợp một scene. Trả về dict {index, file, engine, attempts}."""
    last_err: Exception | None = None
    for attempt in range(1, retries + 1):
        # 1) edge-tts với các voice lần lượt
        for vi, voice in enumerate(voices):
            ext = ".mp3"
            out_path = os.path.join(raw_dir, f"{index:04d}{ext}")
            try:
                await _edge_synth(text, out_path, voice, rate)
                return {"index": index, "file": out_path, "engine": f"edge:{voice}", "attempt": attempt}
            except Exception as exc:  # noqa: BLE001
                last_err = exc
                if os.path.exists(out_path):
                    try:
                        os.remove(out_path)
                    except OSError:
                        pass
                print(f"  [tts] scene {index}: edge({voice}) lỗi thử {attempt}: {exc}", flush=True)
        # 2) espeak-ng
        try:
            out_path = os.path.join(raw_dir, f"{index:04d}.wav")
            _espeak_synth(text, out_path)
            return {"index": index, "file": out_path, "engine": "espeak", "attempt": attempt}
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            print(f"  [tts] scene {index}: espeak lỗi thử {attempt}: {exc}", flush=True)
        await asyncio.sleep(min(2 ** attempt, 20))
    raise RuntimeError(f"scene {index}: mọi engine TTS đều thất bại — {last_err}")


async def synth_all(
    narrations: list[str],
    raw_dir: str,
    rate: str,
    voices: list[str] | None = None,
    jobs: int = 8,
) -> list[dict]:
    os.makedirs(raw_dir, exist_ok=True)
    voices = voices or ["vi-VN-HoaiMyNeural", "vi-VN-NamMinhNeural"]
    sem = asyncio.Semaphore(max(1, jobs))
    results: list[dict | None] = [None] * len(narrations)

    async def worker(i: int, text: str) -> None:
        async with sem:
            results[i] = await synth_one(i, text, raw_dir, rate, voices)

    tasks = [asyncio.create_task(worker(i, t)) for i, t in enumerate(narrations)]
    await asyncio.gather(*tasks)
    out = [r for r in results if r is not None]
    if len(out) != len(narrations):
        raise RuntimeError("TTS thiếu scene")
    return out


def run_synth_all(narrations: list[str], raw_dir: str, rate: str, jobs: int = 8) -> list[dict]:
    """Wrapper đồng bộ (gọi từ build_video)."""
    if sys.version_info < (3, 8):  # pragma: no cover
        raise RuntimeError("Cần Python >= 3.8")
    return asyncio.run(synth_all(narrations, raw_dir, rate, jobs=jobs))

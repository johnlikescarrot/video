#!/usr/bin/env python3
"""
Sinh audio thuyết minh từ out/narration.json bằng edge-tts (Microsoft Neural TTS, miễn phí).
- Mỗi segment → 1 file mp3: out/tts/<sceneId>-<segIdx>.mp3 (bỏ qua nếu đã có → cache).
- Giọng: vi-VN-HoaiMyNeural (nữ) cho tiếng Việt, en-US-AriaNeural cho tiếng Anh.
- Ghi kèm out/tts/durations.json: thời lượng thật (giây) của từng file
  → script timeline dùng thời lượng thật để canh cảnh & mốc đáp án.

Dùng: python3 scripts/tts.py [--force]
"""
import asyncio
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NARR = os.path.join(ROOT, "out", "narration.json")
TTS_DIR = os.path.join(ROOT, "out", "tts")
DUR_FILE = os.path.join(TTS_DIR, "durations.json")

VOICE_VI = "vi-VN-HoaiMyNeural"
VOICE_EN = "en-US-AriaNeural"
RATE_VI = "+8%"
RATE_EN = "+12%"
CONCURRENCY = 6


def probe_duration(path: str) -> float:
    """Đọc thời lượng file mp3 bằng ffprobe (fallback: ước lượng theo dung lượng)."""
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
            capture_output=True, text=True, timeout=30,
        )
        v = out.stdout.strip()
        if v:
            return round(float(v), 2)
    except Exception:
        pass
    try:
        # mp3 24kbps mono ≈ 3 KB/s (edge-tts thực tế ~ 6 KB/s @ 48kbps)
        return round(max(0.5, os.path.getsize(path) / 6000.0), 2)
    except Exception:
        return 0.0


async def synth_one(seg, path: str, force: bool):
    import edge_tts  # import trong hàm để báo lỗi rõ ràng

    if (not force) and os.path.exists(path) and os.path.getsize(path) > 800:
        return probe_duration(path)
    lang = seg.get("lang", "vi")
    voice = VOICE_EN if lang == "en" else VOICE_VI
    rate = RATE_EN if lang == "en" else RATE_VI
    text = seg["text"].strip()
    if not text:
        return 0.0
    last_err = None
    for attempt in range(4):
        try:
            comm = edge_tts.Communicate(text, voice, rate=rate)
            await comm.save(path)
            if os.path.exists(path) and os.path.getsize(path) > 500:
                return probe_duration(path)
        except Exception as e:  # noqa: BLE001
            last_err = e
            await asyncio.sleep(1.5 * (attempt + 1))
    print("  ! TTS lỗi:", seg.get("id"), path, last_err, file=sys.stderr)
    return 0.0


async def main():
    force = "--force" in sys.argv
    os.makedirs(TTS_DIR, exist_ok=True)
    with open(NARR, encoding="utf-8") as f:
        scenes = json.load(f)

    durations = {}
    if os.path.exists(DUR_FILE):
        try:
            with open(DUR_FILE, encoding="utf-8") as f:
                durations = json.load(f)
        except Exception:
            durations = {}

    sem = asyncio.Semaphore(CONCURRENCY)
    jobs = []
    for sc in scenes:
        sid = sc["id"]
        for i, seg in enumerate(sc["segments"]):
            key = f"{sid}-{i}"
            jobs.append((key, seg, os.path.join(TTS_DIR, key + ".mp3")))

    todo = [(k, s, p) for (k, s, p) in jobs if force or k not in durations or not os.path.exists(p)]
    print(f"TTS: {len(jobs)} segments, cần tổng hợp {len(todo)} (cache {len(jobs) - len(todo)})")
    done = 0

    async def worker(key, seg, path):
        nonlocal done
        async with sem:
            d = await synth_one(seg, path, force)
            durations[key] = d
            done += 1
            if done % 25 == 0 or done == len(todo):
                print(f"  ... {done}/{len(todo)}  ({key} = {d}s)", flush=True)
                with open(DUR_FILE, "w", encoding="utf-8") as f:
                    json.dump(durations, f, ensure_ascii=False)

    await asyncio.gather(*[worker(k, s, p) for (k, s, p) in todo])

    # cập nhật lại thời lượng cho các file cache (nếu durations thiếu)
    for (k, s, p) in jobs:
        if k not in durations or durations[k] <= 0:
            if os.path.exists(p):
                durations[k] = probe_duration(p)

    with open(DUR_FILE, "w", encoding="utf-8") as f:
        json.dump(durations, f, ensure_ascii=False, indent=0)

    total = sum(durations.get(k, 0) for (k, _, _) in jobs)
    missing = [k for (k, _, p) in jobs if not os.path.exists(p)]
    print(f"TTS xong: {len(jobs) - len(missing)}/{len(jobs)} file, tổng {total/60:.1f} phút audio")
    if missing:
        print("  thiếu:", ", ".join(missing[:20]), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())

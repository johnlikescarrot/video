#!/usr/bin/env python3
"""
Synthesizes natural Vietnamese & English narration clips using edge-tts.
Designed for GitHub Actions CI with automatic concurrency throttling and graceful fallback.
If edge-tts is unavailable or throttled, outputs status="skipped" for that clip so rendering never crashes.
"""
import asyncio
import json
import os
import sys
from pathlib import Path

VOICES = {
    "vi": "vi-VN-HoaiMyNeural",
    "vi_alt": "vi-VN-NamMinhNeural",
    "en": "en-US-AriaNeural",
    "en_alt": "en-US-GuyNeural",
}


async def synth_one(edge_tts, sem, item, out_dir: Path, timeout_sec: float = 25.0):
    scene_id = item["id"]
    text = (item.get("text") or "").strip()
    lang = item.get("lang", "vi")
    voice_key = f"{lang}_alt" if item.get("alt") else lang
    voice = VOICES.get(voice_key, VOICES["vi"])
    out_file = out_dir / f"{scene_id}.mp3"

    if not text:
        return {"id": scene_id, "status": "empty", "path": None}
    if out_file.exists() and out_file.stat().st_size > 1000:
        return {"id": scene_id, "status": "cached", "path": str(out_file), "voice": voice}

    async with sem:
        for attempt in range(2):
            try:
                comm = edge_tts.Communicate(text[:1200], voice=voice, rate="+2%")
                await asyncio.wait_for(comm.save(str(out_file)), timeout=timeout_sec)
                if out_file.exists() and out_file.stat().st_size > 500:
                    return {"id": scene_id, "status": "ok", "path": str(out_file), "voice": voice}
            except Exception as exc:
                if attempt == 1:
                    return {"id": scene_id, "status": "failed", "error": str(exc)[:180], "path": None}
                await asyncio.sleep(1.5 * (attempt + 1))
    return {"id": scene_id, "status": "failed", "path": None}


async def main():
    if len(sys.argv) < 3:
        print("Usage: tts.py <manifest.json> <out_dir> [concurrency]", file=sys.stderr)
        sys.exit(2)
    manifest_path = Path(sys.argv[1])
    out_dir = Path(sys.argv[2])
    concurrency = int(sys.argv[3]) if len(sys.argv) > 3 else 4
    out_dir.mkdir(parents=True, exist_ok=True)

    try:
        import edge_tts  # type: ignore
    except ImportError:
        print(json.dumps({"ok": 0, "failed": 0, "reason": "edge-tts not installed"}))
        return

    items = json.loads(manifest_path.read_text(encoding="utf-8"))
    sem = asyncio.Semaphore(concurrency)
    results = await asyncio.gather(*(synth_one(edge_tts, sem, it, out_dir) for it in items))

    ok = sum(1 for r in results if r["status"] in ("ok", "cached"))
    failed = sum(1 for r in results if r["status"] == "failed")
    report_path = out_dir / "tts-report.json"
    report_path.write_text(json.dumps({"ok": ok, "failed": failed, "items": results}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({"ok": ok, "failed": failed, "total": len(items)}))


if __name__ == "__main__":
    asyncio.run(main())

#!/usr/bin/env python3
"""Doc loi tieng Viet/Anh cho tung canh bang edge-tts ( chay tren GitHub Actions).

Doc out/manifest.json + out/narration/scene-XXXX.txt, sinh:
  out/narration-full.wav  (moi canh duoc pad/cat dung dung durationSec cua canh do)
Neu ti le thanh cong < 80% -> xoa file va exit 1 de workflow fallback nhac nen.
"""
import asyncio
import json
import os
import subprocess
import sys

MANIFEST = os.path.join("out", "manifest.json")
NARR_DIR = os.path.join("out", "narration")
WORK = os.path.join("out", "tts-work")
OUT_WAV = os.path.join("out", "narration-full.wav")

VOICE_VI_FEMALE = "vi-VN-HoaiMyNeural"
VOICE_VI_MALE = "vi-VN-NamMinhNeural"
VOICE_EN = "en-US-JennyNeural"


def voice_for(chapter: str) -> str:
    c = chapter.lower()
    if c.startswith("tiếng anh") or "tieng anh" in c:
        return VOICE_EN
    if c.startswith("toán"):
        return VOICE_VI_MALE
    return VOICE_VI_FEMALE


async def synth_one(sem, idx, text, voice, mp3):
    async with sem:
        import edge_tts  # type: ignore

        comm = edge_tts.Communicate(text, voice, rate="+15%")
        await comm.save(mp3)


async def main() -> int:
    with open(MANIFEST, encoding="utf-8") as f:
        manifest = json.load(f)
    scenes = manifest["scenes"]
    os.makedirs(WORK, exist_ok=True)
    sem = asyncio.Semaphore(4)
    tasks = []
    for sc in scenes:
        i = sc["index"]
        txt_path = os.path.join(NARR_DIR, f"scene-{i + 1:04d}.txt")
        mp3 = os.path.join(WORK, f"scene-{i + 1:04d}.mp3")
        if os.path.exists(mp3) and os.path.getsize(mp3) > 0:
            continue
        with open(txt_path, encoding="utf-8") as f:
            text = f.read().strip()
        text = " ".join(text.split())[:1500]
        tasks.append(asyncio.create_task(synth_one(sem, i, text, voice_for(sc.get("chapter", "")), mp3)))
    if tasks:
        await asyncio.gather(*tasks, return_exceptions=True)

    ok = sum(1 for sc in scenes if os.path.exists(os.path.join(WORK, f"scene-{sc['index'] + 1:04d}.mp3")))
    print(f"[tts] synthesized {ok}/{len(scenes)} scenes")
    if len(scenes) == 0 or ok / len(scenes) < 0.8:
        print("[tts] ty le thanh cong <80% -> fallback nhac nen, khong tao narration-full.wav")
        return 1

    # Pad/cat tung doan dung duration cua canh, roi concat thanh 1 file lien tuc.
    ffmpeg = os.environ.get("FFMPEG_PATH", "ffmpeg")
    seg_paths = []
    for sc in scenes:
        i = sc["index"]
        dur = sc["durationSec"]
        mp3 = os.path.join(WORK, f"scene-{i + 1:04d}.mp3")
        wav = os.path.join(WORK, f"pad-{i + 1:04d}.wav")
        seg_paths.append(wav)
        if os.path.exists(mp3):
            cmd = [ffmpeg, "-y", "-i", mp3, "-af", f"apad=whole_dur={dur},atrim=0:{dur}",
                   "-ar", "44100", "-ac", "1", wav]
        else:
            cmd = [ffmpeg, "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono",
                   "-t", str(dur), "-ar", "44100", "-ac", "1", wav]
        subprocess.run(cmd, check=True, capture_output=True)

    list_path = os.path.join(WORK, "concat.txt")
    with open(list_path, "w", encoding="utf-8") as f:
        for p in seg_paths:
            f.write(f"file '{os.path.abspath(p)}'\n")
    subprocess.run([ffmpeg, "-y", "-f", "concat", "-safe", "0", "-i", list_path,
                    "-c:a", "pcm_s16le", OUT_WAV], check=True, capture_output=True)
    print(f"[tts] wrote {OUT_WAV}")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))

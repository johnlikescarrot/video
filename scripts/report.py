#!/usr/bin/env python3
"""Write the human-readable transcript and the machine-readable build manifest."""
from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
from pathlib import Path

CHAPTER_NAMES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def duration(path: Path) -> float:
    p = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", str(path)], capture_output=True, text=True)
    return float(p.stdout.strip())


def hms(seconds: float) -> str:
    seconds = int(round(seconds))
    return f"{seconds // 3600}:{(seconds % 3600) // 60:02d}:{seconds % 60:02d}"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-dir", default="dist")
    ap.add_argument("--video", default="dist/ngu-van-10-hki-2026-2027.mp4")
    args = ap.parse_args()

    out = Path(args.out_dir)
    plan = json.loads((out / "segment_plan.json").read_text(encoding="utf-8"))
    deck = json.loads((out / "deck.json").read_text(encoding="utf-8")) if (out / "deck.json").exists() else None
    video = Path(args.video)
    secs = duration(video)
    size = video.stat().st_size
    digest = hashlib.sha256()
    with video.open("rb") as fh:
        for block in iter(lambda: fh.read(1 << 22), b""):
            digest.update(block)

    lines = [
        "# Ngữ văn 10 · Cuối học kì I · 2026–2027",
        "",
        f"**Thời lượng:** {hms(secs)} ({secs / 60:.1f} phút) · **Dung lượng:** {size / 1e9:.2f} GB",
        f"**Số cảnh:** {len(plan)} · **Số câu hỏi:** 11 · **Thời gian làm bài:** 90 phút",
        "",
        "## Mục lục",
        "",
        "| Thời điểm | Chương | Nội dung |",
        "|---|---|---|",
    ]
    for seg in plan:
        if seg.get("kind") == "chapter":
            title = seg["title"].replace("|", "\\|")
            lines.append(f"| {hms(seg['start'])} | {seg.get('number','')}. {title} | {seg.get('subtitle','')} |")
    lines += ["", "## Lời đọc đầy đủ", ""]
    for seg in plan:
        stamp = hms(seg["start"])
        if seg.get("kind") == "chapter":
            lines.append(f"\n### {stamp} · {seg.get('number','')}. {seg['title']}\n")
        if seg.get("narration"):
            lines.append(f"**[{stamp}]** {seg['narration']}\n")
    (out / "transcript.md").write_text("\n".join(lines), encoding="utf-8")

    manifest = {
        "title": "Đề kiểm tra cuối học kì I · Ngữ văn 10 · 2026–2027",
        "file": video.name,
        "duration_sec": round(secs, 2),
        "duration_min": round(secs / 60, 2),
        "duration_hms": hms(secs),
        "bytes": size,
        "sha256": digest.hexdigest(),
        "segments": len(plan),
        "questions": len({s.get("question_id") for s in plan
                          if s.get("kind") == "question" and s.get("question_id") is not None}),
        "voice": "vi-VN-HoaiMyNeural (edge-tts)",
        "resolution": "1920x1080",
        "fps": 24,
        "chapters": [
            {"start": round(s["start"], 2), "title": f"{s.get('number','')}. {s['title']}"}
            for s in plan if s.get("kind") == "chapter"
        ],
    }
    (out / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"transcript + manifest written · {hms(secs)} · {size/1e9:.2f} GB · sha256 {digest.hexdigest()[:16]}…")


if __name__ == "__main__":
    main()

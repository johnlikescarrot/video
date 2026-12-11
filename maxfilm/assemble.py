from __future__ import annotations
import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any
from .util import find_ffmpeg, format_hms, probe_duration, run, sha256_file, srt_time, write_json

ROOT = Path(__file__).resolve().parents[1]
MAX_RELEASE_ASSET_BYTES = 2 * 1024 * 1024 * 1024 - 16 * 1024 * 1024


def _shift_srt(path: Path, offset: float) -> list[str]:
    blocks = re.split(r"\n\s*\n", path.read_text(encoding="utf-8").strip())
    out: list[str] = []
    for block in blocks:
        lines = block.splitlines()
        if len(lines) < 3 or "-->" not in lines[1]:
            continue
        m = re.match(r"(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)", lines[1])
        if not m:
            continue
        nums = [int(x) for x in m.groups()]
        start = nums[0] * 3600 + nums[1] * 60 + nums[2] + nums[3] / 1000 + offset
        end = nums[4] * 3600 + nums[5] * 60 + nums[6] + nums[7] / 1000 + offset
        out.append(f"{lines[0]}\n{srt_time(start)} --> {srt_time(end)}\n" + "\n".join(lines[2:]))
    return out


def assemble(parts_dir: Path, output: Path, *, expected_seconds: int | None = None, allow_short: bool = False) -> dict[str, Any]:
    ffmpeg = find_ffmpeg()
    parts_dir = parts_dir.resolve()
    output = output.resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    part_files = sorted(parts_dir.glob("part-*.mp4"), key=lambda p: int(re.search(r"part-(\d+)", p.name).group(1)))
    if len(part_files) != 6:
        raise RuntimeError(f"Cần đúng 6 part MP4, nhận được {len(part_files)}")
    manifests = []
    for path in part_files:
        mpath = parts_dir / path.name.replace(".mp4", ".manifest.json")
        manifests.append(json.loads(mpath.read_text(encoding="utf-8")))
    concat_file = output.parent / "final-concat.txt"
    concat_file.write_text("\n".join(f"file '{p}'" for p in part_files) + "\n", encoding="utf-8")
    if output.exists():
        output.unlink()
    run([ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(concat_file), "-c", "copy", "-movflags", "+faststart", str(output)])
    duration = probe_duration(output, ffmpeg)
    expected = expected_seconds or sum(int(m["duration_seconds"]) for m in manifests)
    if abs(duration - expected) > 2.0:
        raise RuntimeError(f"Video cuối dài {duration:.2f}s, yêu cầu {expected}s")
    if duration <= 90 * 60 and not allow_short:
        raise RuntimeError(f"Video cuối chỉ {duration / 60:.1f} phút; yêu cầu vượt 90 phút")
    size = output.stat().st_size
    if size >= MAX_RELEASE_ASSET_BYTES:
        raise RuntimeError(f"Video cuối {size:,} bytes vượt ngưỡng an toàn 2 GiB cho release asset")
    srt_blocks: list[str] = []
    offset = 0.0
    transcripts: list[str] = []
    for path, manifest in zip(part_files, manifests):
        srt_path = parts_dir / path.name.replace(".mp4", ".srt")
        shifted = _shift_srt(srt_path, offset)
        for i, block in enumerate(shifted, start=len(srt_blocks) + 1):
            lines = block.splitlines()
            srt_blocks.append(f"{i}\n" + "\n".join(lines[1:]))
        transcript_path = parts_dir / path.name.replace(".mp4", ".transcript.txt")
        if transcript_path.exists():
            transcripts.append(transcript_path.read_text(encoding="utf-8"))
        offset += float(manifest["duration_seconds"])
    final_srt = output.with_suffix(".srt")
    final_srt.write_text("\n\n".join(srt_blocks) + "\n", encoding="utf-8")
    final_transcript = output.with_suffix(".transcript.txt")
    final_transcript.write_text("\n".join(transcripts), encoding="utf-8")
    manifest = {
        "title": "Ngữ văn 10 · Cuối học kì I 2026–2027 · Phim ôn tập toàn bộ 11 câu",
        "content_status": "mock_exam_reconstructed_from_matrix_not_official",
        "total_duration_seconds": round(duration, 3),
        "duration_human": format_hms(duration),
        "exceeds_90_minutes": duration > 90 * 60,
        "resolution": "1920x1080",
        "fps": 1,
        "codec": "H.264 / AAC",
        "parts": len(part_files),
        "passes": 6,
        "questions_per_pass": 11,
        "chapters_total": 66,
        "question_ids": list(range(1, 12)),
        "part_durations_seconds": [int(m["duration_seconds"]) for m in manifests],
        "file_bytes": size,
        "file_megabytes": round(size / 1024 / 1024, 2),
        "mp4_sha256": sha256_file(output),
        "source_document": "MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx",
        "source_note": "DOCX chỉ có ma trận và bản đặc tả; 11 câu hỏi được dựng lại chuẩn ma trận.",
        "design_system": "design-systems/ngu-van-10/design-tokens.json",
        "files": [output.name, final_srt.name, final_transcript.name, "final.manifest.json"],
    }
    manifest_path = output.with_suffix(".manifest.json")
    write_json(manifest_path, manifest)
    print(f"[assemble] {output} · {format_hms(duration)} · {size:,} bytes", flush=True)
    return manifest


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Concatenate six parts into the final 33-hour MP4.")
    ap.add_argument("--parts-dir", type=Path, default=ROOT / "build" / "max" / "parts")
    ap.add_argument("--output", type=Path, default=ROOT / "dist" / "ngu-van-10-hki-2026-2027-33h.mp4")
    ap.add_argument("--expected-seconds", type=int, default=None)
    ap.add_argument("--allow-short", action="store_true", help="Allow a smoke-test video shorter than 90 minutes.")
    args = ap.parse_args(argv)
    try:
        manifest = assemble(args.parts_dir, args.output, expected_seconds=args.expected_seconds, allow_short=args.allow_short)
        print(json.dumps({"ok": True, "duration_seconds": manifest["total_duration_seconds"], "file_bytes": manifest["file_bytes"]}, ensure_ascii=False))
        return 0
    except Exception as exc:
        print(f"LỖI: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())

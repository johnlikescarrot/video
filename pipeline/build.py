"""End-to-end build: TTS -> slides -> segments -> stitched film -> stats.

Practice scenes carry a `hold` (seconds). A hold scene is rendered as a
multi-frame sequence with a live countdown: still A (instruction) -> still B
(empty checklist) -> countdown frames every 5 s, encoded as one segment with
the spoken instruction followed by silence.
"""
import argparse
import json
import os
import subprocess
import time
from multiprocessing import Pool

from content import script_builder

from . import tts as tts_mod
from .ffmpeg_util import ff, probe_duration
from .render import concat_segments, make_segment, render_still, render_hold_segment


def log(msg):
    print(f"[build {time.strftime('%H:%M:%S')}] {msg}", flush=True)


def build_timeline_with_audio(audio_root, force=False):
    chapters = script_builder.build()
    total_scenes = sum(len(sc) for _, _, sc in chapters)
    index = 0
    out = []
    for ch_i, (chapter_name, chapter_label, scenes) in enumerate(chapters, start=1):
        ch_scenes = []
        for sc_i, scene in enumerate(scenes, start=1):
            index += 1
            scene_id = f"c{ch_i:02d}s{sc_i:02d}"
            audio_path = os.path.join(audio_root, scene_id + ".mp3")
            voice = scene.get("voice", tts_mod.VOICE_FEMALE)
            if force or not (os.path.exists(audio_path) and os.path.getsize(audio_path) > 2000):
                tts_mod.synth(scene["narration"], audio_path, voice=voice)
            dur = tts_mod.duration(audio_path)
            hold = float(scene.get("hold") or 0)
            total = (dur + 0.9 + hold + 0.6) if hold else (dur + 0.45 + 1.05)
            scene = dict(scene)
            scene.update({
                "id": scene_id,
                "index": index,
                "total": total_scenes,
                "audio": audio_path,
                "audio_dur": round(dur, 3),
                "start_pad": 0.45,
                "hold_start": round(dur + 0.9, 3) if hold else None,
                "duration": round(total, 3),
                "words": len(scene["narration"].split()),
                "chapter_no": ch_i,
                "chapter_name": chapter_name,
                "chapter_label": chapter_label,
                "scene_in_chapter": sc_i,
            })
            ch_scenes.append(scene)
        out.append({"no": ch_i, "name": chapter_name, "label": chapter_label,
                    "scenes": ch_scenes})
    return out


def summarize(timeline):
    scenes = [s for ch in timeline for s in ch["scenes"]]
    total = sum(s["duration"] for s in scenes)
    return {
        "chapters": len(timeline),
        "scenes": len(scenes),
        "narration_seconds": round(sum(s["audio_dur"] for s in scenes), 1),
        "practice_seconds": round(sum(s.get("hold") or 0 for s in scenes), 1),
        "total_seconds": round(total, 1),
        "total_minutes": round(total / 60, 2),
        "total_hhmmss": time.strftime("%H:%M:%S", time.gmtime(total)),
        "words": sum(s["words"] for s in scenes),
        "questions_covered": 6,
        "writing_prompts": 1,
    }


def render_one(job):
    scene, still, seg, crf, preset, still_root = job
    t0 = time.time()
    if scene.get("hold"):
        render_hold_segment(scene, still_root, seg, crf=crf, preset=preset)
    else:
        make_segment(scene, still, seg, crf=crf, preset=preset)
    return scene["id"], round(time.time() - t0, 1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="dist/video")
    ap.add_argument("--crf", type=int, default=28)
    ap.add_argument("--preset", default="ultrafast")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--only", default="", help="comma separated scene ids")
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)
    audio_root = os.path.join(args.out, "audio")
    still_root = os.path.join(args.out, "stills")
    seg_root = os.path.join(args.out, "segments")
    for p in (audio_root, still_root, seg_root):
        os.makedirs(p, exist_ok=True)

    t0 = time.time()
    log("synthesizing narration")
    timeline = build_timeline_with_audio(audio_root)
    stats = summarize(timeline)
    log(f"speech {stats['narration_seconds']}s + practice {stats['practice_seconds']}s "
        f"= {stats['total_hhmmss']}")
    with open(os.path.join(args.out, "timeline.json"), "w", encoding="utf-8") as fh:
        json.dump({"stats": stats, "chapters": timeline}, fh, ensure_ascii=False, indent=1)

    scenes = [s for ch in timeline for s in ch["scenes"]]
    if args.limit:
        scenes = scenes[: args.limit]
    if args.only:
        keep = set(args.only.split(","))
        scenes = [s for s in scenes if s["id"] in keep]

    log("rendering slides")
    progress_total = sum(s["duration"] for ch in timeline for s in ch["scenes"])
    acc = 0.0
    stills = {}
    for sc in scenes:
        stills[sc["id"]] = render_still(sc, acc / progress_total, still_root,
                                        f'{sc["chapter_no"]:02d} · {sc["chapter_name"]}')
        acc += sc["duration"]
    log(f"slides rendered: {len(stills)}")

    log("encoding segments")
    jobs = [(sc, stills[sc["id"]], os.path.join(seg_root, sc["id"] + ".mp4"),
             args.crf, args.preset, still_root) for sc in scenes]
    done = 0
    with Pool(args.workers) as pool:
        for sid, secs in pool.imap_unordered(render_one, jobs):
            done += 1
            if done % 5 == 0 or done == len(jobs):
                log(f"segment {done}/{len(jobs)} ({sid} {secs}s)")

    log("stitching")
    out_mp4 = os.path.join(args.out, "final.mp4")
    concat_segments([os.path.join(seg_root, sc["id"] + ".mp4") for sc in scenes],
                    out_mp4, args.out)
    final_dur = probe_duration(out_mp4)
    size_mb = os.path.getsize(out_mp4) / 1e6
    stats["final_seconds"] = round(final_dur, 1)
    stats["final_hhmmss"] = time.strftime("%H:%M:%S", time.gmtime(final_dur))
    stats["final_size_mb"] = round(size_mb, 1)
    stats["build_minutes"] = round((time.time() - t0) / 60, 1)
    with open(os.path.join(args.out, "stats.json"), "w", encoding="utf-8") as fh:
        json.dump(stats, fh, ensure_ascii=False, indent=1)
    log(f"done: {out_mp4} · {stats['final_hhmmss']} · {size_mb:.0f} MB")


if __name__ == "__main__":
    main()

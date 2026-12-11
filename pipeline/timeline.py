"""Turn the script into a concrete timeline: scenes -> measured durations."""
import json
import os

from content import script_builder

PAD_TAIL = 1.15      # seconds of quiet after each narration line
PAD_LEAD = 0.45      # breath before speech


def build_timeline(audio_root, tts, voices):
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
            voice = voices.get(scene.get("voice", "narrator"), voices["narrator"])
            rate = scene.get("rate", "-4%")
            words = len(scene["narration"].split())
            dur = tts(scene["narration"], audio_path, voice=voice, rate=rate)
            scene = dict(scene)
            scene.update({
                "id": scene_id,
                "index": index,
                "total": total_scenes,
                "audio": audio_path,
                "audio_dur": round(dur, 3),
                "start_pad": PAD_LEAD,
                "duration": round(dur + PAD_LEAD + PAD_TAIL, 3),
                "words": words,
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
    total = sum(s["duration"] for ch in timeline for s in ch["scenes"])
    return {
        "chapters": len(timeline),
        "scenes": sum(len(ch["scenes"]) for ch in timeline),
        "narration_seconds": round(sum(s["audio_dur"] for ch in timeline for s in ch["scenes"]), 1),
        "total_seconds": round(total, 1),
        "total_minutes": round(total / 60, 2),
        "words": sum(s["words"] for ch in timeline for s in ch["scenes"]),
    }

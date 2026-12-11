---
name: exam-film
description: "Turn a Vietnamese exam paper plus its matrix into a long-form narrated revision film (slides + TTS + MP4)."
od:
  mode: video
  category: education
  inputs:
    - exam paper (questions, verbatim)
    - matrix / specification (docx or table)
    - narration persona (voice, rate)
  outputs:
    - 1920x1080 H.264 MP4
    - timeline.json (scene timing)
    - stats.json (duration, size, word count)
---

# Exam film

## Pipeline

1. **Transcribe** the paper into `content/exam.py` — questions verbatim, plus
   marking-guide key points, analysis, traps, comparisons and practice sets.
2. **Script** the film in `content/script_builder.py` (+ `content/part*.py`).
   Each scene = one slide + one narration paragraph. No scene may exceed ~90 s
   of speech; split it instead.
3. **Design system** — keep `design-system/tokens.css` and `renderer/tokens.py`
   in sync. Any new semantic colour must exist in both.
4. **Narrate** with edge-tts (`vi-VN-NamMinhNeural` male, `vi-VN-HoaiMyNeural`
   female at `-4%`). Durations are measured from the MP3, never estimated.
5. **Render** slides with Pillow and encode each scene as a segment; concat.
6. **Verify** — `stats.json` must report the real final duration from ffprobe.

## Rules

- Every question of the paper appears verbatim in at least one scene.
- Every scene must be legible at 1080p from 3 m: body ≥ 28 px.
- Silence is allowed (`hold` on practice scenes) but never padding.
- If a part is not merged, `content/import_safe.py` must skip it cleanly.

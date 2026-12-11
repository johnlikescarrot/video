# Building the video

The video is generated from structured JSON content in `content/`. Each
slide has a `kind` (layout), visible fields, and a `script` that is read
aloud. The pipeline is deterministic and runs entirely on GitHub Actions.

## Pipeline

1. `src/build.py` loads `content/*.json`, validates the slides and flattens
   the sections.
2. `src/render.py` renders each slide to a 1920×1080 PNG with headless
   Chromium (Playwright).
3. `src/tts.py` synthesizes each narration with the local Piper voice
   `vi_VN-vais1000-medium` (Vietnamese, CC BY 4.0).
4. `src/assemble.py` encodes one MP4 segment per slide (still image +
   narration) and concatenates the segments with FFmpeg.
5. `dist/` receives the MP4, `captions.srt`, `manifest.json` and
   `chapters.ffmetadata`.

## Timed exam mode

For the 100-minute exam video, each slide carries a `duration` field (in
seconds). Run:

```bash
python src/build.py --mode timed
```

In this mode the pipeline skips TTS, renders every slide, and encodes one
still-image segment per slide with a progress bar. The video is 24 fps; the
sum of `duration` values is the final runtime. The build warns (and CI fails
if you make it strict) when the total is below 90 minutes.

## Narrated mode

`--mode narrated` (the default) synthesizes each slide's `script` with Piper
and uses the audio duration as the segment duration. Use this for explainer
videos; the timed exam video does not need narration.

## Local build

```bash
python -m pip install piper-tts playwright
python -m playwright install --with-deps chromium
# download vi_VN-vais1000-medium.onnx + .onnx.json into models/
python src/build.py \
  --voice-model models/vi_VN-vais1000-medium.onnx \
  --voice-config models/vi_VN-vais1000-medium.onnx.json
```

Useful flags:

- `--max-slides 3` — render a short sample.
- `--check` — render slides and report overflow without audio/video.
- `--skip-render` / `--skip-audio` / `--force-video` — reuse intermediate files
  while iterating.
- `--length-scale 1.05` — slow the narration slightly.

## Content format

A content file contains a list of sections; each section contains slides:

```json
{
  "sections": [
    {
      "id": "intro",
      "label": "Mở đầu",
      "slides": [
        {
          "id": "intro-title",
          "kind": "title",
          "title": "…",
          "subtitle": "…",
          "script": "Lời đọc của slide…"
        }
      ]
    }
  ]
}
```

Supported kinds: `title`, `section`, `bullets`, `two_col`, `question`,
`analysis`, `quote`, `table`, `steps`, `sample`, `closing`.

Use `**bold**` inside slide text. Use `|` inside a script to force a hard
pause (useful for reading poetry line by line).

## Duration

Piper reads Vietnamese at roughly 230–280 characters per minute. The build
logs the total duration and warns when it is below 90 minutes. Add slides or
extend the narration until the target is comfortably exceeded.

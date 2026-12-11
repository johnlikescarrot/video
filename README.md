# Đề kiểm tra cuối HKI · Ngữ văn 10 (2026–2027) — Exam Film

A fully generated, long-form examination walkthrough film built from the
uploaded matrix/specification and the official exam paper.

- **Format** — 1920×1080 · 24 fps · H.264 + AAC · Vietnamese narration
- **Content** — every question of *Đề kiểm tra cuối học kỳ I môn Ngữ văn lớp 10
  (Năm học 2026–2027)*, plus the marking guide, literary analysis, a full
  writing lesson, a practice set and a recap.
- **Design system** — [`design-system/`](design-system) follows the OpenDesign
  package contract (`manifest.json` + `DESIGN.md` + `tokens.css`): the same
  structure OpenDesign uses to feed a design system to an agent, adapted here
  for a rendered video rather than an HTML prototype.
- **Rendering** — Python + Pillow compose each slide; ffmpeg encodes one
  segment per scene with the narration baked in; segments are concatenated.

## Layout

```
assets/fonts      Noto Serif + Be Vietnam Pro (Vietnamese subset), Noto Serif JPX
assets/stills     generated cover and poem artwork
content/          exam data (verbatim questions) + the film script
renderer/         design tokens, typography, slide layouts
pipeline/         TTS, timeline, ffmpeg segment encoder, stitcher
design-system/    OpenDesign-compatible design system package
docs/             production notes and research
.github/workflows build + publish workflow
```

## Build locally

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python scripts/preview.py     # slide PNGs for design review
python -m pipeline.build --out dist/video
```

The GitHub Actions workflow runs the same command and publishes the film as a
release asset.

## Source material

- `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` — matrix and specification.
- *Đề kiểm tra cuối học kỳ I môn Ngữ văn lớp 10 (Năm học 2026–2027)* — the six
  reading-comprehension questions and the writing task, reproduced verbatim in
  `content/exam.py`.
- Ngữ liệu: Hàn Mặc Tử, *Mùa xuân chín* (*Nắng xuân*, 1937) — public domain.

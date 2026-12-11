# Research: how this film applies `nexu-io/open-design`

The brief asked for a study of <https://github.com/nexu-io/open-design> before
building. This note records what was read and what was deliberately reused.

## What OpenDesign is

OpenDesign is a collaborative AI design-agent workspace: a brief goes to a
coding agent, the agent produces an artifact (prototype, deck, image, video),
the team reviews it in the same project. Two structural ideas matter for this
project:

1. **Skills as folders.** A skill is a `SKILL.md` with front-matter `od.mode`
   (`prototype`, `deck`, `image`, `video`, `audio`, …). The daemon parses and
   routes instructions by mode (`docs/modes.md`, `apps/daemon/src/skills.ts`).
2. **Design systems as packages.** A design system is not one Markdown file but
   `manifest.json` + `DESIGN.md` + `tokens.css`, with the folder slug equal to
   `manifest.id` (`docs/design-systems.md`, `design-systems/README.md`).
3. **Motion is code, exported to MP4.** The HyperFrames surface and the motion
   template catalogue (`docs/motion-template-sources.md`,
   `docs/motion-templates/catalog.json`, 286 templates) show the intended
   video pipeline: a timed HTML fragment → MP4 export. Templates carry
   `durationSeconds`, `coverUrl`, `guideUrl`.

## What we reused

| OpenDesign idea | Where it lands here |
|---|---|
| Design-system package contract | `design-system/manifest.json`, `DESIGN.md`, `tokens.css` |
| Semantic colour tokens | `renderer/tokens.py` mirrors `tokens.css` 1:1 (`--color-sage`, …) |
| Skill folder with explicit mode | `docs/skills/exam-film/SKILL.md` declares `od.mode: video` |
| Motion templates as timed scenes | `content/` exports chapters → scenes; each scene is a timed slide + narration |
| Export to MP4 | `pipeline/render.py` + `pipeline/build.py` (ffmpeg segments → concat) |

## What we did not reuse

- The Electron/Tauri desktop shell and the daemon: not needed for a batch render.
- Provider model routing: the film is fully offline after font/asset preparation
  (narration is generated once and cached as MP3).
- HTML/iframe preview: the renderer draws directly to 1920×1080 bitmaps, which
  is faster for a three-hour, ~200-slide film than a headless browser.

## Colour semantics carried from the exam matrix

| Mức độ | Token | Hex |
|---|---|---|
| Biết | `--color-sage` | `#7FB069` |
| Hiểu | `--color-amber` | `#D9A441` |
| Vận dụng | `--color-terra` | `#C9705A` |

The same three colours mark question chips, analysis blocks and practice cards
so a learner always knows which cognitive level a segment is training.

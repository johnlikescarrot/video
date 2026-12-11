# Ink & Lụa

## Style Prompt

A literature review that reads like a well-made book rather than a slide deck. Paper is raw silk: warm, faintly textured, never pure white. Ink is lamp-black with a vermilion seal. Type is Lora for display — a serif with real Vietnamese diacritic support and an editorial voice — set against Be Vietnam Pro for body and labels, whose geometric clarity keeps 2,000-word sections legible for the full ninety minutes. Nothing shouts. One accent, used like a stamp.

The tension that makes the pairing meaningful: **Lora is the voice of the poem** (human, handwritten, sung), **Be Vietnam Pro is the voice of the examiner** (precise, numbered, rubric-bound). Every question card stages that argument: the poem sits in serif, the marking scheme in the geometric sans.

## Colors

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#171310` | Canvas — warm near-black, the colour of ink-soaked paper under lamplight |
| `--paper-raised` | `#211C17` | Cards, panels, quiet elevation |
| `--paper-edge` | `#332B23` | Hairlines, dividers, table rules |
| `--silk` | `#EDE3D6` | Primary text — silk thread, 13.4:1 on paper |
| `--silk-dim` | `#B5A897` | Secondary text, captions, timestamps |
| `--seal` | `#D9542B` | Vermilion seal — the only accent; used for question numbers and rubric verbs |
| `--seal-soft` | `#F0A882` | Accent tints, highlight underlines, "Hiểu" tier |
| `--jade` | `#6FA093` | Secondary tier marker ("Biết"), links between ideas |
| `--gold` | `#C9A05C` | Tertiary marker ("Vận dụng"), key answers |

Contrast is enforced at 4.5:1 minimum for body and 3:1 for ≥24px display (WCAG AA, verified by `pipelines/hyperframes_reference/validate-contrast.py`).

## Typography

- **Display / poem:** `Lora`, weight 600–700, tracking −0.03em, sizes 64–112px.
- **Body / answers:** `Be Vietnam Pro`, weight 300–400, 26–34px, line-height 1.62.
- **Labels / rubric:** `Be Vietnam Pro`, weight 600–800, uppercase, letter-spacing +0.16em, 20–24px.
- **Numerals:** tabular, `font-variant-numeric: tabular-nums`, so the score column never jitters.

Rule of thumb for video: body never below 26px at 1920×1080, headlines never below 64px. Anything smaller is a web habit, not a video one.

## Motion

Entrances only; the transition is the exit. Easing vocabulary:

- `power3.out` — text arrivals (the default)
- `expo.out` — question numbers stamping into place
- `sine.inOut` — ambient breathing of the seal, grain, and halo
- `power2.inOut` — board wipes between questions

Durations 0.35–0.7s. Nothing bounces; this is a study room, not a launch video. Ambient motion (grain drift, radial halo breathing at 0.02 opacity) runs continuously so no frame is ever dead.

## What NOT to Do

1. No gradient text, no glassmorphism, no purple-on-dark tech palettes.
2. No emoji as icons; draw glyphs as vector shapes or use typographic marks (•, —, §, ¶).
3. No centered-everything: the left rail always owns the eye, the question number always owns the right margin.
4. No pure `#000` or `#fff`; tint everything toward the warm hue.
5. No more than one accent colour per scene. The seal is earned, not sprayed.

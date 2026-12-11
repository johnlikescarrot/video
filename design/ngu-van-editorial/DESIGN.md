# Ngữ văn Editorial — design system for a 90-minute Vietnamese literature lesson video

> Category: Education / Editorial
> A long-form study film for Vietnamese Grade 10 Literature: warm paper, one
> serif display face, newsroom rigour in the answer columns, and editorial
> pacing instead of slide-deck pacing.

Adapted from the OpenDesign bundled **Editorial** system
(`design-systems/editorial/DESIGN.md` + `tokens.css`, Apache-2.0) and tightened
with three OpenDesign craft rules: `typography-hierarchy-editorial.md`,
`animation-discipline.md`, and `anti-ai-slop.md`.

## 1. Visual theme & atmosphere

The film should read as a well-set exam commentary: a printed study booklet
brought to the screen. Paper is warm, never pure white. Ink is near-black with
a brown bias. One accent (burnt sienna) marks *where to look*, and a deep
forest green marks *structure*. Nothing glows, nothing gradients.

- **Surface stance:** warm paper `--bg` for lecture pages, slightly brighter
  `--surface` for answer cards, `--surface-warm` for quotation blocks.
- **Emotional register:** calm, unhurried, respectful of the poem. The video is
  90+ minutes long; the design must still look composed at minute 84.
- **Distinctive choice (the 20%):** every page carries a thin left "spine" rule
  and a running folio — the two elements that make it feel like a printed
  booklet rather than a slide.

## 2. Color

| Role | Token | Value | Use |
|---|---|---|---|
| Page | `--bg` | `#FBF7F0` | full-bleed background |
| Card | `--surface` | `#FFFDF8` | answer blocks, callouts |
| Warm band | `--surface-warm` | `#F1E6D6` | poem quotation panels |
| Ink | `--fg` | `#1F1A16` | headings, body |
| Secondary ink | `--fg-2` | `#4B4038` | body copy in long answers |
| Muted | `--muted` | `#7D7168` | captions, meta |
| Accent | `--accent` | `#9A5A2F` | question number, underline marks |
| Structure | `--forest` | `#123B2E` | spine, section dividers |
| Border | `--border` | `#DED3C5` | hairlines only |

Contrast intent: body text ≥ 7:1 on `--bg`; `--accent` used at most twice per
page (anti-ai-slop rule: capped accent use). No indigo, no two-stop gradients,
no emoji, no rounded card with a coloured left border (the spine is a full
page-height rule, not a card accent).

## 3. Typography

- **Display:** Lora (variable, serif) — question numbers, section titles,
  poem lines. Weight 500–600, tracking `-0.02em`, dramatic scale jump from
  deck size (editorial rule: 3–5× between display and body).
- **Body / UI:** Be Vietnam Pro — designed for Vietnamese diacritics; body is
  never condensed. Weights 300/400/500/600/700.
- **Scale (1920×1080):** display 128, h1 76, h2 52, deck 34, body 34,
  body-small 28, caption 22, label 20.
- **Leading:** body 1.55, display 1.05, quotation 1.62.
- **Rules:** bold is scarce — at most two bold phrases per answer block; section
  labels are letterspaced small caps, never bold large text.

## 4. Spacing & grid

- 12-column grid inside 1920×1080, gutter 36px, margins: left 168px (after the
  18px spine + 110px), right 132px, top 96px, bottom 120px.
- Baseline rhythm 8pt. Vertical space carries hierarchy: section openers get
  ~2× the line-height of breathing room above and below.
- Margins stay generous; text blocks never exceed 1180px of measure.

## 5. Layout & composition

- **Lecture page:** label + big title top-left, body column below, folio
  bottom-right, spine left.
- **Answer page:** the question restated as a deck line at the top, then a
  numbered answer ladder (`1. Thể thơ` …) where each rung is one line of
  argument with an indented evidence line.
- **Quotation page:** poem excerpt in a warm band, italic serif, centred
  optically, with the attribution set small and letterspaced.
- **Section opener:** full-bleed forest panel, one numeral, one line.
- Alternating density is deliberate: dense answer ladders are followed by a
  breathing quote or summary page.

## 6. Components

- `spine` — 18px forest rule, full height, page identity.
- `eyebrow` — letterspaced accent label (`CÂU 1 · MỨC BIẾT`).
- `folio` — page number + part name, bottom right, muted.
- `answer-ladder` — left-aligned numerals in accent, hanging indent for
  evidence lines.
- `quote-band` — warm panel, 1px border, serif italic, attribution rule.
- `check-list` — a "chấm điểm" block: criteria as ticks, max 6 rows.
- No buttons, no inputs: this is a film, not an interface.

## 7. Motion

Motion is used only for *orientation*, never decoration (animation-discipline:
animation does not teach; it only signals movement through space/time/state).

- Page enter: 600 ms fade + 18px rise, `--ease-standard`.
- Line-by-line reveal of answer ladders: 220 ms stagger, ≤ 1.6 s total.
- Never animate type continuously; no pulsing, no Ken Burns on text.
- A slow 0.4% scale drift is allowed on photographic/abstract backdrops only.

## 8. Voice & brand

Second person, teacherly, never scolding. Vietnamese with correct diacritics.
Spoken register: short sentences, one idea per sentence, explicit signposting
("Thứ nhất…", "Bây giờ sang câu 7…"). No filler ("rất tuyệt vời", "hãy nhớ
rằng" repeated), no invented statistics, no clickbait.

## 9. Accessibility & legibility

- Body ≥ 28px at 1080p; contrast ≥ 7:1 for body, ≥ 4.5:1 for meta.
- Diacritics must never be clipped: minimum leading 1.45 for decorated text.
- One idea per page; a page that needs 3 columns of text is two pages.
- Reading time per page ≥ 12 s so a viewer can follow without pausing.

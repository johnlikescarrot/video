# Design system — “Ink on Warm Paper”

Adapted from [nexu-io/open-design](https://github.com/nexu-io/open-design), which
this project studied end to end: its `design-systems/` token contracts, its
`craft/` rulebooks, and its skill catalogue (including `remotion`,
`video-hyperframes`, `slides`, `frame-*`).

## What we took, and from where

| open-design source | Rule | How it is applied here |
|---|---|---|
| `design-systems/warm-editorial/DESIGN.md` | paper `#FAF7F2`, ink `#1C1A17`, terracotta `#C0512F`, forest `#2F5B4F` | the whole slide palette (`scripts/videokit/design.py`) |
| same | serif display + sans body, no pure black/white | Lora for display & verse, Be Vietnam Pro for body |
| same | one accent element per screen | terracotta appears once as the numeral, rule, or eyebrow |
| same | minimal elevation; cards only when raised | one paper sheet on model-answer slides |
| `craft/anti-ai-slop.md` | never default Tailwind indigo; no two-stop hero gradients; no emoji as icons | monoline 3 px ticks and rules drawn with PIL |
| same | no invented metrics | every number on screen comes from the exam matrix |
| `craft/typography-hierarchy-editorial.md` | dramatic display/body scale jumps; whitespace carries hierarchy; restrained bold | 132 px cover, 96 px chapter, 27–40 px body |
| same | tracked ALL CAPS labels | `draw_tracked()` at 0.10–0.20 em |
| same | serif numerals when numbers matter | folios and question numerals set in Lora |
| `craft/typography.md` | 6–8 sizes max, tight leading on display | one `font(role, size)` cache, leading 1.16–1.26 |
| `skills/video-hyperframes` | one idea per frame, huge type, no cramming | 96 slides, each carrying a single move |

## Palette

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FAF7F2` | canvas |
| `ink` | `#1C1A17` | display and body |
| `ink_soft` | `#3A3631` | secondary body |
| `muted` | `#8A817A` | eyebrows, folios |
| `terra` | `#C0512F` | the single accent |
| `forest` | `#2F5B4F` | secondary labels, ticks |
| `card` | `#FFFDF9` | the one raised sheet |

## Typography

| Role | Family | Weight | Sizes used |
|---|---|---|---|
| display | Lora | 500 / 700 | 46–132 px |
| verse | Lora | 400 | 50–62 px, leading 1.62 |
| body | Be Vietnam Pro | 400 | 25–40 px |
| label | Be Vietnam Pro | 600 | 17–24 px, tracking +0.10–0.20 em |

Fonts are sub-setted to Vietnamese + Latin + punctuation and checked in under
`assets/fonts/` so the build never depends on a system font package.

## Frame vocabulary

`cover · chapter · statement · bullets · two_col · compare · matrix · poem ·
analysis · question · answer · pitfalls · essay · closing`

Every frame is a pure function of its data: `LAYOUTS[kind](frame, ctx)` returns
a 1920×1080 PIL image, which makes the deck reproducible from `content/`.

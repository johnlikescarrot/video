# Ngữ văn Editorial — usage

Read order for an agent or contributor working on this video:

1. `DESIGN.md` — intent, colour roles, type scale, motion limits.
2. `tokens.css` — the canonical numbers. `scripts/videogen/palette.py`
   parses this file at render time; never hardcode a hex value elsewhere.
3. `manifest.json` — package metadata and font bindings.

## Rules that are enforced by code

- `scripts/ci/check_contracts.py` fails the build if a colour used by the
  renderer is missing from `tokens.css`.
- The renderer asserts every text block fits its box; overflow fails the build
  instead of being silently clipped.
- Accent colour is used at most twice per page (counter asserted in
  `layout.py` dev mode).

## Extending the film

- New lecture pages are narration sections in `content/narration/*.md`; each
  `## ` heading becomes one page, and the bullets become the page body.
- New question pages go through `scripts/videogen/questions.py` so the exam
  question, the answer ladder and the marking criteria stay in one record.

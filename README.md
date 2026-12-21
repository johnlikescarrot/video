# Ôn tập cuối học kì I · Lớp 10 · 2026–2027

A TypeScript → [OpenDesign HyperFrames](https://github.com/nexu-io/open-design) / [HyperFrames](https://github.com/heygen-com/hyperframes) project that generates a Vietnamese long-form MP4 review film from the four provided assessment matrices.

## What the repository makes

- 48 original practice cards (12 per subject): Ngữ văn, Toán, Tiếng Anh, Vật lí.
- A 94:48 target runtime (5,688 seconds), 1920×1080, 12 fps, H.264 MP4.
- Time-coded reveal of explanations, self-practice prompts, suggested solutions, and takeaways; a gentle continuous motion motif rather than rapid flashes.
- An original, procedurally synthesized instrumental study bed. There is no voiceover or licensed/commercial soundtrack in this first build.
- A manually dispatched GitHub Actions workflow that renders, checks the duration/codec, publishes or replaces the MP4 asset in one stable GitHub Release, and keeps a short-lived Actions artifact.

## Build locally

Requirements: Node.js 22+, FFmpeg, and a Chromium runtime supported by HyperFrames.

```bash
npm ci
npm test
npm run build:video
npx --yes hyperframes@0.10.58 check ./dist-video --samples 5 --no-contrast --no-craft
npx --yes hyperframes@0.10.58 render ./dist-video \
  --output ./dist-video/lop-10-on-tap-hki-2026-2027.mp4 \
  --fps 12 --video-bitrate 1100k --workers 2
```

The full render is intentionally not run in a pull-request job; it can take hours and the MP4 is large. In GitHub, go to **Actions → Render Grade 10 HKI review film → Run workflow**, check the confirmation box, and start the job. A successful run publishes one MP4 under the stable release `grade10-hki-review-2026-27`. Later confirmed runs replace that release's same-named MP4 rather than creating another release. The workflow does not merge pull requests.

## What the matrices say—and what they do not

The supplied files are **assessment specifications**, not completed 2026–2027 exam papers:

- **Ngữ văn 10**: 90 minutes, 100% written; 60% modern lyric-poetry comprehension and 40% a persuasive essay about giving up a habit or belief.
- **Toán 10 Kết nối tri thức**: 90 minutes; propositions/sets, linear inequalities in two variables, statistics, triangle trigonometry and vectors.
- **English Grade 10** (`_K10_MA TRẬN CK1.docx`): listening, vocabulary/grammar, reading, ordering, a 150–180-word composition, and speaking.
- **Vật lí 10** (the supplied PDF): 50 minutes, kinematics and dynamics, including motion graphs, projectiles, Newton's laws, force diagrams, friction, and measurement.

The duplicate English matrix is represented once. The MP4's prompts and worked examples are newly written to match those skill areas. **It does not reproduce every question on VietJack or Loigiaihay, and it is not an official exam or answer key.** A school-specific 2026–2027 paper cannot be inferred from a matrix. No study aid can guarantee that every viewer scores 10/10; verify the teacher's final scope and marking guide.

## Source notes

The matrices in this repository are the primary curriculum scope. The two revision sites were reviewed for the type of practice/exam material they publish; their past-paper questions were not copied into the video:

- [VietJack: Grade 10 end-of-term exam collection](https://vietjack.com/de-kiem-tra-lop-10/de-thi-cuoi-ki-1-lop-10.jsp) — broad collection of past/sample papers, not a matrix-matched official 2026–2027 paper for these four supplied specifications.
- [Loigiaihay: Grade 10 physics exam/revision index](https://loigiaihay.com/v2/de-thi-lop-10-s-de-thi-de-kiem-tra-vat-li-10-c286.html) — includes earlier physics practice; its older syllabus/examples are not treated as the supplied 2026–2027 exam.
- [Loigiaihay: Physics semester-I example](https://loigiaihay.com/de-so-7-de-kiem-tra-hoc-ki-1-vat-li-10-c61a48114.html) — consulted only as a genre reference, not copied.
- [OpenDesign](https://github.com/nexu-io/open-design) HyperFrames design-template approach and [HyperFrames CLI](https://github.com/heygen-com/hyperframes) are used for the HTML/GSAP-to-MP4 workflow. HyperFrames is pinned to `0.10.58` in the action to keep renders reproducible.

## Notes on scope and expectations

“Largest”, “best”, “most animation”, and a guaranteed 10/10 cannot be objectively verified. This implementation chooses a bounded, reproducible 94:48 course with subtle recurring motion on each card, a readable original score, and a source-aligned curriculum; it does not imitate any specific YouTube channel or use copyrighted music. The first render is text-led and has no narration. A separately reviewed Vietnamese narration track would be a meaningful next improvement.

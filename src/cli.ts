import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildStoryboard } from "./storyboard.js";
import { SPEC_CELLS } from "./data/matrices.js";
import { QUESTIONS } from "./data/questions.js";
import { SUBJECTS, SUBJECT_ORDER, TOTAL_TARGET_SEC } from "./data/subjects.js";
import { buildCompositionHtml } from "./render/composition.js";
import { buildSrt } from "./subtitles.js";

const cmd = process.argv[2] ?? "plan";
const story = buildStoryboard();

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

if (cmd === "plan") {
  console.log(`VIDEO: ${story.title}`);
  console.log(`Tổng: ${story.totalDurationSec}s (${fmt(story.totalDurationSec)}) — mục tiêu ${TOTAL_TARGET_SEC}s`);
  let t = 0;
  for (const s of story.scenes) {
    console.log(`${fmt(t)}–${fmt(t + s.durationSec)}  [${SUBJECTS[s.subject].name}] ${s.id} ${s.kind} · ${s.title}`);
    t += s.durationSec;
  }
  for (const id of SUBJECT_ORDER) {
    console.log(`${SUBJECTS[id].name}: ${story.bySubjectSec[id]}s (${story.bySubjectSec[id] / 60} phút)`);
  }
  console.log(`Ô ma trận: ${SPEC_CELLS.length} · Câu hỏi ngân hàng: ${QUESTIONS.length}`);
} else if (cmd === "html") {
  const out = path.resolve(process.argv[3] ?? "dist/preview.html");
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, buildCompositionHtml(story));
  console.log(`Đã ghi ${out} (${story.scenes.length} cảnh, ${story.totalDurationSec}s)`);
} else if (cmd === "srt") {
  const out = path.resolve(process.argv[3] ?? "dist/phu-de.srt");
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, buildSrt(story));
  console.log(`Đã ghi ${out}`);
} else if (cmd === "chunks") {
  // 16 chunk × 360s = 5 760s — xuất ma trận cho GitHub Actions (render song song)
  const chunks: { index: number; start: number; end: number; label: string }[] = [];
  for (let i = 0; i < 16; i++) {
    chunks.push({ index: i, start: i * 360, end: Math.min((i + 1) * 360, story.totalDurationSec), label: `seg-${String(i * 360).padStart(5, "0")}` });
  }
  const out = path.resolve(process.argv[3] ?? "dist/chunks.json");
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(chunks, null, 2));
  console.log(JSON.stringify({ include: chunks.map((c) => ({ index: c.index, start: c.start, end: c.end })) }));
} else if (cmd === "bank") {
  const out = path.resolve(process.argv[3] ?? "dist/question-bank.json");
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify({ matrices: SPEC_CELLS, questions: QUESTIONS, storyboard: story }, null, 2));
  console.log(`Đã ghi ${out}`);
} else {
  console.error(`Lệnh lạ: ${cmd}. Dùng: plan | html | srt | chunks | bank`);
  process.exit(1);
}

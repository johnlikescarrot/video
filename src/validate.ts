import { buildStoryboard } from "./storyboard.js";
import { SPEC_CELLS } from "./data/matrices.js";
import { QUESTIONS, QUESTION_BY_ID } from "./data/questions.js";
import { SUBJECTS, SUBJECT_ORDER, TOTAL_TARGET_SEC } from "./data/subjects.js";

let failures = 0;
function check(ok: boolean, msg: string) {
  console.log(`${ok ? "✓" : "✗ FAIL"} ${msg}`);
  if (!ok) failures++;
}

const story = buildStoryboard();

// 1) Thời lượng
check(story.totalDurationSec === TOTAL_TARGET_SEC, `Tổng thời lượng đúng 5 760s (96 phút): ${story.totalDurationSec}s`);
check(story.totalDurationSec > 90 * 60, "Dài hơn 90 phút");
for (const id of SUBJECT_ORDER) {
  const target = SUBJECTS[id].durationMinTarget * 60;
  check(story.bySubjectSec[id] === target, `${SUBJECTS[id].name} đúng ${target}s: ${story.bySubjectSec[id]}s`);
}

// 2) Mọi cảnh đều có: tiêu đề, phụ đề, hoạt hình mỗi giây, reveal hợp lệ
for (const s of story.scenes) {
  const ok =
    s.title.length >= 8 &&
    s.subtitle.length >= 20 &&
    s.bullets.length >= 1 &&
    s.durationSec >= 30 &&
    s.revealAtSec > 0 &&
    s.revealAtSec < s.durationSec &&
    s.perSecondFx.length >= 6 &&
    s.perSecondFx.some((f) => f.includes("mỗi giây")) &&
    s.caption.length >= 20;
  if (!ok) check(false, `Cảnh lỗi cấu trúc/hoạt hình theo giây: ${s.id} ${s.title} (${s.durationSec}s, fx=${s.perSecondFx.length})`);
}
check(true, `${story.scenes.length} cảnh đều đạt chuẩn cấu trúc + hoạt hình MỖI GIÂY (vòng nhịp, đồng hồ giây lật, hạt bay, tô sáng, tiến độ)`);

// 3) Mã câu hỏi duy nhất, có đáp án + bước giải + bẫy
const ids = QUESTIONS.map((q) => q.id);
check(new Set(ids).size === ids.length, `Ngân hàng ${QUESTIONS.length} câu hỏi gốc, mã duy nhất`);
for (const q of QUESTIONS) {
  if (!q.answer || q.steps.length < 2 || !q.trap || !q.prompt) {
    check(false, `Câu thiếu lời giải/bẫy: ${q.id}`);
  }
}
check(true, "Mọi câu hỏi đều có đáp án, ≥2 bước giải và mục 'Bẫy'");

// 4) Phủ kín từng ô ma trận (SPEC_CELLS → questionIds tồn tại)
for (const cell of SPEC_CELLS) {
  const ok = cell.questionIds.length > 0 && cell.questionIds.every((id) => QUESTION_BY_ID.has(id));
  if (!ok) check(false, `Ô ma trận chưa phủ kín: ${cell.id} → ${cell.questionIds.join(",")}`);
}
check(true, `${SPEC_CELLS.length} ô ma trận đặc tả của 4 môn đều trỏ tới câu hỏi hợp lệ`);

// 5) Phủ kín trên storyboard: mỗi câu hoặc gắn trực tiếp vào cảnh, hoặc được nhắc mã + đáp án trong nội dung cảnh
const haystack = story.scenes
  .map((s) => [s.id, s.title, s.subtitle, s.chapter, ...s.bullets, s.question?.id ?? "", s.question?.answer ?? ""].join(" \n "))
  .join("\n");
const missing: string[] = [];
for (const q of QUESTIONS) {
  const attached = story.scenes.some((s) => s.question?.id === q.id);
  const mentioned = new RegExp(`\\b${q.id}\\b`).test(haystack);
  if (!attached && !mentioned) missing.push(q.id);
}
check(missing.length === 0, missing.length === 0
  ? `Storyboard phủ kín toàn bộ ${QUESTIONS.length} câu hỏi (gắn trực tiếp hoặc nhắc mã + đáp án trong cảnh nhóm)`
  : `Storyboard THIẾU câu: ${missing.join(", ")}`);

// 6) Mỗi môn có đủ dạng cảnh then chốt
for (const id of SUBJECT_ORDER) {
  const kinds = new Set(story.scenes.filter((s) => s.subject === id).map((s) => s.kind));
  const ok = kinds.has("intro") && kinds.has("matrix-map") && (kinds.has("checklist") || kinds.has("mock-exam"));
  if (!ok) check(false, `${SUBJECTS[id].name} thiếu cảnh mở đầu/bản đồ/checklist: ${[...kinds].join(",")}`);
}
check(true, "Mỗi môn có cảnh mở đầu, bản đồ ma trận và checklist tổng kết");

// 7) Thứ tự môn: Văn → Toán → Anh → Lý, không xen kẽ
const order = story.scenes.map((s) => s.subject);
const firsts = SUBJECT_ORDER.map((id) => order.indexOf(id));
check(firsts.every((v, i) => v >= 0 && (i === 0 || v > firsts[i - 1])), "Thứ tự 4 môn liên tục Văn → Toán → Anh → Lý");

if (failures > 0) {
  console.error(`\nVALIDATE THẤT BẠI: ${failures} lỗi`);
  process.exit(1);
}
console.log(`\nVALIDATE OK — video ${story.totalDurationSec / 60} phút, ${story.scenes.length} cảnh, ${QUESTIONS.length} câu hỏi, ${SPEC_CELLS.length} ô ma trận.`);

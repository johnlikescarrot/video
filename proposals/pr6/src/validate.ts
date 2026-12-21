import { SCENES } from "./data.js";
import { sceneDuration } from "./types.js";

let errors = 0;
const err = (m: string) => { console.error("LỖI:", m); errors++; };

const bySubject = new Map<string, number>();
const byType = new Map<string, number>();
const byLevel = new Map<string, number>();
let totalSec = 0;
const seen = new Set<string>();

for (const s of SCENES) {
  totalSec += sceneDuration(s);
  if (s.kind === "question") {
    if (seen.has(s.id)) err(`Trùng id ${s.id}`);
    seen.add(s.id);
    bySubject.set(s.subject, (bySubject.get(s.subject) ?? 0) + 1);
    byType.set(s.qtype, (byType.get(s.qtype) ?? 0) + 1);
    byLevel.set(s.level, (byLevel.get(s.level) ?? 0) + 1);
    if (!s.answer.trim()) err(`${s.id}: thiếu đáp án`);
    if (!s.explain.length) err(`${s.id}: thiếu giải thích`);
    if (s.qtype === "Trắc nghiệm") {
      if (!s.options || s.options.length !== 4) err(`${s.id}: trắc nghiệm phải có đúng 4 lựa chọn, có ${s.options?.length}`);
      else if (!s.options.includes(s.answer)) err(`${s.id}: đáp án "${s.answer}" không nằm trong các lựa chọn`);
      else if (new Set(s.options).size !== 4) err(`${s.id}: có lựa chọn trùng nhau`);
    }
    for (const line of s.explain) if (/lỗi mẫu|TODO|TBD|lorem/i.test(line)) err(`${s.id}: giải thích chứa text mẫu: ${line}`);
  } else {
    if (!s.bullets.length) err(`Lesson "${s.title}": không có bullet`);
  }
}

console.log("=".repeat(70));
console.log(`TỔNG SỐ CẢNH: ${SCENES.length}`);
console.log(`TỔNG THỜI LƯỢNG KẾ HOẠCH: ${totalSec}s = ${(totalSec / 60).toFixed(1)} phút (yêu cầu > 90 phút = 5400s)`);
console.log("\nCâu hỏi theo môn:");
for (const [k, v] of [...bySubject.entries()].sort()) console.log(`  ${k}: ${v}`);
console.log("\nCâu hỏi theo dạng:");
for (const [k, v] of byType.entries()) console.log(`  ${k}: ${v}`);
console.log("\nCâu hỏi theo mức độ:");
for (const [k, v] of byLevel.entries()) console.log(`  ${k}: ${v}`);
console.log("=".repeat(70));

if (totalSec < 5400) err(`Thời lượng ${totalSec}s < 5400s (90 phút)`);
if (errors) { console.error(`VALIDATE THẤT BẠI: ${errors} lỗi`); process.exit(1); }
console.log("VALIDATE ĐẠT: đủ thời lượng >90 phút, đáp án trắc nghiệm hợp lệ, không trùng id.");

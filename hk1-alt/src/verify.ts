import { bySubject } from "./data/index.js";
import { buildScenes, formatDuration, totalDurationSec } from "./scenes.js";
import type { QuestionCluster } from "./types.js";

let failures = 0;
function check(cond: boolean, msg: string) {
  if (!cond) { failures++; console.error(`FAIL: ${msg}`); }
  else console.log(`ok: ${msg}`);
}
function countKind(qs: QuestionCluster[], kind: QuestionCluster["kind"]) { return qs.filter((q) => q.kind === kind).length; }
function countLevel(qs: QuestionCluster[], level: QuestionCluster["level"]) { return qs.filter((q) => q.level === level).length; }

const van = bySubject("van"), toan = bySubject("toan"), ly = bySubject("ly"), anh = bySubject("anh");

// --- NGU VAN: Doc hieu 6 Biet + 3 Hieu + 1 Van dung; Viet 1* ---
check(van.length === 11, `Van: 11 lenh hoi (10 doc hieu + 1 viet), thay ${van.length}`);
check(countLevel(van.slice(0, 10), "Biết") === 6, `Van doc hieu: 6 cau Biet (3,0d)`);
check(countLevel(van.slice(0, 10), "Hiểu") === 3, `Van doc hieu: 3 cau Hieu (2,0d)`);
check(countLevel(van.slice(0, 10), "Vận dụng") === 1, `Van doc hieu: 1 cau Van dung (1,0d)`);
check(van[10]?.points === 4.0, `Van viet: tich hop 1* = 4,0d`);
check(van.slice(0, 10).every((q) => !!q.passage), `Van doc hieu: moi cau co ngu lieu tho`);

// --- TOAN: 12 TNKQ + 4 Dung/Sai + 6 Tra loi ngan ---
check(countKind(toan, "mcq") === 12, `Toan: 12 TNKQ, thay ${countKind(toan, "mcq")}`);
check(countKind(toan, "truefalse") === 4, `Toan: 4 cau Dung/Sai, thay ${countKind(toan, "truefalse")}`);
check(countKind(toan, "short") === 6, `Toan: 6 cau tra loi ngan, thay ${countKind(toan, "short")}`);

// --- VAT LY: 18 TNKQ + 2 Dung/Sai + 2 tu luan ---
check(countKind(ly, "mcq") === 18, `Ly: 18 TNKQ, thay ${countKind(ly, "mcq")}`);
check(countKind(ly, "truefalse") === 2, `Ly: 2 cau Dung/Sai, thay ${countKind(ly, "truefalse")}`);
check(countKind(ly, "essay") === 2, `Ly: 2 cau tu luan Phan III, thay ${countKind(ly, "essay")}`);

// --- TIENG ANH: Nghe1 5 TF + Nghe2 5 MCQ + TV 5 + NP 5 + Cloze 5 + Doc 5 + Sapxep 5 + Viet 1 + Noi 2 = 38 ---
check(anh.length === 38, `Anh: 38 lenh hoi, thay ${anh.length}`);
check(countKind(anh, "listening-tf") === 5, `Anh Nghe 1 (Dung/Sai): 5, thay ${countKind(anh, "listening-tf")}`);
check(countKind(anh, "listening-mcq") === 5, `Anh Nghe 2 (MCQ): 5, thay ${countKind(anh, "listening-mcq")}`);
check(countKind(anh, "arrange") === 5, `Anh Viet sap xep: 5, thay ${countKind(anh, "arrange")}`);
check(countKind(anh, "essay") === 3, `Anh Viet bai (1) + Noi (2): 3 tu luan, thay ${countKind(anh, "essay")}`);

// --- Moi cau deu du dap an/giai thich/bay/ghi nho; MCQ dung 4 phuong an ---
const all = [...van, ...toan, ...ly, ...anh];
const ids = new Set(all.map((q) => q.id));
check(ids.size === all.length, `Tong ${all.length} cau, ID khong trung`);
for (const q of all) {
  if (!q.answer.trim()) check(false, `${q.id}: thieu dap an`);
  if (q.solution.length < 2) check(false, `${q.id}: loi giai qua ngan`);
  if (!q.trap.trim() || !q.memory.trim()) check(false, `${q.id}: thieu bay/ghi nho`);
  if (q.kind === "mcq" || q.kind === "listening-mcq") {
    if ((q.options ?? []).length !== 4) check(false, `${q.id}: MCQ phai co 4 phuong an`);
  }
  if (q.kind === "truefalse" || q.kind === "listening-tf") {
    if (!/a\)/.test(q.answer) && q.kind === "truefalse") check(false, `${q.id}: dap an Dung/Sai phai gom cac y a-d`);
  }
}
console.log(`ok: da quet dap an/loi giai/bay cho ${all.length} cau`);

// --- Thoi luong full phai > 90 phut ---
const scenes = buildScenes();
const total = totalDurationSec(scenes);
check(total > 5400, `Tong thoi luong FULL = ${formatDuration(total)} (>90 phut)`);

if (failures > 0) { console.error(`${failures} kiem tra THAT BAI`); process.exit(1); }
console.log(`ALL CHECKS PASSED — ${all.length} lenh hoi, ${scenes.length} canh, ${formatDuration(total)}`);

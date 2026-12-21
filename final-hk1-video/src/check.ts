import { ALL_SCENES, totalDuration, chunkScenes, fmtDur } from './manifest';

let fail = 0;
const ids = new Set<string>();
const covers = new Set<string>();
const perSubject: Record<string, { n: number; sec: number }> = {};
let questionCount = 0;

for (const s of ALL_SCENES) {
  if (ids.has(s.id)) { console.error('Trung id:', s.id); fail++; }
  ids.add(s.id);
  if (!s.covers) { console.error('Thieu covers:', s.id); fail++; }
  covers.add(s.covers.split(':')[0].trim());
  if (!(s.duration >= 30)) { console.error('Thoi luong qua ngan:', s.id, s.duration); fail++; }
  (perSubject[s.subject] ??= { n: 0, sec: 0 }).n++;
  perSubject[s.subject].sec += s.duration;
  if (s.parts) {
    questionCount += s.parts.length;
    for (const p of s.parts) {
      if (!p.explanation || p.explanation.length === 0) { console.error('Thieu loi giai:', s.id, p.label); fail++; }
      if (p.options && p.answerIndex === undefined) { console.error('Thieu answerIndex:', s.id, p.label); fail++; }
      if (!p.options && !p.answerText) { console.error('Thieu dap an:', s.id, p.label); fail++; }
      if (p.options && (p.answerIndex! < 0 || p.answerIndex! >= p.options.length)) { console.error('answerIndex ngoai pham vi:', s.id, p.label); fail++; }
    }
  }
  if (s.kind === 'question' && (!s.parts || s.parts.length === 0)) { console.error('Scene question khong co cau hoi:', s.id); fail++; }
}

console.log('Tong so canh:', ALL_SCENES.length);
console.log('Tong thoi luong:', Math.round(totalDuration), 'giay =', fmtDur(totalDuration));
console.log('Tong so cau hoi/phan trong ngan hang:', questionCount);
for (const [k, v] of Object.entries(perSubject)) console.log(`  ${k}: ${v.n} canh, ${fmtDur(v.sec)}`);
console.log('So don vi ma tran duoc gan nhan (covers):', covers.size);
const chunks = chunkScenes(ALL_SCENES, 8);
console.log('Chunks (8):', chunks.map(c => `${c.length} canh/${Math.round(c.reduce((a, x) => a + x.duration, 0))}s`).join(' | '));
if (totalDuration <= 5400) { console.error('LOI: Tong thoi luong phai > 90 phut (5400s), hien tai', totalDuration); fail++; }
if (fail) { console.error('CHECK THAT BAI:', fail, 'loi'); process.exit(1); }
console.log('CHECK DAT: video dai hon 90 phut, moi cau hoi deu co dap an + loi giai.');

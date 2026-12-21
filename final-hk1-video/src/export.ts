import * as fs from 'fs';
import { ALL_SCENES, totalDuration, fmtDur } from './manifest';

const pad = (n: number) => String(n).padStart(2, '0');
const srtTime = (sec: number) => {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)},000`;
};

// ---- NGAN HANG CAU HOI (Markdown) ----
let md = `# Ngân hàng câu hỏi — Ôn tập cuối HK1 Lớp 10 (2026–2027)\n\n`;
md += `File này được xuất tự động từ cùng dữ liệu dùng để dựng video MP4 — mọi câu hỏi/đáp án trong video đều có tại đây để tự luyện trên giấy.\n`;
md += `Tổng thời lượng video: ${Math.round(totalDuration)} giây (${fmtDur(totalDuration)}). Số cảnh: ${ALL_SCENES.length}.\n\n`;
md += `> Lưu ý trung thực: Không tồn tại đề thi chính thức cuối HK1 2026–2027 được công bố để “đưa nguyên văn” vào bất kỳ video nào. Ngân hàng này bao phủ 100% đơn vị kiến thức trong 4 ma trận đính kèm repo và mô phỏng đúng định dạng/độ khó (tham khảo VietJack, Lời Giải Hay). Học hết ngân hàng này = nắm chắc mọi dạng câu của đề thật.\n\n`;

let currentSubject = '';
for (const s of ALL_SCENES) {
  if (s.subject !== currentSubject) {
    currentSubject = s.subject;
    md += `\n## ${s.part}\n\n`;
  }
  md += `### [${s.id}] ${s.title} (${s.duration}s)\n`;
  md += `- Mức độ/kĩ năng: ${s.kicker}\n- Đơn vị ma trận: ${s.covers}\n`;
  if (s.source) md += `- Nguồn tham khảo dạng bài: ${s.source}\n`;
  if (s.bullets) for (const b of s.bullets) md += `- ${b}\n`;
  if (s.formula) md += `- **Công thức:** ${s.formula}\n`;
  if (s.example) md += `- Ví dụ: ${s.example}\n`;
  if (s.lines) { md += `- Trích đoạn:\n`; for (const l of s.lines) md += `  > ${l}\n`; }
  if (s.passage) md += `- Đoạn văn: ${s.passage}\n`;
  if (s.parts) {
    for (const p of s.parts) {
      md += `\n**${p.label}:** ${p.prompt}\n`;
      if (p.options) p.options.forEach((o, i) => { md += `  - ${'ABCD'[i]}. ${o}\n`; });
      const ans = p.answerIndex !== undefined ? `${'ABCD'[p.answerIndex]}. ${p.options![p.answerIndex]}` : p.answerText;
      md += `- **Đáp án:** ${ans}\n`;
      for (const e of p.explanation) md += `- Giải: ${e}\n`;
    }
  }
  if (s.note) md += `\n> Ghi chú: ${s.note}\n`;
  md += `\n`;
}
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/NGAN_HANG_CAU_HOI.md', md, 'utf8');
console.log('Da xuat dist/NGAN_HANG_CAU_HOI.md');

// ---- PHU DE SRT ----
let srt = '';
let cue = 1;
let t = 0;
for (const s of ALL_SCENES) {
  const think = s.kind === 'question' ? s.duration * 0.32 : s.duration * 0.45;
  const head = `[${s.id}] ${s.title}`;
  srt += `${cue++}\n${srtTime(t)} --> ${srtTime(t + think)}\n${head}\n${s.kicker}\n\n`;
  let body = head + ' — ĐÁP ÁN & LỜI GIẢI: ';
  if (s.parts && s.parts.length) {
    body += s.parts.map(p => {
      const ans = p.answerIndex !== undefined ? `${'ABCD'[p.answerIndex]}` : p.answerText;
      return `${p.label}: ${ans}`;
    }).join(' | ');
  } else if (s.formula) body += s.formula;
  else if (s.bullets && s.bullets.length) body += s.bullets[0];
  srt += `${cue++}\n${srtTime(t + think)} --> ${srtTime(t + s.duration)}\n${body}\n\n`;
  t += s.duration;
}
fs.writeFileSync('dist/phu-de.srt', srt, 'utf8');
console.log('Da xuat dist/phu-de.srt');

/**
 * Ghi manifest chunk de GitHub Actions dung (chia 8) — cung ham chunkScenes voi render.
 */
import { chunkScenes } from './manifest';
const chunks = chunkScenes(ALL_SCENES, 8);
const lines = chunks.map((c, i) => `${i}:${c.map(x => x.id).join(',')}`);
fs.writeFileSync('dist/chunks.txt', lines.join('\n') + '\n', 'utf8');
console.log('Da xuat dist/chunks.txt');

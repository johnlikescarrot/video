/**
 * Sinh lời thuyết minh (narration) cho từng cảnh → out/narration.json
 * Mỗi cảnh có 1 đoạn "hook + đọc câu hỏi" (segment 0) và (với cảnh có đáp án) 1 đoạn
 * "giải thích + chốt đáp án" (segment 1). Segment 0 được đặt trước animation options,
 * segment 1 sau khi đáp án lộ ra → audio khớp với hình.
 *
 * Dùng: npx tsx scripts/build-narration.ts
 */
import {mkdirSync, writeFileSync} from 'node:fs';
import {ALL_SCENES} from '../src/content/index.js';
import type {Scene} from '../src/engine/types.js';

/** Bỏ markup ** ~~ [[ ]] ^{} _{} và ký hiệu lạ để TTS đọc trơn. */
export function cleanForSpeech(input: string): string {
  let t = input;
  t = t.replace(/\*\*/g, '').replace(/~~/g, '').replace(/\[\[|\]\]/g, '');
  t = t.replace(/\^\{([^}]*)\}/g, ' $1 ').replace(/_\{([^}]*)\}/g, ' $1 ');
  t = t.replace(/→/g, ', ').replace(/⇔/g, ' tương đương ').replace(/⇒/g, ' suy ra ');
  t = t.replace(/·/g, ', ').replace(/\|/g, ', ');
  // ký hiệu toán đọc được bằng tiếng Việt
  t = t.replace(/√/g, 'căn ').replace(/≈/g, ' xấp xỉ ').replace(/≠/g, ' khác ').replace(/≥/g, ' lớn hơn hoặc bằng ').replace(/≤/g, ' nhỏ hơn hoặc bằng ');
  t = t.replace(/∈/g, ' thuộc ').replace(/∀/g, ' với mọi ').replace(/∃/g, ' tồn tại ').replace(/⊥/g, ' vuông góc ').replace(/∥/g, ' song song ');
  t = t.replace(/α/g, ' anpha ').replace(/β/g, ' bêta ').replace(/γ/g, ' gamma ').replace(/π/g, ' pi ').replace(/Δ/g, ' đen ta ');
  t = t.replace(/²/g, ' bình phương ').replace(/³/g, ' lập phương ').replace(/½/g, ' một phần hai ').replace(/−/g, ' trừ ');
  t = t.replace(/(\d),\s*(\d)/g, '$1 phẩy $2');
  t = t.replace(/\.{2,}$/g, '.');
  t = t.replace(/\.\./g, '.');
  t = t.replace(/\s+([.,;:])/g, '$1');
  t = t.replace(/\s+/g, ' ').trim();
  return t;
}

const SUBJECT_INTRO: Record<string, string> = {
  tongquan: 'Phần tổng quan.',
  toan: 'Môn Toán.',
  vatli: 'Môn Vật lí.',
  nguvan: 'Môn Ngữ văn.',
  tienganh: 'Môn Tiếng Anh.',
};

const CN_NUM = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];

function shortPrompt(s: Scene): string {
  // giữ nguyên nội dung câu hỏi, chỉ bỏ dòng đáp án tiềm ẩn
  return cleanForSpeech(s.prompt);
}

function joinSteps(steps: string[]): string {
  const out: string[] = [];
  for (const st of steps) {
    const t = cleanForSpeech(st).replace(/\s+/g, ' ').trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out.join(' ');
}

export interface Narration {
  id: string;
  subject: string;
  segments: {text: string; role: 'ask' | 'answer'; lang: 'vi' | 'en'; estSeconds: number}[];
  estSeconds: number;
}

/** Ước lượng thời lượng đọc tiếng Việt (âm tiết/giây), tiếng Anh (từ/giây) */
function estimate(text: string, lang: 'vi' | 'en'): number {
  if (lang === 'en') return Math.max(2.5, text.split(/\s+/).length / 2.5);
  return Math.max(2.5, text.length / 14.5);
}

function build(s: Scene): Narration {
  const lang: 'vi' | 'en' = 'vi'; // phần dẫn luôn tiếng Việt; bài nghe tiếng Anh vẫn có thể đọc bằng giọng Anh
  const segs: {text: string; role: 'ask' | 'answer'; lang: 'vi' | 'en'; estSeconds: number}[] = [];
  const isEnglishScript = s.lang === 'en';
  if (s.kind === 'theory') {
    const intro = `Chuyên đề ${cleanForSpeech(s.topic)}. ${shortPrompt(s)}.`;
    const body = joinSteps(s.steps);
    const closing = [s.formula ? `Ghi nhớ: ${cleanForSpeech(s.formula)}.` : '', s.tip ? `Mẹo: ${cleanForSpeech(s.tip)}.` : ''].join(' ');
    segs.push({text: `${intro} ${body} ${closing}`.replace(/\s+/g, ' ').trim(), role: 'ask', lang, estSeconds: 0});
  } else if (isEnglishScript && s.passage && (s.kind === 'reading' || s.kind === 'listening')) {
    // Đọc đoạn bài nghe/đọc tiếng Anh trước, sau đó đọc câu hỏi bằng tiếng Việt
    segs.push({text: cleanForSpeech(s.passage), role: 'ask', lang: 'en', estSeconds: 0});
    segs.push({text: `Tiếp theo, ${shortPrompt(s)}.`, role: 'ask', lang, estSeconds: 0});
    segs.push({text: `Đáp án: ${cleanForSpeech(s.answer)}. ${joinSteps(s.steps)} ${s.tip ? 'Mẹo: ' + cleanForSpeech(s.tip) + '.' : ''}`, role: 'answer', lang, estSeconds: 0});
  } else if (s.kind === 'reading' && s.passage) {
    // Văn bản đọc (Ngữ văn): đọc thơ/văn bản một lần, rồi câu hỏi
    segs.push({text: cleanForSpeech(s.passage), role: 'ask', lang, estSeconds: 0});
    segs.push({text: `Câu hỏi: ${shortPrompt(s)}.`, role: 'ask', lang, estSeconds: 0});
    segs.push({text: `Đáp án: ${cleanForSpeech(s.answer)}. ${joinSteps(s.steps)} ${s.tip ? 'Mẹo: ' + cleanForSpeech(s.tip) + '.' : ''}`, role: 'answer', lang, estSeconds: 0});
  } else {
    const ask = `${SUBJECT_INTRO[s.subject] ?? ''} ${cleanForSpeech(s.kindLabel)}. ${shortPrompt(s)}. Hãy suy nghĩ và chọn đáp án.`;
    segs.push({text: ask.replace(/\s+/g, ' ').trim(), role: 'ask', lang, estSeconds: 0});
    const ansLbl = s.kind === 'mcq' ? `Đáp án đúng là ${s.answer}.` : `Đáp án: ${cleanForSpeech(s.answer)}.`;
    const ans = `${ansLbl} ${joinSteps(s.steps)} ${s.formula ? 'Ghi nhớ: ' + cleanForSpeech(s.formula) + '.' : ''} ${s.tip ? 'Mẹo: ' + cleanForSpeech(s.tip) + '.' : ''}`;
    segs.push({text: ans.replace(/\s+/g, ' ').trim(), role: 'answer', lang, estSeconds: 0});
  }
  let total = 0;
  for (const seg of segs) {
    seg.estSeconds = Math.round(estimate(seg.text, seg.lang) * 10) / 10;
    total += seg.estSeconds;
  }
  return {id: s.id, subject: s.subject, segments: segs, estSeconds: Math.round(total * 10) / 10};
}

const out: Narration[] = ALL_SCENES.map(build);
mkdirSync('out', {recursive: true});
writeFileSync('out/narration.json', JSON.stringify(out, null, 1));
const totalSec = out.reduce((a, n) => a + n.estSeconds, 0);
const bySub: Record<string, number> = {};
for (const n of out) bySub[n.subject] = (bySub[n.subject] ?? 0) + n.estSeconds;
console.log('scenes:', out.length, '| ước lượng thuyết minh:', Math.round(totalSec / 60), 'phút');
for (const [k, v] of Object.entries(bySub)) console.log(' ', k.padEnd(9), Math.round(v / 60), 'phút');

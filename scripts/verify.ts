/**
 * Kiểm tra tính toàn vẹn của ngân hàng câu hỏi + thống kê theo môn/chủ đề/mức độ.
 * Dùng: npx tsx scripts/verify.ts
 */
import {mkdirSync, writeFileSync} from 'node:fs';
import {ALL_SCENES} from '../src/content/index.js';
import type {SubjectId} from '../src/design/tokens.js';

const errs: string[] = [];
const ids = new Set<string>();
const bySubject: Record<string, number> = {};
const byKind: Record<string, number> = {};
const byLevel: Record<string, number> = {};

for (const s of ALL_SCENES) {
  if (ids.has(s.id)) errs.push(`duplicate id ${s.id}`);
  ids.add(s.id);
  if (!s.prompt?.trim()) errs.push(`${s.id}: empty prompt`);
  if (!s.steps?.length) errs.push(`${s.id}: no steps`);
  if (s.kind === 'mcq') {
    if (!s.options || s.options.length !== 4) errs.push(`${s.id}: mcq needs 4 options`);
    if (!/^[A-D]$/.test(s.answer)) errs.push(`${s.id}: mcq answer must be A-D, got ${s.answer}`);
    if (s.options && new Set(s.options).size < 4) errs.push(`${s.id}: duplicate options`);
  }
  if (s.kind === 'truefalse') {
    if (!s.tfItems || s.tfItems.length !== 4) errs.push(`${s.id}: truefalse needs 4 items`);
    if (!s.tfAnswer || s.tfAnswer.length !== 4) errs.push(`${s.id}: truefalse needs 4 answers`);
  }
  if ((s.kind === 'reading' || s.kind === 'listening') && !s.passage) errs.push(`${s.id}: reading/listening without passage`);
  bySubject[s.subject] = (bySubject[s.subject] ?? 0) + 1;
  byKind[s.kind] = (byKind[s.kind] ?? 0) + 1;
  byLevel[s.level ?? 'NB'] = (byLevel[s.level ?? 'NB'] ?? 0) + 1;
}

const subjects = ['tongquan', 'toan', 'vatli', 'nguvan', 'tienganh'] as SubjectId[];
console.log('TỔNG SỐ CẢNH:', ALL_SCENES.length);
for (const k of subjects) console.log(`  ${k.padEnd(9)} ${bySubject[k] ?? 0}`);
console.log('THEO DẠNG:', byKind);
console.log('THEO MỨC ĐỘ:', byLevel);
if (errs.length) {
  console.error('LỖI:\n' + errs.join('\n'));
  process.exit(1);
}
mkdirSync('out', {recursive: true});
writeFileSync('out/plan-stats.json', JSON.stringify({total: ALL_SCENES.length, bySubject, byKind, byLevel}, null, 2));
console.log('verify: OK');

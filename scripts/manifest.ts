/**
 * Sinh manifest cho GitHub Actions: danh sách cảnh + file thuyết minh (.txt)
 * để workflow dùng edge-tts/espeak-ng đọc, rồi fit độ dài từng file đúng bằng số giây của cảnh.
 * Chạy: npm run manifest
 */
import {mkdirSync, writeFileSync} from 'node:fs';
import {ALL_ITEMS, SUBJECT_ITEMS, megaSeconds, subjectSeconds, totalSeconds} from '../src/data';
import {narrationOf, fmtDuration} from '../src/data/types';

const outDir = 'out-manifest';
mkdirSync(`${outDir}/narration`, {recursive: true});

const manifest = ALL_ITEMS.map((item) => {
  const text = narrationOf(item);
  writeFileSync(`${outDir}/narration/${item.id}.txt`, text, 'utf8');
  return {
    id: item.id,
    subject: item.subject,
    seconds: item.seconds,
    lang: item.lang ?? 'vi',
    narrationFile: `${item.id}.txt`,
    narrationChars: text.length,
  };
});

writeFileSync(`${outDir}/manifest.json`, JSON.stringify(manifest, null, 2), 'utf8');

console.log(`Tổng số cảnh: ${ALL_ITEMS.length}`);
for (const s of Object.keys(SUBJECT_ITEMS) as (keyof typeof SUBJECT_ITEMS)[]) {
  console.log(`- ${s}: ${SUBJECT_ITEMS[s].length} cảnh · ${fmtDuration(subjectSeconds(s))}`);
}
console.log(`Tổng nội dung: ${fmtDuration(totalSeconds())}`);
console.log(`MegaAll (gồm intro/outro/bumper): ${fmtDuration(megaSeconds())}`);
if (megaSeconds() <= 90 * 60) {
  console.error('CẢNH BÁO: tổng thời lượng chưa vượt 90 phút!');
  process.exit(1);
}

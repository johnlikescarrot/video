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

// Kiểm tra ID trùng lặp — tuyệt đối không được có2 cùng id.
const ids = ALL_ITEMS.map((i) => i.id);
const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
if (dup.length > 0) {
  console.error(`ID TRÙNG LẶP: ${[...new Set(dup)].join(', ')}`);
  process.exit(1);
}

let failed = false;
for (const s of Object.keys(SUBJECT_ITEMS) as (keyof typeof SUBJECT_ITEMS)[]) {
  const secs = subjectSeconds(s);
  console.log(`- ${s}: ${SUBJECT_ITEMS[s].length} cảnh · ${fmtDuration(secs)}`);
  // YÊU CẦU: MỖI video môn đều phải dài hơn 90 phút.
  if (secs <= 90 * 60) {
    console.error(`CẢNH BÁO: môn ${s} chưa vượt 90 phút (${fmtDuration(secs)})!`);
    failed = true;
  }
}
console.log(`Tổng nội dung: ${fmtDuration(totalSeconds())}`);
console.log(`MegaAll (gồm intro/outro/bumper): ${fmtDuration(megaSeconds())}`);
if (megaSeconds() <= 90 * 60) {
  console.error('CẢNH BÁO: tổng thời lượng chưa vượt 90 phút!');
  failed = true;
}
if (failed) process.exit(1);

/**
 * In số frame tổng của một môn (dùng bởi GitHub Actions để chia render thành 2 đoạn).
 * Chạy: npx tsx scripts/frames.ts toan   → 275000
 */
import {subjectSeconds} from '../src/data';
import type {SubjectId} from '../src/design/tokens';

const subject = process.argv[2] as SubjectId;
const FPS = 30;
const valid = ['toan', 'vatli', 'nguvan', 'tienganh'];
if (!valid.includes(subject)) {
  console.error(`Môn không hợp lệ: ${subject}. Các môn: ${valid.join(', ')}`);
  process.exit(1);
}
console.log(Math.round(subjectSeconds(subject) * FPS));

/**
 * ASSEMBLE — ghép các đoạn đã render thành video hoàn chỉnh (không mã hoá lại: concat -c copy).
 *
 *   ── Video tổng hợp (mega): toàn bộ 4 môn + tổng quan  → out/final/mega-on-thi-cuoi-hki-lop10-2026-2027.mp4
 *   ── Video từng môn (ghép các đoạn cùng môn)           → out/final/on-thi-<mon>-lop10-hki-2026-2027.mp4
 *
 * Dùng: npx tsx scripts/assemble.ts [--only-mega | --only-subjects] [--e2e]
 */
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {readdirSync} from 'node:fs';

const FFMPEG = process.env.FFMPEG_BIN || 'ffmpeg';
const FFPROBE = process.env.FFPROBE_BIN || 'ffprobe';

interface SegT {
  name: string;
  index: number;
  subject: string;
  title: string;
  fromScene: number;
  toScene: number;
  startFrame: number;
  frames: number;
  seconds: number;
  hasAudio: boolean;
}
interface Timeline {
  totalFrames: number;
  totalSeconds: number;
  scenes: {id: string; subject: string; startFrame: number; endFrame: number}[];
  segments: SegT[];
}

const tl: Timeline = JSON.parse(readFileSync('out/timeline.json', 'utf8'));
const argv = process.argv.slice(2);
const SEG_DIRS = ['out/seg', 'out/seg-dl'];
const SUBJECT_NAME: Record<string, string> = {
  tongquan: 'tong-quan-phuong-phap',
  toan: 'toan',
  vatli: 'vat-li',
  nguvan: 'ngu-van',
  tienganh: 'tieng-anh',
};
const SUBJECT_LABEL: Record<string, string> = {
  tongquan: 'Tổng quan & phương pháp',
  toan: 'Toán 10',
  vatli: 'Vật lí 10',
  nguvan: 'Ngữ văn 10',
  tienganh: 'Tiếng Anh 10',
};

function findSeg(name: string): string | null {
  for (const d of SEG_DIRS) {
    const p = `${d}/${name}.mp4`;
    if (existsSync(p) && statSync(p).size > 10000) return p;
  }
  return null;
}

function duration(p: string): number {
  const r = spawnSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', p], {encoding: 'utf8'});
  return Number(r.stdout.trim()) || 0;
}

function concat(files: string[], out: string): boolean {
  const list = '/tmp/concat-list.txt';
  writeFileSync(list, files.map((f) => `file '${process.cwd()}/${f}'`).join('\n') + '\n');
  const r = spawnSync(FFMPEG, ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out], {stdio: ['ignore', 'inherit', 'inherit']});
  return r.status === 0;
}

mkdirSync('out/final', {recursive: true});
const onlyMega = argv.includes('--only-mega');
const onlySubjects = argv.includes('--only-subjects');

// 1) MEGA = tất cả các đoạn, đúng thứ tự
const all = tl.segments.map((s) => ({seg: s, path: findSeg(s.name)})).filter((x) => x.path) as {seg: SegT; path: string}[];
const missing = tl.segments.filter((s) => !findSeg(s.name));
if (missing.length) console.log(`! thiếu ${missing.length} đoạn:`, missing.slice(0, 8).map((m) => m.name).join(', '), missing.length > 8 ? '…' : '');

const manifest: {file: string; label: string; seconds: number; sizeMB: number}[] = [];

if (!onlySubjects && all.length) {
  const mega = 'out/final/mega-on-thi-cuoi-hki-lop10-2026-2027.mp4';
  console.log(`ghép MEGA từ ${all.length}/${tl.segments.length} đoạn…`);
  if (concat(all.map((x) => x.path), mega)) {
    const sec = duration(mega);
    const mb = statSync(mega).size / 1e6;
    console.log(`  ✓ ${mega}  ${(sec / 60).toFixed(1)} phút, ${mb.toFixed(1)} MB`);
    manifest.push({file: mega, label: `MEGA · Tổng hợp 4 môn (${Math.round(sec / 60)} phút)`, seconds: Math.round(sec), sizeMB: Math.round(mb * 10) / 10});
  } else console.error('  ✗ ghép MEGA thất bại');
}

// 2) Video theo môn (chỉ ghép khi đủ các đoạn của môn đó)
if (!onlyMega) {
  const subjects = [...new Set(tl.segments.map((s) => s.subject))];
  for (const sub of subjects) {
    const segs = tl.segments.filter((s) => s.subject === sub);
    const paths = segs.map((s) => findSeg(s.name));
    if (paths.some((p) => !p)) {
      console.log(`- bỏ qua môn ${sub}: chưa đủ đoạn (${paths.filter(Boolean).length}/${segs.length})`);
      continue;
    }
    const out = `out/final/on-thi-${SUBJECT_NAME[sub] ?? sub}-lop10-hki-2026-2027.mp4`;
    console.log(`ghép ${SUBJECT_LABEL[sub]} từ ${segs.length} đoạn…`);
    if (concat(paths as string[], out)) {
      const sec = duration(out);
      const mb = statSync(out).size / 1e6;
      console.log(`  ✓ ${out}  ${(sec / 60).toFixed(1)} phút, ${mb.toFixed(1)} MB`);
      manifest.push({file: out, label: `${SUBJECT_LABEL[sub]} · ${Math.round(sec / 60)} phút`, seconds: Math.round(sec), sizeMB: Math.round(mb * 10) / 10});
    } else console.error(`  ✗ ghép ${sub} thất bại`);
  }
}

// 3) manifest cho bước upload release
writeFileSync('out/final/manifest.json', JSON.stringify(manifest, null, 1));
console.log('manifest:', manifest.map((m) => `${m.file} (${m.seconds}s, ${m.sizeMB}MB)`).join(' | ') || '(trống)');

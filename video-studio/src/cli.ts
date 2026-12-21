import { spawn } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import { buildTimelineFull, ALL_QUESTIONS, ALL_SECTIONS } from './timeline';
import { renderFrameJpeg } from './render/frame';
import { FPS } from './theme';
import { SUBJECTS, SubjectId } from './types';
import { ensureMusic } from './audio/music';

const FF = ffmpegInstaller.path;
const DIST = path.join(__dirname); // .../video-studio/dist
const ROOT = path.join(__dirname, '..'); // .../video-studio
const SEG_DIR = path.join(ROOT, 'dist', 'seg');
const FULL_VIDEO = path.join(ROOT, 'dist', 'full-video.mp4');
const FINAL_VIDEO = path.join(ROOT, 'dist', 'final.mp4');

function run(cmd: string, args: string[], label = ''): Promise<void> {
  return new Promise((resolve, reject) => {
    const t0 = Date.now();
    const ch = spawn(cmd, args, { stdio: ['ignore', 'inherit', 'inherit'] });
    ch.on('close', (code) => {
      if (code === 0) {
        console.log(`[ok] ${label || path.basename(cmd)} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
        resolve();
      } else reject(new Error(`${label || cmd} exited ${code}`));
    });
    ch.on('error', reject);
  });
}

function concatFiles(files: string[], out: string): Promise<void> {
  const listFile = out + '.list.txt';
  // path TUYỆT ĐỐI: concat demuxer resolve path tương đối theo thư mục chứa list file
  // → path tương đối (vd. dist/x.chunk.mp4) sẽ bị nhân đôi thành dist/dist/x...
  fs.writeFileSync(listFile, files.map((f) => `file '${path.resolve(f)}'`).join('\n'));
  return run(
    FF,
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', out],
    `concat -> ${path.basename(out)}`
  ).then(() => {
    try {
      fs.unlinkSync(listFile);
    } catch {
      /* ignore */
    }
  });
}

async function renderRange(a: number, b: number, out: string, workers: number, quality: number) {
  if (b <= a) return;
  const n = Math.max(1, Math.min(workers, b - a));
  const chunks: string[] = [];
  const jobs: Promise<void>[] = [];
  for (let w = 0; w < n; w++) {
    const wa = a + Math.round((w * (b - a)) / n);
    const wb = a + Math.round(((w + 1) * (b - a)) / n);
    if (wb <= wa) continue;
    const chunkOut = `${out}.chunk${w}.mp4`;
    chunks.push(chunkOut);
    jobs.push(
      run(
        process.execPath,
        [
          path.join(DIST, 'worker.js'),
          '--fs', String(wa),
          '--fe', String(wb),
          '--out', chunkOut,
          '--quality', String(quality),
        ],
        `chunk ${w} (${wa}-${wb})`
      )
    );
  }
  await Promise.all(jobs);
  if (chunks.length === 1) {
    fs.renameSync(chunks[0], out);
  } else {
    await concatFiles(chunks, out);
    for (const c of chunks) {
      try {
        fs.unlinkSync(c);
      } catch {
        /* ignore */
      }
    }
  }
}

function getFlag(name: string, def = ''): string {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : def;
}

async function cmdInfo() {
  const tl = buildTimelineFull();
  const min = Math.floor(tl.total / 60);
  const sec = Math.round(tl.total % 60);
  console.log('══════ VIDEO ÔN THI CUỐI HKI 2026-2027 ══════');
  console.log(`Tổng thời lượng : ${min} phút ${sec} giây (${tl.total.toFixed(1)}s)`);
  console.log(`Tổng frames     : ${tl.totalFrames} @ ${FPS} fps`);
  console.log(`Số cảnh         : ${tl.scenes.length}`);
  console.log(`Số câu hỏi     : ${ALL_QUESTIONS.length} (${ALL_SECTIONS.length} phần)`);
  for (const id of Object.keys(SUBJECTS) as SubjectId[]) {
    const s = SUBJECTS[id];
    const b = tl.bySubject[id];
    console.log(
      `  ${s.glyph} ${s.name.padEnd(14)} ${String(b.questions).padStart(3)} câu · ${b.sections} phần · ${Math.round(b.seconds / 60)} phút`
    );
  }
  if (tl.total < 90 * 60) {
    throw new Error(`THỜI LƯỢNG ${tl.total.toFixed(0)}s < 90 PHÚT - phải tăng TARGET_SECONDS!`);
  }
  console.log('✓ Đáp ứng yêu cầu: DÀI HƠN 90 PHÚT ✓');
}

/** Kiểm định QA cho CI: thời lượng, nội dung, render từng cảnh, hoạt hình mỗi giây. */
async function cmdValidate() {
  const tl = buildTimelineFull();
  let fail = 0;
  const err = (m: string) => {
    console.error('✗ ' + m);
    fail++;
  };

  // 1) thời lượng & cấu trúc
  if (tl.total < 90 * 60) err(`thời lượng ${tl.total.toFixed(0)}s < 5400s`);
  if (ALL_QUESTIONS.length < 90) err(`chỉ ${ALL_QUESTIONS.length} câu hỏi (cần ≥ 90)`);
  if (tl.scenes.length < 100) err(`chỉ ${tl.scenes.length} cảnh (cần ≥ 100)`);
  for (const q of ALL_QUESTIONS) {
    if (!q.answer || !q.answer.trim()) err(`câu ${q.id} thiếu đáp án`);
    const solText = (q.solution || []).join(' ').trim();
    if (solText.length < 20) err(`câu ${q.id} thiếu lời giải (${solText.length} ký tự)`);
    if (!q.tip || q.tip.length < 10) err(`câu ${q.id} thiếu mẹo`);
  }

  // 2) render 1 frame giữa mỗi cảnh — không lỗi, không ảnh rỗng
  for (let i = 0; i < tl.scenes.length; i++) {
    const mid = Math.floor((tl.cum[i] + tl.scenes[i].duration * 0.6) * FPS);
    try {
      const b = renderFrameJpeg(tl, mid, 0.85);
      if (b.length < 3000) err(`scene ${i} (${tl.scenes[i].kind}) frame quá nhỏ: ${b.length}B`);
    } catch (e) {
      err(`scene ${i} (${tl.scenes[i].kind}) render lỗi: ${(e as Error).message}`);
    }
  }

  // 3) hoạt hình MỌI GIÂY: so sánh 2 frame cách nhau đúng 1 giây tại các vị trí chủ đích
  const diffs: number[] = [];
  for (let s = 0; s < tl.scenes.length; s += 4) {
    for (const t of [5, tl.scenes[s].duration * 0.5]) {
      const f = Math.floor((tl.cum[s] + t) * FPS);
      const a = renderFrameJpeg(tl, f, 0.85);
      const b = renderFrameJpeg(tl, f + FPS, 0.85);
      let d = 0;
      const n = Math.min(a.length, b.length);
      for (let i = 0; i < n; i += 97) if (a[i] !== b[i]) d++;
      diffs.push(d / (n / 97));
    }
  }
  const avg = diffs.reduce((x, y) => x + y, 0) / diffs.length;
  const min = Math.min(...diffs);
  console.log(`animation diff avg=${avg.toFixed(3)} min=${min.toFixed(3)} (${diffs.length} mẫu)`);
  if (min < 0.05) err('phát hiện cảnh đứng (diff < 0.05)');

  if (fail) {
    console.error(`QA FAIL (${fail} lỗi)`);
    process.exit(1);
  }
  console.log(`QA PASS · ${tl.total.toFixed(0)}s · ${ALL_QUESTIONS.length} câu · ${tl.scenes.length} cảnh`);
}

interface RenderOpts {
  segment?: number;
  count?: number;
  outDir?: string;
  workers?: number;
  quality?: number;
  out?: string;
}

async function cmdRender(opts: RenderOpts = {}) {
  const i = opts.segment ?? Number(getFlag('--segment', '0'));
  const count = opts.count ?? Number(getFlag('--count', '1'));
  const outDir = opts.outDir ?? getFlag('--out-dir', SEG_DIR);
  const workers = opts.workers ?? Number(getFlag('--workers', String(Math.max(1, os.cpus().length - 1))));
  const quality = opts.quality ?? Number(getFlag('--quality', '0.92'));
  fs.mkdirSync(outDir, { recursive: true });

  const tl = buildTimelineFull();
  const TF = tl.totalFrames;
  const a = Math.round((i * TF) / count);
  const b = Math.round(((i + 1) * TF) / count);
  const out = opts.out ?? path.join(outDir, `segment-${String(i).padStart(2, '0')}.mp4`);
  console.log(`[render] segment ${i}/${count}: frames ${a}-${b} (${b - a}), workers=${workers}`);
  const t0 = Date.now();
  await renderRange(a, b, out, workers, quality);
  console.log(`[render] DONE ${out} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}

async function cmdConcat(opts: { count?: number; outDir?: string; out?: string } = {}) {
  const count = opts.count ?? Number(getFlag('--count', '1'));
  const outDir = opts.outDir ?? getFlag('--out-dir', SEG_DIR);
  const out = opts.out ?? getFlag('--out', FULL_VIDEO);
  const segs: string[] = [];
  for (let i = 0; i < count; i++) {
    const f = path.join(outDir, `segment-${String(i).padStart(2, '0')}.mp4`);
    if (!fs.existsSync(f)) throw new Error(`thiếu segment: ${f}`);
    segs.push(f);
  }
  await concatFiles(segs, out);
}

async function muxVideo(video: string, out: string) {
  const music = ensureMusic(path.join(ROOT, 'dist'));
  await run(
    FF,
    [
      '-y',
      '-i', video,
      '-stream_loop', '-1',
      '-i', music,
      '-map', '0:v',
      '-map', '1:a',
      '-c:v', 'copy',
      '-c:a', 'aac',
      '-b:a', '160k',
      '-shortest',
      '-movflags', '+faststart',
      out,
    ],
    `mux nhạc -> ${path.basename(out)}`
  );
}

async function cmdMux() {
  const video = getFlag('--video', FULL_VIDEO);
  const out = getFlag('--out', FINAL_VIDEO);
  await muxVideo(video, out);
}

async function cmdPreview() {
  const seconds = Number(getFlag('--seconds', '60'));
  const out = getFlag('--out', path.join(ROOT, 'dist', 'preview.mp4'));
  const workers = Number(getFlag('--workers', String(Math.max(1, os.cpus().length - 1))));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const tl = buildTimelineFull();
  const fe = Math.min(tl.totalFrames, Math.round(seconds * FPS));
  console.log(`[preview] frames 0-${fe} (${(fe / FPS).toFixed(0)}s)`);
  const tmp = out + '.video.mp4';
  await renderRange(0, fe, tmp, workers, 0.9);
  await muxVideo(tmp, out);
  fs.unlinkSync(tmp);
  console.log(`[preview] DONE ${out}`);
}

async function cmdPipeline() {
  const count = Number(getFlag('--count', '6'));
  await cmdInfo();
  for (let i = 0; i < count; i++) {
    await cmdRender({ segment: i, count });
  }
  await cmdConcat({ count });
  await cmdMux();
  console.log('══════ PIPELINE HOÀN TẤT ══════');
}

async function main() {
  const cmd = process.argv[2];
  switch (cmd) {
    case 'info':
      await cmdInfo();
      break;
    case 'render':
      await cmdRender();
      break;
    case 'concat':
      await cmdConcat();
      break;
    case 'mux':
      await cmdMux();
      break;
    case 'preview':
      await cmdPreview();
      break;
    case 'validate':
    case 'qa':
      await cmdValidate();
      break;
    case 'pipeline':
      await cmdPipeline();
      break;
    default:
      console.log('dùng: node dist/cli.js info|validate|render|concat|mux|preview|pipeline');
      process.exit(cmd ? 1 : 0);
  }
}

main().catch((e) => {
  console.error('LỖI:', e.message || e);
  process.exit(1);
});

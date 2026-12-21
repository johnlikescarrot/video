// Điểm vào: tạo nhạc (nếu chưa có) → build timeline → render MP4.
// Usage: tsx src/index.ts [--out dist/video.mp4] [--fps 15] [--quick 60] [--crf 21]
import fs from 'node:fs';
import path from 'node:path';
import { SUBJECTS } from './content-hk1';
import { generateMusic } from './video-music';
import { render } from './video-render';
import { buildTimeline } from './timeline-hk1';

function arg(name: string, dflt?: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0 && process.argv[i + 1]) return process.argv[i + 1];
  return dflt;
}

async function main() {
  const out = path.resolve(arg('out', 'dist/On-thi-cuoi-ky-I-lop-10-2026-2027.mp4')!);
  const fps = parseInt(arg('fps', '15')!, 10);
  const quick = arg('quick') ? parseInt(arg('quick')!, 10) : undefined;
  const crf = parseInt(arg('crf', '21')!, 10);
  fs.mkdirSync(path.dirname(out), { recursive: true });

  const musicPath = path.resolve('dist/music-loop.wav');
  if (!fs.existsSync(musicPath)) {
    console.log('♪ Tạo nhạc nền…');
    const t0 = Date.now();
    generateMusic(100, musicPath);
    console.log(`  nhạc: ${(fs.statSync(musicPath).size / 1024 / 1024).toFixed(1)} MB (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  }

  const tl = buildTimeline(SUBJECTS);
  const mins = (tl.total / 60).toFixed(1);
  const nQ = SUBJECTS.reduce(
    (a, s) => a + s.sections.reduce((b, sec) => b + sec.items.filter((i) => i.t !== 'pass').length, 0),
    0,
  );
  console.log(`▶ Timeline: ${tl.scenes.length} cảnh · ${mins} phút · ${nQ} câu hỏi · 4 môn`);

  await render(SUBJECTS, { out, fps, music: musicPath, quickSec: quick, quality: crf });
  console.log(`✔ MP4: ${out}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

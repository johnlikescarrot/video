import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { spawn } from 'child_process';
import { performance } from 'perf_hooks';

const W = 1280, H = 720, FRAMES = 240;
const ffmpegPath = '/home/user/video/node_modules/@ffmpeg-installer/linux-x64/ffmpeg';

// font check
console.log('registered fonts:', GlobalFonts.families.slice(0,10));

const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');

function drawFrame(i: number, t: number) {
  // background gradient
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0d1b2a'); g.addColorStop(1, '#1b263b');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // particles
  ctx.fillStyle = 'rgba(255,214,102,0.6)';
  for (let p = 0; p < 80; p++) {
    const x = (p * 137 + t * 40 + Math.sin(t + p) * 20) % W;
    const y = (p * 89 + t * 25) % H;
    ctx.beginPath(); ctx.arc(x, y, 2 + (p % 3), 0, Math.PI * 2); ctx.fill();
  }
  // card
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(64, 64, W - 128, H - 128);
  ctx.fillStyle = '#e0fbfc'; ctx.fillRect(56, 56, W - 112, H - 112);
  ctx.fillStyle = '#0d1b2a';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText('Đề thi cuối kì 1 Toán 10 — Câu ' + (i + 1), 96, 150);
  ctx.font = '30px sans-serif';
  const lines = ['Cho tập hợp A = {x ∈ ℤ | 1 < x ≤ 4}.', 'Số phần tử của tập A bằng bao nhiêu?', 'A. 3    B. 4    C. 1    D. 2', 'Đáp án: A — A = {2; 3; 4} → n(A) = 3'];
  lines.forEach((l, k) => ctx.fillText(l, 96, 230 + k * 56));
  // progress bar
  ctx.fillStyle = '#ffb703'; ctx.fillRect(56, H - 64, (W - 112) * (i / FRAMES), 12);
}

async function main() {
  // warmup
  for (let i = 0; i < 30; i++) drawFrame(i, i / 24);

  // benchmark render only
  let t0 = performance.now();
  for (let i = 0; i < FRAMES; i++) drawFrame(i, i / 24);
  let ms = performance.now() - t0;
  console.log(`render-only: ${FRAMES} frames in ${ms.toFixed(0)}ms → ${(FRAMES / ms * 1000).toFixed(1)} fps`);

  // benchmark render+pipe+encode
  t0 = performance.now();
  const ff = spawn(ffmpegPath, ['-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '24', '-i', 'pipe:0', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '30', '-pix_fmt', 'yuv420p', '-f', 'mp4', '/tmp/bench.mp4'], { stdio: ['pipe', 'ignore', 'pipe'] });
  let err = '';
  ff.stderr.on('data', d => err += d);
  for (let i = 0; i < FRAMES; i++) {
    drawFrame(i, i / 24);
    const buf = canvas.data('raw') as Buffer;
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('exit', r));
  ms = performance.now() - t0;
  console.log(`render+encode: ${FRAMES} frames in ${ms.toFixed(0)}ms → ${(FRAMES / ms * 1000).toFixed(1)} fps`);
  console.log('ffmpeg tail:', err.split('\n').slice(-6).join('\n'));
}
main();

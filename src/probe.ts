// Probe: render trực tiếp frame tại các mốc thời gian → PNG (không cần seek video)
// Usage: tsx src/probe.ts 75 200 420 900 ...
import fs from 'node:fs';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { SUBJECTS } from './content-hk1';
import { drawScene } from './scenes';
import { buildTimeline, fmtClock } from './timeline-hk1';

const times = process.argv.slice(2).map(Number).filter((n) => !isNaN(n));
const tl = buildTimeline(SUBJECTS);

const starts: number[] = [];
let acc = 0;
for (const s of tl.scenes) {
  starts.push(acc);
  acc += s.duration;
}
const sceneAt = (gt: number) => {
  let lo = 0, hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= gt) lo = mid; else hi = mid - 1;
  }
  return { s: tl.scenes[lo], lt: gt - starts[lo], idx: lo };
};

fs.mkdirSync('dist/probe', { recursive: true });
const canvas = createCanvas(1920, 1080);
const ctx = canvas.getContext('2d');
for (const gt of times) {
  const { s, lt, idx } = sceneAt(gt);
  s.global = { progress: gt / tl.total, fracs: tl.fracs, clock: fmtClock(gt) };
  drawScene(ctx, s, lt);
  const file = `dist/probe/t${gt}.png`;
  fs.writeFileSync(file, canvas.toBuffer('image/png'));
  console.log(`${file} · gt=${fmtClock(gt)} · scene#${idx} ${s.kind} lt=${lt.toFixed(1)}s dur=${s.duration.toFixed(1)}s`);
}

// Pipeline render: vẽ frame bằng @napi-rs/canvas → pipe raw RGBA → ffmpeg (libx264)
// + nhạc loop → MP4. Có tiến trình, ETA, và giới hạn nhanh khi test.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { drawScene, type SceneData } from './scenes';
import { buildTimeline, fmtClock, FPS_DEFAULT, type Timeline } from './timeline';
import type { Subject } from './content/types';

import { createRequire } from 'node:module';
const ffmpegPath = (() => {
  try {
    return createRequire(import.meta.url)('@ffmpeg-installer/ffmpeg').path as string;
  } catch {
    return 'ffmpeg';
  }
})();

export type RenderOpts = {
  out: string;
  fps?: number;
  music: string;
  quickSec?: number; // render nhanh để test
  quality?: number; // crf
};

export async function render(subjects: Subject[], opts: RenderOpts): Promise<{ total: number; frames: number }> {
  const fps = opts.fps ?? FPS_DEFAULT;
  const tl: Timeline = buildTimeline(subjects);
  const total = opts.quickSec ? Math.min(opts.quickSec, tl.total) : tl.total;
  const frames = Math.ceil(total * fps);

  const W = 1920, H = 1080;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  // xác định cảnh cho mỗi frame
  const starts: number[] = [];
  let acc = 0;
  for (const s of tl.scenes) {
    starts.push(acc);
    acc += s.duration;
  }
  const sceneAt = (gt: number): { s: SceneData; lt: number } => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= gt) lo = mid; else hi = mid - 1;
    }
    return { s: tl.scenes[lo], lt: gt - starts[lo] };
  };

  const args = [
    '-y',
    '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(fps), '-i', 'pipe:0',
    '-stream_loop', '-1', '-i', opts.music,
    '-t', total.toFixed(3),
    '-af', `afade=t=out:st=${Math.max(0, total - 7).toFixed(2)}:d=7`,
    '-c:v', 'libx264', '-crf', String(opts.quality ?? 21), '-preset', 'medium',
    '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-c:a', 'aac', '-b:a', '176k',
    '-movflags', '+faststart',
    '-shortest',
    opts.out,
  ];

  console.log(`▶ Render ${frames} frames @ ${fps}fps → ${opts.out}`);
  console.log(`  ffmpeg: ${ffmpegPath}`);
  const t0 = Date.now();

  const ff = spawn(ffmpegPath, args, { stdio: ['pipe', 'ignore', 'pipe'] });
  let ffErr = '';
  ff.stderr.on('data', (d) => { ffErr += d.toString(); if (ffErr.length > 8000) ffErr = ffErr.slice(-4000); });

  const write = (buf: Buffer): Promise<void> =>
    new Promise((resolve, reject) => {
      const ok = ff.stdin.write(buf, (err) => { if (err) reject(err); });
      if (ok) resolve();
      else ff.stdin.once('drain', resolve);
    });

  const done = new Promise<number>((resolve, reject) => {
    ff.on('error', reject);
    ff.on('close', (code) => (code === 0 ? resolve(code) : reject(new Error(`ffmpeg exit ${code}\n${ffErr.slice(-2000)}`))));
  });

  try {
    for (let f = 0; f < frames; f++) {
      const gt = f / fps;
      const { s, lt } = sceneAt(gt);
      s.global = { progress: gt / tl.total, fracs: tl.fracs, clock: fmtClock(gt) };
      drawScene(ctx, s, lt);
      await write(canvas.data());

      if (f % 450 === 0 || f === frames - 1) {
        const el = (Date.now() - t0) / 1000;
        const rate = (f + 1) / el;
        const eta = (frames - f - 1) / Math.max(1, rate);
        console.log(
          `  frame ${f + 1}/${frames} (${(((f + 1) / frames) * 100).toFixed(1)}%) · ` +
          `${rate.toFixed(1)} fps · ETA ${fmtClock(eta)} · cảnh: ${s.kind}`,
        );
      }
    }
    ff.stdin.end();
    await done;
  } catch (e) {
    ff.kill('SIGKILL');
    throw e;
  }

  const el = (Date.now() - t0) / 1000;
  const size = fs.existsSync(opts.out) ? fs.statSync(opts.out).size : 0;
  console.log(`✔ Xong trong ${el.toFixed(1)}s · ${(size / 1024 / 1024).toFixed(1)} MB`);
  return { total: tl.total, frames };
}

export { path };

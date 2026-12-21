/** Worker render một đoạn frame → file MP4 (không audio).
 *  Env: WS_START, WS_END, WS_OUT, WS_LABEL
 */
import { spawn } from 'child_process';
import { mkdirSync } from 'fs';
import { dirname } from 'path';
import { createCanvas } from '@napi-rs/canvas';
import { FPS, HEIGHT as H, WIDTH as W, X264_CRF, X264_PRESET } from './config';
import { buildTimeline, sceneAt } from './timeline';
import { makeParticles } from './render/effects';
import { renderScene, RenderCtx } from './render/scenes';
import { ffmpegPath } from './music';

async function main(): Promise<void> {
  const start = Number(process.env.WS_START ?? 0);
  const end = Number(process.env.WS_END);
  const out = process.env.WS_OUT ?? 'dist/segments/seg.mp4';
  const label = process.env.WS_LABEL ?? 'worker';

  if (!Number.isFinite(end)) throw new Error('WS_END required');

  const tl = buildTimeline();
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const rc: RenderCtx = { ctx, particles: makeParticles(64), gt: 0, overall: 0 };

  mkdirSync(dirname(out), { recursive: true });
  const ff = spawn(ffmpegPath(), [
    '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS),
    '-i', 'pipe:0',
    '-c:v', 'libx264', '-preset', X264_PRESET, '-crf', X264_CRF,
    '-pix_fmt', 'yuv420p', '-g', String(FPS * 2), '-threads', '1',
    '-an', out,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });

  let ffErr = '';
  ff.stderr.on('data', (d) => { ffErr += d; });
  const ffDone = new Promise<number>((res) => ff.on('close', (c) => res(c ?? -1)));

  const t0 = Date.now();
  const total = end - start;
  let written = 0;

  for (let f = start; f < end; f++) {
    const t = f / FPS;
    const { scene, lt } = sceneAt(tl, f);
    rc.gt = t;
    rc.overall = f / tl.totalFrames;
    renderScene(rc, scene, lt);
    const buf = canvas.data();
    if (!ff.stdin.write(buf)) {
      await new Promise<void>((res) => ff.stdin.once('drain', () => res()));
    }
    written++;
    if (written % 2000 === 0) {
      const fps = written / ((Date.now() - t0) / 1000);
      const eta = (total - written) / Math.max(1, fps);
      console.log(`[${label}] ${written}/${total} frames · ${fps.toFixed(1)} fps · ETA ${eta.toFixed(0)}s`);
    }
  }

  ff.stdin.end();
  const code = await ffDone;
  const secs = (Date.now() - t0) / 1000;
  if (code !== 0) {
    console.error(`[${label}] ffmpeg failed: ${ffErr.slice(-800)}`);
    process.exit(1);
  }
  console.log(`[${label}] DONE ${total} frames in ${secs.toFixed(1)}s → ${out}`);
}

main().catch((e) => { console.error(e); process.exit(1); });

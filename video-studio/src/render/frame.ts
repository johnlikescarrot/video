import { createCanvas } from '@napi-rs/canvas';
import { W, H, FPS } from '../theme';
import { ensureFonts } from './fonts';
import { drawFrameScene } from './scenes';
import { Timeline } from '../timeline';
import { clamp } from '../anim';

const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');

/** Render một frame thành JPEG buffer */
export function renderFrameJpeg(tl: Timeline, frame: number, quality = 0.92): Buffer {
  ensureFonts();
  const t = frame / FPS;

  // tìm scene chứa thời điểm t (binary search trên cum[])
  let lo = 0;
  let hi = tl.cum.length - 1;
  let idx = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (tl.cum[mid] <= t) {
      idx = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  const scene = tl.scenes[idx];
  const start = tl.cum[idx];
  const localP = clamp((t - start) / Math.max(0.001, scene.duration), 0, 1);
  const globalProgress = frame / Math.max(1, tl.totalFrames);

  drawFrameScene(ctx, frame, scene, localP, globalProgress);
  return canvas.toBuffer('image/jpeg', quality);
}

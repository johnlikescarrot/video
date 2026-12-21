/**
 * Vẽ vài khung hình mẫu ra out-frames/*.png để kiểm tra thiết kế & bố cục.
 * Dùng: npx tsx scripts/preview-frames.ts [sceneId ...]
 */
import {createCanvas} from '@napi-rs/canvas';
import {mkdirSync, writeFileSync} from 'node:fs';
import {FPS, H, W} from '../src/design/tokens.js';
import {renderSceneFrame} from '../src/engine/sceneRenderer.js';
import type {Scene, SceneTiming} from '../src/engine/types.js';
import {ALL_SCENES} from '../src/content/index.js';

function fakeTiming(s: Scene): SceneTiming {
  const dur = 38;
  return {
    id: s.id,
    subject: s.subject,
    startFrame: 0,
    endFrame: dur * FPS,
    seconds: dur,
    readStart: 0.4,
    readEnd: dur * 0.4,
    answerAt: dur * 0.56,
    stepAt: [dur * 0.1, dur * 0.2, dur * 0.3, dur * 0.4, dur * 0.47].map((x) => Math.round(x * 10) / 10),
  };
}

const want = process.argv.slice(2);
const scenes = want.length ? want.map((id) => ALL_SCENES.find((s) => s.id === id)).filter(Boolean) as Scene[] : ALL_SCENES.slice(0, 4);
mkdirSync('out-frames', {recursive: true});
const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');
let total = 0;
for (const s of scenes) {
  const timing = fakeTiming(s);
  const samples = [1.2, 9, 15.5, 24, 33];
  samples.forEach((t, k) => {
    renderSceneFrame(ctx, s, t, timing.seconds, timing, {
      subject: s.subject,
      topic: s.topic,
      sceneIndex: 3,
      sceneTotal: 210,
      globalSeconds: 270 + k * 7,
      totalSeconds: 6300,
    });
    const file = `out-frames/${s.id}-${String(k).padStart(2, '0')}-t${t}.jpg`;
    writeFileSync(file, canvas.toBuffer('image/jpeg', 88));
    total++;
  });
  console.log('rendered', s.id, s.kind, '—', s.prompt.slice(0, 60));
}
console.log('frames:', total);

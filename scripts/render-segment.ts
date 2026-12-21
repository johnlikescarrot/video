/**
 * RENDER SEGMENT — vẽ một (hoặc tất cả) đoạn của video rồi mã hoá MP4.
 *
 * Dùng:
 *   npx tsx scripts/render-segment.ts --segment 3        # vẽ đoạn #3 (0-based) → out/seg/seg-04-...mp4
 *   npx tsx scripts/render-segment.ts --all               # vẽ tất cả (tuần tự; dùng cho local)
 *   npx tsx scripts/render-segment.ts --shard 0/4         # chỉ vẽ các đoạn i % 4 === 0 (CI chạy song song)
 *   npx tsx scripts/render-segment.ts --preview 45        # 45 giây đầu của toàn video → out/preview.mp4
 *
 * Video: 1920×1080@30, canvas → raw RGBA pipe → libx264 (veryfast, crf 23, g=60, yuv420p).
 * Audio: trộn trong JS (voice clips + nhạc nền tự hạ khi có giọng + SFX) → wav → AAC 160k.
 */
import {spawn, spawnSync} from 'node:child_process';
import {createCanvas, type Canvas, type SKRSContext2D} from '@napi-rs/canvas';
import {existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {FPS, H, W} from '../src/design/tokens.js';
import {ALL_SCENES} from '../src/content/index.js';
import {renderSceneFrame} from '../src/engine/sceneRenderer.js';
import type {Scene, SceneTiming} from '../src/engine/types.js';

const FFMPEG = process.env.FFMPEG_BIN || 'ffmpeg';
const FFPROBE = process.env.FFPROBE_BIN || 'ffprobe';
const SR = 48000;

interface Clip {
  file: string;
  start: number;
  duration: number;
  role: string;
}
interface SceneT {
  id: string;
  index: number;
  subject: string;
  kind: string;
  startFrame: number;
  endFrame: number;
  seconds: number;
  askStart: number;
  answerAt: number;
  stepAt: number[];
  optionShowAt: number;
  clips: Clip[];
  hasAudio: boolean;
}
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
  fps: number;
  totalFrames: number;
  totalSeconds: number;
  hasAudio: boolean;
  scenes: SceneT[];
  segments: SegT[];
}

const argv = process.argv.slice(2);
function flag(name: string): boolean {
  return argv.includes(name);
}
function val(name: string, def: string): string {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
}

const tl: Timeline = JSON.parse(readFileSync('out/timeline.json', 'utf8'));
const sceneById = new Map(ALL_SCENES.map((s) => [s.id, s] as [string, Scene]));
const sceneByIndex = new Map(tl.scenes.map((s) => [s.index, s] as [number, SceneT]));

function timingOf(st: SceneT): SceneTiming {
  return {
    id: st.id,
    subject: st.subject as SceneTiming['subject'],
    startFrame: st.startFrame,
    endFrame: st.endFrame,
    seconds: st.seconds,
    readStart: st.askStart,
    readEnd: st.answerAt,
    answerAt: st.answerAt,
    stepAt: st.stepAt,
  };
}

/* ------------------------------------------------------------------ */
/* AUDIO: decode + mix                                                  */
/* ------------------------------------------------------------------ */

function decodeToFloat(file: string, sr = SR): {left: Float32Array; right: Float32Array; samples: number} {
  const r = spawnSync(FFMPEG, ['-v', 'error', '-i', file, '-f', 'f32le', '-ac', '2', '-ar', String(sr), '-'], {maxBuffer: 1024 * 1024 * 600});
  if (r.status !== 0) throw new Error(`decode ${file}: ${r.stderr?.toString()}`);
  const buf = r.stdout;
  const n = Math.floor(buf.length / 8);
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    left[i] = buf.readFloatLE(i * 8);
    right[i] = buf.readFloatLE(i * 8 + 4);
  }
  return {left, right, samples: n};
}

function writeWavStereo(path: string, left: Float32Array, right: Float32Array, sr = SR) {
  const n = Math.min(left.length, right.length);
  const buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 46 + i * 4);
  }
  writeFileSync(path, buf);
}

const sfxCache = new Map<string, {left: Float32Array; right: Float32Array; samples: number; gain: number}>();
function sfx(name: string, gain: number): {left: Float32Array; right: Float32Array; samples: number} | null {
  const file = `out/sfx/${name}.wav`;
  if (!existsSync(file)) return null;
  let c = sfxCache.get(name);
  if (!c) {
    const d = decodeToFloat(file);
    c = {...d, gain};
    sfxCache.set(name, c);
  }
  const k = gain / c.gain;
  // trả về bản sao đã nhân gain
  const l = new Float32Array(c.samples);
  const r = new Float32Array(c.samples);
  for (let i = 0; i < c.samples; i++) {
    l[i] = c.left[i] * k;
    r[i] = c.right[i] * k;
  }
  return {left: l, right: r, samples: c.samples};
}

let bgmCache: {left: Float32Array; right: Float32Array; samples: number} | null = null;
function bgm(): {left: Float32Array; right: Float32Array; samples: number} | null {
  if (bgmCache) return bgmCache;
  if (!existsSync('out/music/bgm.wav')) return null;
  bgmCache = decodeToFloat('out/music/bgm.wav');
  return bgmCache;
}

/** Trộn audio cho một dải thời gian [fromFrame, toFrame) → wav 48k stereo */
function mixAudio(outWav: string, fromFrame: number, toFrame: number, scenesInRange: SceneT[]) {
  const segFrames = toFrame - fromFrame;
  const segSec = segFrames / FPS;
  // cắt audio đúng bằng độ dài video của đoạn (không cộng thêm) → ghép 46 đoạn không lệch tiếng
  const totalSamples = Math.round(segSec * SR);
  const voiceL = new Float32Array(totalSamples);
  const voiceR = new Float32Array(totalSamples);

  // 1) giọng đọc
  let clipsPlaced = 0;
  for (const st of scenesInRange) {
    const sceneOffset = (st.startFrame - fromFrame) / FPS;
    for (const c of st.clips) {
      if (!existsSync(c.file)) continue;
      let d: {left: Float32Array; right: Float32Array; samples: number};
      try {
        d = decodeToFloat(c.file);
      } catch (e) {
        console.error('  ! không decode được', c.file, String(e));
        continue;
      }
      const s0 = Math.round((sceneOffset + c.start) * SR);
      for (let i = 0; i < d.samples; i++) {
        const k = s0 + i;
        if (k < 0 || k >= totalSamples) continue;
        voiceL[k] += d.left[i] * 0.98;
        voiceR[k] += d.right[i] * 0.98;
      }
      clipsPlaced++;
    }
  }

  // 2) nhạc nền: lặp cho đủ dài, tự hạ (duck) khi có giọng
  const b = bgm();
  const outL = new Float32Array(totalSamples);
  const outR = new Float32Array(totalSamples);
  if (b && b.samples > 0) {
    const baseGain = clipsPlaced > 0 ? 0.16 : 0.26;
    // đường bao giọng (RMS theo cửa sổ 40ms) để ducking
    const win = Math.round(0.04 * SR);
    const env = new Float32Array(Math.ceil(totalSamples / win));
    for (let w = 0; w < env.length; w++) {
      const a = w * win;
      const z = Math.min(totalSamples, a + win);
      let sum = 0;
      for (let i = a; i < z; i++) sum += voiceL[i] * voiceL[i] + voiceR[i] * voiceR[i];
      env[w] = Math.sqrt(sum / Math.max(1, (z - a) * 2));
    }
    // làm mượt đường bao
    for (let pass = 0; pass < 2; pass++) {
      for (let w = 1; w < env.length - 1; w++) env[w] = (env[w - 1] + env[w] * 2 + env[w + 1]) / 4;
    }
    for (let i = 0; i < totalSamples; i++) {
      const w = Math.min(env.length - 1, Math.floor(i / win));
      const e = env[w];
      const duck = e > 0.02 ? Math.max(0.22, 1 - Math.min(1, e / 0.16) * 0.78) : 1;
      const bi = i % b.samples;
      const g = baseGain * duck;
      outL[i] += b.left[bi] * g;
      outR[i] += b.right[bi] * g;
    }
    // fade vào/ra cho nhạc nền đầu/cuối đoạn
    const fN = Math.round(0.4 * SR);
    for (let i = 0; i < Math.min(fN, totalSamples); i++) {
      const g = i / fN;
      outL[i] *= g;
      outR[i] *= g;
    }
    for (let i = 0; i < Math.min(fN, totalSamples); i++) {
      const k = totalSamples - 1 - i;
      const g = i / fN;
      outL[k] *= g;
      outR[k] *= g;
    }
  }

  // 3) SFX: whoosh đầu mỗi cảnh, pop khi option hiện, ding khi đáp án lộ, tick khi gõ chữ
  const addAt = (sec: number, s: {left: Float32Array; right: Float32Array; samples: number} | null) => {
    if (!s) return;
    const k0 = Math.round(sec * SR);
    for (let i = 0; i < s.samples; i++) {
      const k = k0 + i;
      if (k < 0 || k >= totalSamples) continue;
      outL[k] += s.left[i];
      outR[k] += s.right[i];
    }
  };
  const whoosh = sfx('whoosh', 0.34);
  const ding = sfx('ding', 0.42);
  const pop = sfx('pop', 0.18);
  const tick = sfx('tick', 0.08);
  for (const st of scenesInRange) {
    const off = (st.startFrame - fromFrame) / FPS;
    addAt(Math.max(0, off - 0.15), whoosh);
    if (st.kind !== 'theory') {
      addAt(off + st.optionShowAt, pop);
      addAt(off + st.answerAt + 0.02, ding);
      // tick trong lúc đề bài gõ chữ (~0.16s/lần trong 2 giây đầu)
      for (let t = 0.2; t < Math.min(2.4, st.answerAt - 0.3); t += 0.16) addAt(off + t, tick);
    } else {
      addAt(off + 0.9, pop);
    }
  }

  // 4) cộng giọng + limiter mềm
  for (let i = 0; i < totalSamples; i++) {
    let l = outL[i] + voiceL[i];
    let r = outR[i] + voiceR[i];
    // soft clip
    l = Math.tanh(l * 1.05) * 0.97;
    r = Math.tanh(r * 1.05) * 0.97;
    outL[i] = l;
    outR[i] = r;
  }
  writeWavStereo(outWav, outL, outR);
  return {clipsPlaced, segSec};
}

/* ------------------------------------------------------------------ */
/* VIDEO: canvas → raw RGBA → ffmpeg                                    */
/* ------------------------------------------------------------------ */

async function renderVideoRange(outVideo: string, fromFrame: number, toFrame: number, scenesInRange: SceneT[], canvas: Canvas, ctx: SKRSContext2D) {
  const frames = toFrame - fromFrame;
  // Raw RGBA 8MB/frame qua pipe: nhanh hơn PNG rất nhiều (PNG encode ~600ms/frame)
  const ff = spawn(
    FFMPEG,
    [
      '-y', '-v', 'error',
      '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p',
      '-g', '60', '-keyint_min', '60', '-sc_threshold', '0',
      '-movflags', '+faststart',
      outVideo,
    ],
    {stdio: ['pipe', 'inherit', 'inherit']},
  );
  const stdin = ff.stdin!;
  let closed = false;
  stdin.on('error', () => {
    closed = true;
  });
  const writeFrame = (buf: Buffer) =>
    new Promise<void>((resolve, reject) => {
      if (closed) return reject(new Error('ffmpeg stdin closed'));
      const ok = stdin.write(buf);
      if (ok) resolve();
      else stdin.once('drain', () => resolve());
    });

  const t0 = Date.now();
  let rendered = 0;
  for (const st of scenesInRange) {
    const scene = sceneById.get(st.id);
    if (!scene) throw new Error(`thiếu scene ${st.id}`);
    const timing = timingOf(st);
    const sceneStartF = st.startFrame;
    const sceneEndF = Math.min(st.endFrame, toFrame);
    for (let g = Math.max(sceneStartF, fromFrame); g < sceneEndF; g++) {
      const t = (g - sceneStartF) / FPS;
      const info = {
        subject: scene.subject,
        topic: scene.topic,
        sceneIndex: st.index,
        sceneTotal: tl.scenes.length,
        globalSeconds: g / FPS,
        totalSeconds: tl.totalSeconds,
      };
      renderSceneFrame(ctx, scene, t, st.seconds, timing, info);
      await writeFrame(canvas.data());
      rendered++;
      if (rendered % 300 === 0) {
        const el = (Date.now() - t0) / 1000;
        console.log(`    ${st.id} ${rendered}/${frames} frames  (${(rendered / el).toFixed(1)} fps)`);
      }
    }
  }
  stdin.end();
  await new Promise<void>((resolve, reject) => {
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}`))));
    ff.on('error', reject);
  });
  const el = (Date.now() - t0) / 1000;
  console.log(`  video: ${rendered} frames trong ${el.toFixed(0)}s (${(rendered / el).toFixed(1)} fps) → ${outVideo}`);
}

function mux(outVideo: string, outWav: string, outMp4: string, segSec: number) {
  const r = spawnSync(
    FFMPEG,
    ['-y', '-v', 'error', '-i', outVideo, '-i', outWav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-t', segSec.toFixed(2), '-movflags', '+faststart', outMp4],
    {stdio: ['ignore', 'inherit', 'inherit']},
  );
  if (r.status !== 0) throw new Error('mux thất bại');
}

async function renderOne(seg: SegT, canvas: Canvas, ctx: SKRSContext2D) {
  mkdirSync('out/seg', {recursive: true});
  const fromFrame = seg.startFrame;
  const toFrame = seg.startFrame + seg.frames;
  const scenesInRange = tl.scenes.filter((s) => s.startFrame < toFrame && s.endFrame > fromFrame);
  console.log(`▶ ${seg.name}: ${seg.seconds}s, cảnh ${seg.fromScene + 1}–${seg.toScene + 1}, ${scenesInRange.reduce((a, s) => a + s.clips.length, 0)} clip giọng`);
  const tmpVideo = `out/seg/${seg.name}.video.mp4`;
  const tmpWav = `out/seg/${seg.name}.wav`;
  const outMp4 = `out/seg/${seg.name}.mp4`;
  await renderVideoRange(tmpVideo, fromFrame, toFrame, scenesInRange, canvas, ctx);
  const m = mixAudio(tmpWav, fromFrame, toFrame, scenesInRange);
  mux(tmpVideo, tmpWav, outMp4, m.segSec);
  if (!flag('--keep-temp')) {
    rmSync(tmpVideo, {force: true});
    rmSync(tmpWav, {force: true});
  }
  console.log(`✓ ${outMp4} (${(statSync(outMp4).size / 1e6).toFixed(1)} MB, ${m.clipsPlaced} clip giọng)`);
}

async function main() {
  const canvas = createCanvas(W, H) as unknown as Canvas;
  const ctx = canvas.getContext('2d') as SKRSContext2D;

  if (argv.includes('--preview')) {
    // đoạn xem trước: N giây đầu tính từ cảnh bắt đầu tại --from <sceneIndex> (mặc định 0)
    const secs = Number(val('--preview', '45'));
    const fromScene = Number(val('--from', '0'));
    const startFrame = tl.scenes[fromScene]?.startFrame ?? 0;
    const frames = Math.min(tl.totalFrames - startFrame, Math.round(secs * FPS));
    const toFrame = startFrame + frames;
    const scenesInRange = tl.scenes.filter((s) => s.startFrame < toFrame && s.endFrame > startFrame);
    console.log(`preview: ${secs}s từ cảnh #${fromScene + 1} (frame ${startFrame}–${toFrame})`);
    mkdirSync('out/seg', {recursive: true});
    await renderVideoRange('out/seg/preview.video.mp4', startFrame, toFrame, scenesInRange, canvas, ctx);
    const m = mixAudio('out/seg/preview.wav', startFrame, toFrame, scenesInRange);
    mux('out/seg/preview.video.mp4', 'out/seg/preview.wav', 'out/preview.mp4', m.segSec);
    if (!flag('--keep-temp')) {
      rmSync('out/seg/preview.video.mp4', {force: true});
      rmSync('out/seg/preview.wav', {force: true});
    }
    console.log('✓ out/preview.mp4');
    return;
  }

  let todo: SegT[] = [];
  if (argv.includes('--all')) todo = tl.segments;
  else if (argv.includes('--shard')) {
    const [k, n] = val('--shard', '0/1').split('/').map(Number);
    todo = tl.segments.filter((s) => s.index % n === k);
  } else {
    const idx = Number(val('--segment', '0'));
    const seg = tl.segments.find((s) => s.index === idx);
    if (!seg) throw new Error(`không có đoạn #${idx} (tổng ${tl.segments.length})`);
    todo = [seg];
  }
  const t0 = Date.now();
  for (const seg of todo) await renderOne(seg, canvas, ctx);
  console.log(`xong ${todo.length} đoạn trong ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

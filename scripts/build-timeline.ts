/**
 * TIMELINE BUILDER — biến narration + thời lượng audio thật thành lịch thời gian cho toàn video.
 *
 * Đầu vào : out/narration.json, out/tts/durations.json, src/content/index.ts
 * Đầu ra  : out/timeline.json
 *   - scenes[]: mỗi cảnh gồm startFrame/endFrame/seconds, mốc askAt/answerAt/stepAt (giây nội cảnh),
 *               các clip audio (đường dẫn + độ trễ bắt đầu trong cảnh), ước lượng có audio hay không.
 *   - segments[]: chia video thành các đoạn ~3–4 phút (render song song trên CI).
 *   - totals: tổng frame, tổng giây, cờ hasAudio.
 *
 * Bố cục thời gian trong 1 cảnh (khi có audio thật):
 *   0.6s chờ vào cảnh
 *   [ask clips]   → trong lúc này options đang hiện (optionShowAt = askStart + 0.8)
 *   +0.5s nghỉ
 *   answerAt = hết ask + 0.5s   → banner đáp án bật
 *   [answer clips] → stepAt[i] chia đều để lời giải hiện dần theo audio
 *   +1.4s đuôi cảnh
 * Khi KHÔNG có audio (ước lượng): dùng estSeconds từ narration, giữ nhịp tương tự.
 *
 * Dùng: npx tsx scripts/build-timeline.ts [--segment-seconds 210]
 */
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {ALL_SCENES} from '../src/content/index.js';
import type {Scene} from '../src/engine/types.js';
import {FPS} from '../src/design/tokens.js';

interface NarSeg {
  text: string;
  role: 'ask' | 'answer';
  lang: 'vi' | 'en';
  estSeconds: number;
}
interface Narration {
  id: string;
  subject: string;
  segments: NarSeg[];
  estSeconds: number;
}

export interface AudioClip {
  file: string;
  start: number; // giây, tính từ đầu cảnh
  duration: number;
  role: string;
}

export interface SceneTimingOut {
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
  /** thời điểm mốc hiện tiêu đề/đọc câu */
  clips: AudioClip[];
  hasAudio: boolean;
}

export interface SegmentOut {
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

const args = process.argv.slice(2);
function argVal(name: string, def: number): number {
  const i = args.indexOf(name);
  if (i >= 0 && args[i + 1]) return Number(args[i + 1]);
  return def;
}
const SEGMENT_SECONDS = argVal('--segment-seconds', 200);
const LEAD = 0.7;
const MID_GAP = 0.5;
const TAIL = 1.5;
const MIN_SCENE = 12;
const TTS_DIR = 'out/tts';

const narrs: Narration[] = JSON.parse(readFileSync('out/narration.json', 'utf8'));
const byId = new Map(narrs.map((n) => [n.id, n]));
let durations: Record<string, number> = {};
if (existsSync(`${TTS_DIR}/durations.json`)) {
  durations = JSON.parse(readFileSync(`${TTS_DIR}/durations.json`, 'utf8'));
}
const forceNoAudio = args.includes('--no-audio');

function audioFor(sceneId: string, segIdx: number): {file: string; duration: number} | null {
  if (forceNoAudio) return null;
  const key = `${sceneId}-${segIdx}`;
  const file = `${TTS_DIR}/${key}.mp3`;
  const d = durations[key];
  if (d && d > 0.2 && existsSync(file)) return {file, duration: d};
  return null;
}

function buildScene(s: Scene, nar: Narration | undefined, index: number): Omit<SceneTimingOut, 'startFrame' | 'endFrame'> & {seconds: number} {
  const segs = nar?.segments ?? [];
  const clips: AudioClip[] = [];
  let hasAudio = false;
  // Chia segment theo role; scene lý thuyết chỉ có role 'ask'.
  const askIdxs = segs.map((sg, i) => (sg.role === 'ask' ? i : -1)).filter((i) => i >= 0);
  const ansIdxs = segs.map((sg, i) => (sg.role === 'answer' ? i : -1)).filter((i) => i >= 0);

  const place = (idxs: number[], startAt: number, role: string): {end: number; usedAudio: boolean} => {
    let cur = startAt;
    let used = false;
    for (const i of idxs) {
      const sg = segs[i];
      const a = audioFor(s.id, i);
      if (a) {
        clips.push({file: a.file, start: Math.round(cur * 100) / 100, duration: a.duration, role});
        cur += a.duration + 0.25;
        used = true;
      } else {
        // không có audio: vẫn giữ chỗ theo ước lượng để nhịp không vỡ
        cur += sg.estSeconds + 0.25;
      }
    }
    return {end: cur, usedAudio: used};
  };

  const askStart = LEAD;
  const hasAsk = askIdxs.length > 0;
  const hasAns = ansIdxs.length > 0;
  let cursor = askStart;
  let askEnd = askStart + (hasAsk ? 0 : 2.2); // cảnh lý thuyết không có ask → vẫn cần thời gian hiện
  if (hasAsk) {
    const r = place(askIdxs, askStart, 'ask');
    askEnd = r.end;
    hasAudio = hasAudio || r.usedAudio;
  }
  let answerAt = hasAsk ? askEnd + MID_GAP : askStart + 0.4;
  cursor = answerAt;
  let ansEnd = answerAt;
  if (hasAns) {
    const r = place(ansIdxs, answerAt, 'answer');
    ansEnd = r.end;
    hasAudio = hasAudio || r.usedAudio;
  } else {
    ansEnd = answerAt + 0.6;
  }
  let seconds = ansEnd + TAIL;
  if (seconds < MIN_SCENE) seconds = MIN_SCENE;
  // làm tròn lên khung hình
  seconds = Math.ceil(seconds * FPS) / FPS;

  // mốc hiện các bước giải
  // - cảnh có phần "answer": chia đều trong lúc đọc lời giải [answerAt+0.45, ansEnd]
  // - cảnh lý thuyết (chỉ có "ask"): chia đều suốt phần đọc kiến thức để mỗi giây đều có gì mới
  const nSteps = Math.max(1, s.steps.length);
  const stepAt: number[] = [];
  if (hasAns) {
    const sStart = answerAt + 0.45;
    const sSpan = Math.max(0.9, ansEnd - sStart);
    for (let i = 0; i < s.steps.length; i++) stepAt.push(Math.round((sStart + (sSpan * i) / nSteps) * 100) / 100);
  } else {
    const sStart = askStart + 1.2;
    const sSpan = Math.max(1.5, askEnd - sStart - 0.8);
    for (let i = 0; i < s.steps.length; i++) stepAt.push(Math.round((sStart + (sSpan * i) / nSteps) * 100) / 100);
  }
  // lý thuyết: banner "GHI NHỚ" bật gần cuối cảnh
  if (!hasAns && s.kind === 'theory') {
    answerAt = Math.max(askStart + 1.5, askEnd - 0.6);
  }
  // hiện options: ngay khi bắt đầu đọc câu hỏi (chậm hơn typewriter đề bài một chút)
  const optionShowAt = Math.round((hasAsk ? askStart + 0.9 : askStart + 0.6) * 100) / 100;

  return {id: s.id, index, subject: s.subject, kind: s.kind, seconds, askStart, answerAt: Math.round(answerAt * 100) / 100, stepAt, optionShowAt, clips, hasAudio};
}

interface Block {
  subject: string;
  title: string;
  scenes: SceneTimingOut[];
  from: number;
  to: number;
}

function pad(n: number, w = 2): string {
  return String(n).padStart(w, '0');
}

const SUBJECT_TITLE: Record<string, string> = {
  tongquan: 'Tổng quan & phương pháp',
  toan: 'Toán 10',
  vatli: 'Vật lí 10',
  nguvan: 'Ngữ văn 10',
  tienganh: 'Tiếng Anh 10',
};

// 1) dựng timing từng cảnh
const raw = ALL_SCENES.map((s, i) => buildScene(s, byId.get(s.id), i));
let frameCursor = 0;
const scenesOut: SceneTimingOut[] = [];
let clipCount = 0;
let audioSeconds = 0;
for (const r of raw) {
  const frames = Math.round(r.seconds * FPS);
  const st: SceneTimingOut = {...r, startFrame: frameCursor, endFrame: frameCursor + frames};
  scenesOut.push(st);
  frameCursor += frames;
  clipCount += st.clips.length;
  audioSeconds += st.clips.reduce((a, c) => a + c.duration, 0);
}

// 2) gom thành đoạn theo môn + độ dài mục tiêu (không cắt giữa môn nếu môn ngắn hơn 2×target)
const blocks: Block[] = [];
let cur: {subject: string; scenes: SceneTimingOut[]} | null = null;
for (const st of scenesOut) {
  const sceneSec = (st.endFrame - st.startFrame) / FPS;
  const curSec = cur ? cur.scenes.reduce((a, x) => a + (x.endFrame - x.startFrame), 0) / FPS : 0;
  const over = cur ? curSec >= SEGMENT_SECONDS && curSec + sceneSec > SEGMENT_SECONDS * 1.12 : false;
  const wouldOverflow = cur ? curSec + sceneSec > SEGMENT_SECONDS * 1.28 && curSec >= SEGMENT_SECONDS * 0.55 : false;
  if (!cur || cur.subject !== st.subject || over || wouldOverflow) {
    if (cur) blocks.push({subject: cur.subject, title: SUBJECT_TITLE[cur.subject] ?? cur.subject, scenes: cur.scenes, from: cur.scenes[0].index, to: cur.scenes[cur.scenes.length - 1].index});
    cur = {subject: st.subject, scenes: [st]};
  } else {
    cur.scenes.push(st);
  }
}
if (cur) blocks.push({subject: cur.subject, title: SUBJECT_TITLE[cur.subject] ?? cur.subject, scenes: cur.scenes, from: cur.scenes[0].index, to: cur.scenes[cur.scenes.length - 1].index});

const segments: SegmentOut[] = blocks.map((b, i) => {
  const startFrame = b.scenes[0].startFrame;
  const endFrame = b.scenes[b.scenes.length - 1].endFrame;
  const subjectOrder = Object.keys(SUBJECT_TITLE);
  const subIdx = subjectOrder.indexOf(b.subject) + 1;
  return {
    name: `seg-${pad(i + 1)}-${b.subject}`,
    index: i,
    subject: b.subject,
    title: `${b.title} (phần ${b.scenes[0].index + 1}–${b.scenes[b.scenes.length - 1].index + 1})`,
    fromScene: b.from,
    toScene: b.to,
    startFrame,
    frames: endFrame - startFrame,
    seconds: Math.round((endFrame - startFrame) / FPS),
    hasAudio: b.scenes.some((x) => x.hasAudio),
  };
});

const totalFrames = frameCursor;
const totalSeconds = totalFrames / FPS;
const timeline = {
  fps: FPS,
  totalFrames,
  totalSeconds,
  hasAudio: scenesOut.some((s) => s.hasAudio),
  clipCount,
  audioSeconds: Math.round(audioSeconds),
  scenes: scenesOut,
  segments,
};
mkdirSync('out', {recursive: true});
writeFileSync('out/timeline.json', JSON.stringify(timeline, null, 1));

console.log(`timeline: ${scenesOut.length} cảnh, ${segments.length} đoạn, tổng ${(totalSeconds / 60).toFixed(1)} phút (${Math.floor(totalSeconds / 3600)}h${Math.floor((totalSeconds % 3600) / 60)}m)`);
console.log(`  audio thật: ${clipCount} clip / ${Math.round(audioSeconds / 60)} phút — hasAudio=${timeline.hasAudio}`);
for (const sg of segments) console.log(`  ${sg.name.padEnd(18)} ${String(sg.seconds).padStart(4)}s  cảnh ${sg.fromScene + 1}–${sg.toScene + 1}  ${sg.title}`);

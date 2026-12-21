/**
 * NHẠC NỀN — tổng hợp bằng code (không dùng file ngoài, bản quyền sạch 100%).
 * Phong cách: synthwave/synth-pop 100 BPM, vòng hợp âm Am–F–C–G (4 hợp âm × 2 ô nhịp = 8 ô),
 * gồm: kick, snare, hi-hat, bass 8th-note, pad mềm, arp 16th-note có delay nhẹ.
 * Vòng 8 ô = 19.2 giây → ghi đủ 4 vòng (76.8s) để nghe tự nhiên khi lặp (loop -stream_loop -1).
 * Xuất: out/music/bgm.wav (48 kHz, 16-bit, stereo).
 *
 * Dùng: npx tsx scripts/build-music.ts
 */
import {mkdirSync, writeFileSync} from 'node:fs';

const SR = 48000;
const BPM = 100;
const BEAT = 60 / BPM; // 0.6s
const BAR = BEAT * 4; // 2.4s
const PROGRESSION = [
  {root: 45, chord: [57, 60, 64, 69]}, // Am: A2 | A3 C4 E4 A4
  {root: 41, chord: [53, 57, 60, 65]}, // F:  F2 | F3 A3 C4 F4
  {root: 48, chord: [60, 64, 67, 72]}, // C:  C3 | C4 E4 G4 C5
  {root: 43, chord: [55, 59, 62, 67]}, // G:  G2 | G3 B3 D4 G4
];
const ROUNDS = 4;
const BARS = PROGRESSION.length * 2 * ROUNDS; // 8 ô mỗi vòng × 4 vòng
const TOTAL = BARS * BAR;

const L = new Float32Array(Math.ceil(TOTAL * SR));
const R = new Float32Array(Math.ceil(TOTAL * SR));

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

function addSample(i: number, v: number, pan = 0) {
  if (i < 0 || i >= L.length) return;
  const l = Math.cos(((pan + 1) * Math.PI) / 4);
  const r = Math.sin(((pan + 1) * Math.PI) / 4);
  L[i] += v * l;
  R[i] += v * r;
}

// ---------- nhạc cụ ----------
function kick(t0: number, gain = 0.9) {
  const n = Math.floor(0.28 * SR);
  const s0 = Math.floor(t0 * SR);
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const f = 45 + 95 * Math.exp(-t * 28);
    const env = Math.exp(-t * 13);
    addSample(s0 + k, Math.sin(2 * Math.PI * f * t) * env * gain, 0);
  }
}

function snare(t0: number, gain = 0.34) {
  const n = Math.floor(0.16 * SR);
  const s0 = Math.floor(t0 * SR);
  let prev = 0;
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const env = Math.exp(-t * 26);
    const noise = Math.random() * 2 - 1;
    const hp = noise - prev; // lọc thô bậc 1 → sáng
    prev = noise;
    const body = Math.sin(2 * Math.PI * 190 * t) * 0.45;
    addSample(s0 + k, (hp * 0.7 + body) * env * gain, 0.08);
  }
}

function hat(t0: number, gain = 0.10, open = false) {
  const len = open ? 0.16 : 0.045;
  const n = Math.floor(len * SR);
  const s0 = Math.floor(t0 * SR);
  let prev = 0;
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const env = Math.exp(-t * (open ? 18 : 85));
    const noise = Math.random() * 2 - 1;
    const hp = noise - prev;
    prev = noise;
    addSample(s0 + k, hp * env * gain, -0.25);
  }
}

function bass(t0: number, note: number, dur: number, gain = 0.30) {
  const n = Math.floor(dur * SR);
  const s0 = Math.floor(t0 * SR);
  const f = midi(note);
  let lp = 0;
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 1.8) * Math.min(1, (dur - t) / 0.05);
    // saw gần đúng (3 hoạ tiết) + lọc thấp
    const saw = Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(2 * Math.PI * 2 * f * t) + 0.25 * Math.sin(2 * Math.PI * 3 * f * t);
    lp += 0.22 * (saw - lp);
    addSample(s0 + k, lp * env * gain, 0);
  }
}

function pad(t0: number, notes: number[], dur: number, gain = 0.11) {
  const n = Math.floor(dur * SR);
  const s0 = Math.floor(t0 * SR);
  for (const note of notes) {
    const f = midi(note);
    for (let d = 0; d < 2; d++) {
      const fd = f * (1 + (d === 0 ? -0.004 : 0.004));
      let lp = 0;
      for (let k = 0; k < n; k++) {
        const t = k / SR;
        const atk = Math.min(1, t / 0.35);
        const rel = Math.min(1, (dur - t) / 0.45);
        const env = atk * rel;
        const sh = Math.sin(2 * Math.PI * fd * t) + 0.33 * Math.sin(2 * Math.PI * 2 * fd * t) + 0.15 * Math.sin(2 * Math.PI * 3 * fd * t);
        lp += 0.06 * (sh - lp);
        addSample(s0 + k, lp * env * gain, d === 0 ? -0.55 : 0.55);
      }
    }
  }
}

function pluck(t0: number, note: number, dur = 0.22, gain = 0.13, pan = 0) {
  const n = Math.floor(dur * SR);
  const s0 = Math.floor(t0 * SR);
  const f = midi(note);
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 16);
    const v = (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(2 * Math.PI * 2 * f * t)) * env;
    addSample(s0 + k, v * gain, pan);
  }
}

// ---------- dựng bản nhạc ----------
const ARP_PATTERN = [0, 1, 2, 3, 2, 1, 2, 3, 0, 1, 2, 3, 1, 2, 3, 2];

for (let bar = 0; bar < BARS; bar++) {
  const tBar = bar * BAR;
  const step = bar % (PROGRESSION.length * 2); // 0..7
  const chord = PROGRESSION[Math.floor(step / 2) % PROGRESSION.length];
  const round = Math.floor(bar / (PROGRESSION.length * 2));

  // trống
  for (let b = 0; b < 4; b++) {
    const tb = tBar + b * BEAT;
    if (b % 2 === 0) kick(tb, 0.88);
    if (b === 1 || b === 3) snare(tb, 0.3);
    hat(tb + BEAT / 2, 0.09);
    hat(tb, 0.05);
    if (b === 3) hat(tb + BEAT * 0.75, 0.07, true);
  }
  // bass: nốt đơn xen quãng tám (8th)
  for (let e = 0; e < 8; e++) {
    const te = tBar + e * (BEAT / 2);
    const note = chord.root + (e % 4 === 3 ? 12 : 0);
    bass(te, note, BEAT / 2 * 0.92, 0.27);
  }
  // pad: hợp âm mỗi 2 ô (giữ 2 ô)
  if (step % 2 === 0) {
    pad(tBar, chord.chord, BAR * 2 - 0.08, 0.10);
  }
  // arp bắt đầu từ vòng 2 để bản nhạc có cao trào
  if (round >= 1) {
    for (let s = 0; s < 16; s++) {
      const ts = tBar + s * (BEAT / 4);
      const note = chord.chord[ARP_PATTERN[s] % chord.chord.length] + 12;
      const pan = s % 2 === 0 ? -0.4 : 0.4;
      pluck(ts, note, 0.22, round >= 2 ? 0.115 : 0.085, pan);
      // delay nhẹ (1/16 nốt)
      pluck(ts + BEAT / 4, note, 0.2, round >= 2 ? 0.04 : 0.03, -pan);
    }
  }
}

// ---------- master: chuẩn hoá mềm + fade nhẹ cuối file ----------
let peak = 0;
for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = peak > 0 ? 0.82 / peak : 1;
const fadeN = Math.floor(0.05 * SR);
for (let i = 0; i < L.length; i++) {
  L[i] *= norm;
  R[i] *= norm;
  const fromEnd = L.length - 1 - i;
  if (fromEnd < fadeN) {
    const g = fromEnd / fadeN;
    L[i] *= g;
    R[i] *= g;
  }
}

// ---------- ghi WAV 16-bit stereo ----------
function writeWav(path: string, left: Float32Array, right: Float32Array, sr: number) {
  const n = left.length;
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

mkdirSync('out/music', {recursive: true});
writeWav('out/music/bgm.wav', L, R, SR);
console.log(`nhạc nền: out/music/bgm.wav — ${TOTAL.toFixed(1)}s, ${BARS} ô nhịp, ${BPM} BPM, peak chuẩn hoá ${norm.toFixed(2)}`);

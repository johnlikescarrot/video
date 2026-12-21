/**
 * Sinh nhạc nền gốc (royalty-free) dạng WAV loop bằng tổng hợp số thuần:
 * progression C–G–Am–F, pad + arpeggio + bass, đúng tinh thần "nhạc nền
 * học tập" của các kênh giáo dục lớn — không dùng bản quyền của bất kỳ ai.
 * Chạy: npm run music   (ghi public/music.wav, mặc định dài 120 giây, lặp khi mix)
 */
import {mkdirSync, writeFileSync} from 'node:fs';

const SR = 48000;
const DUR = Number(process.env.MUSIC_SECONDS || 120);
const N = Math.floor(SR * DUR);
const left = new Float32Array(N);
const right = new Float32Array(N);

const BPM = 112;
const beat = 60 / BPM;
const CHORDS = [
  {root: 130.81, notes: [261.63, 329.63, 392.0]}, // C
  {root: 98.0, notes: [196.0, 246.94, 293.66]}, // G
  {root: 110.0, notes: [220.0, 261.63, 329.63]}, // Am
  {root: 87.31, notes: [174.61, 220.0, 261.63]}, // F
];
const barDur = beat * 4;

const addTone = (freq, t0, dur, vol, panL, panR, type = 'sine') => {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const t = i / SR;
    const env = Math.min(1, t / 0.03) * Math.exp(-t * (type === 'arp' ? 2.2 : 0.7));
    let s = Math.sin(2 * Math.PI * freq * t);
    if (type === 'pad') s += 0.4 * Math.sin(2 * Math.PI * freq * 2 * t) + 0.15 * Math.sin(2 * Math.PI * freq * 3 * t);
    left[idx] += vol * env * s * panL;
    right[idx] += vol * env * s * panR;
  }
};

const totalBars = Math.ceil(DUR / barDur) + 1;
for (let bar = 0; bar < totalBars; bar++) {
  const ch = CHORDS[bar % CHORDS.length];
  const t0 = bar * barDur;
  // Pad: hợp âm giữ nền cả bar
  ch.notes.forEach((f, k) => addTone(f, t0, barDur, 0.055, k === 1 ? 1 : 0.8, k === 1 ? 0.8 : 1, 'pad'));
  // Bass: nốt gốc các nhịp phách
  for (let b = 0; b < 4; b++) addTone(ch.root, t0 + b * beat, beat * 0.9, 0.11, 0.7, 0.7, 'sine');
  // Arpeggio 8 nốt/bar, lên xuống
  const arpNotes = [...ch.notes, ch.notes[2] * 2, ch.notes[1] * 2, ch.notes[2] * 2, ch.notes[0] * 2];
  arpNotes.forEach((f, k) => {
    const pan = k % 2 === 0 ? [1, 0.55] : [0.55, 1];
    addTone(f, t0 + k * (barDur / 8), barDur / 8, 0.05, pan[0], pan[1], 'arp');
  });
}

// Fade in/out 1 giây ở hai đầu để loop không bị "khực"
for (let i = 0; i < SR; i++) {
  const gIn = i / SR;
  const gOut = (N - i) / SR;
  const g = Math.min(1, gIn, gOut);
  left[i] *= g;
  right[i] *= g;
}

mkdirSync('public', {recursive: true});
const bytesPerSample = 2;
const dataSize = N * 2 * bytesPerSample;
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // stereo
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataSize, 40);
for (let i = 0; i < N; i++) {
  const l = Math.max(-1, Math.min(1, left[i])) * 32767;
  const r = Math.max(-1, Math.min(1, right[i])) * 32767;
  buf.writeInt16LE(Math.round(l), 44 + i * 4);
  buf.writeInt16LE(Math.round(r), 44 + i * 4 + 2);
}
writeFileSync('public/music.wav', buf);
console.log(`Đã ghi public/music.wav (${DUR}s, ${(buf.length / 1024 / 1024).toFixed(1)} MB)`);

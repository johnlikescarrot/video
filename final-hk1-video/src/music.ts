// Sinh nhac nen goc (khong ban quyen) bang thuat toan: pad am Am-F-C-G,
// giai dieu pentatonic thinh nhat theo hat giong co dinh, trong am mem.
// Xuat file WAV 16-bit mono de ffmpeg lap lai duoi toan bo video.
import * as fs from 'fs';

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export function writeMusicWav(path: string, seconds = 48, sampleRate = 22050): void {
  const n = Math.floor(seconds * sampleRate);
  const buf = new Float32Array(n);
  const rnd = mulberry(20261221);
  const chords = [
    [45, 52, 57, 60], // Am: A2 E3 A3 C4
    [41, 48, 53, 57], // F
    [48, 52, 55, 59], // C (G2...)
    [43, 50, 55, 59], // G
  ];
  const chordDur = seconds / 4;
  // Pad: cac sine co hai hoa am, bien do cham theo hinh sin (khong nghe thay diem noi)
  for (let ci = 0; ci < 4; ci++) {
    const start = Math.floor(ci * chordDur * sampleRate);
    const len = Math.floor(chordDur * sampleRate);
    for (const m of chords[ci]) {
      const f = midi(m);
      for (let i = 0; i < len; i++) {
        const t = i / sampleRate;
        const env = Math.sin((i / len) * Math.PI) ** 0.8;
        const v = (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(4 * Math.PI * f * t) + 0.12 * Math.sin(6 * Math.PI * f * t)) * 0.055 * env;
        buf[start + i] += v;
      }
    }
    // Bass tron nhe
    const bf = midi(chords[ci][0] - 12);
    for (let i = 0; i < len; i++) {
      const t = i / sampleRate;
      const env = Math.sin((i / len) * Math.PI);
      buf[start + i] += Math.sin(2 * Math.PI * bf * t) * 0.05 * env;
    }
  }
  // Giai dieu pentatonic A minor (A C D E G) o queng cao, thinh nhat
  const scale = [69, 72, 74, 76, 79, 81];
  let cursor = 0.12;
  while (cursor < seconds - 0.6) {
    cursor += 0.9 + rnd() * 1.6;
    if (cursor >= seconds - 0.6) break;
    const m = scale[Math.floor(rnd() * scale.length)];
    const f = midi(m);
    const dur = 0.55 + rnd() * 0.5;
    const start = Math.floor(cursor * sampleRate);
    const len = Math.floor(dur * sampleRate);
    for (let i = 0; i < len && start + i < n; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 4.5);
      buf[start + i] += (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(4 * Math.PI * f * t)) * 0.07 * env;
    }
  }
  // Trong mem: kick sine tut tan so moi nua nhip (100 BPM -> moi 0.3s mot nhip dem), hat nhe
  const beat = 60 / 100 / 2;
  for (let b = 0; b * beat < seconds; b++) {
    const start = Math.floor(b * beat * sampleRate);
    const len = Math.floor(0.12 * sampleRate);
    for (let i = 0; i < len && start + i < n; i++) {
      const t = i / sampleRate;
      const f = 120 * Math.exp(-t * 18) + 45;
      buf[start + i] += Math.sin(2 * Math.PI * f * t) * 0.10 * Math.exp(-t * 22);
    }
    // Hi-hat noise rat nhe (nhieu gia), loc thoi gian don gian
    const hstart = start + Math.floor(beat * 0.5 * sampleRate);
    const hlen = Math.floor(0.05 * sampleRate);
    let hp = 0;
    for (let i = 0; i < hlen && hstart + i < n; i++) {
      const w = rnd() * 2 - 1;
      hp = 0.7 * hp + 0.3 * w;
      buf[hstart + i] += (w - hp) * 0.012 * Math.exp(-i / (0.03 * sampleRate));
    }
  }
  // Chuan hoa + viet WAV
  let peak = 0;
  for (const v of buf) peak = Math.max(peak, Math.abs(v));
  const gain = peak > 0 ? 0.82 / peak : 1;
  const data = Buffer.alloc(44 + n * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + n * 2, 4); data.write('WAVE', 8);
  data.write('fmt ', 12); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20);
  data.writeUInt16LE(1, 22); data.writeUInt32LE(sampleRate, 24);
  data.writeUInt32LE(sampleRate * 2, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, buf[i] * gain));
    data.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path, data);
}

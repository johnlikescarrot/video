/**
 * SFX — tổng hợp hiệu ứng âm thanh bằng code (bản quyền sạch).
 * Xuất ra out/sfx/: ding.wav (đáp án đúng), whoosh.wav (chuyển cảnh), tick.wav (gõ chữ), pop.wav (thẻ bật).
 * Mỗi file ~0.3–0.9s, 48 kHz mono 16-bit.
 *
 * Dùng: npx tsx scripts/build-sfx.ts
 */
import {mkdirSync, writeFileSync} from 'node:fs';

const SR = 48000;

function writeWav(path: string, data: Float32Array) {
  const n = data.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, data[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  writeFileSync(path, buf);
}

function normalize(d: Float32Array, peak = 0.85): Float32Array {
  let p = 0;
  for (const v of d) p = Math.max(p, Math.abs(v));
  const k = p > 0 ? peak / p : 1;
  for (let i = 0; i < d.length; i++) d[i] *= k;
  return d;
}

/** ding: 2 nốt chuông C6→E6 (đáp án đúng) */
function ding(): Float32Array {
  const dur = 0.75;
  const d = new Float32Array(Math.floor(dur * SR));
  const notes: [number, number][] = [
    [1046.5, 0],
    [1318.5, 0.09],
  ];
  for (const [f, t0] of notes) {
    const s0 = Math.floor(t0 * SR);
    for (let k = s0; k < d.length; k++) {
      const t = (k - s0) / SR;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 6.5);
      const v = Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * 2 * f * t) * Math.exp(-t * 14) + 0.2 * Math.sin(2 * Math.PI * 3 * f * t) * Math.exp(-t * 22);
      d[k] += v * env * 0.55;
    }
  }
  return normalize(d, 0.8);
}

/** whoosh: nhiễu lọc quét tần số cho chuyển cảnh */
function whoosh(): Float32Array {
  const dur = 0.55;
  const d = new Float32Array(Math.floor(dur * SR));
  let lp = 0;
  let hpPrev = 0;
  for (let k = 0; k < d.length; k++) {
    const t = k / SR;
    const x = t / dur;
    const env = Math.sin(Math.PI * x) ** 2;
    const noise = Math.random() * 2 - 1;
    const cut = 0.02 + 0.35 * Math.sin(Math.PI * x); // lọc thấp mở dần rồi khép
    lp += cut * (noise - lp);
    const hp = lp - hpPrev * 0.6;
    hpPrev = lp;
    d[k] = hp * env * 0.9;
  }
  return normalize(d, 0.55);
}

/** tick: tiếng gõ nhỏ khi chữ hiện (typewriter) */
function tick(): Float32Array {
  const dur = 0.05;
  const d = new Float32Array(Math.floor(dur * SR));
  for (let k = 0; k < d.length; k++) {
    const t = k / SR;
    d[k] = Math.sin(2 * Math.PI * 1800 * t) * Math.exp(-t * 140) * 0.6;
  }
  return normalize(d, 0.45);
}

/** pop: thẻ lựa chọn bật lên */
function pop(): Float32Array {
  const dur = 0.2;
  const d = new Float32Array(Math.floor(dur * SR));
  for (let k = 0; k < d.length; k++) {
    const t = k / SR;
    const f = 520 + 700 * t;
    d[k] = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 28) * 0.7;
  }
  return normalize(d, 0.5);
}

mkdirSync('out/sfx', {recursive: true});
writeWav('out/sfx/ding.wav', ding());
writeWav('out/sfx/whoosh.wav', whoosh());
writeWav('out/sfx/tick.wav', tick());
writeWav('out/sfx/pop.wav', pop());
console.log('SFX: out/sfx/{ding,whoosh,tick,pop}.wav');

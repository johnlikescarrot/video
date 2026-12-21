import * as fs from 'fs';
import * as path from 'path';

/**
 * Trình sinh NHẠC NỀN chế tác riêng (royalty-free, sinh hoàn toàn bằng mã).
 * Phong cách: lo-fi / uplifting study - 96 BPM (đồng bộ với equalizer trên video).
 * Loop 16 bars = 40 giây, lặp vô hạn bằng ffmpeg -stream_loop.
 */

const SR = 44100;
const BPM = 96;
const BEAT = 60 / BPM; // 0.625 s
const BAR = BEAT * 4; // 2.5 s
const BARS = 16;
const LOOP_SECONDS = BAR * BARS; // 40 s

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

// progression 16 bars: C - G/B - Am - F  x2, F - G - Am - G, F - G - C - C
const CHORDS: number[][] = [
  [60, 64, 67], [59, 62, 67], [57, 60, 64], [53, 57, 60],
  [60, 64, 67], [59, 62, 67], [57, 60, 64], [53, 57, 60],
  [53, 57, 60], [55, 59, 62], [57, 60, 64], [55, 59, 62],
  [53, 57, 60], [55, 59, 62], [60, 64, 67], [60, 64, 67],
];
const BASS_ROOT = [48, 47, 45, 41, 48, 47, 45, 41, 41, 43, 45, 43, 41, 43, 48, 48];

// melody (pentatonic C) theo nửa bar: [beat, midi, duration(beats)]
const MELODY: [number, number, number][] = [
  // bars 5-8 (idx 4..7)
  [0, 76, 1], [1, 74, 0.5], [1.5, 72, 0.5], [2, 69, 1.5],
  [4, 72, 1], [5, 74, 0.5], [5.5, 76, 0.5], [6, 79, 1.5],
  [8, 77, 1], [9, 76, 0.5], [9.5, 74, 0.5], [10, 72, 1.5],
  [12, 74, 1], [13, 72, 1], [14, 69, 1.5],
  // bars 9-12 (idx 8..11) - biến tấu cao hơn
  [16, 79, 1], [17, 77, 0.5], [17.5, 76, 0.5], [18, 74, 1.5],
  [20, 76, 1], [21, 77, 0.5], [21.5, 79, 0.5], [22, 81, 1.5],
  [24, 79, 1], [25, 77, 0.5], [25.5, 74, 0.5], [26, 72, 1.5],
  [28, 74, 1], [29, 76, 1], [30, 72, 1.5],
  // bars 13-16 (idx 12..15) - trở về
  [32, 72, 1], [33, 74, 0.5], [33.5, 76, 0.5], [34, 79, 1.5],
  [36, 77, 1], [37, 76, 0.5], [37.5, 74, 0.5], [38, 72, 1.5],
  [40, 74, 1], [41, 72, 0.5], [41.5, 69, 0.5], [42, 67, 1.5],
  [44, 72, 2], [46, 60, 2],
];

interface Buffers {
  L: Float64Array;
  R: Float64Array;
}

function write(buf: Float64Array, i: number, v: number) {
  const n = buf.length;
  const idx = ((i % n) + n) % n; // wrap-around để loop liền mạch
  buf[idx] += v;
}

function render(): Buffers {
  const N = Math.round(LOOP_SECONDS * SR);
  const L = new Float64Array(N);
  const R = new Float64Array(N);

  // ---- PAD (ruyện) ----
  for (let bar = 0; bar < BARS; bar++) {
    const t0 = bar * BAR;
    const chord = CHORDS[bar];
    for (const m of chord) {
      const f = midi(m);
      const start = Math.floor(t0 * SR);
      const len = Math.floor((BAR + 0.5) * SR);
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        // envelope: attack 0.4s, release 0.5s cuối bar
        const atk = Math.min(1, t / 0.4);
        const rel = t > BAR - 0.5 ? Math.max(0, (BAR - t) / 0.5 + 0.4) : 1;
        const env = atk * Math.min(1, rel);
        if (env <= 0) continue;
        const det = 1 + 0.0025 * Math.sin(bar + m);
        const v =
          env *
          0.055 *
          (Math.sin(2 * Math.PI * f * t) +
            0.4 * Math.sin(2 * Math.PI * f * 2 * t) +
            0.5 * Math.sin(2 * Math.PI * f * det * t));
        write(L, start + i, v);
        write(R, start + i, v * 0.96 + 0.04 * Math.sin(2 * Math.PI * f * 1.003 * t) * env * 0.055);
      }
    }
  }

  // ---- BASS ----
  for (let bar = 0; bar < BARS; bar++) {
    for (const beat of [0, 2]) {
      const f = midi(BASS_ROOT[bar]);
      const start = Math.floor((bar * BAR + beat * BEAT) * SR);
      const len = Math.floor(BEAT * 1.8 * SR);
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const env = Math.exp(-t * 3.2) * Math.min(1, t / 0.006);
        const v =
          env *
          0.34 *
          (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(2 * Math.PI * f * 2 * t));
        write(L, start + i, v);
        write(R, start + i, v);
      }
    }
  }

  // ---- ARP (plucks) ----
  for (let bar = 0; bar < BARS; bar++) {
    const chord = CHORDS[bar];
    for (let e = 0; e < 8; e++) {
      const deg = [0, 1, 2, 1, 0, 2, 1, 2][e];
      const oct = e % 4 === 3 ? 12 : 0;
      const f = midi(chord[deg] + 12 + oct);
      const start = Math.floor((bar * BAR + e * (BEAT / 2)) * SR);
      const len = Math.floor(0.5 * SR);
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const env = Math.exp(-t * 7) * Math.min(1, t / 0.004);
        const v = env * 0.10 * (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * 3 * t));
        const panL = e % 2 === 0 ? 1.0 : 0.7;
        const panR = e % 2 === 0 ? 0.7 : 1.0;
        write(L, start + i, v * panL);
        write(R, start + i, v * panR);
      }
    }
  }

  // ---- KICK ----
  for (let bar = 0; bar < BARS; bar++) {
    for (const beat of [0, 2]) {
      const start = Math.floor((bar * BAR + beat * BEAT) * SR);
      const len = Math.floor(0.14 * SR);
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const f = 140 * Math.exp(-t * 28) + 48;
        const env = Math.exp(-t * 16);
        const v = env * 0.5 * Math.sin(2 * Math.PI * f * t);
        write(L, start + i, v);
        write(R, start + i, v);
      }
    }
  }

  // ---- SNARE (nhẹ) ----
  let noiseState = 12345;
  const rnd = () => {
    noiseState = (noiseState * 1103515245 + 12345) & 0x7fffffff;
    return noiseState / 0x3fffffff - 1;
  };
  for (let bar = 0; bar < BARS; bar++) {
    for (const beat of [1, 3]) {
      const start = Math.floor((bar * BAR + beat * BEAT) * SR);
      const len = Math.floor(0.12 * SR);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const n = rnd();
        const hp = n - prev * 0.6; // highpass thô
        prev = n;
        const env = Math.exp(-t * 26);
        const v = env * 0.14 * hp + env * 0.08 * Math.sin(2 * Math.PI * 190 * t);
        write(L, start + i, v * 1.0);
        write(R, start + i, v * 0.94);
      }
    }
  }

  // ---- HI-HAT (8th offbeat) ----
  for (let bar = 0; bar < BARS; bar++) {
    for (let e = 0; e < 8; e++) {
      if (e % 2 === 0) continue; // chỉ "and"
      const start = Math.floor((bar * BAR + e * (BEAT / 2)) * SR);
      const len = Math.floor(0.06 * SR);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const n = rnd();
        const hp = n - prev;
        prev = n;
        const env = Math.exp(-i / SR * 90);
        const v = env * 0.075 * hp;
        write(L, start + i, v * 0.85);
        write(R, start + i, v * 1.0);
      }
    }
  }

  // ---- MELODY ----
  for (const [beat, m, dur] of MELODY) {
    const f = midi(m);
    const start = Math.floor(beat * BEAT * SR);
    const len = Math.floor(dur * BEAT * SR + 0.25 * SR);
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.02) * Math.exp(-t * 2.4);
      const vib = 1 + 0.004 * Math.sin(2 * Math.PI * 5.2 * t);
      const v =
        env *
        0.14 *
        (Math.sin(2 * Math.PI * f * vib * t) +
          0.35 * Math.sin(2 * Math.PI * f * 2 * t) +
          0.12 * Math.sin(2 * Math.PI * f * 3 * t));
      write(L, start + i, v);
      write(R, start + i, v * 0.97);
    }
  }

  // ---- master: soft clip + normalize ----
  let peak = 0;
  for (let i = 0; i < N; i++) {
    L[i] = Math.tanh(L[i] * 1.15);
    R[i] = Math.tanh(R[i] * 1.15);
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  const g = peak > 0 ? 0.89 / peak : 1;
  for (let i = 0; i < N; i++) {
    L[i] *= g;
    R[i] *= g;
  }
  return { L, R };
}

function wavBuffer(b: Buffers): Buffer {
  const N = b.L.length;
  const dataBytes = N * 2 * 2; // stereo 16-bit
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2 * 2, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);
  let o = 44;
  for (let i = 0; i < N; i++) {
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(b.L[i] * 32767))), o);
    o += 2;
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(b.R[i] * 32767))), o);
    o += 2;
  }
  return buf;
}

/** Sinh file nhạc nền (nếu chưa có) - trả về đường dẫn */
export function ensureMusic(outDir: string): string {
  const file = path.join(outDir, 'music-loop.wav');
  if (fs.existsSync(file) && fs.statSync(file).size > 100000) return file;
  fs.mkdirSync(outDir, { recursive: true });
  const t0 = Date.now();
  const buf = wavBuffer(render());
  fs.writeFileSync(file, buf);
  console.log(`[music] đã sinh ${file} (${(buf.length / 1e6).toFixed(1)} MB, ${LOOP_SECONDS}s loop) trong ${Date.now() - t0}ms`);
  return file;
}

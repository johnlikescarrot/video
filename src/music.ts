// Tạo nhạc nền MP3/WAV procedural: pad ấm + bass + arp + chuông melody + kick/shaker,
// hợp âm C – G – Am – F @ 92BPM, có reverb nhẹ, loop liền mạch (crossfade).
import fs from 'node:fs';

const SR = 44100;
const BPM = 92;
const SPB = 60 / BPM; // giây/nhịp
const BAR = SPB * 4; // giây/ô
const BARS = 32; //8 vòng × 4 hợp âm ≈ 83.5s

// Hợp âm: [tên nốt theo semitone từ C4]
type Chord = { root: number; triad: number[]; bass: number };
const C = 60; // C4
const CHORDS: Chord[] = [
  { root: 0, triad: [0, 4, 7, 11], bass: -24 },   // Cmaj7
  { root: 7, triad: [0, 4, 7, 11], bass: -24 },   // G (G B D F#→ use maj: 7,11,14,17 => 0,4,7,11 rel)
  { root: 9, triad: [0, 3, 7, 10], bass: -24 },   // Am7
  { root: 5, triad: [0, 4, 7, 11], bass: -24 },   // Fmaj7
];

const nfreq = (semi: number) => 440 * Math.pow(2, (semi - 69) / 12); // midi→hz (semi = midi)

function adsr(t: number, dur: number, a: number, r: number): number {
  if (t < 0) return 0;
  if (t < a) return t / a;
  if (t > dur - r) return Math.max(0, (dur - t) / r);
  return 1;
}
const env = (t: number, dur: number, a: number, r: number) =>
  t < 0 || t > dur ? 0 : adsr(t, dur, a, r);

type Stereo = { l: Float32Array; r: Float32Array };

export function generateMusic(seconds: number, outPath: string): void {
  if (fs.existsSync(outPath)) return;
  const totalBars = Math.ceil(seconds / BAR) + 1;
  const N = Math.ceil(totalBars * BAR * SR) + SR; // dư1s cho tail
  const dry: Stereo = { l: new Float32Array(N), r: new Float32Array(N) };
  const { l: L, r: R } = dry;

  const add = (i: number, v: number, pan = 0) => {
    if (i < 0 || i >= N) return;
    L[i] += v * (1 - Math.max(0, pan));
    R[i] += v * (1 + Math.min(0, pan));
  };

  // ── Pad (organ ấm) + Bass + Arp + Melody + Drums ──
  for (let bar = 0; bar < totalBars; bar++) {
    const ch = CHORDS[bar % CHORDS.length];
    const t0 = bar * BAR;
    const i0 = Math.floor(t0 * SR);

    // PAD:4 giọng, envelope ô tròn
    for (let v = 0; v < 4; v++) {
      const semi = C + ch.root + ch.triad[v] + (v === 3 ? 0 : 0);
      const f = nfreq(semi);
      const det = 1 + (v % 2 === 0 ? 0.0012 : -0.0012);
      const len = Math.floor(BAR * SR);
      for (let i = 0; i < len; i++) {
        const tt = i / SR;
        const e = env(tt, BAR, 0.45, 0.5);
        if (e <= 0) continue;
        const ph = 2 * Math.PI * f * det * tt;
        const s =
          Math.sin(ph) * 0.55 +
          Math.sin(2 * ph) * 0.18 +
          Math.sin(3 * ph) * 0.07;
        const pan = (v - 1.5) * 0.35;
        add(i0 + i, s * e * 0.05, pan);
      }
    }

    // BASS: nốt gốc xuống2 quãng tám, nhịp1 & 3
    for (const beat of [0, 2]) {
      const f = nfreq(C + ch.root + ch.bass);
      const len = Math.floor(SPB * 1.6 * SR);
      const bi = i0 + Math.floor(beat * SPB * SR);
      for (let i = 0; i < len; i++) {
        const tt = i / SR;
        const e = Math.exp(-tt * 3.2) * (tt < 0.005 ? tt / 0.005 : 1);
        const ph = 2 * Math.PI * f * tt;
        add(bi + i, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * e * 0.16, 0);
      }
    }

    // ARP: 8 phách lên–xuống
    const arpNotes = [0, 1, 2, 3, 2, 1, 0, 2];
    for (let e8 = 0; e8 < 8; e8++) {
      const semi = C + ch.root + ch.triad[arpNotes[e8]] + 12;
      const f = nfreq(semi);
      const len = Math.floor(0.32 * SR);
      const ai = i0 + Math.floor(e8 * (BAR / 8) * SR);
      const pan = e8 % 2 === 0 ? -0.45 : 0.45;
      for (let i = 0; i < len; i++) {
        const tt = i / SR;
        const e = Math.exp(-tt * 9);
        const ph = 2 * Math.PI * f * tt;
        const s = Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.12 * Math.sin(3 * ph);
        add(ai + i, s * e * 0.055, pan);
      }
    }

    // MELODY chuông: mỗi2 ô một cụm nốt (pentatonic C)
    if (bar % 2 === 0) {
      const mel: [number, number][] = [
        [0.0, 76], [1.0, 79], [2.0, 81], [3.0, 79],
      ];
      const shift = [0, 2, -2, 0][Math.floor(bar / 2) % 4];
      for (const [bt, midi] of mel) {
        const f = nfreq(midi + shift);
        const len = Math.floor(1.1 * SR);
        const mi = i0 + Math.floor(bt * SPB * SR);
        for (let i = 0; i < len; i++) {
          const tt = i / SR;
          const e = Math.exp(-tt * 3.4);
          const ph = 2 * Math.PI * f * tt;
          const s = Math.sin(ph) * 0.7 + Math.sin(2 * ph) * 0.25 * Math.exp(-tt * 6);
          add(mi + i, s * e * 0.05, 0.15);
        }
      }
    }

    // DRUM: kick (1,3) + shaker (8 phách)
    for (const beat of [0, 2]) {
      const len = Math.floor(0.18 * SR);
      const ki = i0 + Math.floor(beat * SPB * SR);
      for (let i = 0; i < len; i++) {
        const tt = i / SR;
        const f = 90 - 45 * Math.min(1, tt / 0.09);
        const e = Math.exp(-tt * 22);
        add(ki + i, Math.sin(2 * Math.PI * f * tt) * e * 0.5, 0);
      }
    }
    let ns = 12345;
    const noise = () => ((ns = (ns * 1664525 + 1013904223) >>> 0) / 2147483648 - 1);
    for (let e8 = 0; e8 < 8; e8++) {
      const len = Math.floor(0.05 * SR);
      const si = i0 + Math.floor(e8 * (BAR / 8) * SR);
      const accent = e8 % 2 === 0 ? 0.05 : 0.032;
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const tt = i / SR;
        const nz = noise();
        const hp = nz - prev; prev = nz; // highpass thô
        const e = Math.exp(-tt * 60);
        add(si + i, hp * e * accent, e8 % 2 === 0 ? 0.3 : -0.3);
      }
    }
  }

  // ── Reverb nhẹ (3 comb + 1 allpass) ──
  const wet = reverb(dry, [0.0297, 0.0371, 0.0411], 0.62, 0.005, 0.5);
  const mixL = new Float32Array(N);
  const mixR = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    mixL[i] = dry.l[i] + wet.l[i] * 0.24;
    mixR[i] = dry.r[i] + wet.r[i] * 0.24;
  }

  // ── Master: soft clip + normalize ──
  let peak = 1e-6;
  for (let i = 0; i < N; i++) {
    mixL[i] = Math.tanh(mixL[i] * 1.35);
    mixR[i] = Math.tanh(mixR[i] * 1.35);
    peak = Math.max(peak, Math.abs(mixL[i]), Math.abs(mixR[i]));
  }
  const norm = 0.86 / peak;

  // ── Crossfade loop: nối đuôi vào đầu để loop không bị clicks ──
  const loopN = Math.floor(totalBars * BAR * SR);
  const XF = Math.floor(0.6 * SR);
  const outL = new Float32Array(loopN);
  const outR = new Float32Array(loopN);
  for (let i = 0; i < loopN; i++) {
    outL[i] = mixL[i] * norm;
    outR[i] = mixR[i] * norm;
  }
  for (let i = 0; i < XF; i++) {
    const w = i / XF; // 0→1
    outL[i] = outL[i] * w + mixL[loopN + i] * norm * (1 - w);
    outR[i] = outR[i] * w + mixR[loopN + i] * norm * (1 - w);
  }

  writeWav(outPath, outL, outR, loopN);
}

function reverb(x: Stereo, combs: number[], fb: number, apDelay: number, apFb: number): Stereo {
  const N = x.l.length;
  const out: Stereo = { l: new Float32Array(N), r: new Float32Array(N) };
  for (let c = 0; c < combs.length; c++) {
    const d = Math.floor(combs[c] * SR);
    const bufL = new Float32Array(d);
    const bufR = new Float32Array(d);
    let p = 0;
    for (let i = 0; i < N; i++) {
      const yl = bufL[p], yr = bufR[p];
      const inl = x.l[i] + yl * fb;
      const inr = x.r[i] + yr * fb;
      bufL[p] = inl; bufR[p] = inr;
      out.l[i] += yl / combs.length;
      out.r[i] += yr / combs.length;
      p = (p + 1) % d;
    }
  }
  const ad = Math.floor(apDelay * SR);
  const bufL = new Float32Array(ad), bufR = new Float32Array(ad);
  let p = 0;
  for (let i = 0; i < N; i++) {
    const yl = bufL[p], yr = bufR[p];
    const inl = -out.l[i] + yl;
    const inr = -out.r[i] + yr;
    bufL[p] = out.l[i] + yl * apFb;
    bufR[p] = out.r[i] + yr * apFb;
    out.l[i] = yl * (1 - apFb) + inl * apFb + yl * 0; // allpass chuẩn hoá
    out.r[i] = yr * (1 - apFb) + inr * apFb;
    p = (p + 1) % ad;
  }
  return out;
}

function writeWav(path: string, l: Float32Array, r: Float32Array, n: number) {
  const dataBytes = n * 2 * 2;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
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
  buf.writeUInt32LE(dataBytes, 40);
  let o = 44;
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(l[i] * 32767))), o);
    o += 2;
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(r[i] * 32767))), o);
    o += 2;
  }
  fs.writeFileSync(path, buf);
}

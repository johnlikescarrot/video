import fs from 'node:fs';
import path from 'node:path';
import type { SubjectCourse } from '../types.js';

const SR = 48000;

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const CHORD_PROGRESSIONS: Record<SubjectCourse['musicProfile']['style'], number[][]> = {
  // Warm neo-classical editorial: Fmaj7 -> Dm9 -> Bbmaj7 -> Csus4/C
  'editorial-piano': [
    [0, 4, 7, 11],
    [-3, 0, 4, 7, 14],
    [5, 9, 12, 16],
    [7, 12, 14, 19],
    [0, 4, 7, 11],
    [-8, -5, -1, 4],
    [-3, 0, 4, 7],
    [-5, -1, 2, 7],
  ],
  // 3B1B inspired contemplative Dorian/Lydian: Am9 -> Fmaj7 -> Cmaj9 -> G6
  'math-ambient': [
    [0, 3, 7, 10, 14],
    [-4, 0, 4, 7, 11],
    [3, 7, 10, 14],
    [-2, 2, 5, 9],
    [0, 3, 7, 14],
    [5, 8, 12, 15],
    [3, 7, 12, 14],
    [-2, 2, 7, 10],
  ],
  // Kurzgesagt cosmic pulse: Em -> Cmaj7 -> G -> Dadd9
  'physics-pulse': [
    [0, 3, 7, 12],
    [-4, 0, 4, 11],
    [3, 7, 10, 14],
    [-2, 2, 5, 9],
    [0, 3, 7, 10],
    [-4, 0, 4, 7],
    [5, 9, 12, 16],
    [-2, 2, 7, 9],
  ],
  // Lo-fi study jazz-hop: maj9 / m9 / m7 / dom13
  'english-lofi': [
    [0, 4, 7, 11, 14],
    [-3, 0, 4, 7, 10],
    [2, 5, 9, 12, 16],
    [-5, -1, 2, 5, 9],
    [0, 4, 7, 11, 14],
    [4, 7, 11, 14],
    [5, 9, 12, 16],
    [7, 10, 14, 17],
  ],
};

function writeWavStereo(filePath: string, left: Float32Array, right: Float32Array, sampleRate = SR): void {
  const n = left.length;
  const dataBytes = n * 4; // 16-bit stereo = 4 bytes/frame
  const buf = Buffer.allocUnsafe(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);

  let off = 44;
  for (let i = 0; i < n; i++) {
    const lv = Math.max(-0.98, Math.min(0.98, left[i]));
    const rv = Math.max(-0.98, Math.min(0.98, right[i]));
    buf.writeInt16LE(Math.round(lv * 32767), off);
    buf.writeInt16LE(Math.round(rv * 32767), off + 2);
    off += 4;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

/**
 * Generates an evolving 64-second stereo music bed unique to each subject & variation index.
 * Pure TypeScript synthesis (no copyrighted samples, 100% original).
 */
export function generateMusicBedWav(
  course: SubjectCourse,
  outPath: string,
  variation = 0,
  bars = 16,
): { durationSec: number; filePath: string } {
  const { bpm, rootMidi, style } = course.musicProfile;
  const beatsPerBar = 4;
  const secPerBeat = 60 / bpm;
  const secPerBar = secPerBeat * beatsPerBar;
  const totalSec = bars * secPerBar;
  const nSamples = Math.floor(totalSec * SR);

  const left = new Float32Array(nSamples);
  const right = new Float32Array(nSamples);

  const prog = CHORD_PROGRESSIONS[style];
  const transpose = variation % 3 === 1 ? 2 : variation % 3 === 2 ? -2 : 0;

  // 1. Warm stereo pad + bass + rhythmic arpeggio per bar
  for (let bar = 0; bar < bars; bar++) {
    const chord = prog[(bar + variation * 2) % prog.length];
    const barStartSec = bar * secPerBar;
    const barStart = Math.floor(barStartSec * SR);
    const barLen = Math.floor(secPerBar * SR);
    const end = Math.min(nSamples, barStart + barLen);

    // Pad frequencies
    const freqs = chord.map((st) => midiToFreq(rootMidi + transpose + st));
    const bassFreq = midiToFreq(rootMidi + transpose + chord[0] - 12);

    // Synth pad envelope (gentle swell & release for seamless looping)
    const padGain = style === 'physics-pulse' ? 0.085 : 0.075;
    for (let i = barStart; i < end; i++) {
      const localT = (i - barStart) / SR;
      const u = localT / secPerBar;
      const env = Math.sin(Math.PI * Math.min(1, u * 0.96 + 0.02)) * (0.78 + 0.22 * Math.sin(localT * 1.4));
      let pl = 0;
      let pr = 0;
      for (let c = 0; c < freqs.length; c++) {
        const f = freqs[c];
        const detune = 1 + (c % 2 === 0 ? 0.0028 : -0.0028);
        const s1 = Math.sin(2 * Math.PI * f * (i / SR));
        const s2 = Math.sin(2 * Math.PI * f * detune * (i / SR)) * 0.65;
        const s3 = Math.sin(2 * Math.PI * f * 2 * (i / SR)) * 0.14;
        const pan = freqs.length > 1 ? c / (freqs.length - 1) : 0.5;
        const v = (s1 + s2 + s3) / freqs.length;
        pl += v * Math.cos(pan * Math.PI * 0.5);
        pr += v * Math.sin(pan * Math.PI * 0.5);
      }

      // Warm sub bass pulsing gently on beats
      const beatFrac = ((localT / secPerBeat) % 1);
      const bassEnv =
        style === 'physics-pulse'
          ? Math.exp(-beatFrac * 3.8) * 0.95
          : Math.min(1, localT * 8) * (1 - 0.35 * Math.pow(u, 2));
      const bass = Math.sin(2 * Math.PI * bassFreq * (i / SR)) * bassEnv * (style === 'physics-pulse' ? 0.17 : 0.13);

      left[i] += pl * env * padGain + bass * 0.85;
      right[i] += pr * env * padGain + bass * 0.85;
    }

    // 2. Melodic arp / felt piano / Rhodes notes
    const subDiv = style === 'physics-pulse' ? 8 : style === 'math-ambient' ? 4 : style === 'english-lofi' ? 4 : 4;
    for (let step = 0; step < subDiv; step++) {
      const noteIdx = (step + bar + variation) % chord.length;
      const octaveBoost = style === 'editorial-piano' ? 12 : style === 'physics-pulse' && step % 2 === 1 ? 12 : 0;
      const nf = midiToFreq(rootMidi + transpose + chord[noteIdx] + octaveBoost);
      const noteStart = barStart + Math.floor((step / subDiv) * secPerBar * SR);
      const noteDurSec = style === 'editorial-piano' ? 1.8 : style === 'physics-pulse' ? 0.42 : 1.05;
      const noteLen = Math.min(nSamples - noteStart, Math.floor(noteDurSec * SR));
      const pan = step % 2 === 0 ? 0.34 : 0.66;
      const gain =
        style === 'editorial-piano'
          ? 0.095
          : style === 'math-ambient'
            ? 0.08
            : style === 'physics-pulse'
              ? 0.07
              : 0.085;

      for (let k = 0; k < noteLen; k++) {
        const t = k / SR;
        const atk = Math.min(1, t / 0.014);
        const dec = Math.exp(-t * (style === 'physics-pulse' ? 7.5 : style === 'editorial-piano' ? 2.4 : 3.2));
        const body =
          Math.sin(2 * Math.PI * nf * t) +
          Math.sin(2 * Math.PI * nf * 2 * t) * (style === 'english-lofi' ? 0.25 : 0.16) * Math.exp(-t * 5) +
          Math.sin(2 * Math.PI * nf * 3 * t) * 0.06 * Math.exp(-t * 9);
        const sample = body * atk * dec * gain;
        left[noteStart + k] += sample * Math.cos(pan * Math.PI * 0.5);
        right[noteStart + k] += sample * Math.sin(pan * Math.PI * 0.5);
      }
    }

    // 3. Soft tasteful percussion (kick + brushed shaker)
    if (style !== 'editorial-piano') {
      for (let beat = 0; beat < beatsPerBar; beat++) {
        const bStart = barStart + Math.floor(beat * secPerBeat * SR);
        // Soft kick on beats 0 and 2
        if (beat === 0 || (style === 'physics-pulse' && beat === 2) || (style === 'english-lofi' && beat === 2)) {
          const kLen = Math.min(nSamples - bStart, Math.floor(0.18 * SR));
          for (let k = 0; k < kLen; k++) {
            const t = k / SR;
            const freq = 48 + 90 * Math.exp(-t * 36);
            const env = Math.exp(-t * 16) * (style === 'physics-pulse' ? 0.18 : 0.12);
            const s = Math.sin(2 * Math.PI * freq * t) * env;
            left[bStart + k] += s;
            right[bStart + k] += s;
          }
        }
        // Subtle crisp shaker / hi-hat on off-beats
        if (style === 'english-lofi' || style === 'physics-pulse') {
          const hStart = bStart + Math.floor(secPerBeat * 0.5 * SR);
          const hLen = Math.min(nSamples - hStart, Math.floor(0.055 * SR));
          let seed = bar * 997 + beat * 31 + 17;
          for (let k = 0; k < hLen; k++) {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            const white = (seed / 0xffffffff) * 2 - 1;
            const env = Math.exp(-(k / SR) * 65) * 0.038;
            const s = white * env;
            left[hStart + k] += s * 0.85;
            right[hStart + k] += s * 1.1;
          }
        }
      }
    }
  }

  // 4. Gentle stereo ping-pong delay (lush YouTube studio polish!)
  const delayL = Math.floor(secPerBeat * 0.75 * SR);
  const delayR = Math.floor(secPerBeat * 0.5 * SR);
  for (let i = Math.max(delayL, delayR); i < nSamples; i++) {
    const prevL = right[i - delayL] * 0.22;
    const prevR = left[i - delayR] * 0.22;
    left[i] += prevL;
    right[i] += prevR;
  }

  // 5. Gentle peak normalize to -6 dBFS so narration always sits cleanly on top
  let peak = 0.001;
  for (let i = 0; i < nSamples; i++) {
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  }
  const target = 0.48;
  const norm = target / peak;
  // Crossfade loop ends (0.2s) for seamless FFmpeg aloop
  const fade = Math.min(Math.floor(0.2 * SR), Math.floor(nSamples / 10));
  for (let i = 0; i < nSamples; i++) {
    let f = 1;
    if (i < fade) f = i / fade;
    else if (i > nSamples - fade) f = (nSamples - i) / fade;
    left[i] *= norm * f;
    right[i] *= norm * f;
  }

  writeWavStereo(outPath, left, right, SR);
  return { durationSec: totalSec, filePath: outPath };
}

/**
 * Generates crisp subtle chime SFX (chapter transition / correct-answer reveal).
 */
export function generateRevealChimeWav(outPath: string): string {
  const dur = 0.65;
  const n = Math.floor(dur * SR);
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, idx) => {
    const start = Math.floor(idx * 0.065 * SR);
    for (let i = start; i < n; i++) {
      const t = (i - start) / SR;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 6.5) * 0.14;
      const s = Math.sin(2 * Math.PI * f * t) * env;
      left[i] += s * (idx % 2 === 0 ? 0.9 : 0.65);
      right[i] += s * (idx % 2 === 0 ? 0.65 : 0.9);
    }
  });
  writeWavStereo(outPath, left, right, SR);
  return outPath;
}

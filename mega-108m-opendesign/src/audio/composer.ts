import fs from 'node:fs';
import path from 'node:path';
import type { Scene, ShardSpec, SubjectId } from '../types.js';

const SAMPLE_RATE = 48000;

interface MusicProfile {
  bpm: number;
  rootMidi: number;
  chords: number[][]; // semitone intervals from root
  arpOrder: number[];
  melodyScale: number[];
  kickGain: number;
  hatGain: number;
  snareGain: number;
  padCutoff: number;
  pluckBright: number;
  style: 'orchestral' | 'neoclassical' | 'math' | 'synthwave' | 'lofi' | 'finale';
}

const PROFILES: Record<SubjectId, MusicProfile> = {
  intro: {
    bpm: 110,
    rootMidi: 50, // D3
    chords: [
      [0, 4, 7, 11, 14],   // Dmaj9
      [-3, 0, 4, 7, 10],   // Bm7
      [-7, -3, 0, 4, 7],   // Gmaj7
      [-5, -1, 2, 7, 11],  // Asus/A9
    ],
    arpOrder: [0, 1, 2, 4, 3, 2, 1, 4],
    melodyScale: [0, 2, 4, 7, 9, 11, 14, 16],
    kickGain: 0.24,
    hatGain: 0.055,
    snareGain: 0.08,
    padCutoff: 0.14,
    pluckBright: 0.65,
    style: 'orchestral',
  },
  van: {
    bpm: 84,
    rootMidi: 55, // G3
    chords: [
      [0, 4, 7, 11, 14],   // Gmaj9
      [-5, -1, 2, 6, 9],   // Em9 -> D/E? Actually -3 is Em
      [-7, -3, 0, 4, 7],   // Cmaj7
      [-5, 0, 2, 7, 10],   // D9sus4
    ],
    arpOrder: [0, 2, 1, 3, 2, 4, 3, 1],
    melodyScale: [0, 2, 4, 7, 9, 11, 12, 14],
    kickGain: 0.07,
    hatGain: 0.02,
    snareGain: 0.0,
    padCutoff: 0.08,
    pluckBright: 0.35,
    style: 'neoclassical',
  },
  toan: {
    bpm: 104,
    rootMidi: 48, // C3
    chords: [
      [0, 4, 7, 11, 14],   // Cmaj9
      [-3, 0, 4, 7, 11],   // Am9
      [-7, -3, 0, 4, 9],   // Fmaj9
      [-5, -1, 2, 7, 12],  // G6
    ],
    arpOrder: [0, 2, 4, 1, 3, 2, 4, 0],
    melodyScale: [0, 2, 4, 7, 9, 11, 12, 14, 16],
    kickGain: 0.16,
    hatGain: 0.045,
    snareGain: 0.045,
    padCutoff: 0.12,
    pluckBright: 0.72,
    style: 'math',
  },
  ly: {
    bpm: 116,
    rootMidi: 53, // F3
    chords: [
      [-3, 0, 4, 7, 10],   // Dm7
      [-7, -3, 0, 4, 7],   // Bbmaj7
      [0, 4, 7, 11, 14],   // Fmaj9
      [-5, 0, 2, 7, 10],   // C9sus
    ],
    arpOrder: [0, 1, 2, 3, 4, 3, 2, 1],
    melodyScale: [0, 2, 5, 7, 9, 10, 12, 14],
    kickGain: 0.25,
    hatGain: 0.06,
    snareGain: 0.09,
    padCutoff: 0.16,
    pluckBright: 0.85,
    style: 'synthwave',
  },
  anh: {
    bpm: 98,
    rootMidi: 46, // Bb2
    chords: [
      [0, 4, 7, 11, 14],   // Bbmaj9
      [-3, 0, 4, 7, 10],   // Gm7
      [-5, -1, 2, 5, 9],   // Ebmaj7-ish feel
      [2, 5, 9, 12, 16],   // F9
    ],
    arpOrder: [0, 2, 3, 1, 4, 2, 3, 1],
    melodyScale: [0, 2, 4, 7, 9, 12, 14, 16],
    kickGain: 0.19,
    hatGain: 0.055,
    snareGain: 0.075,
    padCutoff: 0.11,
    pluckBright: 0.55,
    style: 'lofi',
  },
  finale: {
    bpm: 124,
    rootMidi: 50, // D3
    chords: [
      [0, 4, 7, 11, 14],   // Dmaj9
      [-7, -3, 0, 4, 7],   // Gmaj7
      [-3, 0, 4, 7, 10],   // Bm7
      [-5, -1, 2, 7, 11],  // Aadd9
    ],
    arpOrder: [0, 2, 4, 3, 4, 2, 1, 4],
    melodyScale: [0, 2, 4, 7, 9, 11, 14, 16],
    kickGain: 0.28,
    hatGain: 0.065,
    snareGain: 0.1,
    padCutoff: 0.18,
    pluckBright: 0.9,
    style: 'finale',
  },
};

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Fast deterministic PRNG for crisp percussive noise & organic velocity
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface AudioSummary {
  wavPath: string;
  durationSec: number;
  energyPerFrame: Float32Array;
}

export function synthesizeShardAudio(
  shard: ShardSpec,
  outWavPath: string,
  fps = 24
): AudioSummary {
  const durationSec = shard.scenes.reduce((acc, s) => acc + s.durationSec, 0);
  const totalSamples = Math.ceil(durationSec * SAMPLE_RATE);
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);
  const prof = PROFILES[shard.subject];
  const rand = mulberry32(102026 + shard.index * 9973);

  const beatSec = 60 / prof.bpm;
  const barSec = beatSec * 4;

  // Build scene transition & reveal SFX timestamps
  const sceneStarts: number[] = [];
  const revealTimes: number[] = [];
  const tickTimes: number[] = [];
  let cursor = 0;
  for (const s of shard.scenes) {
    sceneStarts.push(cursor);
    if (s.kind === 'mcq' || s.kind === 'truefalse' || s.kind === 'shortanswer') {
      const think = Math.min(s.thinkSec ?? 4.5, Math.max(2, s.durationSec * 0.35));
      revealTimes.push(cursor + think);
      for (let t = Math.max(1, Math.floor(think - 3)); t < think; t += 1) {
        tickTimes.push(cursor + t);
      }
    }
    cursor += s.durationSec;
  }

  // 1) Warm Stereo Pad + Sub Bass (chord changes every bar)
  const totalBars = Math.ceil(durationSec / barSec);
  const twoPi = Math.PI * 2;
  let lpL = 0;
  let lpR = 0;
  for (let bar = 0; bar < totalBars; bar++) {
    const chordIdx = bar % prof.chords.length;
    const chord = prof.chords[chordIdx];
    const startS = Math.floor(bar * barSec * SAMPLE_RATE);
    const endS = Math.min(totalSamples, Math.floor((bar + 1) * barSec * SAMPLE_RATE));
    const lenS = endS - startS;
    if (lenS <= 0) continue;

    // Subtle octave & energy arc across shard
    const sectionFrac = bar / Math.max(1, totalBars);
    const intensity = 0.72 + 0.28 * Math.sin(sectionFrac * Math.PI * 2 - Math.PI / 2);
    const freqsL = chord.slice(0, 4).map((st, k) => midiToHz(prof.rootMidi + st + 12) * (1 + (k - 1.5) * 0.0028));
    const freqsR = chord.slice(0, 4).map((st, k) => midiToHz(prof.rootMidi + st + 12) * (1 - (k - 1.5) * 0.0028));
    const bassFreq = midiToHz(prof.rootMidi + chord[0] - 12);

    const phasesL = [0, 0.3, 1.1, 2.2];
    const phasesR = [0.2, 0.9, 1.6, 2.8];
    const incL = freqsL.map((f) => (twoPi * f) / SAMPLE_RATE);
    const incR = freqsR.map((f) => (twoPi * f) / SAMPLE_RATE);
    const bassInc = (twoPi * bassFreq) / SAMPLE_RATE;
    let bassPhase = 0;

    for (let i = 0; i < lenS; i++) {
      const tNorm = i / lenS;
      const env = Math.min(1, tNorm * 7) * Math.min(1, (1 - tNorm) * 6);
      const tSec = (startS + i) / SAMPLE_RATE;
      const beatPhase = (tSec % beatSec) / beatSec;
      const sidechain = prof.kickGain > 0.14 ? 0.58 + 0.42 * Math.min(1, beatPhase * 2.8) : 1.0;

      let pL = 0;
      let pR = 0;
      for (let v = 0; v < 4; v++) {
        phasesL[v] += incL[v];
        phasesR[v] += incR[v];
        // Warm blended sine + soft triangle-like 2nd/3rd harmonic
        pL += Math.sin(phasesL[v]) * 0.72 + Math.sin(phasesL[v] * 2) * 0.2 + Math.sin(phasesL[v] * 3) * 0.08;
        pR += Math.sin(phasesR[v]) * 0.72 + Math.sin(phasesR[v] * 2) * 0.2 + Math.sin(phasesR[v] * 3) * 0.08;
      }
      const cutoff = prof.padCutoff * (0.75 + 0.25 * Math.sin(tSec * 0.22));
      lpL += cutoff * (pL * 0.068 * env * sidechain * intensity - lpL);
      lpR += cutoff * (pR * 0.068 * env * sidechain * intensity - lpR);

      bassPhase += bassInc;
      const bassEnv = 0.55 + 0.45 * (1 - beatPhase);
      const sub = (Math.sin(bassPhase) * 0.8 + Math.sin(bassPhase * 2) * 0.16) * 0.14 * env * sidechain * bassEnv;

      const idx = startS + i;
      left[idx] += lpL + sub;
      right[idx] += lpR + sub;
    }
  }

  // 2) Crystalline Rhodes / Marimba Arpeggio (8th notes)
  const eighthSec = beatSec / 2;
  const totalEighths = Math.floor(durationSec / eighthSec);
  for (let e = 0; e < totalEighths; e++) {
    const t0 = e * eighthSec;
    const bar = Math.floor(t0 / barSec);
    // Gentle breathing rests every 8th bar for musical phrasing
    if (bar % 8 === 7 && e % 4 === 3) continue;
    const chord = prof.chords[bar % prof.chords.length];
    const orderIdx = prof.arpOrder[e % prof.arpOrder.length];
    const interval = chord[orderIdx % chord.length];
    const octaveShift = e % 16 >= 8 && prof.style !== 'neoclassical' ? 24 : 12;
    const freq = midiToHz(prof.rootMidi + interval + octaveShift);
    const startS = Math.floor(t0 * SAMPLE_RATE);
    const noteLen = Math.min(totalSamples - startS, Math.floor(eighthSec * 2.6 * SAMPLE_RATE));
    if (noteLen <= 0) continue;

    const vel = (e % 2 === 0 ? 1.0 : 0.68) * (0.82 + 0.18 * rand());
    const pan = 0.5 + 0.34 * Math.sin(e * 0.85);
    const gL = Math.cos((pan * Math.PI) / 2);
    const gR = Math.sin((pan * Math.PI) / 2);
    const inc = (twoPi * freq) / SAMPLE_RATE;
    const decayRate = prof.style === 'neoclassical' ? 4.2 : 6.2;
    let ph = 0;

    for (let i = 0; i < noteLen; i++) {
      const dt = i / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.006) * Math.exp(-dt * decayRate);
      ph += inc;
      const fm = Math.sin(ph * 2) * prof.pluckBright * 0.65 * Math.exp(-dt * 12);
      const sig = (Math.sin(ph + fm) * 0.78 + Math.sin(ph * 3) * 0.12 * prof.pluckBright * Math.exp(-dt * 14)) * env * 0.072 * vel;
      left[startS + i] += sig * gL;
      right[startS + i] += sig * gR;
    }
  }

  // 3) Lyrical Lead Motif (plays thoughtful 4-bar phrases)
  const phraseBeats = [0, 1.5, 3, 4, 5.5, 6, 7.5, 8, 10, 11, 12, 14];
  const totalPhrases = Math.floor(durationSec / (barSec * 4));
  for (let p = 0; p < totalPhrases; p++) {
    if (p % 3 === 2) continue; // breathing room
    const baseT = p * barSec * 4;
    for (let k = 0; k < phraseBeats.length; k++) {
      const t0 = baseT + phraseBeats[k] * beatSec;
      const deg = (p * 3 + k + (k % 3)) % prof.melodyScale.length;
      const midi = prof.rootMidi + 24 + prof.melodyScale[deg];
      const freq = midiToHz(midi);
      const startS = Math.floor(t0 * SAMPLE_RATE);
      const noteLen = Math.min(totalSamples - startS, Math.floor(beatSec * 1.45 * SAMPLE_RATE));
      if (noteLen <= 0) continue;
      const inc = (twoPi * freq) / SAMPLE_RATE;
      let ph = 0;
      const pan = 0.5 + 0.16 * Math.sin(k + p);
      for (let i = 0; i < noteLen; i++) {
        const dt = i / SAMPLE_RATE;
        const env = Math.min(1, dt / 0.025) * Math.exp(-dt * 2.5);
        ph += inc * (1 + 0.002 * Math.sin(dt * 30)); // soft vibrato
        const sig = (Math.sin(ph) * 0.8 + Math.sin(ph * 2) * 0.18) * env * 0.048;
        left[startS + i] += sig * (1 - pan * 0.4);
        right[startS + i] += sig * (0.6 + pan * 0.4);
      }
    }
  }

  // 4) Crisp Electronic / Lo-Fi Groove (kick, soft shaker hat, warm clap/snare)
  const totalBeats = Math.floor(durationSec / beatSec);
  for (let b = 0; b < totalBeats; b++) {
    const startS = Math.floor(b * beatSec * SAMPLE_RATE);
    // Kick on every beat (or 1 & 3 for slower neoclassical)
    if (prof.kickGain > 0 && (prof.style !== 'neoclassical' || b % 2 === 0)) {
      const kLen = Math.min(totalSamples - startS, Math.floor(0.16 * SAMPLE_RATE));
      let ph = 0;
      for (let i = 0; i < kLen; i++) {
        const dt = i / SAMPLE_RATE;
        const f = 48 + 115 * Math.exp(-dt * 32);
        ph += (twoPi * f) / SAMPLE_RATE;
        const sig = Math.sin(ph) * Math.exp(-dt * 18) * prof.kickGain;
        left[startS + i] += sig;
        right[startS + i] += sig;
      }
    }
    // Snare/clap on beats 2 & 4
    if (prof.snareGain > 0 && b % 2 === 1) {
      const sLen = Math.min(totalSamples - startS, Math.floor(0.11 * SAMPLE_RATE));
      for (let i = 0; i < sLen; i++) {
        const dt = i / SAMPLE_RATE;
        const env = Math.exp(-dt * 34);
        const body = Math.sin(twoPi * 195 * dt) * 0.25;
        const n = (rand() * 2 - 1) * 0.75;
        const sig = (body + n) * env * prof.snareGain;
        left[startS + i] += sig;
        right[startS + i] += sig;
      }
    }
    // Off-beat airy hi-hat
    if (prof.hatGain > 0) {
      for (const sub of [0.5]) {
        const hStart = startS + Math.floor(sub * beatSec * SAMPLE_RATE);
        const hLen = Math.min(totalSamples - hStart, Math.floor(0.045 * SAMPLE_RATE));
        let prev = 0;
        for (let i = 0; i < hLen; i++) {
          const dt = i / SAMPLE_RATE;
          const white = rand() * 2 - 1;
          const hp = white - prev * 0.85;
          prev = white;
          const sig = hp * Math.exp(-dt * 75) * prof.hatGain;
          left[hStart + i] += sig * 0.85;
          right[hStart + i] += sig;
        }
      }
    }
  }

  // 5) Frame-Synced Musical SFX
  // Scene transition soft whoosh
  for (const t of sceneStarts) {
    if (t < 0.1) continue;
    const startS = Math.floor(Math.max(0, t - 0.12) * SAMPLE_RATE);
    const len = Math.min(totalSamples - startS, Math.floor(0.32 * SAMPLE_RATE));
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const u = i / len;
      const env = Math.sin(u * Math.PI) * 0.055;
      lp += (0.04 + 0.16 * u) * ((rand() * 2 - 1) - lp);
      const sig = lp * env;
      left[startS + i] += sig * (1 - u * 0.35);
      right[startS + i] += sig * (0.65 + u * 0.35);
    }
  }
  // Countdown gentle wooden ticks
  for (const t of tickTimes) {
    const startS = Math.floor(t * SAMPLE_RATE);
    const len = Math.min(totalSamples - startS, Math.floor(0.05 * SAMPLE_RATE));
    for (let i = 0; i < len; i++) {
      const dt = i / SAMPLE_RATE;
      const sig = Math.sin(twoPi * 960 * dt) * Math.exp(-dt * 80) * 0.06;
      left[startS + i] += sig;
      right[startS + i] += sig;
    }
  }
  // Answer reveal crystal chime chord (root + 5th + 9th)
  for (const t of revealTimes) {
    const startS = Math.floor(t * SAMPLE_RATE);
    const len = Math.min(totalSamples - startS, Math.floor(0.65 * SAMPLE_RATE));
    const freqs = [midiToHz(prof.rootMidi + 24), midiToHz(prof.rootMidi + 31), midiToHz(prof.rootMidi + 36)];
    for (let i = 0; i < len; i++) {
      const dt = i / SAMPLE_RATE;
      const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 4.5);
      const sig = (Math.sin(twoPi * freqs[0] * dt) + Math.sin(twoPi * freqs[1] * dt) * 0.7 + Math.sin(twoPi * freqs[2] * dt) * 0.5) * env * 0.036;
      left[startS + i] += sig * 0.9;
      right[startS + i] += sig;
    }
  }

  // 6) Lush Stereo Ping-Pong Delay Reverb (fast, clean, warm space)
  const delayL = Math.floor(0.285 * SAMPLE_RATE);
  const delayR = Math.floor(0.395 * SAMPLE_RATE);
  for (let i = 0; i < totalSamples; i++) {
    const dL = i >= delayL ? right[i - delayL] * 0.24 : 0;
    const dR = i >= delayR ? left[i - delayR] * 0.22 : 0;
    left[i] += dL;
    right[i] += dR;
  }

  // 7) Master fade-in / fade-out + soft tanh limiter + write 16-bit PCM WAV
  const fadeSamples = Math.min(totalSamples, Math.floor(1.2 * SAMPLE_RATE));
  const totalFrames = Math.ceil(durationSec * fps);
  const samplesPerFrame = Math.floor(SAMPLE_RATE / fps);
  const energyPerFrame = new Float32Array(totalFrames);

  fs.mkdirSync(path.dirname(outWavPath), { recursive: true });
  const dataSize = totalSamples * 4; // 2 channels * 2 bytes
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    let fEnv = 1;
    if (i < fadeSamples) fEnv = i / fadeSamples;
    else if (i > totalSamples - fadeSamples) fEnv = (totalSamples - i) / fadeSamples;
    const sL = Math.tanh(left[i] * fEnv * 1.15) * 0.88;
    const sR = Math.tanh(right[i] * fEnv * 1.15) * 0.88;
    buf.writeInt16LE(Math.round(sL * 32767), offset);
    buf.writeInt16LE(Math.round(sR * 32767), offset + 2);
    offset += 4;

    const frameIdx = Math.min(totalFrames - 1, Math.floor(i / samplesPerFrame));
    energyPerFrame[frameIdx] += sL * sL + sR * sR;
  }

  // Normalize energy envelope to [0, 1] for audio-reactive equalizer bars!
  let maxE = 0.0001;
  for (let f = 0; f < totalFrames; f++) {
    energyPerFrame[f] = Math.sqrt(energyPerFrame[f] / (samplesPerFrame * 2));
    if (energyPerFrame[f] > maxE) maxE = energyPerFrame[f];
  }
  for (let f = 0; f < totalFrames; f++) {
    energyPerFrame[f] = Math.min(1, energyPerFrame[f] / maxE);
  }

  fs.writeFileSync(outWavPath, buf);
  return { wavPath: outWavPath, durationSec, energyPerFrame };
}

export function describeSceneAudio(scene: Scene): string {
  return scene.kind === 'mcq' || scene.kind === 'truefalse' || scene.kind === 'shortanswer'
    ? 'score + tick + chime'
    : 'score + whoosh';
}

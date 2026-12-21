/** Tạo nhạc nền cho video: lo-fi / chill giáo dục, sinh hoàn toàn bằng TypeScript.
 *  Kết xuất: PCM s16le 44.1kHz stereo → stream vào ffmpeg → dist/music.m4a
 *  Chạy: npx tsx src/music.ts [số giây] [đường_dẫn_ra]
 */
import { spawn } from 'child_process';
import { mkdirSync, existsSync } from 'fs';
import { dirname } from 'path';
import { MUSIC_M4A } from './config';

const SR = 44100;
const BPM = 90;
const BEAT = 60 / BPM; // 0.6667s
const BAR = 4 * BEAT;  // 2.6667s

/** Tiến trình hợp âm (thang C major), xoay vòng. */
const PROGRESSIONS: number[][][] = [
  chordSet([60, 55, 57, 53]), // C  G  Am F
  chordSet([57, 53, 60, 55]), // Am F  C  G
  chordSet([62, 55, 60, 53]), // Dm G  C  F
  chordSet([60, 53, 55, 57]), // C  F  G  Am
];

function chordSet(roots: number[]): number[][] {
  return roots.map((r) => {
    const pc = ((r % 12) + 12) % 12;
    const isMinor = [2, 4, 9, 11].includes(pc);
    return [r, r + (isMinor ? 3 : 4), r + 7];
  });
}

const PENTATONIC = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81];

class Rng {
  private s: number;
  constructor(seed: number) { this.s = seed >>> 0; }
  next(): number {
    this.s = (this.s * 1664525 + 1013904223) >>> 0;
    return this.s / 4294967296;
  }
}

function midiHz(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

/** Sinh PCM theo từng bar và gọi onChunk (streaming – không giữ toàn bộ trong RAM). */
export async function streamMusic(
  seconds: number,
  onChunk: (buf: Buffer) => void | Promise<void>,
): Promise<void> {
  const rng = new Rng(20261221);
  const totalSamples = Math.ceil(seconds * SR);
  const totalBars = Math.ceil(seconds / BAR) + 1;

  let padPhase = [0, 0, 0];
  let bassPhase = 0;
  let keyShift = 0;
  let idx = 0;

  for (let bar = 0; bar < totalBars && idx < totalSamples; bar++) {
    const prog = PROGRESSIONS[Math.floor(bar / 8) % PROGRESSIONS.length];
    if (bar % 64 === 0) keyShift = [0, 2, -2, 4][Math.floor(bar / 64) % 4];
    const chord = prog[bar % 4].map((m) => m + keyShift);
    const rootMidi = chord[0] - 24;

    const barSamples = Math.min(Math.round(BAR * SR), totalSamples - idx);
    const pcm = Buffer.alloc(barSamples * 4);

    // melody cho bar
    const density = bar < 8 ? 0 : (bar % 16 < 8 ? 1 : 0.6);
    const noteCount = density === 0 ? 0 : density === 1 ? 5 : 3;
    const notes: { pos: number; dur: number; midi: number }[] = [];
    for (let i = 0; i < noteCount; i++) {
      const pos = Math.floor((i + rng.next() * 0.5) * (barSamples / noteCount));
      const midi = PENTATONIC[Math.floor(rng.next() * PENTATONIC.length)] + keyShift + (rng.next() < 0.3 ? 12 : 0);
      notes.push({ pos, dur: Math.floor(BEAT * SR * (0.5 + rng.next())), midi });
    }

    for (let s = 0; s < barSamples; s++, idx++) {
      const tInBar = s / SR;
      let l = 0, r = 0;

      // ===== PAD =====
      const padEnv = Math.min(1, tInBar / 0.35) * Math.min(1, (BAR - tInBar) / 0.35);
      for (let v = 0; v < 3; v++) {
        const f = midiHz(chord[v]);
        padPhase[v] += (2 * Math.PI * f) / SR;
        if (padPhase[v] > 2 * Math.PI) padPhase[v] -= 2 * Math.PI;
        const ph = padPhase[v];
        const w = Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.12 * Math.sin(3 * ph);
        const amp = 0.055 * padEnv;
        l += w * amp * (v === 0 ? 1.0 : v === 1 ? 0.85 : 0.9);
        r += w * amp * (v === 0 ? 1.0 : v === 1 ? 0.9 : 0.85);
      }

      // ===== BASS =====
      const beatPos = (tInBar / BEAT) % 4;
      let bassEnv = 0;
      if (beatPos < 1.6) bassEnv = Math.exp(-beatPos * 2.2);
      else if (beatPos >= 2 && beatPos < 3.4) bassEnv = Math.exp(-(beatPos - 2) * 2.4);
      if (bassEnv > 0.002) {
        const bf = midiHz(rootMidi);
        bassPhase += (2 * Math.PI * bf) / SR;
        if (bassPhase > 2 * Math.PI) bassPhase -= 2 * Math.PI;
        const bw = Math.sin(bassPhase) + 0.3 * Math.sin(2 * bassPhase);
        const bamp = 0.16 * bassEnv;
        l += bw * bamp; r += bw * bamp;
      }

      // ===== KICK (beats 1 & 3, sau 8 bar đầu) =====
      if (bar >= 8) {
        for (const kb of [0, 2]) {
          const kt = tInBar - kb * BEAT;
          if (kt >= 0 && kt < 0.24) {
            const env = Math.exp(-kt * 18);
            const f = 45 + 90 * Math.exp(-kt * 26);
            const w = Math.sin(2 * Math.PI * f * kt) * env;
            l += w * 0.30; r += w * 0.30;
          }
        }
      }

      // ===== HAT (mỗi 8th, nhấn mạnh beat lẻ) =====
      if (bar >= 8) {
        const t8 = tInBar % (BEAT / 2);
        if (t8 < 0.05) {
          const idx8 = Math.floor(tInBar / (BEAT / 2)) % 2;
          const env = Math.exp(-t8 * (idx8 === 1 ? 70 : 95));
          const noise = rng.next() * 2 - 1;
          const amp = (idx8 === 1 ? 0.06 : 0.035) * env;
          l += noise * amp * 0.9; r += noise * amp;
        }
      }

      // ===== RIM (beats 2 & 4) =====
      if (bar >= 16) {
        for (const rb of [1, 3]) {
          const rt = tInBar - rb * BEAT;
          if (rt >= 0 && rt < 0.1) {
            const env = Math.exp(-rt * 55);
            const w = Math.sin(2 * Math.PI * 190 * rt) * 0.6 + (rng.next() * 2 - 1) * 0.4;
            const amp = 0.10 * env;
            l += w * amp; r += w * amp * 0.95;
          }
        }
      }

      // ===== MELODY (pluck) =====
      for (let ni = 0; ni < notes.length; ni++) {
        const note = notes[ni];
        const rel = s - note.pos;
        if (rel >= 0 && rel < note.dur) {
          const env = Math.exp(-(rel / SR) * 5.5) * Math.min(1, rel / 60);
          const f = midiHz(note.midi);
          const ph = (2 * Math.PI * f * rel) / SR;
          const w = Math.sin(ph) + 0.45 * Math.sin(2 * ph) + 0.18 * Math.sin(3 * ph);
          const amp = 0.12 * env;
          l += w * amp * (note.midi % 2 ? 0.9 : 1.0);
          r += w * amp * (note.midi % 2 ? 1.0 : 0.9);
        }
      }

      // ===== ARP nhẹ (nửa sau mỗi 16 bar) =====
      if (bar >= 32 && bar % 16 >= 8) {
        const arpIdx = Math.floor(tInBar / (BEAT / 2)) % 6;
        const arpNote = chord[arpIdx % 3] + 12 * Math.floor(arpIdx / 3);
        const arpT = tInBar % (BEAT / 2);
        const env = Math.exp(-arpT * 10);
        const f = midiHz(arpNote);
        const w = Math.sin(2 * Math.PI * f * arpT) + 0.3 * Math.sin(4 * Math.PI * f * arpT);
        const amp = 0.05 * env;
        l += w * amp * 0.8; r += w * amp;
      }

      // fade in 4s / fade out 8s
      let fade = 1;
      const globalT = idx / SR;
      if (globalT < 4) fade = globalT / 4;
      const remain = seconds - globalT;
      if (remain < 8 && remain > 0) fade = Math.min(fade, remain / 8);

      l = Math.tanh(l * 1.15) * 0.82 * fade;
      r = Math.tanh(r * 1.15) * 0.82 * fade;

      pcm.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), s * 4);
      pcm.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), s * 4 + 2);
    }
    await onChunk(pcm);
  }
}

/** Ghi nhạc ra file m4a (stream PCM → ffmpeg). */
export function writeMusic(seconds: number, outPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    mkdirSync(dirname(outPath), { recursive: true });
    const ff = spawn(ffmpegPath(), ['-y', '-f', 's16le', '-ar', String(SR), '-ac', '2', '-i', 'pipe:0',
      '-c:a', 'aac', '-b:a', '192k', outPath], { stdio: ['pipe', 'ignore', 'pipe'] });
    let err = '';
    ff.stderr.on('data', (d) => { err += d; });
    ff.on('error', reject);
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg music exit ${code}: ${err.slice(-500)}`));
    });

    void (async () => {
      await streamMusic(seconds, (chunk) => {
        if (!ff.stdin.write(chunk)) {
          return new Promise<void>((res) => ff.stdin.once('drain', () => res()));
        }
      });
      ff.stdin.end();
    })().catch((e) => { ff.kill(); reject(e); });
  });
}

export function ffmpegPath(): string {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  return (require('@ffmpeg-installer/ffmpeg') as { path: string }).path;
}

// CLI
if (require.main === module) {
  const seconds = Number(process.argv[2] || 600);
  const out = process.argv[3] || MUSIC_M4A;
  if (existsSync(out) && !process.env.FORCE_MUSIC) {
    console.log(`[music] ${out} đã tồn tại, bỏ qua.`);
    process.exit(0);
  }
  console.log(`[music] sinh ${seconds.toFixed(0)}s nhạc nền → ${out}`);
  const t0 = Date.now();
  writeMusic(seconds, out).then(() => {
    console.log(`[music] xong trong ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }).catch((e) => { console.error(e); process.exit(1); });
}

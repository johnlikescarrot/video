// Nhac nen tu sinh bang TypeScript (giai phap royalty-free, khong dung nhac
// cua ken nao khac): vong hop am Am - F - C - G o 96 BPM, pad am,
 // bass, arpeggio pentatonic va tieng hat nhe. File WAV lap lien tuc duoi video
// (ffmpeg -stream_loop) nen chi can mot vong lap ngan 20 giay.

import * as fs from 'node:fs';

const SR = 22050;
const LOOP_SEC = 20;

function freq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// deterministic pseudo-random (LCG) de render giong nhau moi lan
let seed = 1234567;
function rnd(): number {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}

export function synthMusicLoop(outPath: string): void {
  const n = Math.floor(SR * LOOP_SEC);
  const left = new Float32Array(n);
  // Am - F - C - G : goc (midi) va ghi chu (midi)
  const chords: Array<{ root: number; notes: number[] }> = [
    { root: 45, notes: [57, 60, 64, 69] }, // Am
    { root: 41, notes: [53, 57, 60, 65] }, // F
    { root: 48, notes: [55, 60, 64, 67] }, // C
    { root: 43, notes: [55, 59, 62, 67] }, // G
  ];
  const segLen = LOOP_SEC / chords.length;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const seg = Math.floor(t / segLen) % chords.length;
    const chord = chords[seg];
    const segT = t - Math.floor(t / segLen) * segLen;
    const env = Math.min(1, segT / 0.8) * Math.min(1, (segLen - segT) / 0.8);

    let v = 0;
    // Pad: cac not cua hop am, sine + harmonic nhe
    for (const m of chord.notes) {
      const f = freq(m);
      v += 0.055 * env * (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t));
    }
    // Bass o cac phach 0, 2, 4 trong moi doan (moi doan 5 giay = 8 phach o 96bpm)
    const beat = Math.floor(segT / 0.625);
    const beatT = segT - beat * 0.625;
    if (beat % 2 === 0) {
      v += 0.16 * Math.exp(-beatT * 6) * Math.sin(2 * Math.PI * freq(chord.root) * t);
    }
    // Arpeggio pentatonic moi 0.3125 giay (nua phach)
    const step = Math.floor(t / 0.3125);
    const stepT = t - step * 0.3125;
    const scale = [69, 72, 74, 76, 79, 81, 79, 76, 74, 72];
    const note = scale[Math.floor(rnd() * 0 + step) % scale.length];
    v += 0.045 * Math.exp(-stepT * 14) * Math.sin(2 * Math.PI * freq(note) * t);
    // Hat nhe o phach le
    if (beat % 2 === 1 && beatT < 0.06) {
      v += (rnd() - 0.5) * 0.03 * Math.exp(-beatT * 80);
    }
    left[i] = v;
  }

  // Crossfade cuoi vong lap ve dau de lap lien tuc khong tieng "click"
  const fade = Math.floor(SR * 0.3);
  for (let i = 0; i < fade; i++) {
    const a = i / fade;
    left[n - fade + i] = left[n - fade + i] * (1 - a) + left[i] * a;
  }

  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(left[i]));
  const gain = peak > 0 ? 0.75 / peak : 1;

  const data = Buffer.alloc(44 + n * 2);
  data.write('RIFF', 0);
  data.writeUInt32LE(36 + n * 2, 4);
  data.write('WAVE', 8);
  data.write('fmt ', 12);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20); // PCM
  data.writeUInt16LE(1, 22); // mono
  data.writeUInt32LE(SR, 24);
  data.writeUInt32LE(SR * 2, 28);
  data.writeUInt16LE(2, 32);
  data.writeUInt16LE(16, 34);
  data.write('data', 36);
  data.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, left[i] * gain));
    data.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(outPath, data);
}

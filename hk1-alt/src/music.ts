import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Nhac nen GOC do code tu tong hop (khong dung ban ghi thuong mai - tranh ban quyen):
 * vong hoa am C - G - Am - F, giai lieu ngu am 5 be (C major pentatonic) tu bien soan,
 * tempo 104 BPM, am bass + giai lieu + chang (noise gia) theo xac dinh (seed co dinh).
 * Ghi WAV mono 22050Hz 16-bit dung thoi luong manifest.
 */
const SR = 22050;

function midiToFreq(m: number): number { return 440 * Math.pow(2, (m - 69) / 12); }

export async function generateMusicWav(durationSec: number, outFile: string, seed = 20261221): Promise<void> {
  const totalSamples = Math.floor(durationSec * SR);
  const data = new Float32Array(totalSamples);
  let s = seed;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

  const bpm = 104;
  const beat = 60 / bpm; // 0.5769s
  const bar = beat * 4;
  // Hop am theo MIDI goc: C3=48, G2=43, A2=45, F2=41 (bass), giai lieu pentatonic quanh C5=72
  const chords = [
    { bass: 48, tones: [60, 64, 67] }, // C
    { bass: 43, tones: [59, 62, 67] }, // G
    { bass: 45, tones: [57, 60, 64] }, // Am
    { bass: 41, tones: [57, 60, 65] }, // F
  ];
  const penta = [72, 74, 76, 79, 81, 84, 79, 76];
  const bars = Math.ceil(durationSec / bar) + 1;

  const addTone = (startSec: number, durSec: number, freq: number, amp: number, type: "sine" | "tri") => {
    const start = Math.floor(startSec * SR);
    const len = Math.floor(durSec * SR);
    for (let i = 0; i < len; i++) {
      const idx = start + i;
      if (idx < 0 || idx >= totalSamples) continue;
      const t = i / SR;
      const env = Math.min(1, i / (0.02 * SR)) * Math.exp(-t * (type === "sine" ? 2.2 : 3.0));
      let v: number;
      if (type === "sine") v = Math.sin(2 * Math.PI * freq * t) + 0.35 * Math.sin(4 * Math.PI * freq * t);
      else { const ph = (freq * t) % 1; v = ph < 0.5 ? (ph * 4 - 1) : (3 - ph * 4); }
      data[idx] += v * amp * env * 0.5;
    }
  };

  for (let b = 0; b < bars; b++) {
    const chord = chords[b % chords.length];
    const barStart = b * bar;
    addTone(barStart, bar * 0.98, midiToFreq(chord.bass), 0.50, "tri");
    // arpeggio hoa am: moi nhat mot not
    chord.tones.forEach((note, i) => addTone(barStart + i * beat, beat * 1.6, midiToFreq(note), 0.16, "sine"));
    // giai lieu: 8 not/bar (nhi phan phan) theo pentatonic, chon theo seed
    for (let n = 0; n < 8; n++) {
      if (rand() < 0.22) continue; // cho nghi - tao khoang tho
      const note = penta[Math.floor(rand() * penta.length)];
      addTone(barStart + n * (beat / 2), beat * 0.9, midiToFreq(note), 0.20, "sine");
    }
    // hi-hat gia bang nhieu co dinh, cu moi nua nhip
    for (let n = 0; n < 8; n++) {
      const start = Math.floor((barStart + n * (beat / 2)) * SR);
      const len = Math.floor(0.045 * SR);
      for (let i = 0; i < len; i++) {
        const idx = start + i;
        if (idx < 0 || idx >= totalSamples) continue;
        data[idx] += (rand() * 2 - 1) * 0.10 * Math.exp(-i / (0.012 * SR));
      }
    }
    if (barStart > durationSec + bar) break;
  }

  // fade in/out 3 giay + chuan hoa
  let peak = 0;
  for (const v of data) peak = Math.max(peak, Math.abs(v));
  const gain = peak > 0 ? 0.82 / peak : 1;
  const fadeN = Math.min(totalSamples, Math.floor(3 * SR));
  const pcm = Buffer.alloc(44 + totalSamples * 2);
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + totalSamples * 2, 4); pcm.write("WAVEfmt ", 8);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34);
  pcm.write("data", 36); pcm.writeUInt32LE(totalSamples * 2, 40);
  for (let i = 0; i < totalSamples; i++) {
    let fade = 1;
    if (i < fadeN) fade = i / fadeN;
    else if (i > totalSamples - fadeN) fade = Math.max(0, (totalSamples - i) / fadeN);
    const v = Math.max(-1, Math.min(1, data[i] * gain * fade));
    pcm.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, pcm);
}

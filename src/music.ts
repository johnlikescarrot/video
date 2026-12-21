import { createWriteStream } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** Nhạc nền tổng hợp gốc (thuần TypeScript, không dùng bản nhạc có bản quyền).
 *  Vòng hòa âm Am – F – C – G, 112 BPM: pad + bass + arpeggio + kick/hat tổng hợp. */
export async function generateMusic(outPath: string, seconds = 240): Promise<void> {
  const sr = 44100, bpm = 112;
  const beat = 60 / bpm, eighth = beat / 2, barDur = beat * 4;
  const bars = Math.ceil(seconds / barDur);
  const totalSamples = Math.ceil(bars * barDur * sr);
  const chords = [
    { root: 110.0, tones: [220.0, 261.63, 329.63] },   // Am
    { root: 87.31, tones: [174.61, 220.0, 261.63] },   // F
    { root: 130.81, tones: [261.63, 329.63, 392.0] },  // C
    { root: 98.0, tones: [196.0, 246.94, 293.66] },    // G
  ];
  const melodyScale = [0, 1, 2, 1, 3, 2, 1, 0, 2, 1, 2, 3, 1, 2, 0, 1]; // chỉ số nốt theo hợp âm
  let seedState = 22222;
  const rnd = () => { seedState = (seedState * 1103515245 + 12345) & 0x7fffffff; return seedState / 0x7fffffff; };

  const stream = createWriteStream(outPath);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0); header.writeUInt32LE(36 + totalSamples * 4, 4); header.write("WAVE", 8);
  header.write("fmt ", 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
  header.writeUInt16LE(2, 22); header.writeUInt32LE(sr, 24); header.writeUInt32LE(sr * 4, 28);
  header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34);
  header.write("data", 36); header.writeUInt32LE(totalSamples * 4, 40);
  stream.write(header);

  const barSamples = Math.floor(barDur * sr);
  const eighthSamples = Math.floor(eighth * sr);
  const pcm = new Int16Array(barSamples * 2);
  for (let bar = 0; bar < bars; bar++) {
    const ch = chords[bar % 4];
    pcm.fill(0);
    for (let i = 0; i < barSamples; i++) {
      const t = i / sr;
      const inBar = t;
      let s = 0;
      // Pad: hợp âm mềm, phade đầu/cuối bar
      const padEnv = Math.min(1, inBar / 0.25) * Math.min(1, Math.max(0, (barDur - inBar) / 0.25));
      for (const f of ch.tones) s += Math.sin(2 * Math.PI * f * t) * 0.045 * padEnv;
      // Bass ở mỗi phách
      const beatPos = t % beat;
      s += Math.sin(2 * Math.PI * ch.root * t) * 0.16 * Math.exp(-beatPos * 3.2);
      s += Math.sin(2 * Math.PI * ch.root * 2 * t) * 0.04 * Math.exp(-beatPos * 5);
      // Arpeggio melody mỗi 1/8 nốt
      const eIdx = Math.floor(t / eighth);
      const ePos = t - eIdx * eighth;
      const deg = melodyScale[(eIdx + bar * 3) % melodyScale.length];
      const mf = ch.tones[deg % 3] * (deg >= 3 ? 2 : 1) * (eIdx % 7 === 5 ? 1.5 : 1);
      const mel = Math.sin(2 * Math.PI * mf * t) + 0.25 * Math.sin(2 * Math.PI * mf * 3 * t);
      s += mel * 0.11 * Math.exp(-ePos * 6);
      // Kick mỗi phách, hat lệch phách
      if (beatPos < 0.12) s += Math.sin(2 * Math.PI * (52 + 90 * Math.exp(-beatPos * 30)) * t) * 0.22 * Math.exp(-beatPos * 18);
      const offPos = t % beat;
      if (offPos > beat / 2 && offPos < beat / 2 + 0.05) s += (rnd() * 2 - 1) * 0.05 * Math.exp(-(offPos - beat / 2) * 60);
      const v = Math.max(-1, Math.min(1, s * 0.9));
      const iv = Math.round(v * 32767);
      pcm[i * 2] = iv; pcm[i * 2 + 1] = iv;
    }
    if (!stream.write(Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength))) {
      await new Promise<void>((r) => stream.once("drain", () => r()));
    }
  }
  await new Promise<void>((resolve) => { stream.end(() => resolve()); });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const out = join(process.cwd(), "music-loop.wav");
  const secs = Number(process.argv[2] ?? 240);
  console.log(`Đang tổng hợp nhạc ${secs}s -> ${out}`);
  await generateMusic(out, secs);
  console.log("Xong nhạc nền.");
}

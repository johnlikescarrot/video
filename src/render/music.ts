import { writeFileSync } from "node:fs";

/**
 * Nhạc nền TỔNG HỢP THỦ TỤC GỐC (không bản quyền, không chép nhạc kênh nào):
 * vòng hợp âm Am–F–C–G, pad sine ấm + arpeggio pluck ngũ cung 2 nốt/giây,
 * viết thành WAV loop 36 giây; lúc ghép video sẽ loop và trộn nhỏ dưới video.
 * Đây là sáng tác bằng mã nguồn trong repo này — kiểm chứng được, tái sử dụng tự do.
 */
export function writeMusicWav(path: string, seconds = 36): void {
  const sr = 44100;
  const n = Math.floor(sr * seconds);
  const data = new Float32Array(n * 2);
  // Am, F, C, G (gốc theo Hz, xấp xỉ nốt chuẩn)
  const chords: number[][] = [
    [110.0, 130.81, 164.81, 220.0], // Am
    [87.31, 110.0, 130.81, 174.61], // F
    [130.81, 164.81, 196.0, 261.63], // C
    [98.0, 123.47, 146.83, 196.0], // G
  ];
  const segLen = seconds / chords.length;
  const penta = [220, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const ci = Math.min(chords.length - 1, Math.floor(t / segLen));
    const chord = chords[ci];
    const local = t - ci * segLen;
    const fadeEdge = Math.min(1, Math.min(local, segLen - local) / 0.8);
    let pad = 0;
    for (const f of chord) {
      pad += 0.16 * Math.sin(2 * Math.PI * f * t);
      pad += 0.05 * Math.sin(2 * Math.PI * f * 2 * t);
    }
    pad *= Math.max(0, fadeEdge);
    // arpeggio: một nốt pluck mỗi 0,5 giây (2 nhịp/giây) theo ngũ cung
    const pluckIdx = Math.floor(t * 2);
    const pluckT = t - pluckIdx * 0.5;
    const pf = penta[(pluckIdx * 3 + ci * 2) % penta.length];
    const pluck = 0.22 * Math.exp(-pluckT * 6) * Math.sin(2 * Math.PI * pf * t);
    const softPluck = 0.08 * Math.exp(-pluckT * 3) * Math.sin(2 * Math.PI * pf * 0.5 * t);
    const mono = pad + pluck + softPluck;
    const l = Math.max(-1, Math.min(1, mono * 0.9));
    const r = Math.max(-1, Math.min(1, mono * 0.85));
    data[i * 2] = l;
    data[i * 2 + 1] = r;
  }
  // Ghi WAV 16-bit stereo
  const bytesPerSample = 2;
  const blockAlign = 2 * bytesPerSample;
  const dataSize = n * blockAlign;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * blockAlign, 28);
  buf.writeUInt16LE(blockAlign, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < data.length; i++) {
    const v = Math.max(-32767, Math.min(32767, Math.round(data[i] * 30000)));
    buf.writeInt16LE(v, 44 + i * 2);
  }
  writeFileSync(path, buf);
}

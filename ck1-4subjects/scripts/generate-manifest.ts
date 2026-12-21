import fs from 'node:fs';
import path from 'node:path';
import type { ProbeResult } from '../src/renderer/encode.js';

/**
 * Aggregates *.probe.json metadata from rendered MP4 files, sorts strictly by
 * LARGEST MP4 size descending (matching user instruction), and writes:
 *   - release-manifest.json
 *   - RELEASE_NOTES.md
 */
const dir = path.resolve(process.argv[2] ?? 'out/release-assets');
const entries: ProbeResult[] = [];

if (fs.existsSync(dir)) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.probe.json')) {
      const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as ProbeResult;
      entries.push(data);
    }
  }
}

// Sort strictly by LARGEST MP4 size descending!
entries.sort((a, b) => b.sizeBytes - a.sizeBytes);

const totalBytes = entries.reduce((s, e) => s + e.sizeBytes, 0);
const totalMin = entries.reduce((s, e) => s + e.durationMin, 0);

const manifest = {
  releaseTag: 'ck1-2026-2027-videos',
  generatedAt: new Date().toISOString(),
  sortOrder: 'mp4-size-bytes-desc',
  totalVideos: entries.length,
  totalSizeMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
  totalDurationMin: Number(totalMin.toFixed(2)),
  videos: entries,
};

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'release-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

const rows = entries
  .map(
    (v, i) =>
      `| ${i + 1} | **${v.fileName}** | ${v.sizeMB.toFixed(2)} MB | ${v.durationMin.toFixed(1)} phút | ${v.width}×${v.height}@${v.fps}fps | ${v.videoCodec}+${v.audioCodec} ${v.audioSampleRate / 1000}kHz | ${v.bitRateKbps} kbps | \`${v.sha256.slice(0, 12)}…\` |`,
  )
  .join('\n');

const notes = `# Bộ 4 Video Masterclass Ôn thi Cuối Học kỳ I — Lớp 10 (2026–2027)

Tất cả **4 video Full HD 1080p >92 phút** được dựng hoàn toàn bằng **TypeScript + @napi-rs/canvas + FFmpeg** theo phong cách thiết kế **OpenDesign HyperFrames** (\`https://github.com/nexu-io/open-design\`), tích hợp nhạc nền **48kHz stereo không bản quyền** và thuyết minh đa giọng **edge-tts** (Việt–Anh).

## Bảng tổng hợp (sắp xếp theo kích thước MP4 **LỚN NHẤT → nhỏ nhất**)

| # | Tệp MP4 | Dung lượng | Thời lượng | Độ phân giải | Codec | Bitrate | SHA-256 |
|---:|---|---:|---:|---|---|---:|---|
${rows}

- **Tổng dung lượng**: **${manifest.totalSizeMB} MB** (${entries.length} tệp MP4)
- **Tổng thời lượng**: **${manifest.totalDurationMin} phút**
- **Phụ đề đi kèm**: Tệp \`.srt\` cho từng môn học
- **HyperFrames Web Preview**: Tệp \`.html\` tương tác theo chuẩn \`nexu-io/open-design\`

## Nguồn ma trận & tham khảo đề thi
- \`MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx\`
- \`MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx\`
- \`Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf\`
- \`_K10_MA TRẬN CK1.docx\`
- Kho dạng bài & đề thi tham khảo: \`vietjack.com\`, \`loigiaihay.com\`
`;

fs.writeFileSync(path.join(dir, 'RELEASE_NOTES.md'), notes, 'utf8');
console.log(`Manifest written: ${entries.length} videos, sorted largest-first (${manifest.totalSizeMB} MB total, ${manifest.totalDurationMin} min total).`);

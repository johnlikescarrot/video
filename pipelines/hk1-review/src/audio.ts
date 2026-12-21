import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { VOICES } from "./config";
import type { NarrationItem } from "./narration";

/**
 * Tổng hợp giọng đọc tiếng Việt bằng edge-tts (Microsoft Edge TTS).
 * Chạy tốt trên GitHub Actions (internet đầy đủ).
 * Local sandbox bị chặn speech.platform.bing.com → fallback: tạo file silent
 * và dùng nhạc nền + phụ đề (SRT) để preview vẫn xem được.
 */
export function synthesizeAll(
  items: NarrationItem[],
  audioDir: string,
  opts: { forceSilent?: boolean; requireSpeech?: boolean } = {}
): { audioFiles: string[]; usedTts: boolean } {
  fs.mkdirSync(audioDir, { recursive: true });
  const audioFiles: string[] = [];
  let usedTts = false;
  const failures: string[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const out = path.join(audioDir, `audio-${String(i).padStart(3, "0")}.mp3`);
    audioFiles.push(out);
    if (opts.forceSilent) continue;

    const textFile = path.join(audioDir, `text-${String(i).padStart(3, "0")}.txt`);
    fs.writeFileSync(textFile, item.narration, "utf-8");
    // Dùng voice chính cho nữ, voice phụ cho đoạn lẻ để đa dạng (giống kênh giáo dục lớn)
    const voice = i % 2 === 0 ? VOICES.main : VOICES.main; // giữ nhất quán, tránh đổi giọng gây khó nghe
    try {
      const cmd = `edge-tts --voice ${voice} --rate "${VOICES.rate}" --file "${textFile}" --write-media "${out}"`;
      console.log(`[tts] ${item.segment.id} -> ${out}`);
      execSync(cmd, { stdio: "inherit", timeout: 120_000 });
      const st = fs.statSync(out);
      if (st.size > 1000) {
        usedTts = true;
      } else {
        failures.push(item.segment.id);
        console.warn(`[tts] file quá nhỏ, sẽ dùng silent: ${out}`);
      }
    } catch (e) {
      failures.push(item.segment.id);
      console.warn(`[tts] thất bại cho ${item.segment.id}, sẽ dùng silent fallback: ${(e as Error).message}`);
    }
  }
  if (opts.requireSpeech && failures.length) throw new Error(`Không tạo được giọng đọc cho: ${failures.join(", ")}`);
  return { audioFiles, usedTts };
}

/** Tạo file audio silent có độ dài bằng estimatedSec (fallback khi không có TTS). */
export function ensureSilentAudio(
  audioFiles: string[],
  items: NarrationItem[],
  ffmpeg: string
): void {
  for (let i = 0; i < audioFiles.length; i++) {
    const f = audioFiles[i];
    const exists = fs.existsSync(f) && fs.statSync(f).size > 1000;
    if (exists) continue;
    const dur = items[i].estimatedSec;
    console.log(`[audio] tạo silent ${dur}s cho ${items[i].segment.id}`);
    // anullsrc = silent, mp3 128k (file .mp3 cần codec mp3, không dùng aac)
    execSync(
      `"${ffmpeg}" -y -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=44100 -t ${dur} -c:a libmp3lame -b:a 128k "${f}"`,
      { stdio: "inherit" }
    );
  }
}

/** Tạo file phụ đề SRT từ narration (mỗi đoạn một block). */
export function writeSrt(items: NarrationItem[], outFile: string): void {
  const fmt = (sec: number): string => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 1000);
    const p = (n: number) => String(n).padStart(2, "0");
    return `${p(h)}:${p(m)}:${p(s)},${String(ms).padStart(3, "0")}`;
  };
  let t = 0;
  const blocks: string[] = [];
  items.forEach((item, idx) => {
    const start = t;
    const end = t + item.estimatedSec;
    // Chia narration thành các câu để phụ đề dễ đọc
    const sentences = item.narration
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.trim().length > 0);
    // Gộp tối đa 2 câu mỗi block phụ đề, mỗi block ~5 giây
    let cur = start;
    for (let i = 0; i < sentences.length; i += 2) {
      const text = sentences.slice(i, i + 2).join(" ");
      const dur = item.estimatedSec / Math.ceil(sentences.length / 2);
      blocks.push(`${blocks.length + 1}\n${fmt(cur)} --> ${fmt(cur + dur)}\n${text}\n`);
      cur += dur;
    }
    t = end;
    void idx;
  });
  fs.writeFileSync(outFile, blocks.join("\n"), "utf-8");
  console.log(`[srt] ${outFile} (${blocks.length} blocks)`);
}

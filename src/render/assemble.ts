import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildStoryboard } from "../storyboard.js";
import { ffmpegBin, probeDurationSec } from "./ffmpeg.js";
import { writeMusicWav } from "./music.js";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

const MAX_RELEASE_BYTES = 1_850 * 1024 * 1024; // giới hạn mềm dưới ngưỡng 2 GB/asset của GitHub Release

async function main(): Promise<void> {
  const story = buildStoryboard();
  const expected = story.totalDurationSec;
  const segDir = path.resolve(arg("--segments") ?? "dist/segments");
  const out = path.resolve(arg("--out") ?? "dist/lop10-hk1-2026-2027-full.mp4");
  mkdirSync(path.dirname(out), { recursive: true });

  const files = readdirSync(segDir)
    .filter((f) => f.endsWith(".mp4"))
    .sort()
    .map((f) => path.join(segDir, f));
  if (files.length === 0) throw new Error(`Không thấy segment nào trong ${segDir}`);
  console.log(`[assemble] ${files.length} segments, kỳ vọng tổng ${expected}s`);

  const listPath = path.resolve("dist/concat-list.txt");
  writeFileSync(listPath, files.map((f) => `file '${f.replaceAll("'", "'\\''")}'`).join("\n") + "\n");

  const ff = ffmpegBin();
  const videoOnly = path.resolve("dist/video-only.mp4");
  // Ưu tiên nối copy (nhanh, không giảm chất lượng); kiểm chứng thời lượng, trượt thì nối lại bằng re-encode.
  execFileSync(ff, ["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", "-movflags", "+faststart", videoOnly], { stdio: "inherit" });
  let dur = probeDurationSec(videoOnly);
  console.log(`[assemble] concat-copy duration=${dur.toFixed(1)}s (kỳ vọng ${expected}s)`);
  if (Math.abs(dur - expected) > 3) {
    console.log("[assemble] Lệch thời lượng — chuyển sang concat re-encode…");
    execFileSync(ff, ["-y", "-f", "concat", "-safe", "0", "-i", listPath,
      "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-pix_fmt", "yuv420p",
      "-movflags", "+faststart", videoOnly], { stdio: "inherit" });
    dur = probeDurationSec(videoOnly);
    console.log(`[assemble] concat re-encode duration=${dur.toFixed(1)}s`);
  }
  if (Math.abs(dur - expected) > 5) throw new Error(`Thời lượng sau assemble ${dur}s lệch kỳ vọng ${expected}s quá 5s — dừng để tránh đăng video sai.`);

  // Nhạc nền gốc (loop) trộn dưới video + fade in/out
  const musicPath = path.resolve("dist/music-loop.wav");
  writeMusicWav(musicPath, 36);
  const fadeOutStart = Math.max(0, dur - 6);
  execFileSync(ff, [
    "-y", "-i", videoOnly, "-stream_loop", "-1", "-i", musicPath,
    "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "copy", "-c:a", "aac", "-b:a", "160k",
    "-filter:a", `volume=0.42,atrim=0:${dur.toFixed(2)},afade=t=in:st=0:d=3,afade=t=out:st=${fadeOutStart.toFixed(2)}:d=6`,
    "-shortest", "-movflags", "+faststart", out,
  ], { stdio: "inherit" });

  let size = statSync(out).size;
  console.log(`[assemble] ${out} = ${(size / 1024 / 1024).toFixed(1)} MB, thời lượng ${probeDurationSec(out).toFixed(1)}s`);
  if (size > MAX_RELEASE_BYTES) {
    console.log("[assemble] File vượt ngưỡng an toàn cho GitHub Release — nén lại CRF cao hơn…");
    const tmp = path.resolve("dist/full-recompressed.mp4");
    execFileSync(ff, ["-y", "-i", out, "-c:v", "libx264", "-preset", "veryfast", "-crf", "27",
      "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", tmp], { stdio: "inherit" });
    const { renameSync } = await import("node:fs");
    renameSync(tmp, out);
    size = statSync(out).size;
    console.log(`[assemble] sau nén: ${(size / 1024 / 1024).toFixed(1)} MB`);
  }
  if (!existsSync(out)) throw new Error("Không tạo được file MP4 cuối");
  console.log(`[assemble] HOÀN TẤT → ${out}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

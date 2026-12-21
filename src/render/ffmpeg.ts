import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export function ffmpegBin(): string {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return "ffmpeg";
  } catch {
    // Fallback cho môi trường không có ffmpeg hệ thống (vd máy dev): binary kèm theo qua npm.
    const p = require("ffmpeg-static") as string;
    return p;
  }
}

export function ffprobeBin(): string | null {
  try {
    execFileSync("ffprobe", ["-version"], { stdio: "ignore" });
    return "ffprobe";
  } catch {
    return null;
  }
}

/** Đọc thời lượng (giây) bằng ffprobe, hoặc parse stderr của ffmpeg -i nếu không có ffprobe. */
export function probeDurationSec(file: string): number {
  const probe = ffprobeBin();
  if (probe) {
    const out = execFileSync(probe, [
      "-v", "error", "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1", file,
    ], { encoding: "utf8" });
    const v = parseFloat(out.trim());
    if (Number.isFinite(v)) return v;
  }
  try {
    execFileSync(ffmpegBin(), ["-i", file], { encoding: "utf8", stdio: ["ignore", "ignore", "pipe"] });
  } catch (e) {
    const msg = String((e as { stderr?: string })?.stderr ?? e);
    const m = msg.match(/Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (m) return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
  }
  return 0;
}

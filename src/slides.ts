import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import type { Segment } from "./content/types";
import { VIDEO, OUTPUT } from "./config";

/**
 * Render slide PNG bằng Python Pillow (scripts/render-slides.py).
 * TypeScript ghi JSON mô tả slide, Python vẽ PNG 1920x1080 với gradient,
 * chữ tiếng Việt, bullet points, progress bar, watermark.
 * Hoạt hình mỗi giây được thực hiện ở bước ffmpeg (zoompan, fade, drawbox...),
 * slide PNG là khung hình nền tĩnh, ffmpeg thêm chuyển động.
 */
export interface SlideSpec {
  index: number;
  total: number;
  segment: Segment;
  narration: string;
  estimatedSec: number;
}

export function writeSlideSpecs(specs: SlideSpec[], outDir: string): string {
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, "slides.json");
  fs.writeFileSync(file, JSON.stringify(specs, null, 2), "utf-8");
  return file;
}

export function renderSlides(specsFile: string, slidesDir: string): void {
  fs.mkdirSync(slidesDir, { recursive: true });
  const script = path.join(process.cwd(), "scripts", "render-slides.py");
  if (!fs.existsSync(script)) {
    throw new Error(`Không tìm thấy ${script}`);
  }
  const cmd = `python3 "${script}" --specs "${specsFile}" --out "${slidesDir}"`;
  console.log(`[slides] ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
}

export function slidePath(slidesDir: string, index: number): string {
  return path.join(slidesDir, `slide-${String(index).padStart(3, "0")}.png`);
}

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildStoryboard } from "../storyboard.js";
import { buildCompositionHtml } from "./composition.js";
import { ffmpegBin } from "./ffmpeg.js";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}
function has(name: string): boolean {
  return process.argv.includes(name);
}

const FPS = Number(process.env.FPS ?? 24);
const WIDTH = Number(process.env.WIDTH ?? 1280);
const HEIGHT = Number(process.env.HEIGHT ?? 720);
const CRF = process.env.CRF ?? "21";

async function main(): Promise<void> {
  const story = buildStoryboard();
  const total = story.totalDurationSec;

  let startSec = 0;
  let endSec = total;
  let out = path.resolve("dist/lop10-hk1-2026-2027-full.mp4");
  if (has("--preview")) {
    endSec = Math.min(total, Number(arg("--preview") ?? "75"));
    out = path.resolve(arg("--out") ?? "dist/preview-75s.mp4");
  } else if (arg("--chunk") !== undefined || arg("--start") !== undefined) {
    startSec = Number(arg("--start") ?? String(arg("--chunk") ?? 0));
    endSec = Number(arg("--end") ?? startSec + 360);
    out = path.resolve(arg("--out") ?? `dist/segments/seg-${String(startSec).padStart(5, "0")}.mp4`);
  } else if (arg("--subject")) {
    const subj = arg("--subject")!;
    let t = 0;
    for (const s of story.scenes) {
      if (s.subject === subj) {
        if (startSec === 0 && endSec === total) startSec = t;
        endSec = t + s.durationSec;
      }
      t += s.durationSec;
    }
    out = path.resolve(arg("--out") ?? `dist/subject-${subj}.mp4`);
  } else if (has("--full")) {
    out = path.resolve(arg("--out") ?? out);
  } else if (arg("--seconds")) {
    endSec = Number(arg("--seconds"));
    out = path.resolve(arg("--out") ?? "dist/preview.mp4");
  }
  const outArg = arg("--out");
  if (outArg) out = path.resolve(outArg);

  mkdirSync(path.dirname(out), { recursive: true });
  const compPath = path.resolve("dist/composition.html");
  if (!existsSync(compPath) || process.env.REGEN_HTML === "1") {
    writeFileSync(compPath, buildCompositionHtml(story));
  }

  // Puppeteer được nạp động: máy dev chỉ xem preview HTML không cần cài Chromium.
  const puppeteer = (await import("puppeteer")).default;
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-device-scale-factor=1"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
  await page.goto(`file://${compPath}?capture=1`, { waitUntil: "networkidle0", timeout: 120000 });
  await page.evaluate(() => {
    (window as unknown as { __paused: boolean }).__paused = true;
  });

  const ff = ffmpegBin();
  const startFrame = Math.round(startSec * FPS);
  const endFrame = Math.round(endSec * FPS);
  const totalFrames = endFrame - startFrame;
  console.log(`[render] ${startSec}s→${endSec}s @${FPS}fps ${WIDTH}x${HEIGHT} → ${totalFrames} frames → ${out}`);

  const proc = spawn(ff, [
    "-y",
    "-f", "image2pipe", "-framerate", String(FPS),
    "-vcodec", "mjpeg", "-i", "pipe:0",
    "-an",
    "-c:v", "libx264", "-preset", "medium", "-crf", CRF,
    "-pix_fmt", "yuv420p",
    "-g", String(FPS), "-keyint_min", String(FPS), "-sc_threshold", "0",
    "-movflags", "+faststart",
    out,
  ], { stdio: ["pipe", "inherit", "inherit"] });

  let frames = 0;
  const t0 = Date.now();
  for (let f = startFrame; f < endFrame; f++) {
    const t = f / FPS;
    await page.evaluate((tt: number) => {
      (window as unknown as { __seek: (x: number) => void }).__seek(tt);
    }, t);
    const buf = await page.screenshot({ type: "jpeg", quality: 90 });
    const ok = proc.stdin.write(buf);
    if (!ok) await new Promise<void>((r) => proc.stdin.once("drain", () => r()));
    frames++;
    if (frames % 240 === 0) {
      const el = (Date.now() - t0) / 1000;
      console.log(`[render] frame ${frames}/${totalFrames} (${((frames / totalFrames) * 100).toFixed(1)}%) ${el.toFixed(0)}s, ~${(el / Math.max(1, frames) * totalFrames).toFixed(0)}s tổng`);
    }
    if ((proc as unknown as { exitCode: number | null }).exitCode !== null) break;
  }
  proc.stdin.end();
  await new Promise<void>((resolve, reject) => {
    proc.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}`))));
    proc.on("error", reject);
  });
  await browser.close();
  console.log(`[render] xong ${frames} frames → ${out} trong ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

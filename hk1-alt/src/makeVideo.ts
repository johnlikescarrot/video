import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile, writeFile, access, unlink } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { generateMusicWav } from "./music.js";

const execFileP = promisify(execFile);
const args = process.argv.slice(2);
const isSample = args.includes("--sample");
const outDir = args.find((a) => a.startsWith("--out="))?.split("=")[1] ?? "out";
const outputName = args.find((a) => a.startsWith("--output="))?.split("=")[1] ?? (isSample ? "sample-hk1-lop10.mp4" : "hk1-lop10-2026-2027-full.mp4");
const crf = args.find((a) => a.startsWith("--crf="))?.split("=")[1] ?? "28"; // CRF28+veryfast: full ~350MB < 2GB Release
const preset = args.find((a) => a.startsWith("--preset="))?.split("=")[1] ?? "veryfast";
const fps = 24;

async function resolveFfmpeg(): Promise<string> {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  try {
    await execFileP("ffmpeg", ["-version"]);
    return "ffmpeg";
  } catch {
    const require = createRequire(import.meta.url);
    const installer = require("@ffmpeg-installer/ffmpeg") as { path: string };
    return installer.path;
  }
}

async function exists(p: string): Promise<boolean> {
  try { await access(p); return true; } catch { return false; }
}

async function run(ffmpeg: string, a: string[], label: string) {
  try {
    await execFileP(ffmpeg, a, { maxBuffer: 1024 * 1024 * 64 });
  } catch (e) {
    const err = e as { stderr?: string; stdout?: string; message?: string };
    console.error(`[ffmpeg FAIL] ${label}\n${err.stderr ?? err.stdout ?? err.message ?? e}`);
    throw e;
  }
}

interface Manifest { totalSec: number; fullTotalSec: number; scenes: { index: number; id: string; file: string; durationSec: number; chapter: string }[] }

async function main() {
  const ffmpeg = await resolveFfmpeg();
  console.log(`[ffmpeg] ${ffmpeg} crf=${crf} preset=${preset} mode=${isSample ? "sample" : "full"}`);
  const manifest: Manifest = JSON.parse(await readFile(path.join(outDir, "manifest.json"), "utf8"));
  const segDir = path.join(outDir, "segments");
  const { mkdir } = await import("node:fs/promises");
  await mkdir(segDir, { recursive: true });

  // 1) Tung phan doan: anh tinh + zoompan (camera tien/lui lien tuc tung khung hinh)
  //    + fade dau/cuoi + overlay hat troi lap 12fps -> "hoat hinh" lien tuc, khong phai slide tinh.
  for (const sc of manifest.scenes) {
    const seg = path.join(segDir, `seg-${String(sc.index + 1).padStart(4, "0")}.mp4`);
    if (await exists(seg)) continue;
    const frames = Math.max(1, Math.round(sc.durationSec * fps));
    const zoomIn = sc.index % 2 === 0;
    // zoompan tren 1 anh tinh duy nhat: bien "on" = so frame dau ra -> camera tien/lui lien tuc.
    const zExpr = zoomIn ? `1+0.18*on/${frames}` : `1.18-0.18*on/${frames}`;
    const xExpr = `iw/2-(iw/zoom/2)`;
    const yExpr = `ih/2-(ih/zoom/2)`;
    const filter = `[0:v]scale=1600:900,zoompan=z='${zExpr}':x='${xExpr}':y='${yExpr}':d=${frames}:s=1280x720:fps=${fps}[bg];[bg][1:v]overlay=0:0:format=auto,fade=t=in:st=0:d=0.6,fade=t=out:st=${Math.max(0, sc.durationSec - 0.6)}:d=0.6,format=yuv420p[v]`;
    await run(ffmpeg, [
      "-y", "-i", path.join(outDir, "frames", sc.file),
      "-start_number", "0", "-stream_loop", "-1", "-framerate", "12", "-i", path.join(outDir, "particles", "frame-%02d.png"),
      "-filter_complex", filter, "-map", "[v]", "-t", String(sc.durationSec),
      "-c:v", "libx264", "-preset", preset, "-crf", crf, "-pix_fmt", "yuv420p", "-r", String(fps),
      seg,
    ], `segment ${sc.id}`);
    if ((sc.index + 1) % 10 === 0) console.log(`[segments] ${sc.index + 1}/${manifest.scenes.length}`);
  }

  // 2) Noi cac phan doan
  const concatList = path.join(segDir, "concat.txt");
  await writeFile(concatList, manifest.scenes.map((sc) => `file '${path.resolve(segDir, `seg-${String(sc.index + 1).padStart(4, "0")}.mp4`)}'`).join("\n"));
  const joined = path.join(outDir, "joined-video-only.mp4");
  await run(ffmpeg, ["-y", "-f", "concat", "-safe", "0", "-i", concatList, "-c", "copy", joined], "concat");

  // 3) Nhac nen goc (tu tong hop) + loi doc TTS neu co (out/narration-full.wav do workflow tao)
  const musicWav = path.join(outDir, "music.wav");
  await generateMusicWav(manifest.totalSec, musicWav);
  const narrationWav = path.join(outDir, "narration-full.wav");
  const hasNarration = await exists(narrationWav);
  const chapters = path.join(outDir, "chapters.txt");
  const finalOut = path.join(outDir, outputName);

  if (hasNarration) {
    await run(ffmpeg, [
      "-y", "-i", joined, "-i", musicWav, "-i", narrationWav, "-i", chapters,
      "-filter_complex", "[1:a]volume=0.16[mus];[2:a]volume=1.0,alimiter=limit=0.95[narr];[mus][narr]amix=inputs=2:duration=first:normalize=0[aout]",
      "-map", "0:v", "-map", "[aout]", "-map_chapters", "3",
      "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", finalOut,
    ], "mux narration+music");
  } else {
    await run(ffmpeg, [
      "-y", "-i", joined, "-i", musicWav, "-i", chapters,
      "-map", "0:v", "-map", "1:a", "-map_chapters", "2",
      "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", finalOut,
    ], "mux music-only");
  }

  const { stat } = await import("node:fs/promises");
  const st = await stat(finalOut);
  console.log(`[done] ${finalOut} size=${(st.size / 1024 / 1024).toFixed(1)}MB durationSec=${manifest.totalSec} narration=${hasNarration}`);
  if (!isSample && st.size > 2_000_000_000) {
    console.warn("[warn] File >2GB - vuot gioi han Release asset cua GitHub, hay tang --crf");
  }
  // Don segments tam de tiet kiem dia trong Actions (giu joined de debug neu can)
  for (const sc of manifest.scenes) {
    try { await unlink(path.join(segDir, `seg-${String(sc.index + 1).padStart(4, "0")}.mp4`)); } catch { /* ignore */ }
  }
}

main().catch((e) => { console.error(e); process.exit(1); });

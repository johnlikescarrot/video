import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { buildScenes, formatDuration, totalDurationSec } from "./scenes.js";
import { particleFrameSvg, sceneToSvg } from "./svg.js";
import { ALL_QUESTIONS } from "./data/index.js";

export interface ManifestEntry {
  index: number;
  id: string;
  file: string;
  durationSec: number;
  chapter: string;
}

const args = process.argv.slice(2);
const planOnly = args.includes("--plan-only");
const sample = args.includes("--sample");
const limitArg = args.find((a) => a.startsWith("--limit="));
const limit = limitArg ? Number(limitArg.split("=")[1]) : sample ? 6 : Number.POSITIVE_INFINITY;
const outDir = args.find((a) => a.startsWith("--out="))?.split("=")[1] ?? "out";

async function main() {
  const allScenes = buildScenes();
  const totalSec = totalDurationSec(allScenes);
  console.log(`[plan] scenes=${allScenes.length} questions=${ALL_QUESTIONS.length} totalDuration=${formatDuration(totalSec)}`);
  if (!planOnly) {
    const fullMin = totalSec / 60;
    console.log(`[plan] full video = ${fullMin.toFixed(1)} phut ${fullMin > 90 ? "(>90 OK)" : "(CHUA DU 90!)"}`);
  }
  if (planOnly) return;

  const scenes = allScenes.slice(0, limit);
  const framesDir = path.join(outDir, "frames");
  const particlesDir = path.join(outDir, "particles");
  const narrationDir = path.join(outDir, "narration");
  await mkdir(framesDir, { recursive: true });
  await mkdir(particlesDir, { recursive: true });
  await mkdir(narrationDir, { recursive: true });

  const totalLabel = formatDuration(totalSec);
  const manifest: ManifestEntry[] = [];
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const svg = sceneToSvg(scene, { index: i, total: scenes.length, totalLabel });
    const png = new Resvg(svg, { fitTo: { mode: "width", value: 1280 }, font: { loadSystemFonts: true } }).render().asPng();
    const file = `scene-${String(i + 1).padStart(4, "0")}.png`;
    await writeFile(path.join(framesDir, file), png);
    await writeFile(path.join(narrationDir, `scene-${String(i + 1).padStart(4, "0")}.txt`), scene.narration);
    manifest.push({ index: i, id: scene.id, file, durationSec: scene.durationSec, chapter: scene.chapter });
    if ((i + 1) % 25 === 0 || i === 0) console.log(`[frames] ${i + 1}/${scenes.length}`);
  }

  for (let f = 0; f < 24; f++) {
    const svg = particleFrameSvg(f, 24);
    const png = new Resvg(svg, { fitTo: { mode: "width", value: 1280 }, font: { loadSystemFonts: true } }).render().asPng();
    await writeFile(path.join(particlesDir, `frame-${String(f).padStart(2, "0")}.png`), png);
  }

  const manifestSec = manifest.reduce((a, m) => a + m.durationSec, 0);
  await writeFile(path.join(outDir, "manifest.json"), JSON.stringify({ totalSec: manifestSec, fullTotalSec: totalSec, scenes: manifest }, null, 2));
  // ffmetadata chapters de dieu huong trong MP4 90+ phut
  let chapters = ";FFMETADATA1\ntitle=On thi Cuoi HK1 Lop 10 2026-2027 - Van Toan Ly Anh\n";
  let t = 0;
  for (const m of manifest) {
    const start = Math.round(t * 1000); t += m.durationSec; const end = Math.round(t * 1000);
    const title = m.chapter.replace(/;/g, ",").replace(/\n/g, " ");
    chapters += `[CHAPTER]\nTIMEBASE=1/1000\nSTART=${start}\nEND=${end}\ntitle=${title}\n`;
  }
  await writeFile(path.join(outDir, "chapters.txt"), chapters);
  await writeFile(path.join(outDir, "question-bank.json"), JSON.stringify(ALL_QUESTIONS, null, 2));
  await writeFile(path.join(outDir, "timeline.json"), JSON.stringify({ fullTotalSec: totalSec, renderedSec: manifestSec, scenes: manifest }, null, 2));
  console.log(`[done] frames=${manifest.length} renderedDuration=${formatDuration(manifestSec)} fullDuration=${formatDuration(totalSec)} out=${outDir}`);
  if (!sample && limit === Number.POSITIVE_INFINITY && totalSec <= 5400) {
    throw new Error(`FULL render phai >90 phut (5400s), hien tai ${totalSec}s`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });

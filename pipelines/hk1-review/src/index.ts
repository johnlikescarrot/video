import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { VIDEO, RELEASE, OUTPUT } from "./config";
import { TONG_QUAN_SEGMENTS } from "./content/tong-quan";
import { NGU_VAN_SEGMENTS } from "./content/ngu-van";
import { TOAN_SEGMENTS } from "./content/toan";
import { TIENG_ANH_SEGMENTS } from "./content/tieng-anh";
import { VAT_LY_SEGMENTS } from "./content/vat-ly";
import { buildAllNarrations, padToTarget } from "./narration";
import { writeSlideSpecs, renderSlides, type SlideSpec } from "./slides";
import { synthesizeAll, ensureSilentAudio, writeSrt } from "./audio";
import { generateMusic } from "./music";
import { findFfmpeg, buildSegments, concatFinal } from "./video";

/**
 * Entry point — TypeScript video pipeline (lấy cảm hứng từ nexu-io/open-design).
 * Chế độ:
 *  --full      : video đầy đủ >90 phút (chạy trên GitHub Actions)
 *  --preview   : video preview 3 phút (chạy trên PR để kiểm tra nhanh)
 *  --slides-only: chỉ render slide + narration (kiểm tra nội dung)
 *  --check     : kiểm tra tổng duration và nội dung, không render video
 */
function parseArgs(): { mode: "full" | "preview" | "slides" | "check" } {
  const args = process.argv.slice(2);
  if (args.includes("--preview")) return { mode: "preview" };
  if (args.includes("--slides-only")) return { mode: "slides" };
  if (args.includes("--check")) return { mode: "check" };
  return { mode: "full" };
}

function allSegments() {
  // Thứ tự: Tổng quan → Ngữ Văn → Toán → Tiếng Anh → Vật Lý → Luyện tập/Ôn nhanh (đã nằm trong Tổng quan cuối)
  // Tách Tổng quan thành intro/chiến lược (đầu) và luyện tập/ôn nhanh (cuối)
  const intro = TONG_QUAN_SEGMENTS.filter((s) => ["intro-chinh", "chien-luoc-chung"].includes(s.id));
  const tail = TONG_QUAN_SEGMENTS.filter((s) => !["intro-chinh", "chien-luoc-chung"].includes(s.id));
  return [...intro, ...NGU_VAN_SEGMENTS, ...TOAN_SEGMENTS, ...TIENG_ANH_SEGMENTS, ...VAT_LY_SEGMENTS, ...tail];
}

async function main(): Promise<void> {
  const { mode } = parseArgs();
  console.log(`[main] mode=${mode}, target=${VIDEO.targetDurationMin} phút`);

  let segments = allSegments();
  if (mode === "preview") {
    // Preview: 3 phút đầu (intro + 2 đoạn Ngữ Văn)
    segments = segments.slice(0, 4);
  }

  let items = buildAllNarrations(segments);
  if (mode === "full") {
    items = padToTarget(items);
  }

  const totalEst = items.reduce((a, b) => a + b.estimatedSec, 0);
  console.log(`[main] ${items.length} đoạn, tổng ước lượng ${totalEst}s (${(totalEst / 60).toFixed(1)} phút)`);
  items.forEach((it, i) => {
    console.log(`  ${String(i + 1).padStart(2, "0")}. ${it.segment.id} — ${it.estimatedSec}s — ${it.segment.title}`);
  });

  // Ghi manifest + narration
  fs.mkdirSync(OUTPUT.dir, { recursive: true });
  fs.writeFileSync(
    OUTPUT.manifestFile,
    JSON.stringify(
      {
        mode,
        targetMin: VIDEO.targetDurationMin,
        totalEstSec: totalEst,
        totalEstMin: +(totalEst / 60).toFixed(1),
        segments: items.map((it, i) => ({
          index: i,
          id: it.segment.id,
          subject: it.segment.subject,
          title: it.segment.title,
          estimatedSec: it.estimatedSec,
          narrationChars: it.narration.length,
        })),
      },
      null,
      2
    ),
    "utf-8"
  );
  fs.writeFileSync(
    OUTPUT.scriptFile,
    items.map((it) => `===== ${it.segment.id} =====\n${it.narration}\n`).join("\n"),
    "utf-8"
  );
  console.log(`[main] manifest: ${OUTPUT.manifestFile}, script: ${OUTPUT.scriptFile}`);

  if (mode === "check") {
    const ok = totalEst >= VIDEO.minDurationMin * 60;
    console.log(`[check] ${ok ? "ĐẠT" : "CHƯA ĐẠT"} >${VIDEO.minDurationMin} phút (hiện ${(totalEst / 60).toFixed(1)} phút)`);
    return;
  }

  // Slide specs
  const specs: SlideSpec[] = items.map((it, i) => ({
    index: i,
    total: items.length,
    segment: it.segment,
    narration: it.narration,
    estimatedSec: it.estimatedSec,
  }));
  const specsFile = writeSlideSpecs(specs, OUTPUT.slidesDir);
  renderSlides(specsFile, OUTPUT.slidesDir);

  if (mode === "slides") {
    console.log("[main] slides-only xong.");
    return;
  }

  // Audio (TTS)
  const ffmpeg = findFfmpeg();
  console.log(`[main] ffmpeg: ${ffmpeg}`);
  const { audioFiles, usedTts } = synthesizeAll(items, OUTPUT.audioDir, {
    forceSilent: mode === "preview" && process.env.FORCE_SILENT === "1",
    requireSpeech: mode === "full",
  });
  console.log(`[main] TTS used=${usedTts}`);
  ensureSilentAudio(audioFiles, items, ffmpeg);

  // Đồng bộ mốc phụ đề với độ dài thực dùng cho từng đoạn.
  for (let i = 0; i < items.length; i++) {
    try {
      const info = execSync(`"${ffmpeg}" -hide_banner -i "${audioFiles[i]}" 2>&1 | grep Duration`, { encoding: "utf-8" });
      const m = info.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
      if (m) items[i].estimatedSec = Math.max(items[i].estimatedSec, Math.ceil(+m[1] * 3600 + +m[2] * 60 + +m[3]) + 1);
    } catch { throw new Error(`Không đọc được thời lượng ${audioFiles[i]}`); }
  }

  // Phụ đề
  const srtFile = path.join(OUTPUT.dir, "subs.srt");
  writeSrt(items, srtFile);

  // Nhạc nền
  generateMusic(ffmpeg, OUTPUT.musicFile, totalEst);

  // Video từng đoạn + concat
  const segResults = buildSegments(ffmpeg, items, OUTPUT.slidesDir, audioFiles, OUTPUT.segmentsDir);
  const outFile =
    mode === "preview"
      ? path.join(OUTPUT.dir, RELEASE.previewFileName)
      : path.join(OUTPUT.dir, RELEASE.fullFileName);
  concatFinal(ffmpeg, segResults, OUTPUT.musicFile, srtFile, outFile);

  const st = fs.statSync(outFile);
  console.log(`[main] DONE: ${outFile} (${(st.size / 1024 / 1024).toFixed(1)} MB)`);
}

main().catch((e) => {
  console.error("[main] FATAL:", e);
  process.exit(1);
});

import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { VIDEO } from "./config";
import { slidePath } from "./slides";
import type { NarrationItem } from "./narration";

/**
 * Dựng video MP4 bằng ffmpeg với HOẠT HÌNH MỖI GIÂY (giống kênh giáo dục top):
 * - Ken Burns (zoompan) chậm trên mỗi slide
 * - Fade in/out 0.4s mỗi chuyển cảnh (xfade/fade)
 * - Thanh tiến trình nhảy mỗi giây (drawbox với biểu thức t)
 * - Đồng hồ mm:ss góc phải (drawtext với expression)
 * - Khung highlight nhấp nháy (drawbox với alpha theo t)
 * - Watermark góc trái
 * - Nhạc nền ducking dưới giọng đọc (sidechaincompress)
 * - Phụ đề SRT burn-in (nếu có font)
 * Output: H.264 + AAC, 1920x1080, 30fps, yuv420p, faststart.
 */
export function findFfmpeg(): string {
  // Ưu tiên ffmpeg trong PATH (GitHub Actions), fallback imageio-ffmpeg (local)
  try {
    execSync("which ffmpeg", { stdio: "pipe" });
    return "ffmpeg";
  } catch {}
  try {
    const py = execSync(
      `python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"`,
      { encoding: "utf-8" }
    ).trim();
    if (py && fs.existsSync(py)) return py;
  } catch {}
  throw new Error("Không tìm thấy ffmpeg. Cài ffmpeg hoặc imageio-ffmpeg.");
}

function esc(p: string): string {
  return p.replace(/'/g, "'\\''");
}

export interface SegmentVideoResult {
  file: string;
  durationSec: number;
}

/** Dựng từng đoạn video (slide + audio + hiệu ứng). */
export function buildSegments(
  ffmpeg: string,
  items: NarrationItem[],
  slidesDir: string,
  audioFiles: string[],
  segmentsDir: string
): SegmentVideoResult[] {
  fs.mkdirSync(segmentsDir, { recursive: true });
  const results: SegmentVideoResult[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const slide = slidePath(slidesDir, i);
    const audio = audioFiles[i];
    const out = path.join(segmentsDir, `seg-${String(i).padStart(3, "0")}.mp4`);
    const dur = item.estimatedSec;

    // Lấy duration thực của audio nếu có (ffprobe không có thì dùng estimated)
    let audioDur = dur;
    try {
      const probe = execSync(
        `"${ffmpeg}" -hide_banner -i "${esc(audio)}" 2>&1 | grep Duration`,
        { encoding: "utf-8" }
      );
      const m = probe.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
      if (m) audioDur = parseInt(m[1]) * 3600 + parseInt(m[2]) * 60 + parseFloat(m[3]);
    } catch {}
    const segDur = Math.max(dur, Math.ceil(audioDur) + 1);

    console.log(`[video] ${item.segment.id} (${segDur}s) -> ${out}`);

    // Filter: zoompan + fade + progress bar + timecode + highlight + watermark
    // Lưu ý: drawtext cần fontfile; dùng font mặc định nếu có, bỏ qua nếu lỗi.
    const vf = [
      // Ken Burns: zoom từ 1.0 lên 1.08 trong segDur giây
      `zoompan=z='1+0.08*on/${segDur * VIDEO.fps}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${VIDEO.width}x${VIDEO.height}:fps=${VIDEO.fps}`,
      // Fade in/out
      `fade=t=in:st=0:d=0.4`,
      `fade=t=out:st=${Math.max(0, segDur - 0.4)}:d=0.4`,
      // Thanh tiến trình: nền + fill nhảy mỗi giây (biểu thức theo t)
      `drawbox=x=0:y=ih-12:w=iw:h=12:color=black@0.5:t=fill`,
      `drawbox=x=0:y=ih-12:w='iw*t/${segDur}':h=12:color=${VIDEO.palette.accent}:t=fill`,
      // Khung highlight (tĩnh, kết hợp zoompan + progress + timecode = chuyển động mỗi giây)
      `drawbox=x=8:y=8:w=iw-16:h=ih-16:color=${VIDEO.palette.accent}@0.25:t=4`,
      // Đồng hồ mm:ss (dùng expression, không cần font nếu ffmpeg có fontconfig)
      `drawtext=text='%{pts\\:hms}':x=w-tw-20:y=20:fontsize=36:fontcolor=white@0.9:box=1:boxcolor=black@0.4:boxborderw=8`,
      // Watermark
      `drawtext=text='${VIDEO.animation.watermark}':x=20:y=20:fontsize=28:fontcolor=white@0.7:box=1:boxcolor=black@0.3:boxborderw=6`,
    ].join(",");

    const cmd = [
      `"${ffmpeg}" -y`,
      `-loop 1 -framerate ${VIDEO.fps} -i "${esc(slide)}"`,
      `-i "${esc(audio)}"`,
      `-vf "${vf}"`,
      `-c:v libx264 -preset ${VIDEO.preset} -crf ${VIDEO.crf} -pix_fmt yuv420p -r ${VIDEO.fps}`,
      `-af apad -c:a aac -b:a 192k -ar 44100 -ac 2`,
      `-t ${segDur} -shortest "${esc(out)}"`,
    ].join(" ");

    try {
      execSync(cmd, { stdio: "inherit", timeout: 600_000 });
    } catch (e) {
      // Fallback không drawtext (thiếu font): chỉ zoompan + fade + progress
      console.warn(`[video] drawtext thất bại, fallback không text cho ${item.segment.id}`);
      const vf2 = [
        `zoompan=z='1+0.08*on/${segDur * VIDEO.fps}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${VIDEO.width}x${VIDEO.height}:fps=${VIDEO.fps}`,
        `fade=t=in:st=0:d=0.4`,
        `fade=t=out:st=${Math.max(0, segDur - 0.4)}:d=0.4`,
        `drawbox=x=0:y=ih-12:w=iw:h=12:color=black@0.5:t=fill`,
        `drawbox=x=0:y=ih-12:w='iw*t/${segDur}':h=12:color=${VIDEO.palette.accent}:t=fill`,
      ].join(",");
      execSync(
        `"${ffmpeg}" -y -loop 1 -framerate ${VIDEO.fps} -i "${esc(slide)}" -i "${esc(audio)}" -vf "${vf2}" -c:v libx264 -preset ${VIDEO.preset} -crf ${VIDEO.crf} -pix_fmt yuv420p -r ${VIDEO.fps} -af apad -c:a aac -b:a 192k -ar 44100 -ac 2 -t ${segDur} -shortest "${esc(out)}"`,
        { stdio: "inherit", timeout: 600_000 }
      );
    }
    results.push({ file: out, durationSec: segDur });
  }
  return results;
}

/** Ghép tất cả đoạn + trộn nhạc nền (ducking) thành MP4 cuối. */
export function concatFinal(
  ffmpeg: string,
  segments: SegmentVideoResult[],
  musicFile: string,
  srtFile: string | null,
  outFile: string
): void {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const listFile = path.join(path.dirname(outFile), "concat.txt");
  const lines = segments.map((s) => `file '${esc(path.resolve(s.file))}'`).join("\n");
  fs.writeFileSync(listFile, lines, "utf-8");

  const totalSec = segments.reduce((a, b) => a + b.durationSec, 0);
  console.log(`[concat] ${segments.length} đoạn, tổng ${totalSec}s (${(totalSec / 60).toFixed(1)} phút)`);

  // Bước 1: concat video (copy codec cho nhanh, sau đó re-encode khi trộn nhạc)
  const tmpConcat = outFile.replace(".mp4", "-concat.mp4");
  execSync(
    `"${ffmpeg}" -y -f concat -safe 0 -i "${esc(listFile)}" -c copy "${esc(tmpConcat)}"`,
    { stdio: "inherit" }
  );

  // Bước 2: trộn nhạc nền ducking + burn phụ đề (nếu có) + faststart
  // sidechaincompress: nhạc bị nén khi có giọng đọc
  const hasSrt = srtFile && fs.existsSync(srtFile);
  let vf = "";
  if (hasSrt) {
    // subtitles filter cần đường dẫn escape
    const srtEsc = srtFile!.replace(/\\/g, "\\\\").replace(/:/g, "\\:").replace(/'/g, "\\'");
    vf = `-vf "subtitles='${srtEsc}':force_style='FontSize=20,PrimaryColour=&HFFFFFF,OutlineColour=&H80000000,BorderStyle=1,Outline=2,Alignment=2,MarginV=40'"`;
  }

  const filterComplex = [
    "[0:a]asplit=2[voice][voice_sc]",
    "[1:a]volume=1.0[music]",
    "[music][voice_sc]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=500[ducked]",
    "[voice][ducked]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]",
  ].join(";");

  const cmd = [
    `"${ffmpeg}" -y`,
    `-i "${esc(tmpConcat)}"`,
    `-stream_loop -1 -i "${esc(musicFile)}"`,
    `-filter_complex "${filterComplex}"`,
    vf,
    `-map 0:v -map "[aout]"`,
    `-c:v libx264 -preset ${VIDEO.preset} -crf ${VIDEO.crf} -pix_fmt yuv420p -r ${VIDEO.fps}`,
    `-c:a aac -b:a 192k -ar 44100 -ac 2`,
    `-movflags +faststart -t ${totalSec} "${esc(outFile)}"`,
  ]
    .filter(Boolean)
    .join(" ");

  try {
    execSync(cmd, { stdio: "inherit", timeout: 21_000_000 });
  } catch (e) {
    console.warn("[concat] trộn nhạc ducking thất bại, fallback amix đơn giản");
    execSync(
      `"${ffmpeg}" -y -i "${esc(tmpConcat)}" -stream_loop -1 -i "${esc(musicFile)}" -filter_complex "[0:a][1:a]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]" ${vf} -map 0:v -map "[aout]" -c:v libx264 -preset ${VIDEO.preset} -crf ${VIDEO.crf} -pix_fmt yuv420p -r ${VIDEO.fps} -c:a aac -b:a 192k -ar 44100 -ac 2 -movflags +faststart -t ${totalSec} "${esc(outFile)}"`,
      { stdio: "inherit", timeout: 21_000_000 }
    );
  }
  try {
    fs.unlinkSync(tmpConcat);
  } catch {}
  const st = fs.statSync(outFile);
  console.log(`[concat] xong: ${outFile} (${(st.size / 1024 / 1024).toFixed(1)} MB)`);
}

import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { courses, totalLessonCards, type Course, type Topic } from "./course.js";

const execFileAsync = promisify(execFile);
const W = 1280;
const H = 720;
const FPS = 30;
const DEFAULT_MINUTES = 104;
const MIN_MINUTES = 91;

type Beat = "idea" | "example" | "answer" | "pitfall";
interface Card { course: Course; topic: Topic; beat: Beat; text: string; }

function xml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function parseArgs(args: string[]): { minutes: number; output: string; plan: boolean } {
  let minutes = Number(process.env.VIDEO_MINUTES ?? DEFAULT_MINUTES);
  let output = process.env.VIDEO_OUTPUT ?? path.join("output", "grade-10-semester-1-review.mp4");
  let plan = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--plan") plan = true;
    else if (args[i] === "--minutes" && args[i + 1]) minutes = Number(args[++i]);
    else if (args[i] === "--output" && args[i + 1]) output = args[++i];
    else throw new Error(`Unknown or incomplete argument: ${args[i]}`);
  }
  if (!Number.isInteger(minutes) || minutes < MIN_MINUTES || minutes > 240) {
    throw new Error(`--minutes must be a whole number from ${MIN_MINUTES} to 240 (got ${minutes}).`);
  }
  return { minutes, output: path.resolve(output), plan };
}

function makeCards(): Card[] {
  const cards: Card[] = [];
  for (const course of courses) for (const topic of course.topics) {
    cards.push(
      { course, topic, beat: "idea", text: topic.idea },
      { course, topic, beat: "example", text: topic.example },
      { course, topic, beat: "answer", text: topic.answer },
      { course, topic, beat: "pitfall", text: topic.pitfall },
    );
  }
  return cards;
}

function wrap(text: string, limit: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > limit) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

export function svgFor(card: Card, index: number, total: number, second: number, duration: number): string {
  const beatLabel: Record<Beat, string> = {
    idea: "01 / HIỂU Ý CỐT LÕI",
    example: "02 / THỬ MỘT TÌNH HUỐNG",
    answer: "03 / TỰ KIỂM TRA ĐÁP ÁN",
    pitfall: "04 / GHI NHỚ ĐIỀU DỄ SAI",
  };
  const lines = wrap(card.text, 61);
  const body = lines.map((line, i) => `<text x="118" y="${330 + i * 53}" class="body">${xml(line)}</text>`).join("");
  const progress = Math.min(100, (second / duration) * 100);
  const pulse = 0.74 + (Math.sin(second * 0.72) + 1) * 0.11;
  const orbitX = 1074 + Math.cos(second * 0.035) * 46;
  const orbitY = 266 + Math.sin(second * 0.035) * 36;
  const mm = String(Math.floor(second / 60)).padStart(2, "0");
  const ss = String(second % 60).padStart(2, "0");
  const accent = card.course.color;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#091322"/><stop offset="0.58" stop-color="#101e31"/><stop offset="1" stop-color="#17162d"/></linearGradient>
      <linearGradient id="line" x1="0" x2="1"><stop stop-color="${accent}"/><stop offset="1" stop-color="#79d9ff"/></linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <pattern id="grid" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M46 0H0V46" fill="none" stroke="#ffffff" stroke-opacity=".035" stroke-width="1"/></pattern>
    </defs>
    <rect width="1280" height="720" fill="url(#bg)"/><rect width="1280" height="720" fill="url(#grid)"/>
    <circle cx="${orbitX.toFixed(1)}" cy="${orbitY.toFixed(1)}" r="${(94 * pulse).toFixed(1)}" fill="${accent}" opacity=".09" filter="url(#glow)"/>
    <circle cx="1074" cy="266" r="82" fill="none" stroke="${accent}" stroke-opacity=".16" stroke-width="2"/>
    <circle cx="1074" cy="266" r="56" fill="none" stroke="${accent}" stroke-opacity=".25" stroke-width="2" stroke-dasharray="3 11"/>
    <path d="M1010 267h128M1074 203v128" stroke="${accent}" stroke-opacity=".22"/>
    <text x="1074" y="280" text-anchor="middle" font-size="42" font-weight="800" fill="${accent}" font-family="Noto Sans, DejaVu Sans, sans-serif">${xml(card.course.shortName)}</text>
    <rect x="76" y="58" width="190" height="38" rx="19" fill="${accent}" fill-opacity=".13" stroke="${accent}" stroke-opacity=".42"/>
    <text x="171" y="83" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="2" fill="${accent}" font-family="Noto Sans, DejaVu Sans, sans-serif">${xml(card.course.name.toUpperCase())}</text>
    <text x="76" y="151" font-size="20" font-weight="700" letter-spacing="2.4" fill="#a9bad0" font-family="Noto Sans, DejaVu Sans, sans-serif">${beatLabel[card.beat]}</text>
    <text x="76" y="219" font-size="38" font-weight="800" fill="#f5f8ff" font-family="Noto Sans, DejaVu Sans, sans-serif">${xml(card.topic.title)}</text>
    <rect x="76" y="251" width="66" height="5" rx="2.5" fill="url(#line)"/>
    ${body}
    <rect x="76" y="570" width="1128" height="1" fill="#ffffff" opacity=".12"/>
    <text x="76" y="611" font-size="16" fill="#a8bad1" font-family="Noto Sans, DejaVu Sans, sans-serif">${xml(card.course.matrix)}</text>
    <text x="76" y="646" font-size="15" fill="#71839d" font-family="Noto Sans, DejaVu Sans, sans-serif">Bài luyện minh hoạ tự biên soạn · Không phải đề thi chính thức</text>
    <text x="1200" y="83" text-anchor="end" font-size="18" font-weight="700" fill="#dce6f4" font-family="Noto Sans, DejaVu Sans, sans-serif">${mm}:${ss}</text>
    <text x="1200" y="116" text-anchor="end" font-size="14" fill="#8292aa" font-family="Noto Sans, DejaVu Sans, sans-serif">NHỊP ${String((second % 60) + 1).padStart(2, "0")} / 60</text>
    <text x="1204" y="646" text-anchor="end" font-size="14" fill="#8292aa" font-family="Noto Sans, DejaVu Sans, sans-serif">${String(index + 1).padStart(2, "0")} / ${total}</text>
    <rect x="0" y="710" width="1280" height="10" fill="#ffffff" opacity=".08"/>
    <rect x="0" y="710" width="${(12.8 * progress).toFixed(2)}" height="10" fill="url(#line)"/>
    <circle cx="${(12.8 * progress).toFixed(2)}" cy="715" r="5" fill="#fff" opacity="${pulse.toFixed(2)}"/>
  </svg>`;
}

async function render(): Promise<void> {
  const { minutes, output, plan } = parseArgs(process.argv.slice(2));
  const duration = minutes * 60;
  const cards = makeCards();
  if (plan) {
    console.log(JSON.stringify({ title: "Ôn tập cuối HKI lớp 10", minutes, durationSeconds: duration, lessonCards: cards.length, frames: duration, fps: FPS, resolution: `${W}x${H}`, subjects: courses.map(({ name, topics }) => ({ name, topics: topics.length })) }, null, 2));
    return;
  }

  const temp = await mkdir(path.join(os.tmpdir(), `grade10-video-${process.pid}`), { recursive: true }).then(() => path.join(os.tmpdir(), `grade10-video-${process.pid}`));
  const framesDir = path.join(temp, "frames");
  await mkdir(framesDir, { recursive: true });
  await mkdir(path.dirname(output), { recursive: true });
  const base = Math.floor(duration / cards.length);
  const extra = duration % cards.length;
  console.log(`Rendering ${minutes} minutes (${duration.toLocaleString()} one-second motion frames), ${cards.length} original study cards.`);
  console.log(`Frame files are temporary; MP4 destination: ${output}`);
  try {
    let elapsed = 0;
    let frameNo = 0;
    for (let cardIndex = 0; cardIndex < cards.length; cardIndex++) {
      const span = base + (cardIndex < extra ? 1 : 0);
      const card = cards[cardIndex];
      for (let local = 0; local < span; local++) {
        const svg = svgFor(card, cardIndex, cards.length, elapsed + local, duration);
        const framePath = path.join(framesDir, `${String(frameNo).padStart(6, "0")}.png`);
        await sharp(Buffer.from(svg)).png({ compressionLevel: 2 }).toFile(framePath);
        frameNo++;
      }
      elapsed += span;
      if ((cardIndex + 1) % 8 === 0 || cardIndex === cards.length - 1) {
        console.log(`Prepared ${cardIndex + 1}/${cards.length} cards · ${Math.round((elapsed / duration) * 100)}% timeline`);
      }
    }

    const audioInputs = [130.81, 196, 261.63, 329.63].flatMap((hz) => ["-f", "lavfi", "-i", `sine=frequency=${hz}:sample_rate=44100:duration=${duration}`]);
    const audioFilters = [
      "[1:a]volume=0.15,lowpass=f=500[a1]",
      "[2:a]volume=0.07,lowpass=f=900[a2]",
      "[3:a]volume=0.05,lowpass=f=1400[a3]",
      "[4:a]volume=0.035,lowpass=f=2000[a4]",
      `[a1][a2][a3][a4]amix=inputs=4:duration=longest:normalize=0,afade=t=in:st=0:d=4,afade=t=out:st=${duration - 6}:d=6[aout]`,
    ].join(";");
    const ffmpegArgs = [
      "-hide_banner", "-y", "-framerate", "1", "-i", path.join(framesDir, "%06d.png"),
      ...audioInputs,
      "-filter_complex", audioFilters,
      "-map", "0:v:0", "-map", "[aout]", "-t", String(duration),
      "-vf", `fps=${FPS},format=yuv420p`, "-c:v", "libx264", "-preset", "veryfast", "-crf", "27",
      "-maxrate", "2M", "-bufsize", "4M", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", output,
    ];
    console.log("Encoding H.264/AAC MP4 with an original synthesized ambient music bed…");
    await execFileAsync("ffmpeg", ffmpegArgs, { maxBuffer: 20 * 1024 * 1024 });
    const { stdout } = await execFileAsync("ffprobe", ["-v", "error", "-show_entries", "format=duration,size", "-of", "default=noprint_wrappers=1", output]);
    console.log(`Finished. ffprobe: ${stdout.trim().replaceAll("\n", " · ")}`);
    if (totalLessonCards !== cards.length) throw new Error("Internal lesson-card count mismatch.");
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    throw error;
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  render().catch((error: unknown) => {
    console.error(error instanceof Error ? error.stack : error);
    process.exitCode = 1;
  });
}

import { spawn } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

type Lesson = { subject: string; unit: string; concept: string; question: string; answer: string };
type Card = { subject: string; unit: string; mode: string; body: string; cue?: string };
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonsPath = path.join(root, 'content', 'lessons.json');

function option(name: string, fallback: string): string {
  const index = process.argv.indexOf(name);
  return index >= 0 ? (process.argv[index + 1] ?? fallback) : fallback;
}
function wrap(text: string, width = 67): string[] {
  const words = text.split(/\s+/u);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if (Array.from(word).length > width) {
      if (line) lines.push(line);
      line = '';
      const chars = Array.from(word);
      while (chars.length > width) lines.push(chars.splice(0, width).join(''));
      line = chars.join('');
      continue;
    }
    if (line && Array.from(`${line} ${word}`).length > width) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}
function escapeFilterPath(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll(':', '\\:').replaceAll("'", "\\'");
}
function runFfmpeg(args: string[], duration: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let tail = '';
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk: string) => {
      tail = (tail + chunk).slice(-6000);
      const match = chunk.match(/time=(\d{2}:\d{2}:\d{2}\.\d+)/);
      if (match) globalThis.process.stdout.write(`\rRendering ${match[1]} / ${formatTime(duration)} `);
    });
    child.on('error', reject);
    child.on('close', (code) => {
      globalThis.process.stdout.write('\n');
      if (code === 0) resolve();
      else reject(new Error(`FFmpeg exited with code ${code}.\n${tail}`));
    });
  });
}
function formatTime(seconds: number): string {
  const total = Math.round(seconds);
  return `${String(Math.floor(total / 3600)).padStart(2, '0')}:${String(Math.floor((total % 3600) / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
function makeCards(lessons: Lesson[]): Card[] {
  return lessons.flatMap((lesson) => [
    { subject: lesson.subject, unit: lesson.unit, mode: '01  /  NẮM Ý CHÍNH', body: lesson.concept, cue: 'Ghi lại công thức hoặc một từ khóa quan trọng.' },
    { subject: lesson.subject, unit: lesson.unit, mode: '02  /  TỰ THỬ TRƯỚC KHI XEM ĐÁP ÁN', body: lesson.question, cue: 'Tạm dừng video và tự làm trong 30 giây.' },
    { subject: lesson.subject, unit: lesson.unit, mode: '03  /  LỜI GIẢI & CÁCH TỰ KIỂM', body: lesson.answer, cue: 'Đối chiếu từng bước; ghi lại lỗi mình dễ mắc.' },
  ]);
}

async function main(): Promise<void> {
  const preview = process.argv.includes('--preview');
  const requestedSubject = option('--subject', 'all').toLowerCase();
  const out = path.resolve(root, option('--out', preview ? 'artifacts/preview.mp4' : 'dist/grade10-semester-review.mp4'));
  const slideSeconds = Math.max(30, Math.min(180, Number(option('--seconds-per-slide', '84')) || 84));
  const source = JSON.parse(await readFile(lessonsPath, 'utf8')) as Lesson[];
  const subjectPrefix: Record<string, string> = {
    math: 'toán', literature: 'ngữ văn', vietnamese: 'ngữ văn', english: 'english', physics: 'vật lý', phys: 'vật lý',
  };
  const prefix = subjectPrefix[requestedSubject] ?? requestedSubject;
  const lessons = requestedSubject === 'all'
    ? source
    : source.filter((lesson) => lesson.subject.toLowerCase().startsWith(prefix));
  if (lessons.length === 0) throw new Error(`No lessons matched --subject ${requestedSubject}. Try math, english, literature, or all.`);

  let cards = makeCards(lessons);
  if (preview) cards = cards.slice(0, 9);
  const duration = cards.length * slideSeconds;
  if (!preview && duration < 90 * 60) {
    throw new Error(`Safety check stopped a short full video (${formatTime(duration)}). Full exports must exceed 90 minutes.`);
  }
  const temp = path.join(path.dirname(out), 'render-work');
  await rm(temp, { recursive: true, force: true });
  await mkdir(temp, { recursive: true });
  await mkdir(path.dirname(out), { recursive: true });

  const font = process.env.VIDEO_FONT ?? '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
  const filters = [
    "drawbox=x='mod(t*54,1450)-180':y=135:w=210:h=3:color=0x67e8d0@0.30:t=fill",
    "drawbox=x=800:y=78:w=400:h=2:color=0x24354a@0.95:t=fill",
    `drawtext=fontfile=${escapeFilterPath(font)}:text='●':fontcolor=0x67e8d0:fontsize=20:x='800+380*t/${duration}':y=59`,
    `drawtext=fontfile=${escapeFilterPath(font)}:text='ÔN TẬP CUỐI KÌ I  ·  LỚP 10':fontcolor=0x9db1c8:fontsize=22:x=82:y=48`,
    `drawtext=fontfile=${escapeFilterPath(font)}:text='TỰ HỌC CÓ CHIẾN LƯỢC  /  VÍ DỤ TỰ BIÊN SOẠN':fontcolor=0x72839a:fontsize=17:x=82:y=674`,
  ];
  for (let index = 0; index < cards.length; index += 1) {
    const card = cards[index]!;
    const start = index * slideSeconds;
    const end = start + slideSeconds;
    const file = path.join(temp, `card-${String(index + 1).padStart(3, '0')}.txt`);
    const text = [card.subject, card.unit, '', card.body, '', card.cue ?? '', '', `${String(index + 1).padStart(2, '0')}  /  ${String(cards.length).padStart(2, '0')}     ·     ${card.mode}`]
      .flatMap((line) => line ? wrap(line) : ['']).join('\n');
    await writeFile(file, text, 'utf8');
    const fade = `if(lt(t-${start},0.75),(t-${start})/0.75,1)`;
    const motion = `166-4*sin((t-${start})*1.1)`;
    filters.push(
      `drawtext=fontfile=${escapeFilterPath(font)}:textfile=${escapeFilterPath(file)}:fontcolor=0xf3f6fc:fontsize=27:line_spacing=12:x=(w-text_w)/2:y='${motion}':alpha='${fade}':box=1:boxcolor=0x111f34@0.94:boxborderw=30:enable='between(t,${start},${end})'`,
    );
  }

  // A quiet, original ambient chord bed: deliberately no third-party/trending-track samples.
  const audio = '0.010*(sin(2*PI*130.81*t)+0.7*sin(2*PI*164.81*t)+0.48*sin(2*PI*196.00*t)+0.42*sin(2*PI*261.63*t))*(0.76+0.24*sin(2*PI*0.08*t))';
  const filter = `[0:v]${filters.join(',')}[v];[1:a]afade=t=in:st=0:d=3,afade=t=out:st=${Math.max(3, duration - 5)}:d=5,volume=0.68[a]`;
  const args = [
    '-hide_banner', '-y', '-f', 'lavfi', '-i', `color=c=0x081225:s=1280x720:r=24:d=${duration}`,
    '-f', 'lavfi', '-i', `aevalsrc=${audio}:s=44100:d=${duration}`,
    '-filter_complex', filter, '-map', '[v]', '-map', '[a]', '-t', String(duration),
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '25', '-pix_fmt', 'yuv420p',
    '-r', '24', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', '-shortest', out,
  ];
  console.log(`Lessons: ${lessons.length} | cards: ${cards.length} | runtime: ${formatTime(duration)} | output: ${out}`);
  await runFfmpeg(args, duration);
  await rm(temp, { recursive: true, force: true });
  console.log(`Done: ${out}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

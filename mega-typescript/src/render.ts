import * as fs from 'node:fs';
import * as path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { Slide, Subject, SUBJECT_ORDER } from './model';
import { ensureDir } from './design';

const FFMPEG = process.env.FFMPEG_BIN || 'ffmpeg';
const FPS = 30;

interface Manifest {
  totalSeconds: number;
  slidesData: Slide[];
}

function loadManifest(): Manifest {
  const p = path.join('out', 'manifest.json');
  if (!fs.existsSync(p)) {
    console.error('Thieu out/manifest.json - hay chay "npm run slides" truoc.');
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(p, 'utf8')) as Manifest;
}

function runFfmpeg(args: string[], label: string): void {
  const res = spawnSync(FFMPEG, args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (res.error) {
    console.error(`Khong chay duoc ffmpeg (${label}): ${res.error.message}`);
    console.error('Can cai ffmpeg (tren GitHub Actions ubuntu-latest da co san).');
    process.exit(1);
  }
  if (res.status !== 0) {
    console.error(`ffmpeg loi o ${label} (exit ${res.status}):`);
    console.error((res.stderr || '').split('\n').slice(-25).join('\n'));
    process.exit(1);
  }
}

function encodeSlide(slide: Slide, duration: number, outFile: string, music: string): void {
  if (!fs.existsSync(slide.png)) {
    console.error(`Thieu slide PNG: ${slide.png} (cwd=${process.cwd()})`);
    process.exit(1);
  }
  const frames = Math.max(Math.round(duration * FPS), FPS);
  const zoomIn = slide.index % 2 === 0;
  // Hieu ung lien tuc tung giay: zoompan zoom/chu thu nho dan theo frame + nhip sang eq moi giay.
  const zExpr = zoomIn
    ? `min(1.09,1.015+0.075*on/${frames})`
    : `max(1.015,1.09-0.075*on/${frames})`;
  const fadeOutStart = Math.max(0, duration - 0.35);
  const audioFadeOut = Math.max(0, duration - 0.8);
  const filter =
    `[0:v]scale=2560:1440:flags=lanczos,` +
    `zoompan=z='${zExpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1280x720:fps=${FPS},` +
    `fade=t=in:st=0:d=0.35,fade=t=out:st=${fadeOutStart.toFixed(2)}:d=0.35,` +
    `format=yuv420p[v];` +
    `[1:a]aresample=44100,aformat=sample_fmts=fltp,` +
    `volume=0.13,atrim=0:${duration.toFixed(2)},afade=t=in:st=0:d=0.8,afade=t=out:st=${audioFadeOut.toFixed(2)}:d=0.8[a]`;

  runFfmpeg(
    [
      '-v', 'error',
      '-y',
      '-i', slide.png,
      '-stream_loop', '-1',
      '-i', music,
      '-filter_complex', filter,
      '-map', '[v]',
      '-map', '[a]',
      '-t', duration.toFixed(2),
      '-r', String(FPS),
      '-c:v', 'libx264',
      '-preset', 'veryfast',
      '-crf', '23',
      '-ac', '2',
      '-c:a', 'aac',
      '-b:a', '112k',
      outFile,
    ],
    slide.id,
  );
}

function concatClips(clips: string[], outFile: string, label: string): void {
  const listFile = `${outFile}.txt`;
  fs.writeFileSync(listFile, clips.map((c) => `file '${path.resolve(c)}'`).join('\n'));
  runFfmpeg(
    ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', '-movflags', '+faststart', outFile],
    label,
  );
}

function renderSlides(slides: Slide[], opts: { sampleSeconds?: number; clipDir: string }): string[] {
  ensureDir(opts.clipDir);
  const music = path.join('out', 'music-loop.wav');
  if (!fs.existsSync(music)) {
    console.error('Thieu out/music-loop.wav - hay chay "npm run slides" truoc.');
    process.exit(1);
  }
  const clips: string[] = [];
  slides.forEach((slide, i) => {
    const dur = opts.sampleSeconds ? Math.min(slide.duration, opts.sampleSeconds) : slide.duration;
    const clip = path.join(opts.clipDir, `${String(i + 1).padStart(3, '0')}-${slide.id}.mp4`);
    console.log(`[${i + 1}/${slides.length}] ${slide.subject} ${slide.id} (${dur}s)`);
    encodeSlide(slide, dur, clip, music);
    clips.push(clip);
  });
  return clips;
}

function probeDuration(file: string): number | null {
  const ffprobe = process.env.FFPROBE_BIN || 'ffprobe';
  const res = spawnSync(
    ffprobe,
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file],
    { encoding: 'utf8' },
  );
  if (res.status !== 0) return null;
  const v = parseFloat((res.stdout || '').trim());
  return Number.isFinite(v) ? v : null;
}

function main(): void {
  const args = process.argv.slice(2);
  ensureDir('out/parts');

  if (args.includes('--assemble')) {
    const manifest = loadManifest();
    const parts = SUBJECT_ORDER.map((s) => path.join('out', 'parts', `${s}.mp4`)).filter((p) => fs.existsSync(p));
    if (!parts.length) {
      console.error('Khong co part nao trong out/parts/.');
      process.exit(1);
    }
    console.log('Ghep cac phan:', parts.join(', '));
    concatClips(parts, path.join('out', 'final.mp4'), 'assemble');
    const dur = probeDuration(path.join('out', 'final.mp4'));
    const sha = createHash('sha256').update(fs.readFileSync(path.join('out', 'final.mp4'))).digest('hex');
    fs.writeFileSync(
      path.join('out', 'final-info.json'),
      JSON.stringify({ durationSeconds: dur, manifestSeconds: manifest.totalSeconds, sha256: sha }, null, 2),
    );
    console.log(`FINAL_DURATION=${dur} sha256=${sha}`);
    if (dur !== null && dur < 5400) {
      console.error('Canh bao: video ngan hon 90 phut!');
      process.exit(1);
    }
    return;
  }

  const manifest = loadManifest();

  if (args.includes('--sample')) {
    const picked: Slide[] = [];
    for (const s of SUBJECT_ORDER) {
      const first = manifest.slidesData.find((x) => x.subject === s && x.kind === 'Q');
      if (first) picked.push(first);
    }
    const ans = manifest.slidesData.find((x) => x.subject === 'Toan' && x.kind === 'A');
    if (ans) picked.push(ans);
    const clips = renderSlides(picked, { sampleSeconds: 6, clipDir: 'out/sample-clips' });
    concatClips(clips, path.join('out', 'sample.mp4'), 'sample');
    console.log('Sample xong: out/sample.mp4');
    return;
  }

  const subjectArg = args.find((a) => a.startsWith('--subject='))?.slice('--subject='.length) as Subject | undefined;
  const all = manifest.slidesData.filter((s) => !subjectArg || s.subject === subjectArg);
  if (!all.length) {
    console.error(`Khong co slide nao cho subject=${subjectArg}`);
    process.exit(1);
  }
  const name = subjectArg ?? 'all';
  const clips = renderSlides(all, { clipDir: `out/clips-${name}` });
  concatClips(clips, path.join('out', 'parts', `${name}.mp4`), `subject-${name}`);
  console.log(`Xong phan ${name}: out/parts/${name}.mp4`);
}

main();

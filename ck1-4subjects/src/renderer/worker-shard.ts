import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { resolveFfmpegBin } from '../audio/mixer.js';
import { PALETTES, VIDEO_DEFAULTS } from '../config.js';
import { computeChapters, getCourse } from '../content/index.js';
import { ensureFontsRegistered } from '../fonts.js';
import type { SubjectId } from '../types.js';
import { renderFrame, type RenderContext } from '../visual/scene-renderer.js';

interface ShardArgs {
  subject: SubjectId;
  startScene: number;
  endScene: number; // exclusive
  outPath: string;
  fps: number;
  width: number;
  height: number;
  crf: number;
  preset: string;
  maxRateKbps: number;
  maxDurationSec?: number;
}

function parseArgs(): ShardArgs {
  const raw = process.argv[2];
  if (!raw) throw new Error('Missing shard JSON argument');
  return JSON.parse(fs.existsSync(raw) ? fs.readFileSync(raw, 'utf8') : raw) as ShardArgs;
}

function writeBuffer(stream: NodeJS.WritableStream, buf: Buffer): Promise<void> {
  return new Promise((resolve, reject) => {
    const ok = stream.write(buf);
    if (ok) {
      resolve();
    } else {
      const onDrain = () => {
        stream.off('error', onErr);
        resolve();
      };
      const onErr = (err: Error) => {
        stream.off('drain', onDrain);
        reject(err);
      };
      stream.once('drain', onDrain);
      stream.once('error', onErr);
    }
  });
}

async function main(): Promise<void> {
  const args = parseArgs();
  ensureFontsRegistered();

  const course = getCourse(args.subject);
  const { chapters, totalDurationSec } = computeChapters(course);

  // Precompute global start time per scene index
  const starts: number[] = [];
  let cursor = 0;
  for (const sc of course.scenes) {
    starts.push(cursor);
    cursor += sc.durationSec;
  }

  const canvas = createCanvas(args.width, args.height);
  const ctx = canvas.getContext('2d');
  const ffmpeg = resolveFfmpegBin();

  const ff = spawn(
    ffmpeg,
    [
      '-y',
      '-loglevel', 'error',
      '-f', 'rawvideo',
      '-pix_fmt', 'rgba',
      '-s', `${args.width}x${args.height}`,
      '-r', String(args.fps),
      '-i', 'pipe:0',
      '-an',
      '-c:v', 'libx264',
      '-preset', args.preset,
      '-crf', String(args.crf),
      '-maxrate', `${args.maxRateKbps}k`,
      '-bufsize', `${args.maxRateKbps * 2}k`,
      '-pix_fmt', 'yuv420p',
      '-threads', '2',
      '-movflags', '+faststart',
      args.outPath,
    ],
    { stdio: ['pipe', 'ignore', 'pipe'] },
  );

  let stderrBuf = '';
  ff.stderr.on('data', (d) => {
    stderrBuf += String(d);
  });

  const ffDone = new Promise<void>((resolve, reject) => {
    ff.on('error', reject);
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg shard exited ${code}: ${stderrBuf.slice(-800)}`));
    });
  });

  let framesWritten = 0;
  const maxFrames = args.maxDurationSec
    ? Math.max(1, Math.round(args.maxDurationSec * args.fps))
    : Number.POSITIVE_INFINITY;
  const t0 = Date.now();

  const rc: RenderContext = {
    subjectId: course.id,
    subjectLabel: course.subjectLabel,
    palette: PALETTES[course.id],
    chapters,
    totalDurationSec,
    sceneCount: course.scenes.length,
    width: args.width,
    height: args.height,
  };

  for (let i = args.startScene; i < args.endScene && framesWritten < maxFrames; i++) {
    const sc = course.scenes[i];
    const sceneFrames = Math.max(1, Math.round(sc.durationSec * args.fps));
    const sceneStart = starts[i];

    for (let f = 0; f < sceneFrames && framesWritten < maxFrames; f++) {
      const localSec = f / args.fps;

      renderFrame(ctx, rc, sc, i, sceneStart, localSec);

      const raw = canvas.data();
      await writeBuffer(ff.stdin, raw);
      framesWritten++;
    }

    if ((i - args.startScene) % 10 === 0 || i === args.endScene - 1) {
      const elapsed = Math.max(0.1, (Date.now() - t0) / 1000);
      console.log(
        `[shard ${args.startScene}..${args.endScene - 1}] scene ${i + 1}/${course.scenes.length} | ${framesWritten} frames | ${(framesWritten / elapsed).toFixed(1)} fps`,
      );
    }
  }

  ff.stdin.end();
  await ffDone;
  const elapsed = (Date.now() - t0) / 1000;
  console.log(
    `[shard ${args.startScene}..${args.endScene - 1}] DONE ${framesWritten} frames in ${elapsed.toFixed(1)}s (${(framesWritten / Math.max(0.1, elapsed)).toFixed(1)} fps) -> ${args.outPath}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

export { VIDEO_DEFAULTS };

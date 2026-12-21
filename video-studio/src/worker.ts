import { spawn } from 'child_process';
import * as ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import { buildTimelineFull } from './timeline';
import { renderFrameJpeg } from './render/frame';
import { FPS } from './theme';

/** Worker con: render dải frame [fs, fe) -> mp4 bằng cách bơm JPEG vào ffmpeg */
async function main() {
  const arg = (name: string, def = '') => {
    const i = process.argv.indexOf(name);
    return i >= 0 ? process.argv[i + 1] : def;
  };
  const fs0 = Number(arg('--fs', '0'));
  const fe = Number(arg('--fe', '0'));
  const out = arg('--out', '/tmp/chunk.mp4');
  const quality = Number(arg('--quality', '0.92'));

  if (!fe || fe <= fs0) {
    console.error('worker: invalid range');
    process.exit(1);
  }

  const tl = buildTimelineFull();
  const ff = ffmpegInstaller.path;

  const child = spawn(
    ff,
    [
      '-y',
      '-f', 'image2pipe',
      '-framerate', String(FPS),
      '-i', 'pipe:0',
      '-c:v', 'libx264',
      '-preset', 'veryfast',
      '-crf', '22',
      '-maxrate', '750k',
      '-bufsize', '1500k',
      '-pix_fmt', 'yuv420p',
      '-r', String(FPS),
      '-g', String(FPS * 2),
      '-threads', '1',
      '-movflags', '+faststart',
      out,
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] }
  );

  const t0 = Date.now();
  let count = 0;

  const done = new Promise<void>((resolve, reject) => {
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error('ffmpeg exit ' + code))));
    child.on('error', reject);
  });

  const stdin = child.stdin;
  for (let f = fs0; f < fe; f++) {
    const jpeg = renderFrameJpeg(tl, f, quality);
    if (!stdin.write(jpeg)) {
      await new Promise<void>((r) => stdin.once('drain', () => r()));
    }
    count++;
    if (count % 300 === 0) {
      const elapsed = (Date.now() - t0) / 1000;
      const fps = count / elapsed;
      const remain = (fe - fs0 - count) / Math.max(1, fps);
      process.stdout.write(
        `[worker] ${count}/${fe - fs0} frames · ${fps.toFixed(1)} fps · còn ~${remain.toFixed(0)}s\n`
      );
    }
  }
  stdin.end();
  await done;
  const elapsed = (Date.now() - t0) / 1000;
  console.log(
    `[worker] DONE ${fs0}-${fe} · ${count} frames · ${elapsed.toFixed(1)}s · ${(count / elapsed).toFixed(1)} fps`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

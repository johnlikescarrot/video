import { createCanvas } from '@napi-rs/canvas';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { synthesizeShardAudio } from '../audio/composer.js';
import { ALL_SHARDS, TOTAL_DURATION_SEC, getShardStartOffset } from '../data/index.js';
import { renderFrame } from './scenes.js';
import { FPS, H, W } from './theme.js';

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && idx + 1 < process.argv.length) return process.argv[idx + 1];
  return undefined;
}

async function main(): Promise<void> {
  const shardId = getArg('--shard') ?? '00';
  const outDir = getArg('--out') ?? 'out';
  const stillsMode = process.argv.includes('--stills');
  const previewMode = process.argv.includes('--preview');
  const previewSec = Number(getArg('--seconds') ?? '8');

  const shard = ALL_SHARDS.find((s) => s.id === shardId);
  if (!shard) {
    throw new Error(`Unknown shard id: ${shardId}. Valid: ${ALL_SHARDS.map((s) => s.id).join(', ')}`);
  }

  fs.mkdirSync(outDir, { recursive: true });
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const shardStartGlobal = getShardStartOffset(shard.id);

  if (stillsMode) {
    console.log(`[stills] Rendering sample PNG frames for shard ${shard.id} (${shard.chapterTitle})...`);
    let cursor = 0;
    const picked = shard.scenes.filter((_, i) => i === 0 || i === Math.floor(shard.scenes.length / 2) || i === shard.scenes.length - 1);
    for (const s of picked) {
      const idx = shard.scenes.indexOf(s);
      const localT = Math.min(s.durationSec * 0.65, 6.5);
      const start = shard.scenes.slice(0, idx).reduce((a, x) => a + x.durationSec, 0);
      renderFrame(ctx, {
        shard,
        scene: s,
        sceneIndex: idx,
        localT,
        shardT: start + localT,
        globalT: shardStartGlobal + start + localT,
        totalGlobalSec: TOTAL_DURATION_SEC,
        audioEnergy: 0.62,
      });
      const outPng = path.join(outDir, `still-shard${shard.id}-scene${idx}.png`);
      fs.writeFileSync(outPng, canvas.toBuffer('image/png'));
      console.log(`  saved ${outPng}`);
      cursor += s.durationSec;
    }
    void cursor;
    return;
  }

  const shardDuration = shard.scenes.reduce((a, s) => a + s.durationSec, 0);
  const renderDuration = previewMode ? Math.min(shardDuration, previewSec) : shardDuration;
  const totalFrames = Math.ceil(renderDuration * FPS);

  console.log(`[shard ${shard.id}] Synthesizing 48kHz stereo soundtrack (${shardDuration}s, ${shard.subject})...`);
  const tAudio0 = Date.now();
  const wavPath = path.join(outDir, `audio-${shard.id}.wav`);
  const audio = synthesizeShardAudio(shard, wavPath, FPS);
  console.log(`[shard ${shard.id}] Audio ready in ${((Date.now() - tAudio0) / 1000).toFixed(1)}s`);

  const mp4Path = path.join(outDir, `shard-${shard.id}-${shard.subject}.mp4`);
  const ffmpegArgs = [
    '-y',
    '-f', 'rawvideo',
    '-pix_fmt', 'rgba',
    '-s', `${W}x${H}`,
    '-r', String(FPS),
    '-i', 'pipe:0',
    '-i', wavPath,
    '-t', String(renderDuration),
    '-c:v', 'libx264',
    '-preset', 'veryfast',
    '-profile:v', 'high',
    '-level', '4.1',
    '-pix_fmt', 'yuv420p',
    '-b:v', '2050k',
    '-maxrate', '2450k',
    '-bufsize', '4100k',
    '-g', String(FPS * 2),
    '-keyint_min', String(FPS),
    '-sc_threshold', '0',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ar', '48000',
    '-ac', '2',
    '-movflags', '+faststart',
    '-shortest',
    mp4Path,
  ];

  console.log(`[shard ${shard.id}] Rendering ${totalFrames} frames (${renderDuration}s @ ${W}x${H} ${FPS}fps) -> ${mp4Path}`);
  const tVid0 = Date.now();
  const ff = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
  let stderrTail = '';
  ff.stderr.on('data', (chunk: Buffer) => {
    stderrTail = (stderrTail + chunk.toString()).slice(-3000);
  });

  const ffExit = new Promise<number>((resolve, reject) => {
    ff.on('error', reject);
    ff.on('close', (code) => resolve(code ?? 1));
  });

  // Precompute cumulative scene end timestamps for O(1) lookup
  const sceneStarts: number[] = [];
  let acc = 0;
  for (const s of shard.scenes) {
    sceneStarts.push(acc);
    acc += s.durationSec;
  }

  let sIdx = 0;
  for (let f = 0; f < totalFrames; f++) {
    const shardT = f / FPS;
    while (sIdx + 1 < shard.scenes.length && shardT >= sceneStarts[sIdx + 1]) {
      sIdx++;
    }
    const scene = shard.scenes[sIdx];
    const localT = shardT - sceneStarts[sIdx];
    const energy = audio.energyPerFrame[Math.min(audio.energyPerFrame.length - 1, f)] ?? 0.3;

    renderFrame(ctx, {
      shard,
      scene,
      sceneIndex: sIdx,
      localT,
      shardT,
      globalT: shardStartGlobal + shardT,
      totalGlobalSec: TOTAL_DURATION_SEC,
      audioEnergy: energy,
    });

    const raw = canvas.data();
    const ok = ff.stdin.write(raw);
    if (!ok) {
      await new Promise<void>((res) => ff.stdin.once('drain', () => res()));
    }

    if (f > 0 && f % (FPS * 30) === 0) {
      const elapsed = (Date.now() - tVid0) / 1000;
      const rate = f / Math.max(0.001, elapsed);
      console.log(`  [shard ${shard.id}] ${f}/${totalFrames} (${((f / totalFrames) * 100).toFixed(1)}%) · ${rate.toFixed(1)} fps`);
    }
  }

  ff.stdin.end();
  const code = await ffExit;
  if (code !== 0) {
    throw new Error(`ffmpeg failed (code ${code}): ${stderrTail}`);
  }

  // Cleanup temp WAV to save runner disk
  fs.rmSync(wavPath, { force: true });
  const stat = fs.statSync(mp4Path);
  const elapsed = (Date.now() - tVid0) / 1000;
  console.log(
    `[shard ${shard.id}] DONE in ${elapsed.toFixed(1)}s (${(totalFrames / elapsed).toFixed(1)} fps) · ${(stat.size / (1024 * 1024)).toFixed(2)} MB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

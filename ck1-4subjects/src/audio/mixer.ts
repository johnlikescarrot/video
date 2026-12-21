import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import type { SubjectCourse } from '../types.js';
import { generateMusicBedWav, generateRevealChimeWav } from './music-engine.js';

export interface AudioMixResult {
  audioPath: string;
  musicBedPaths: string[];
  ttsClipsOk: number;
  ttsClipsTotal: number;
}

function runCmd(cmd: string, args: string[], timeoutMs = 600_000): { status: number; stdout: string; stderr: string } {
  const res = spawnSync(cmd, args, { encoding: 'utf8', timeout: timeoutMs, maxBuffer: 20 * 1024 * 1024 });
  return {
    status: res.status ?? 1,
    stdout: res.stdout ?? '',
    stderr: res.stderr ?? '',
  };
}

export function resolveFfmpegBin(): string {
  return process.env.FFMPEG_BIN?.trim() || 'ffmpeg';
}

export function resolveFfprobeBin(): string {
  return process.env.FFPROBE_BIN?.trim() || 'ffprobe';
}

/**
 * Generates 3 unique procedural music bed movements per subject + optional edge-tts narration,
 * mixes them cleanly into one full-length AAC M4A soundtrack matching totalDurationSec exactly.
 */
export function buildSoundtrack(
  course: SubjectCourse,
  totalDurationSec: number,
  workDir: string,
  opts: { ttsMode: 'edge' | 'none'; pythonBin?: string; ttsConcurrency?: number; maxTtsScenes?: number },
): AudioMixResult {
  fs.mkdirSync(workDir, { recursive: true });
  const ffmpeg = resolveFfmpegBin();

  // 1. Synthesize 3 evolving musical movements (pure TS, copyright-free!)
  const bedPaths: string[] = [];
  for (let v = 0; v < 3; v++) {
    const p = path.join(workDir, `music-v${v}.wav`);
    if (!fs.existsSync(p)) {
      generateMusicBedWav(course, p, v, 16);
    }
    bedPaths.push(p);
  }
  const chimePath = path.join(workDir, 'reveal-chime.wav');
  if (!fs.existsSync(chimePath)) {
    generateRevealChimeWav(chimePath);
  }

  // 2. Concatenate looped music beds to cover full video length smoothly
  const concatList = path.join(workDir, 'music-list.txt');
  const lines: string[] = [];
  const approxBedSec = 42; // safe lower bound for 16 bars at <= 108 BPM
  const loopsNeeded = Math.ceil(totalDurationSec / approxBedSec) + 2;
  for (let i = 0; i < loopsNeeded; i++) {
    lines.push(`file '${bedPaths[i % bedPaths.length].replace(/'/g, "'\\''")}'`);
  }
  fs.writeFileSync(concatList, lines.join('\n'), 'utf8');

  const fullMusicWav = path.join(workDir, 'music-full.m4a');
  const fadeOutSt = Math.max(1, totalDurationSec - 5);
  const musicRes = runCmd(
    ffmpeg,
    [
      '-y',
      '-f', 'concat',
      '-safe', '0',
      '-i', concatList,
      '-t', totalDurationSec.toFixed(3),
      '-af', `afade=t=in:st=0:d=3,afade=t=out:st=${fadeOutSt.toFixed(2)}:d=5,volume=0.82`,
      '-c:a', 'aac',
      '-b:a', '192k',
      '-ar', '48000',
      '-ac', '2',
      fullMusicWav,
    ],
    600_000,
  );
  if (musicRes.status !== 0) {
    throw new Error(`FFmpeg music concat failed: ${musicRes.stderr.slice(-800)}`);
  }

  // 3. Optional Vietnamese/English TTS narration synced to every scene start!
  let ttsOk = 0;
  const ttsDir = path.join(workDir, 'tts');
  let cursor = 0;
  const sceneStarts = course.scenes.map((sc) => {
    const start = cursor;
    cursor += sc.durationSec;
    return { scene: sc, start };
  });

  const targetScenes = opts.maxTtsScenes ? sceneStarts.slice(0, opts.maxTtsScenes) : sceneStarts;
  if (opts.ttsMode === 'edge') {
    const manifestPath = path.join(workDir, 'tts-manifest.json');
    const items = targetScenes.map(({ scene }, idx) => ({
      id: scene.id,
      text: scene.narration,
      lang: scene.narrationLang,
      alt: idx % 2 === 1 && scene.kind === 'dialogue',
    }));
    fs.writeFileSync(manifestPath, JSON.stringify(items, null, 2), 'utf8');
    const py = opts.pythonBin || 'python3';
    const script = path.resolve('src/audio/tts.py');
    const ttsRes = runCmd(py, [script, manifestPath, ttsDir, String(opts.ttsConcurrency ?? 4)], 1_200_000);
    if (ttsRes.status === 0) {
      try {
        const summary = JSON.parse(ttsRes.stdout.trim().split('\n').pop() ?? '{}');
        ttsOk = Number(summary.ok ?? 0);
        console.log(`[audio] edge-tts completed: ${ttsOk}/${items.length} clips OK`);
      } catch {
        console.log('[audio] edge-tts output:', ttsRes.stdout.trim().slice(0, 200));
      }
    } else {
      console.warn('[audio] edge-tts skipped/failed (falling back to music-only bed):', ttsRes.stderr.slice(0, 300));
    }
  }

  const finalAudioPath = path.join(workDir, 'soundtrack-final.m4a');

  // If we have synthesized TTS clips, assemble a single voiceover track via concat demuxer with silence padding
  // (MUCH faster and safer than 200+ adelay filter inputs in FFmpeg!)
  const ffprobe = resolveFfprobeBin();
  const validClips = targetScenes
    .map(({ scene, start }) => {
      const mp3 = path.join(ttsDir, `${scene.id}.mp3`);
      if (!fs.existsSync(mp3) || fs.statSync(mp3).size < 800) return null;
      return { scene, start, mp3 };
    })
    .filter((x): x is { scene: SubjectCourse['scenes'][number]; start: number; mp3: string } => x !== null);

  if (validClips.length === 0) {
    fs.copyFileSync(fullMusicWav, finalAudioPath);
    return {
      audioPath: finalAudioPath,
      musicBedPaths: bedPaths,
      ttsClipsOk: 0,
      ttsClipsTotal: targetScenes.length,
    };
  }

  console.log(`[audio] Assembling ${validClips.length} narration clips with sidechain-style music ducking...`);
  const voiceList: string[] = [];
  const segDir = path.join(workDir, 'voice-segs');
  fs.mkdirSync(segDir, { recursive: true });
  let tCursor = 0;

  // Build uniform 48kHz stereo voice WAV segments aligned to exact scene starts
  let segIdx = 0;
  for (const clip of validClips) {
    const gap = clip.start - tCursor;
    if (gap > 0.08) {
      const sil = path.join(segDir, `sil-${segIdx++}.wav`);
      runCmd(ffmpeg, ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', gap.toFixed(3), '-c:a', 'pcm_s16le', sil], 30_000);
      voiceList.push(`file '${sil.replace(/'/g, "'\\''")}'`);
      tCursor += gap;
    }
    const maxClipDur = Math.max(0.5, clip.scene.durationSec - 0.25);
    const segWav = path.join(segDir, `vo-${segIdx++}.wav`);
    const conv = runCmd(
      ffmpeg,
      ['-y', '-i', clip.mp3, '-t', maxClipDur.toFixed(3), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', segWav],
      30_000,
    );
    if (conv.status === 0 && fs.existsSync(segWav)) {
      const pr = runCmd(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', segWav], 10_000);
      const dur = parseFloat(pr.stdout.trim()) || maxClipDur;
      voiceList.push(`file '${segWav.replace(/'/g, "'\\''")}'`);
      tCursor += dur;
    }
  }
  const tail = totalDurationSec - tCursor;
  if (tail > 0.1) {
    const silEnd = path.join(segDir, `sil-end.wav`);
    runCmd(ffmpeg, ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', tail.toFixed(3), '-c:a', 'pcm_s16le', silEnd], 30_000);
    voiceList.push(`file '${silEnd.replace(/'/g, "'\\''")}'`);
  }

  const voiceListPath = path.join(workDir, 'voice-list.txt');
  fs.writeFileSync(voiceListPath, voiceList.join('\n'), 'utf8');
  const voiceFull = path.join(workDir, 'voice-full.wav');
  const catRes = runCmd(ffmpeg, ['-y', '-f', 'concat', '-safe', '0', '-i', voiceListPath, '-t', totalDurationSec.toFixed(3), '-c:a', 'pcm_s16le', voiceFull], 300_000);
  if (catRes.status !== 0) {
    console.warn('[audio] voice concat failed, keeping music-only:', catRes.stderr.slice(-300));
    fs.copyFileSync(fullMusicWav, finalAudioPath);
  } else {
    // Mix ducked music (0.28 under voice via sidechaincompress!) + crisp voiceover
    const mixRes = runCmd(
      ffmpeg,
      [
        '-y',
        '-i', fullMusicWav,
        '-i', voiceFull,
        '-filter_complex',
        '[0:a]volume=0.34[m];[1:a]volume=1.18,asplit=2[vo][sc];[m][sc]sidechaincompress=threshold=0.025:ratio=6:attack=40:release=320[ducked];[ducked][vo]amix=inputs=2:duration=first:dropout_transition=0,alimiter=limit=0.95[out]',
        '-map', '[out]',
        '-t', totalDurationSec.toFixed(3),
        '-c:a', 'aac',
        '-b:a', '192k',
        '-ar', '48000',
        '-ac', '2',
        finalAudioPath,
      ],
      600_000,
    );
    if (mixRes.status !== 0) {
      console.warn('[audio] mix failed, keeping music-only:', mixRes.stderr.slice(-300));
      fs.copyFileSync(fullMusicWav, finalAudioPath);
    }
  }

  return {
    audioPath: finalAudioPath,
    musicBedPaths: bedPaths,
    ttsClipsOk: validClips.length,
    ttsClipsTotal: targetScenes.length,
  };
}

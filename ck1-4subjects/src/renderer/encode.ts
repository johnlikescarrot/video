import { execFile, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { buildSoundtrack, resolveFfmpegBin, resolveFfprobeBin } from '../audio/mixer.js';
import { VIDEO_DEFAULTS } from '../config.js';
import { computeChapters, getCourse } from '../content/index.js';
import type { SubjectId } from '../types.js';

const execFileAsync = promisify(execFile);

export interface EncodeOptions {
  subject: SubjectId;
  outDir: string;
  workDir: string;
  fps?: number;
  width?: number;
  height?: number;
  crf?: number;
  preset?: string;
  maxRateKbps?: number;
  workers?: number;
  enableTts?: boolean;
  previewSec?: number;
}

export interface ProbeResult {
  subject: SubjectId;
  fileName: string;
  filePath: string;
  sizeBytes: number;
  sizeMB: number;
  durationSec: number;
  durationMin: number;
  width: number;
  height: number;
  fps: number;
  videoCodec: string;
  audioCodec: string;
  audioSampleRate: number;
  bitRateKbps: number;
  sha256: string;
  chaptersCount: number;
  scenesCount: number;
  ttsEnabled: boolean;
  ttsGeneratedClips: number;
  ttsFailedClips: number;
}

function fmtSrtTime(sec: number): string {
  const s = Math.max(0, sec);
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = Math.floor(s % 60);
  const ms = Math.floor((s - Math.floor(s)) * 1000);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

export function writeSrtFile(subject: SubjectId, srtPath: string, maxSec?: number): void {
  const course = getCourse(subject);
  const lines: string[] = [];
  let idx = 1;
  let cursor = 0;

  for (const sc of course.scenes) {
    if (maxSec !== undefined && cursor >= maxSec) break;
    const text = sc.narration.trim();
    if (text) {
      const words = text.split(/\s+/);
      const chunks: string[] = [];
      let cur = '';
      for (const w of words) {
        if ((cur + ' ' + w).trim().length > 84 && cur.length > 0) {
          chunks.push(cur.trim());
          cur = w;
        } else {
          cur = (cur + ' ' + w).trim();
        }
      }
      if (cur.trim()) chunks.push(cur.trim());

      const usable = Math.min(sc.durationSec, maxSec !== undefined ? maxSec - cursor : sc.durationSec);
      const per = usable / Math.max(1, chunks.length);
      for (let i = 0; i < chunks.length; i++) {
        lines.push(String(idx++));
        lines.push(`${fmtSrtTime(cursor + i * per)} --> ${fmtSrtTime(cursor + (i + 1) * per)}`);
        lines.push(chunks[i]);
        lines.push('');
      }
    }
    cursor += sc.durationSec;
  }

  fs.mkdirSync(path.dirname(srtPath), { recursive: true });
  fs.writeFileSync(srtPath, lines.join('\n'), 'utf8');
}

function runShardWorker(shardConfigPath: string): Promise<void> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const jsWorker = path.join(here, 'worker-shard.js');
  const tsWorker = path.join(here, 'worker-shard.ts');
  const useJs = fs.existsSync(jsWorker);
  const cmd = useJs ? process.execPath : 'npx';
  const args = useJs ? [jsWorker, shardConfigPath] : ['tsx', tsWorker, shardConfigPath];

  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit' });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Shard worker exited with code ${code}`));
    });
  });
}

function sha256File(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    const stream = fs.createReadStream(filePath);
    stream.on('data', (d) => hash.update(d));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
}

export async function renderSubjectVideo(opts: EncodeOptions): Promise<ProbeResult> {
  const course = getCourse(opts.subject);
  const fps = opts.fps ?? VIDEO_DEFAULTS.fps;
  const width = opts.width ?? VIDEO_DEFAULTS.width;
  const height = opts.height ?? VIDEO_DEFAULTS.height;
  const crf = opts.crf ?? VIDEO_DEFAULTS.crf;
  const preset = opts.preset ?? VIDEO_DEFAULTS.preset;
  const maxRateKbps = opts.maxRateKbps ?? VIDEO_DEFAULTS.maxRateKbps;
  const { chapters, totalDurationSec } = computeChapters(course);

  const effectiveTotalSec = opts.previewSec ? Math.min(opts.previewSec, totalDurationSec) : totalDurationSec;
  const isPreview = Boolean(opts.previewSec);
  const workers = isPreview ? 1 : Math.max(1, Math.min(opts.workers ?? Math.min(4, os.cpus().length), 6));

  fs.mkdirSync(opts.outDir, { recursive: true });
  const subWork = path.join(opts.workDir, opts.subject + (isPreview ? '-preview' : ''));
  fs.mkdirSync(subWork, { recursive: true });

  console.log(`\n=== RENDERING ${course.id} (${isPreview ? `${effectiveTotalSec}s PREVIEW` : `${(totalDurationSec / 60).toFixed(1)} min FULL`}) | ${width}x${height}@${fps}fps | ${workers} worker(s) ===`);

  // 1) Build soundtrack
  console.log(`[1/4] Building 48kHz stereo soundtrack (TTS=${opts.enableTts ? 'ON' : 'OFF'})...`);
  const audio = buildSoundtrack(course, effectiveTotalSec, path.join(subWork, 'audio'), {
    ttsMode: opts.enableTts ? 'edge' : 'none',
    pythonBin: process.env.PYTHON_BIN?.trim() || 'python3',
    ttsConcurrency: 6,
  });

  // 2) Render sharded video segments in parallel across workers
  console.log(`[2/4] Rendering ${course.scenes.length} scenes into ${workers} video shard(s)...`);
  const shardPaths: string[] = [];
  const shardConfigs: string[] = [];

  if (isPreview) {
    // Only render enough scenes to cover previewSec
    let acc = 0;
    let endIdx = 0;
    while (endIdx < course.scenes.length && acc < effectiveTotalSec) {
      acc += course.scenes[endIdx].durationSec;
      endIdx++;
    }
    const outSeg = path.join(subWork, 'seg-00.mp4');
    const cfgPath = path.join(subWork, 'shard-00.json');
    fs.writeFileSync(
      cfgPath,
      JSON.stringify({
        subject: opts.subject,
        startScene: 0,
        endScene: Math.max(1, endIdx),
        outPath: outSeg,
        fps,
        width,
        height,
        crf,
        preset,
        maxRateKbps,
        maxDurationSec: effectiveTotalSec,
      }),
    );
    shardPaths.push(outSeg);
    shardConfigs.push(cfgPath);
  } else {
    // Balance shards by total scene duration so all workers finish together!
    const targetPer = totalDurationSec / workers;
    let start = 0;
    for (let w = 0; w < workers; w++) {
      let sum = 0;
      let end = start;
      while (end < course.scenes.length) {
        if (w < workers - 1 && end > start && sum + course.scenes[end].durationSec / 2 > targetPer) break;
        sum += course.scenes[end].durationSec;
        end++;
      }
      if (w === workers - 1) end = course.scenes.length;
      if (start >= end) continue;

      const outSeg = path.join(subWork, `seg-${String(w).padStart(2, '0')}.mp4`);
      const cfgPath = path.join(subWork, `shard-${String(w).padStart(2, '0')}.json`);
      fs.writeFileSync(
        cfgPath,
        JSON.stringify({
          subject: opts.subject,
          startScene: start,
          endScene: end,
          outPath: outSeg,
          fps,
          width,
          height,
          crf,
          preset,
          maxRateKbps,
        }),
      );
      shardPaths.push(outSeg);
      shardConfigs.push(cfgPath);
      start = end;
    }
  }

  await Promise.all(shardConfigs.map((cfg) => runShardWorker(cfg)));

  // 3) Concat video shards + mux audio soundtrack + emit SRT
  const fileName = isPreview
    ? course.outputFileName.replace(/\.mp4$/, '-preview.mp4')
    : course.outputFileName;
  const finalMp4 = path.join(opts.outDir, fileName);
  const srtPath = finalMp4.replace(/\.mp4$/, '.srt');
  const ffmpeg = resolveFfmpegBin();

  console.log(`[3/4] Concatenating ${shardPaths.length} shard(s) and muxing audio -> ${fileName}`);
  const concatList = path.join(subWork, 'video-concat.txt');
  fs.writeFileSync(
    concatList,
    shardPaths.map((p) => `file '${p.replaceAll("'", "'\\''")}'`).join('\n') + '\n',
    'utf8',
  );

  await execFileAsync(ffmpeg, [
    '-y',
    '-loglevel', 'error',
    '-f', 'concat',
    '-safe', '0',
    '-i', concatList,
    '-i', audio.audioPath,
    '-map', '0:v:0',
    '-map', '1:a:0',
    '-c:v', 'copy',
    '-c:a', 'copy',
    '-shortest',
    '-movflags', '+faststart',
    finalMp4,
  ]);

  writeSrtFile(opts.subject, srtPath, isPreview ? effectiveTotalSec : undefined);

  // 4) Probe final MP4 & compute SHA-256 checksum
  console.log('[4/4] Verifying final MP4 with ffprobe + SHA-256...');
  const ffprobe = resolveFfprobeBin();
  const { stdout } = await execFileAsync(ffprobe, [
    '-v', 'error',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    finalMp4,
  ]);
  const info = JSON.parse(stdout) as {
    format: { duration?: string; size?: string; bit_rate?: string };
    streams: Array<{
      codec_type?: string;
      codec_name?: string;
      width?: number;
      height?: number;
      r_frame_rate?: string;
      sample_rate?: string;
    }>;
  };
  const vStream = info.streams.find((s) => s.codec_type === 'video');
  const aStream = info.streams.find((s) => s.codec_type === 'audio');
  const stat = fs.statSync(finalMp4);
  const sha256 = await sha256File(finalMp4);
  const dur = Number(info.format.duration ?? effectiveTotalSec);

  const probe: ProbeResult = {
    subject: opts.subject,
    fileName,
    filePath: finalMp4,
    sizeBytes: stat.size,
    sizeMB: Number((stat.size / (1024 * 1024)).toFixed(2)),
    durationSec: Number(dur.toFixed(2)),
    durationMin: Number((dur / 60).toFixed(2)),
    width: vStream?.width ?? width,
    height: vStream?.height ?? height,
    fps,
    videoCodec: vStream?.codec_name ?? 'h264',
    audioCodec: aStream?.codec_name ?? 'aac',
    audioSampleRate: Number(aStream?.sample_rate ?? 48000),
    bitRateKbps: Math.round(Number(info.format.bit_rate ?? 0) / 1000),
    sha256,
    chaptersCount: chapters.length,
    scenesCount: course.scenes.length,
    ttsEnabled: Boolean(opts.enableTts),
    ttsGeneratedClips: audio.ttsClipsOk,
    ttsFailedClips: Math.max(0, audio.ttsClipsTotal - audio.ttsClipsOk),
  };

  const probePath = finalMp4.replace(/\.mp4$/, '.probe.json');
  fs.writeFileSync(probePath, JSON.stringify(probe, null, 2), 'utf8');
  console.log(`✅ COMPLETED ${fileName}: ${probe.sizeMB} MB | ${probe.durationMin} min | ${probe.width}x${probe.height} | ${probe.videoCodec}+${probe.audioCodec} | ${probe.bitRateKbps} kbps`);
  return probe;
}

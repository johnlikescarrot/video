/** Orchestrator: nhạc → render song song → ghép → trộn audio → dist/video.mp4
 *  Env hữu ích:
 *    ONLY=audio|render|mux   – chạy từng bước
 *    SEGMENTS=2              – số đoạn render song song
 *    FORCE_MUSIC=1           – sinh lại nhạc
 *    FRAMES=0-240            – chỉ render dframe (test nhanh)
 */
import { spawn } from 'child_process';
import { existsSync, mkdirSync, writeFileSync, statSync, unlinkSync } from 'fs';
import { FPS, FINAL_MP4, MUSIC_M4A, OUTPUT_DIR, SEGMENTS_DIR } from './config';
import { buildTimeline, stats } from './timeline';
import { writeMusic, ffmpegPath } from './music';

const TSX = 'node_modules/.bin/tsx';

function run(cmd: string, args: string[], env: NodeJS.ProcessEnv = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } });
    p.on('error', reject);
    p.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`${cmd} exited ${c}`))));
  });
}

async function main(): Promise<void> {
  const only = process.env.ONLY ?? '';
  const t0 = Date.now();

  mkdirSync(OUTPUT_DIR, { recursive: true });
  mkdirSync(SEGMENTS_DIR, { recursive: true });

  const tl = buildTimeline();
  const totalSec = tl.totalSeconds;
  const totalFrames = tl.totalFrames;
  console.log('════════ THÔNG SỐ VIDEO ════════');
  console.log(`Thời lượng : ${(totalSec / 60).toFixed(1)} phút (${totalSec}s)`);
  console.log(`Frames     : ${totalFrames} @ ${FPS}fps`);
  console.log(`Cảnh       : ${tl.scenes.length}`);
  console.log(`Câu hỏi    : ${stats()}`);
  console.log(`Mục tiêu   : > 90 phút (${90 * 60}s) → ${totalSec > 90 * 60 ? 'ĐẠT ✓' : 'CHƯA ĐẠT ✗'}`);

  /* ---------- 1. NHẠC ---------- */
  if (only !== 'render' && only !== 'mux') {
    if (existsSync(MUSIC_M4A) && !process.env.FORCE_MUSIC) {
      console.log(`[audio] ${MUSIC_M4A} đã có, bỏ qua.`);
    } else {
      console.log(`[audio] sinh ${totalSec.toFixed(0)}s nhạc nền...`);
      const ta = Date.now();
      await writeMusic(totalSec, MUSIC_M4A);
      console.log(`[audio] xong trong ${((Date.now() - ta) / 1000).toFixed(1)}s`);
    }
  }

  /* ---------- 2. RENDER ---------- */
  const frameSpec = process.env.FRAMES; // "0-240" để test
  const testMode = !!frameSpec;
  let segList: string[] = [];

  if (testMode) {
    const [a, b] = frameSpec!.split('-').map(Number);
    const out = `${SEGMENTS_DIR}/test.mp4`;
    console.log(`[render] TEST frames ${a}-${b} → ${out}`);
    await run(TSX, ['src/worker.ts'], {
      WS_START: String(a), WS_END: String(b), WS_OUT: out, WS_LABEL: 'test',
    });
    console.log(`[render] test xong: ${out} (${statSync(out).size} bytes)`);
    return;
  }

  if (only !== 'audio' && only !== 'mux') {
    const nSeg = Number(process.env.SEGMENTS ?? 2);
    const per = Math.ceil(totalFrames / nSeg);
    segList = [];
    const jobs: Promise<void>[] = [];
    for (let i = 0; i < nSeg; i++) {
      const s = i * per;
      const e = Math.min(totalFrames, (i + 1) * per);
      if (s >= e) continue;
      const out = `${SEGMENTS_DIR}/seg_${String(i).padStart(2, '0')}.mp4`;
      segList.push(out);
      if (existsSync(out)) {
        console.log(`[render] ${out} đã có, bỏ qua.`);
        continue;
      }
      jobs.push(run(TSX, ['src/worker.ts'], {
        WS_START: String(s), WS_END: String(e), WS_OUT: out, WS_LABEL: `seg${i}`,
      }));
    }
    if (jobs.length) {
      console.log(`[render] chạy ${jobs.length} worker song song...`);
      await Promise.all(jobs);
    }
  } else {
    const { readdirSync } = await import('fs');
    segList = readdirSync(SEGMENTS_DIR).filter((f) => f.startsWith('seg_') && f.endsWith('.mp4'))
      .sort().map((f) => `${SEGMENTS_DIR}/${f}`);
  }

  if (!segList.length) throw new Error('Không có segment nào để ghép.');

  /* ---------- 3. GHÉP CÁC ĐOẠN ---------- */
  const silent = `${OUTPUT_DIR}/video_silent.mp4`;
  if (!(existsSync(silent) && only !== 'render')) {
    const listFile = `${SEGMENTS_DIR}/concat.txt`;
    const { resolve } = await import('path');
    writeFileSync(listFile, segList.map((p) => `file '${resolve(p).replace(/'/g, "'\\''")}'`).join('\n') + '\n');
    console.log(`[concat] ghép ${segList.length} đoạn...`);
    await run(ffmpegPath(), ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', silent]);
    console.log(`[concat] xong → ${silent} (${statSync(silent).size} bytes)`);
  }

  /* ---------- 4. TRỘN NHẠC ---------- */
  if (only !== 'render') {
    if (!existsSync(MUSIC_M4A)) throw new Error(`Thiếu ${MUSIC_M4A}`);
    console.log('[mux] trộn video + nhạc nền...');
    await run(ffmpegPath(), [
      '-y', '-i', silent, '-i', MUSIC_M4A,
      '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
      '-shortest', '-movflags', '+faststart',
      FINAL_MP4,
    ]);
    const st = statSync(FINAL_MP4);
    console.log(`[mux] xong → ${FINAL_MP4} (${(st.size / 1024 / 1024).toFixed(1)} MB)`);
  }

  /* ---------- 5. BÁO CÁO ---------- */
  const check = await new Promise<string>((res) => {
    const p = spawn(ffmpegPath(), ['-i', FINAL_MP4], { stdio: ['ignore', 'pipe', 'pipe'] });
    let e = '';
    p.stderr.on('data', (d) => { e += d; });
    p.on('close', () => res(e));
  });
  const durM = check.match(/Duration: (\d+):(\d+):(\d+)/);
  const dur = durM ? Number(durM[1]) * 3600 + Number(durM[2]) * 60 + Number(durM[3]) : 0;
  const size = statSync(FINAL_MP4).size;
  console.log('════════ KẾT QUẢ CUỐI CÙNG ════════');
  console.log(`File     : ${FINAL_MP4}`);
  console.log(`Thời lượng: ${Math.floor(dur / 60)} phút ${dur % 60} giây (${dur}s)`);
  console.log(`Dung lượng: ${(size / 1024 / 1024).toFixed(1)} MB`);
  console.log(`Đạt >90p : ${dur > 5400 ? 'CÓ ✓' : 'KHÔNG ✗'}`);
  console.log(`Tổng thời gian build: ${((Date.now() - t0) / 1000 / 60).toFixed(1)} phút`);
}

main().catch((e) => { console.error(e); process.exit(1); });

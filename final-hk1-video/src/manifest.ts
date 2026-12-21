import { Scene } from './types';
import { VAN } from './content/van';
import { TOAN } from './content/toan';
import { LY } from './content/ly';
import { ANH } from './content/anh';
import { CHUNG_INTRO, CHUNG_OUTRO } from './content/chung';

/** Toan bo cac canh cua video theo thu tu phat. */
export const ALL_SCENES: Scene[] = [...CHUNG_INTRO, ...VAN, ...TOAN, ...LY, ...ANH, ...CHUNG_OUTRO];

export const totalDuration = ALL_SCENES.reduce((s, x) => s + x.duration, 0);

/**
 * Chia cac canh thanh N chunk lien tiec can bang theo tong thoi luong (de GitHub Actions render song song).
 * Ham xac dinh (deterministic): ca workflow plan va job merge deu goi de tai tao cung mot cach chia.
 */
export function chunkScenes(scenes: Scene[], chunks: number): Scene[][] {
  const total = scenes.reduce((s, x) => s + x.duration, 0);
  const target = total / chunks;
  const out: Scene[][] = [];
  let cur: Scene[] = [];
  let curDur = 0;
  for (const s of scenes) {
    if (cur.length > 0 && curDur >= target && out.length < chunks - 1) {
      out.push(cur); cur = []; curDur = 0;
    }
    cur.push(s); curDur += s.duration;
  }
  if (cur.length) out.push(cur);
  return out;
}

export function fmtDur(sec: number): string {
  const m = Math.floor(sec / 60), s = Math.round(sec % 60);
  return `${m} phut ${String(s).padStart(2, '0')} giay`;
}

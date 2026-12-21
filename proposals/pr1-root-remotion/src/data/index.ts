import {TOAN} from './toan';
import {TOAN_X} from './toan-x';
import {VATLI} from './vatli';
import {VATLI_X} from './vatli-x';
import {VAN} from './van';
import {VAN_X} from './van-x';
import {ANH} from './anh';
import {ANH_X} from './anh-x';
import type {SceneItem} from './types';
import type {SubjectId} from '../design/tokens';

export {narrationOf, fmtDuration} from './types';
export type {SceneItem, Level, Kind} from './types';

/** Mỗi môn = bài gốc + phần mở rộng (mở rộng đứng SAU để nối tiếp chương trình). */
export const SUBJECT_ITEMS: Record<SubjectId, SceneItem[]> = {
  toan: [...TOAN, ...TOAN_X],
  vatli: [...VATLI, ...VATLI_X],
  nguvan: [...VAN, ...VAN_X],
  tienganh: [...ANH, ...ANH_X],
};

export const ALL_ITEMS: SceneItem[] = [
  ...SUBJECT_ITEMS.toan,
  ...SUBJECT_ITEMS.vatli,
  ...SUBJECT_ITEMS.nguvan,
  ...SUBJECT_ITEMS.tienganh,
];

export const subjectSeconds = (s: SubjectId): number =>
  SUBJECT_ITEMS[s].reduce((a, i) => a + i.seconds, 0);

export const totalSeconds = (): number =>
  ALL_ITEMS.reduce((a, i) => a + i.seconds, 0);

/** Intro/outro/bumper dành cho MegaAll (giây). */
export const INTRO_SECONDS = 12;
export const OUTRO_SECONDS = 16;
export const BUMPER_SECONDS = 6;
export const megaSeconds = (): number =>
  INTRO_SECONDS +
  OUTRO_SECONDS +
  BUMPER_SECONDS * 4 +
  totalSeconds();

import {TOAN} from './toan';
import {VATLI} from './vatli';
import {VAN} from './van';
import {ANH} from './anh';
import type {SceneItem} from './types';
import type {SubjectId} from '../design/tokens';

export {narrationOf, fmtDuration} from './types';
export type {SceneItem, Level, Kind} from './types';

export const SUBJECT_ITEMS: Record<SubjectId, SceneItem[]> = {
  toan: TOAN,
  vatli: VATLI,
  nguvan: VAN,
  tienganh: ANH,
};

export const ALL_ITEMS: SceneItem[] = [...TOAN, ...VATLI, ...VAN, ...ANH];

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

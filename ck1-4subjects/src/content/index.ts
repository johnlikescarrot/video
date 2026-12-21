import { NGU_VAN_10_COURSE } from './ngu-van-10.js';
import { TIENG_ANH_10_COURSE } from './tieng-anh-10.js';
import { TOAN_10_COURSE } from './toan-10.js';
import { VAT_LI_10_COURSE } from './vat-li-10.js';
import type { ChapterMeta, SubjectCourse, SubjectId } from '../types.js';

export const COURSES: Record<SubjectId, SubjectCourse> = {
  'ngu-van-10': NGU_VAN_10_COURSE,
  'toan-10': TOAN_10_COURSE,
  'vat-li-10': VAT_LI_10_COURSE,
  'tieng-anh-10': TIENG_ANH_10_COURSE,
};

export const ALL_COURSES: SubjectCourse[] = [
  NGU_VAN_10_COURSE,
  TOAN_10_COURSE,
  VAT_LI_10_COURSE,
  TIENG_ANH_10_COURSE,
];

export function computeChapters(course: SubjectCourse): {
  chapters: ChapterMeta[];
  totalDurationSec: number;
} {
  const map = new Map<number, ChapterMeta>();
  let cursor = 0;
  for (const sc of course.scenes) {
    const existing = map.get(sc.chapterIndex);
    if (!existing) {
      map.set(sc.chapterIndex, {
        index: sc.chapterIndex,
        title: sc.chapterTitle,
        startSec: cursor,
        durationSec: sc.durationSec,
        sceneCount: 1,
      });
    } else {
      existing.durationSec += sc.durationSec;
      existing.sceneCount += 1;
    }
    cursor += sc.durationSec;
  }
  const chapters = [...map.values()].sort((a, b) => a.index - b.index);
  return { chapters, totalDurationSec: cursor };
}

export function getCourse(id: SubjectId): SubjectCourse {
  return COURSES[id];
}

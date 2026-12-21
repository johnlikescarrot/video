import { VIDEO_DEFAULTS } from '../config.js';
import { SceneSchema } from '../types.js';
import { ALL_COURSES, computeChapters } from './index.js';

let failed = false;

console.log('=== GRADE 10 CK1 2026-2027 CURRICULUM AUDIT ===\n');
for (const course of ALL_COURSES) {
  const seen = new Set<string>();
  let errors = 0;
  for (const sc of course.scenes) {
    const parsed = SceneSchema.safeParse(sc);
    if (!parsed.success) {
      console.error(`[SCHEMA FAIL] ${course.id} / ${sc.id}:`, parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; '));
      errors++;
    }
    if (seen.has(sc.id)) {
      console.error(`[DUP ID] ${course.id}: ${sc.id}`);
      errors++;
    }
    seen.add(sc.id);
  }
  const { chapters, totalDurationSec } = computeChapters(course);
  const mins = totalDurationSec / 60;
  const okDur = totalDurationSec >= VIDEO_DEFAULTS.minDurationSec;
  const status = errors === 0 && okDur ? 'OK' : 'WARN/FAIL';
  console.log(`${status} | ${course.id.padEnd(13)} | scenes=${String(course.scenes.length).padStart(3)} | chapters=${chapters.length} | duration=${totalDurationSec}s (${mins.toFixed(1)} min) | errors=${errors}`);
  if (!okDur) {
    console.log(`     -> Needs +${VIDEO_DEFAULTS.minDurationSec - totalDurationSec}s to reach ${VIDEO_DEFAULTS.minDurationSec / 60} min!`);
    failed = true;
  }
  if (errors > 0) failed = true;
  for (const ch of chapters) {
    console.log(`     CH ${ch.index}: ${ch.title.padEnd(28)} ${String(ch.sceneCount).padStart(2)} scenes | ${(ch.durationSec / 60).toFixed(1)} min`);
  }
  console.log('');
}

if (failed) {
  console.error('Audit found schema errors or durations below minimum target.');
  process.exit(1);
}
console.log('ALL 4 COURSES PASSED SCHEMA + >92-MINUTE DURATION AUDIT!');

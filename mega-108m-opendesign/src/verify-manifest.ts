import { ALL_SHARDS, TOTAL_DURATION_SEC } from './data/index.js';

let errors = 0;
const seenIds = new Set<string>();
let totalScenes = 0;
let totalQuestions = 0;

console.log('=== MANIFEST VERIFICATION (LOP 10 CUOI HKI 2026-2027) ===');
for (const shard of ALL_SHARDS) {
  const dur = shard.scenes.reduce((a, s) => a + s.durationSec, 0);
  const diff = dur - shard.targetDurationSec;
  const qCount = shard.scenes.filter((s) => s.kind === 'mcq' || s.kind === 'truefalse' || s.kind === 'shortanswer' || s.kind === 'essay').length;
  totalScenes += shard.scenes.length;
  totalQuestions += qCount;

  console.log(
    `Shard ${shard.id} [${shard.subject.padEnd(6)}] · ${String(shard.scenes.length).padStart(2)} scenes · ${String(qCount).padStart(2)} Q/essay · ${String(dur).padStart(3)}s / target ${shard.targetDurationSec}s ${diff === 0 ? '✓' : `(diff ${diff > 0 ? '+' : ''}${diff}s)`}`
  );

  if (dur !== shard.targetDurationSec) {
    console.error(`  ERROR: Shard ${shard.id} duration mismatch!`);
    errors++;
  }
  for (const sc of shard.scenes) {
    if (seenIds.has(sc.id)) {
      console.error(`  ERROR: Duplicate scene id ${sc.id}`);
      errors++;
    }
    seenIds.add(sc.id);
    if (!sc.title.trim() || sc.durationSec <= 0) {
      console.error(`  ERROR: Invalid scene ${sc.id}`);
      errors++;
    }
  }
}

console.log('---------------------------------------------------------');
console.log(`Total shards   : ${ALL_SHARDS.length}`);
console.log(`Total scenes   : ${totalScenes}`);
console.log(`Total Q/essays : ${totalQuestions}`);
console.log(`Total duration : ${TOTAL_DURATION_SEC}s (${(TOTAL_DURATION_SEC / 60).toFixed(2)} minutes)`);

if (TOTAL_DURATION_SEC <= 5400) {
  console.error('ERROR: Total duration must be > 90 minutes (5400s)!');
  errors++;
}

if (errors > 0) {
  console.error(`FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('PASSED: > 90 minutes verified, zero errors!');

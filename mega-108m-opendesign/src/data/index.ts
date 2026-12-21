import type { ShardSpec } from '../types.js';
import { SHARD_00_INTRO } from './shard00-intro.js';
import { SHARD_17_FINALE } from './shard17-finale.js';
import { SHARDS_VAN } from './shards01-04-van.js';
import { SHARDS_TOAN } from './shards05-09-toan.js';
import { SHARDS_LY } from './shards10-13-ly.js';
import { SHARDS_ANH } from './shards14-16-anh.js';

export const ALL_SHARDS: ShardSpec[] = [
  SHARD_00_INTRO,
  ...SHARDS_VAN,
  ...SHARDS_TOAN,
  ...SHARDS_LY,
  ...SHARDS_ANH,
  SHARD_17_FINALE,
].sort((a, b) => a.index - b.index);

export const TOTAL_DURATION_SEC = ALL_SHARDS.reduce(
  (sum, shard) => sum + shard.scenes.reduce((s, sc) => s + sc.durationSec, 0),
  0
);

export function getShardStartOffset(shardId: string): number {
  let acc = 0;
  for (const s of ALL_SHARDS) {
    if (s.id === shardId) return acc;
    acc += s.scenes.reduce((a, sc) => a + sc.durationSec, 0);
  }
  return acc;
}

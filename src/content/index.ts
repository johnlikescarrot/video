import type { Subject } from './types';
import { VAN } from './van';
import { TOAN } from './toan';
import { VATLY } from './vatly';
import { ANH } from './anh';

export type { Subject } from './types';
export const SUBJECTS: Subject[] = [VAN, TOAN, VATLY, ANH];

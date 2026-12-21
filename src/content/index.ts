import type {Scene} from '../engine/types.js';
import {TOAN} from './toan.js';
import {VATLI} from './vatli.js';
import {NGU_VAN} from './nguvan.js';
import {TIENG_ANH} from './tienganh.js';
import {TONG_QUAN} from './tongquan.js';

export const BANKS: Record<string, Scene[]> = {tongquan: TONG_QUAN, toan: TOAN, vatli: VATLI, nguvan: NGU_VAN, tienganh: TIENG_ANH};

/** Thứ tự phát video: tổng quan → Toán → Vật lí → Ngữ văn → Tiếng Anh */
export const ALL_SCENES: Scene[] = [...TONG_QUAN, ...TOAN, ...VATLI, ...NGU_VAN, ...TIENG_ANH];

// build trigger: 2026-12-21T06:37:25Z

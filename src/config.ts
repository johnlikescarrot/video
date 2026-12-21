/** Cấu hình chung cho video ôn thi cuối kì 1 lớp 10 (2026-2027). */

export const WIDTH = 1280;
export const HEIGHT = 720;
export const FPS = 24;

/** Yêu cầu: video dài hơn 90 phút. Target 96 phút để chắc chắn vượt qua. */
export const TARGET_SECONDS = 96 * 60; // 5760s
export const MIN_SECONDS = 91 * 60; // mốc cứng "dài hơn 90 phút"

export const FONT = 'DejaVu Sans';
export const FONT_BOLD = 'bold 44px "DejaVu Sans"';

export const OUTPUT_DIR = 'dist';
export const SEGMENTS_DIR = 'dist/segments';
export const FINAL_MP4 = 'dist/video.mp4';
export const MUSIC_M4A = 'dist/music.m4a';

/** Số worker render song song (2 nhân CPU). */
export const WORKERS = 2;

/** Chất lượng encode */
export const X264_PRESET = 'veryfast';
export const X264_CRF = '27';

export const SUBJECTS = ['van', 'toan', 'vly', 'anh'] as const;
export type SubjectId = (typeof SUBJECTS)[number];

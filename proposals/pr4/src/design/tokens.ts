/**
 * Design tokens cho video — xây dựng theo triết lý design-system của
 * OpenDesign (nexu-io/open-design): token tập trung một chỗ (màu, chữ,
 * chuyển động), template dùng lại cho mọi cảnh, chuyển động là "motion
 * preset" có nhịp cố định thay vì hard-code rải rác.
 */

export const COLORS = {
  bgDeep: '#070b18',
  bgPanel: 'rgba(13, 20, 42, 0.86)',
  bgCard: 'rgba(255, 255, 255, 0.07)',
  stroke: 'rgba(255, 255, 255, 0.16)',
  text: '#ffffff',
  textDim: 'rgba(255, 255, 255, 0.72)',
  gold: '#fbbf24',
  mint: '#34d399',
  pink: '#f472b6',
} as const;

export const SUBJECT_THEME = {
  toan: {name: 'TOÁN 10', from: '#2563eb', to: '#7c3aed', accent: '#60a5fa'},
  vatli: {name: 'VẬT LÍ 10', from: '#ea580c', to: '#dc2626', accent: '#fb923c'},
  nguvan: {name: 'NGỮ VĂN 10', from: '#7c3aed', to: '#db2777', accent: '#c084fc'},
  tienganh: {name: 'TIẾNG ANH 10', from: '#059669', to: '#0284c7', accent: '#34d399'},
} as const;

export type SubjectId = keyof typeof SUBJECT_THEME;

export const FONT = {
  family:
    "'Segoe UI', 'Noto Sans', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif",
  mono: "'DejaVu Sans Mono', 'Consolas', monospace",
} as const;

/** Bộ nhịp chuyển động dùng chung — mọi cảnh đều "sống" từng giây. */
export const MOTION = {
  fps: 30,
  popIn: 14, // frames cho spring xuất hiện
  stagger: 9, // frames lệch nhau giữa các phần tử liên tiếp
  floatSpeed: 1.6, // tốc độ hạt trôi (px/frame)
  burst: 26, // frames pháo giấy khi công bố đáp án
} as const;

export const CANVAS = {width: 1280, height: 720, fps: 30} as const;

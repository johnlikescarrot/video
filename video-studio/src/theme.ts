// Theme & hằng số render
export const W = 1280;
export const H = 720;
export const FPS = 30;

/** Thời lượng tổng tiêu chuẩn (giây) - video > 90 phút */
export const TARGET_SECONDS = Number(process.env.TARGET_SECONDS || 6000); // 100 phút

export const FONT = 'DejaVu';
export const FONT_BOLD = 'DejaVu Bold';
export const FONT_MONO = 'DejaVu Mono';

export const C = {
  bg0: '#0A0E1F',
  bg1: '#101736',
  bg2: '#161F45',
  card: '#141B38',
  cardHi: '#1B2450',
  text: '#F2F5FF',
  textDim: '#9AA6D0',
  gold: '#FFD166',
  green: '#2FD98F',
  red: '#FF5C7A',
  blue: '#4D96FF',
  purple: '#A78BFA',
  line: 'rgba(154,166,208,0.25)',
};

export const FONT_PATHS = [
  ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', FONT],
  ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', FONT_BOLD],
  ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', FONT_MONO],
] as const;

// Hàm chuyển động (easing) & công cụ hoạt hình theo từng frame

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Tiến độ từ a đến b tại thời điểm t */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / Math.max(1e-6, b - a));

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);
export const easeInCubic = (t: number) => t * t * t;
export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeOutElastic = (t: number) => {
  if (t === 0 || t === 1) return t;
  const p = 0.35;
  return Math.pow(2, -10 * t) * Math.sin(((t - p / 4) * (2 * Math.PI)) / p) + 1;
};

/** Hiệu ứng "dập dềnh" liên tục - đảm bảo CÓ HOẠT HÌNH MỌI GIÂY */
export const bob = (frame: number, speed = 0.05, amp = 1) =>
  Math.sin(frame * speed) * amp;

export const pulse = (frame: number, speed = 0.08) => 0.5 + 0.5 * Math.sin(frame * speed);

/** pseudo-random có_seed - dùng cho hạt (particles) ổn định giữa các frame */
export function rand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Máy chữ: trả về chuỗi hiển thị theo tiến độ 0..1 */
export function typewriter(text: string, p: number): string {
  if (p >= 1) return text;
  if (p <= 0) return '';
  const n = Math.floor(text.length * p);
  // cắt theo surrogate pair an toàn
  let end = n;
  if (n > 0 && n < text.length) {
    const code = text.charCodeAt(n - 1);
    if (code >= 0xd800 && code <= 0xdbff) end = n + 1;
  }
  return text.slice(0, Math.min(end, text.length));
}

/** Stagger: độ trễ cho phần tử thứ i */
export const stagger = (i: number, delay = 0.04, dur = 0.25) => ({ delay, dur, i });

/** Hiệu ứng "spring" nhẹ cho các cú chạm (pop) */
export function spring(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.exp(-6 * t) * Math.cos(9 * t);
}

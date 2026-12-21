// Hàm easing & công cụ tween cho hiệu ứng hoạt hình
export const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const linear = (t: number) => t;
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInCubic = (t: number) => t * t * t;
export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeOutBack = (t: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeOutElastic = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const c4 = (2 * Math.PI) / 3;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
};

/** Tiến trình xuất hiện:0 trước start,1 sau start+dur, có easing. */
export function seg(t: number, start: number, dur: number, ease = easeOutCubic): number {
  if (dur <= 0) return t >= start ? 1 : 0;
  return ease(clamp01((t - start) / dur));
}

/** Giá trị nhấp nháy nhẹ (heartbeat) để mọi khung hình đều có chuyển động. */
export function pulse(t: number, speed = 1): number {
  return 0.5 + 0.5 * Math.sin(t * speed);
}

export function shake(t: number, decay = 6): number {
  return Math.sin(t * decay) * Math.exp(-t * 3);
}

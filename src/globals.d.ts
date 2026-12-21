/** Kiểu Canvas 2D dùng chung (từ @napi-rs/canvas) – khai báo toàn cục cho project. */
type CanvasRenderingContext2D = import('@napi-rs/canvas').SKRSContext2D;
type CanvasGradient = ReturnType<CanvasRenderingContext2D['createLinearGradient']>;

/**
 * Cấu hình video — mục tiêu: video dài nhất, hay nhất, nhiều hoạt hình nhất.
 * Lấy cảm hứng từ nexu-io/open-design (TypeScript workspace, motion-first).
 */
export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
  // Mục tiêu > 90 phút. Pipeline tự tính duration từ narration và pad nếu thiếu.
  targetDurationMin: 95,
  minDurationMin: 90,
  // Tốc độ đọc TTS tiếng Việt trung bình (ký tự/phút) để ước lượng duration.
  charsPerMinuteVi: 820,
  // Âm lượng nhạc nền so với giọng đọc (0-1). Nhạc luôn có nhưng ducking dưới giọng.
  musicVolume: 0.18,
  voiceVolume: 1.0,
  // CRF cho x264: 18 = chất lượng cao, file lớn. 20 = cân bằng. Dùng 20 cho 95 phút.
  crf: 20,
  // veryfast để build 107 phút kịp trong timeout GitHub Actions (6h).
  preset: "veryfast",
  // Màu chủ đạo (gradient tím-xanh giống open-design)
  palette: {
    bg1: "#0f0c29",
    bg2: "#302b63",
    bg3: "#24243e",
    accent: "#00d4ff",
    accent2: "#ff6b9d",
    gold: "#ffd93d",
    text: "#ffffff",
    muted: "#b8c6db",
  },
  // Hoạt hình MỖI GIÂY: các hiệu ứng ffmpeg áp dụng liên tục
  animation: {
    kenBurns: true, // zoompan chậm
    progressBarPerSecond: true, // thanh tiến trình nhảy mỗi giây
    pulseHighlight: true, // khung highlight nhấp nháy
    fadeInOut: true, // fade 0.4s mỗi chuyển cảnh
    timecode: true, // đồng hồ mm:ss góc phải
    watermark: "HK1 • Lớp 10 • 2026-2027",
  },
} as const;

export const RELEASE = {
  // LUÔN tải tất cả video lên MỘT bản phát hành duy nhất.
  tag: "v1.0.0-mega-lop10-hki-2026-2027",
  name: "Video ôn thi cuối HK1 lớp 10 — 2026-2027 (90+ phút)",
  // Tên file chính (full). Preview và các phần sẽ upload cùng release này.
  fullFileName: "on-thi-cuoi-hk1-lop10-2026-2027-95phut.mp4",
  previewFileName: "on-thi-cuoi-hk1-lop10-2026-2027-preview-3phut.mp4",
} as const;

export const OUTPUT = {
  dir: "output",
  slidesDir: "output/slides",
  audioDir: "output/audio",
  segmentsDir: "output/segments",
  musicFile: "output/music.wav",
  scriptFile: "output/narration.txt",
  manifestFile: "output/manifest.json",
} as const;

export const VOICES = {
  // edge-tts (Microsoft Edge TTS) — chạy tốt trên GitHub Actions (internet đầy đủ).
  // Local sandbox bị chặn speech.platform.bing.com nên fallback sang music+subtitle.
  main: "vi-VN-HoaiMyNeural",
  alt: "vi-VN-NamMinhNeural",
  rate: "+5%",
} as const;

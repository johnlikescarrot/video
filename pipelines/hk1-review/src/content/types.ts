/**
 * Kiểu dữ liệu cho mỗi đoạn video (mỗi "câu hỏi" = một đoạn).
 * Mỗi đoạn có narration đủ dài để TTS ~45-60 giây, slide, và mẹo đạt điểm.
 */
export type Subject = "Ngữ Văn" | "Toán" | "Tiếng Anh" | "Vật Lý" | "Tổng quan";

export interface Segment {
  /** id duy nhất, ví dụ "toan-c01" */
  id: string;
  subject: Subject;
  /** Tiêu đề hiển thị trên slide, ví dụ "Toán • Câu 1 — Mệnh đề" */
  title: string;
  /** Câu hỏi / yêu cầu (đầy đủ, bám ma trận + vietjack/loigiaihay) */
  question: string;
  /** Lời giải / phân tích chi tiết (đọc bằng TTS) */
  explanation: string;
  /** Ví dụ minh họa cụ thể */
  example: string;
  /** Mẹo đạt điểm tuyệt đối / bẫy thường gặp */
  tip: string;
  /** Điểm số tương ứng trong đề (nếu có) */
  points?: string;
  /** Mức độ: Biết / Hiểu / Vận dụng */
  level?: "Biết" | "Hiểu" | "Vận dụng" | "Tổng hợp";
  /** Thời lượng mục tiêu (giây) — pipeline sẽ pad/trim theo TTS thực tế */
  durationSec: number;
  /** Bullet points ngắn cho slide (3-5 dòng) */
  bullets: string[];
  /** Gợi ý hoạt hình riêng cho đoạn này (mỗi giây vẫn có hiệu ứng chung) */
  animationCue?: string;
}

export interface SubjectPlan {
  subject: Subject;
  /** Tổng số phút mục tiêu cho môn này */
  minutes: number;
  segments: Segment[];
}

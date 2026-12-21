/**
 * Kiểu dữ liệu chung của video: Câu hỏi (Scene), Kịch bản thời lượng, Đáp án.
 */
import type {SubjectId} from '../design/tokens.js';

export type Kind = 'mcq' | 'truefalse' | 'short' | 'essay' | 'reading' | 'listening' | 'writing' | 'speaking' | 'theory';

export type Level = 'NB' | 'TH' | 'VD' | 'VDC';

export interface Scene {
  /** id duy nhất, vd T-001 */
  id: string;
  subject: SubjectId;
  /** chương/chuyên đề */
  topic: string;
  /** nhãn ngắn hiện ở góc: "Dạng 1 · Trắc nghiệm" */
  kindLabel: string;
  kind: Kind;
  level?: Level;
  /** nguồn tham chiếu: vietjack | loigiaihay | bien-soan | matrix */
  source: string;
  /** đoạn văn / bài thơ / đoạn hội thoại đi kèm (hiện trong panel trái) */
  passage?: string;
  /** đề bài */
  prompt: string;
  /** lựa chọn A-D */
  options?: string[];
  /** đáp án: 'B' cho mcq; chuỗi đầy đủ cho loại khác; mảng cho Đ-S */
  answer: string;
  /** giải thích từng bước */
  steps: string[];
  /** công thức / ghi nhớ chốt */
  formula?: string;
  /** mẹo / ghi nhớ */
  tip?: string;
  /** thời lượng tối thiểu ước tính (giây) — sẽ bị ghi đè bởi audio */
  seconds?: number;
  /** lời thuyết minh (nếu không có sẽ sinh tự động) */
  narration?: string;
  /** tên tác giả / tên đề */
  origin?: string;
  /** đáp án lựa chọn dạng Đ/S cho truefalse: vd ['Đ','S','Đ','Đ'] */
  tfAnswer?: ('D' | 'S')[];
  /** câu hỏi con cho Đ-S */
  tfItems?: string[];
  /** bài đọc / bài nghe dài: chia câu hỏi con */
  lang?: 'vi' | 'en';
}

export interface SceneTiming {
  id: string;
  subject: SubjectId;
  /** khung bắt đầu (frame), kết thúc */
  startFrame: number;
  endFrame: number;
  seconds: number;
  /** thời điểm bắt đầu đọc/nhắc phương án (giây nội cảnh) */
  readStart: number;
  readEnd: number;
  /** bắt đầu lộ đáp án */
  answerAt: number;
  /** các mốc hiện step thứ i (giây nội cảnh) */
  stepAt: number[];
  /** đường dẫn audio (nếu có) */
  audio?: string;
}

export interface SegmentPlan {
  /** tên file đầu ra */
  name: string;
  subject: SubjectId;
  /** tiêu đề phần */
  title: string;
  fromScene: number;
  toScene: number;
  startFrame: number;
  frames: number;
  seconds: number;
}

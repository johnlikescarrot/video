import type { SubjectId } from './config';

export type Level = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng' | 'Vận dụng cao';

export type QuestionKind = 'mcq' | 'tf' | 'short' | 'essay' | 'reading' | 'speaking';

export interface Question {
  id: string;
  subject: SubjectId;
  kind: QuestionKind;
  /** Tiêu đề nhỏ phía trên đề bài, ví dụ "Phần I - Trắc nghiệm nhiều lựa chọn" */
  part?: string;
  topic: string;
  level: Level;
  /** Dòng đề bài (đã tách dòng để hiển thị) */
  prompt: string[];
  /** Các phương án lựa chọn (nếu có) */
  choices?: string[];
  /** Đáp án: index đáp án đúng (mcq) hoặc chuỗi đáp án */
  answer: string | number;
  /** Các bước lời giải / đáp án chi tiết hiển thị lần lượt */
  solution: string[];
  /** Điểm câu này (hiển thị chip điểm) */
  points?: string;
}

export interface SectionIntro {
  kind: 'section';
  subject: SubjectId;
  title: string;
  subtitle: string;
  /** Các dòng "ma trận" hiển thị dạng bảng */
  bullets: string[];
  duration: number;
}

export type Scene =
  | { kind: 'intro'; start: number; duration: number }
  | { kind: 'section'; start: number; duration: number; data: SectionIntro }
  | { kind: 'question'; start: number; duration: number; q: Question; index: number; total: number }
  | { kind: 'tip'; start: number; duration: number; title: string; lines: string[] }
  | { kind: 'scoreboard'; start: number; duration: number; subject: SubjectId; rows: string[] }
  | { kind: 'transition'; start: number; duration: number; from: SubjectId; to: SubjectId }
  | { kind: 'outro'; start: number; duration: number };

export interface Timeline {
  scenes: Scene[];
  totalFrames: number;
  totalSeconds: number;
}

export const SUBJECT_COLORS: Record<string, { main: string; glow: string; soft: string }> = {
  "Ngữ Văn": { main: "#a78bfa", glow: "#7c3aed", soft: "#2e1065" },
  "Toán": { main: "#38bdf8", glow: "#0284c7", soft: "#082f49" },
  "Vật Lý": { main: "#34d399", glow: "#059669", soft: "#022c22" },
  "Tiếng Anh": { main: "#f472b6", glow: "#db2777", soft: "#500724" },
  "Tổng quan": { main: "#fbbf24", glow: "#d97706", soft: "#451a03" },
};

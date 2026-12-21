export type Subject = "Ngữ Văn" | "Toán" | "Vật Lý" | "Tiếng Anh" | "Tổng quan";
export type Level = "Biết" | "Hiểu" | "Vận dụng";
export type QType = "Trắc nghiệm" | "Đúng – Sai" | "Trả lời ngắn" | "Tự luận";
export type Diagram =
  | "none" | "sets" | "axes" | "triangle" | "vector"
  | "trig" | "motion" | "graph" | "forces" | "incline";

export interface Question {
  kind: "question";
  id: string;
  subject: Exclude<Subject, "Tổng quan">;
  chapter: string;
  level: Level;
  qtype: QType;
  prompt: string;
  options?: string[];
  answer: string; // text đáp án đúng / đáp án Đ-S / đáp án ngắn
  explain: string[];
  formula?: string;
  diagram?: Diagram;
}

export interface Lesson {
  kind: "lesson";
  subject: Subject;
  chapter: string;
  title: string;
  bullets: string[];
  formula?: string;
  diagram?: Diagram;
}

export type Scene = Question | Lesson;

export function sceneDuration(s: Scene): number {
  if (s.kind === "lesson") return 20;
  switch (s.qtype) {
    case "Trắc nghiệm": return 28;
    case "Đúng – Sai": return 28;
    case "Trả lời ngắn": return 32;
    case "Tự luận": return 36;
  }
}

export const SUBJECT_COLORS: Record<string, { main: string; glow: string; soft: string }> = {
  "Ngữ Văn": { main: "#a78bfa", glow: "#7c3aed", soft: "#2e1065" },
  "Toán": { main: "#38bdf8", glow: "#0284c7", soft: "#082f49" },
  "Vật Lý": { main: "#34d399", glow: "#059669", soft: "#022c22" },
  "Tiếng Anh": { main: "#f472b6", glow: "#db2777", soft: "#500724" },
  "Tổng quan": { main: "#fbbf24", glow: "#d97706", soft: "#451a03" },
};

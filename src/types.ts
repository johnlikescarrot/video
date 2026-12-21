export type SubjectId = "van" | "toan" | "anh" | "ly";

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  book: string;
  accent: string;
  ghostWord: string;
  durationMinTarget: number;
  examTime: string;
  examForm: string;
  sourceMatrixFile: string;
}

export type CognitiveLevel = "Biet" | "Hieu" | "VanDung";

export interface SpecCell {
  /** Mã ô ma trận, vd TOAN-C1-TNKQ-NB */
  id: string;
  subject: SubjectId;
  skill: string;
  unit: string;
  level: CognitiveLevel | "TichHop";
  format: string;
  points: string;
  requirement: string;
  /** Các mã câu hỏi gốc trong ngân hàng bao phủ ô này */
  questionIds: string[];
}

export type QuestionFormat =
  | "TNKQ"
  | "DungSai"
  | "TraLoiNgan"
  | "TuLuan"
  | "DocHieu"
  | "Viet"
  | "Nghe"
  | "Noi";

export interface BankQuestion {
  id: string;
  subject: SubjectId;
  topic: string;
  level: CognitiveLevel;
  format: QuestionFormat;
  prompt: string;
  passage?: string;
  options?: string[];
  answer: string;
  steps: string[];
  trap: string;
  specRef: string;
}

export type SceneKind =
  | "intro"
  | "matrix-map"
  | "concept"
  | "worked-example"
  | "question"
  | "answer-reveal"
  | "deep-dive"
  | "mock-exam"
  | "writing-studio"
  | "listening-lab"
  | "trap-lab"
  | "checklist"
  | "outro";

export interface Scene {
  id: string;
  subject: SubjectId;
  chapter: string;
  kind: SceneKind;
  title: string;
  subtitle: string;
  durationSec: number;
  bullets: string[];
  formula?: string;
  question?: BankQuestion;
  /** Giây (tính từ đầu cảnh) bắt đầu hiện đáp án — thường ở 55–70% cảnh */
  revealAtSec: number;
  /** Mô tả hiệu ứng theo từng giây (kiểm chứng "animation mỗi giây") */
  perSecondFx: string[];
  caption: string;
}

export interface Storyboard {
  title: string;
  totalDurationSec: number;
  scenes: Scene[];
  bySubjectSec: Record<SubjectId, number>;
}

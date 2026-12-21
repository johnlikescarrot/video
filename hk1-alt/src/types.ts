export type SubjectId = "van" | "toan" | "ly" | "anh";
export type Level = "Biết" | "Hiểu" | "Vận dụng";

export type QuestionKind =
  | "mcq" // trắc nghiệm nhiều lựa chọn
  | "truefalse" // đúng - sai, mỗi câu 4 ý a-d
  | "short" // trả lời ngắn / tự luận ngắn
  | "essay" // tự luận dài (Văn viết, Lý phần III, Anh viết/sNói)
  | "listening-mcq"
  | "listening-tf"
  | "arrange"; // Anh: sắp xếp hội thoại

export interface QuestionCluster {
  id: string;
  subject: SubjectId;
  subjectLabel: string;
  /** Phần trong đề, ví dụ "Phần I - Trắc nghiệm nhiều lựa chọn (Câu 1)" */
  part: string;
  /** Đơn vị kiến thức trong ma trận gốc */
  unit: string;
  level: Level;
  points: number;
  kind: QuestionKind;
  stem: string;
  /** Ngữ liệu (đoạn thơ/văn/đoạn đọc/script nghe) - toàn bộ là văn bản gốc tự soạn, không sao chép nguyên văn VietJack/Lời Giải Hay */
  passage?: string;
  options?: string[];
  answer: string;
  solution: string[];
  trap: string;
  memory: string;
  /** Câu đọc cho TTS (edge-tts ở GitHub Actions). Nếu vắng, scenes.ts tự ghép. */
  narration?: string;
}

export interface Scene {
  id: string;
  subject: SubjectId;
  subjectLabel: string;
  kicker: string;
  title: string;
  body: string[];
  highlight?: string;
  footer: string;
  durationSec: number;
  narration: string;
  chapter: string;
}

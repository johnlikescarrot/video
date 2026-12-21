// Cấu trúc dữ liệu nội dung ôn thi – dùng chung cho 4 môn học
export type MCQ = {
  t: 'mc';
  code: string;
  topic?: string;
  stem: string;
  opts: string[];
  ans: number; // index 0..3
  exp: string[];
};

export type TFItem = { s: string; ok: boolean; exp: string };
export type TFQ = { t: 'tf'; code: string; topic?: string; stem: string; items: TFItem[] };

export type SLQ = { t: 'sl'; code: string; topic?: string; stem: string; ans: string; exp: string[] };

export type EssayOutline = { h: string; pts: string[] };
export type ESQ = { t: 'es'; code: string; topic?: string; prompt: string; level?: string; outline: EssayOutline[] };

export type Passage = { t: 'pass'; title?: string; lines: string[] };
export type RQ = { t: 'rq'; code: string; prompt: string; ans: string[] };

export type Q = MCQ | TFQ | SLQ | ESQ | Passage | RQ;

export type Section = { title: string; note?: string; items: Q[] };

export type MatrixRow = { topic: string; know: string; understand: string; apply: string; pct: string };

export type Subject = {
  id: 'van' | 'toan' | 'vatly' | 'anh';
  name: string;
  short: string;
  color: string;
  meta: { time: string; form: string };
  intro: string;
  matrix: { title: string; rows: MatrixRow[]; desc: string[] };
  sections: Section[];
  tips: string[];
};

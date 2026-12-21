import { VAN10, VAN_MATRIX_SUMMARY } from "./van10.js";
import { TOAN10, TOAN_MATRIX_SUMMARY } from "./toan10.js";
import { LY10, LY_MATRIX_SUMMARY } from "./ly10.js";
import { ANH10, ANH_MATRIX_SUMMARY } from "./anh10.js";
import type { QuestionCluster, SubjectId } from "../types.js";

export const SUBJECT_ORDER: SubjectId[] = ["van", "toan", "ly", "anh"];

export const SUBJECT_LABELS: Record<SubjectId, string> = {
  van: "Ngữ văn 10",
  toan: "Toán 10 - KNTT",
  ly: "Vật lý 10",
  anh: "Tiếng Anh 10 - Global Success",
};

export const MATRIX_SUMMARIES: Record<SubjectId, string[]> = {
  van: VAN_MATRIX_SUMMARY,
  toan: TOAN_MATRIX_SUMMARY,
  ly: LY_MATRIX_SUMMARY,
  anh: ANH_MATRIX_SUMMARY,
};

/** Toàn bộ ngân hàng lệnh hỏi: mỗi cluster = một "câu" đúng nghĩa ma trận (câu Đ/S gồm 4 ý vẫn là 1 câu). */
export const ALL_QUESTIONS: QuestionCluster[] = [...VAN10, ...TOAN10, ...LY10, ...ANH10];

export function bySubject(id: SubjectId): QuestionCluster[] {
  return ALL_QUESTIONS.filter((q) => q.subject === id);
}

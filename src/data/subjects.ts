import type { SubjectMeta } from "../types.js";

export const SUBJECTS: Record<string, SubjectMeta> = {
  van: {
    id: "van",
    name: "Ngữ Văn 10",
    book: "Kết nối tri thức — tự luận 100%",
    accent: "#E8A33D",
    ghostWord: "THƠ",
    durationMinTarget: 24,
    examTime: "90 phút",
    examForm: "Tự luận 100% — Đọc hiểu 6đ + Viết 4đ",
    sourceMatrixFile: "MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx",
  },
  toan: {
    id: "toan",
    name: "Toán 10",
    book: "KNTT — 12 TNKQ + 4 Đúng-Sai + 6 Trả lời ngắn",
    accent: "#FF6B4A",
    ghostWord: "x²+y²",
    durationMinTarget: 28,
    examTime: "90 phút",
    examForm: "12 TNKQ + 4 câu Đ-S (16 ý) + 6 trả lời ngắn = 34 đơn vị",
    sourceMatrixFile: "MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx",
  },
  anh: {
    id: "anh",
    name: "Tiếng Anh 10",
    book: "Nghe — Ngôn ngữ — Đọc — Viết — Nói (Global Success themes)",
    accent: "#A78BFA",
    ghostWord: "LISTEN",
    durationMinTarget: 22,
    examTime: "60 phút (đề trường)",
    examForm: "Nghe 10% · Ngôn ngữ 20% · Đọc 20% · Viết 20% · Nói 20% (theo bảng đặc tả)",
    sourceMatrixFile: "_K10_MA TRẬN CK1.docx",
  },
  ly: {
    id: "ly",
    name: "Vật Lý 10",
    book: "70% trắc nghiệm + 30% tự luận",
    accent: "#38BDF8",
    ghostWord: "v = a·t",
    durationMinTarget: 22,
    examTime: "50 phút",
    examForm: "18 TNKQ + 2 Đ-S (mỗi câu 4 ý) + 2 tự luận",
    sourceMatrixFile: "Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf",
  },
};

export const SUBJECT_ORDER = ["van", "toan", "anh", "ly"] as const;
export const TOTAL_TARGET_SEC = 96 * 60; // 5 760 giây = 96 phút > 90 phút

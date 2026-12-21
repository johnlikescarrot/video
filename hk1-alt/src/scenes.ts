import type { Scene, SubjectId } from "./types.js";
import { ALL_QUESTIONS, MATRIX_SUMMARIES, SUBJECT_LABELS, SUBJECT_ORDER } from "./data/index.js";

const FOOTER = "Luyện tập gốc bám ma trận HK1 2026–2027 · Không sao chép nguyên văn đề VietJack/Lời Giải Hay";

/** Thời lượng mỗi cảnh (giây). Tổng toàn bộ được kiểm chứng ở verify.ts: phải > 5400s (>90 phút). */
export const DUR = {
  question: 24,
  solution: 28,
  trap: 16,
  special: 26,
  opening: 30,
} as const;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function shortText(s: string, max = 420): string {
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}

function buildSpecialScenes(): Scene[] {
  const scenes: Scene[] = [
    {
      id: "OPEN-01", subject: "van", subjectLabel: "Mở đầu", kicker: "VIDEO TỔNG ÔN TOÀN DIỆN",
      title: "Cuối HK1 lớp 10: 4 môn — một lộ trình duy nhất",
      body: [
        "Ngữ văn (tự luận 90′) · Toán KNTT · Vật lý · Tiếng Anh — đúng 4 file ma trận trong kho lưu trữ.",
        "Mỗi câu hỏi đi qua 3 chặng: ĐỀ (tự làm trước) → LỜI GIẢI từng bước → BẪY + GHI NHỚ.",
        "Bấm dừng video ở mỗi cảnh ĐỀ: tự làm trong thời gian quy định rồi mới xem lời giải.",
        "Mục tiêu: phủ kín từng ô của ma trận, không học lan man ngoài trọng tâm.",
      ],
      footer: FOOTER, durationSec: DUR.opening,
      narration: "Chào mừng bạn đến với video tổng ôn cuối học kỳ một lớp mười. Video này bao gồm bốn môn Ngữ văn, Toán, Vật lý và Tiếng Anh, bám đúng bốn ma trận đề trong thư mục gốc. Mỗi câu hỏi gồm ba phần: đề bài để bạn tự làm, lời giải từng bước, và phần bẫy thường gặp cộng ghi nhớ. Hãy bấm dừng video khi gặp cảnh đề bài và tự làm trước nhé.",
      chapter: "Mở đầu",
    },
    {
      id: "OPEN-02", subject: "van", subjectLabel: "Mở đầu", kicker: "CÁCH HỌC ĐỂ ĐẠT ĐIỂM CAO",
      title: "Nguyên tắc 3 vòng: Tự làm — Đối chiếu — Làm lại",
      body: [
        "Vòng 1: Bấm dừng, tự làm thật trong 60–90 giây mỗi câu trắc nghiệm.",
        "Vòng 2: Xem lời giải, khoanh đúng chỗ mình sai và đọc kỹ cảnh BẪY.",
        "Vòng 3: Cuối video, làm lại toàn bộ câu sai trong phần kiểm tra cuối.",
        "Không có video nào đảm bảo 10 điểm tuyệt đối — điểm cao đến từ việc phủ kín ma trận và luyện đúng bẫy.",
      ],
      footer: FOOTER, durationSec: DUR.special,
      narration: "Nguyên tắc học hiệu quả nhất là ba vòng. Vòng một, hãy tự làm trước. Vòng hai, đối chiếu lời giải và ghi lại bẫy mình mắc phải. Vòng ba, làm lại các câu sai ở cuối video. Video không thể đảm bảo điểm mười tuyệt đối, nhưng phủ kín ma trận và luyện đúng lỗi sai chính là con đường ngắn nhất tới điểm cao.",
      chapter: "Mở đầu",
    },
  ];

  for (const subj of SUBJECT_ORDER) {
    scenes.push({
      id: `MAP-${subj.toUpperCase()}-01`, subject: subj, subjectLabel: SUBJECT_LABELS[subj],
      kicker: `MA TRẬN TRỌNG TÂM · ${SUBJECT_LABELS[subj].toUpperCase()}`,
      title: `Bản đồ điểm số: ${SUBJECT_LABELS[subj]}`,
      body: MATRIX_SUMMARIES[subj].map((s) => shortText(s, 220)),
      footer: FOOTER, durationSec: DUR.special,
      narration: `Tiếp theo là môn ${SUBJECT_LABELS[subj]}. Ma trận của môn này có các ý chính sau. ${MATRIX_SUMMARIES[subj].join(" ")} Hãy ghi lại các ô điểm lớn trước khi vào câu hỏi chi tiết.`,
      chapter: `Ma trận ${SUBJECT_LABELS[subj]}`,
    });
    scenes.push({
      id: `MAP-${subj.toUpperCase()}-02`, subject: subj, subjectLabel: SUBJECT_LABELS[subj],
      kicker: "CHIẾN LƯỢC LÀM BÀI",
      title: `${SUBJECT_LABELS[subj]}: phân bổ thời gian thế nào?`,
      body: strategyFor(subj),
      footer: FOOTER, durationSec: DUR.special,
      narration: `Với môn ${SUBJECT_LABELS[subj]}, chiến lược phân bổ thời gian như sau. ${strategyFor(subj).join(" ")}`,
      chapter: `Chiến lược ${SUBJECT_LABELS[subj]}`,
    });
  }

  scenes.push(
    {
      id: "END-01", subject: "anh", subjectLabel: "Tổng kết", kicker: "VÒNG 3 · KIỂM TRA LẠI",
      title: "Danh sách câu phải làm lại trước ngày thi",
      body: [
        "Mở lại video, tua tới từng cảnh BẪY của các câu bạn từng sai — đó là danh sách làm lại ưu tiên.",
        "Mỗi môn tự viết một trang A4: công thức / cấu trúc / từ vựng cụm từ hay lỗi nhất.",
        "Làm một đề timed (bấm giờ thật) cho từng môn trong tuần cuối, chấm như thi thật.",
        "Ngủ đủ giấc đêm trước ngày thi; mang máy tính cầm tay đúng quy định và bút dự phòng.",
      ],
      footer: FOOTER, durationSec: DUR.special,
      narration: "Trước ngày thi, hãy dùng vòng ba: quay lại các cảnh bẫy của những câu bạn đã sai, viết một trang tóm tắt công thức và lỗi hay gặp cho mỗi môn, rồi làm thử một đề bấm giờ đúng thời gian thi. Chúc bạn làm bài bình tĩnh và đạt kết quả xứng đáng với công sức của mình.",
      chapter: "Tổng kết",
    },
    {
      id: "END-02", subject: "anh", subjectLabel: "Tổng kết", kicker: "KẾT THÚC",
      title: "Hẹn gặp bạn ở điểm số mục tiêu",
      body: [
        "Đã phủ kín: Văn 11 lệnh hỏi · Toán 22 · Lý 22 · Anh 38 — đúng cấu trúc 4 ma trận HK1 2026–2027.",
        "Tài liệu đi kèm trong GitHub Release: ngân hàng câu hỏi JSON, timeline/chapters, bản văn mẫu Văn & Anh.",
        "Câu hỏi gốc tự soạn theo ma trận — tự do luyện tập, ghi rõ nguồn ma trận khi chia sẻ.",
      ],
      footer: FOOTER, durationSec: DUR.special,
      narration: "Video tổng ôn đã phủ kín mười một lệnh hỏi Ngữ văn, hai mươi hai Toán, hai mươi hai Vật lý và ba mươi tám Tiếng Anh. Toàn bộ câu hỏi và bài mẫu đi kèm trong bản phát hành GitHub. Chúc bạn ôn tập hiệu quả và đạt điểm cao trong kỳ thi cuối học kỳ một.",
      chapter: "Tổng kết",
    },
  );
  return scenes;
}

function strategyFor(subj: SubjectId): string[] {
  switch (subj) {
    case "van":
      return [
        "Đọc hiểu 40 phút: đọc thơ 2 lượt, gạch hình ảnh/cảm xúc ngay khi đọc lần 1.",
        "Câu Biết làm nhanh và chắc điểm; câu Hiểu phân tích phải có dẫn chứng dòng thơ.",
        "Viết 45 phút: dàn ý 5 phút đầu tiên (3 luận điểm), viết mở bài nêu rõ vấn đề + đối tượng.",
        "5 phút cuối: rà lỗi chính tả, dùng từ, liên kết đoạn.",
      ];
    case "toan":
      return [
        "Phần I (12 TNKQ): câu Biết xử lý trong ~1 phút, đánh dấu câu khó quay lại sau.",
        "Phần II (Đúng/Sai): mỗi ý kiểm bằng đúng 1 phép tính/vẽ hình nhỏ — đừng đoán.",
        "Phần III (Trả lời ngắn): viết nháp công thức cốt lõi trước khi bấm máy.",
        "5 phút cuối: soát dấu âm, đơn vị, và các câu bỏ trống (bỏ trống = mất điểm chắc chắn).",
      ];
    case "ly":
      return [
        "Thời gian 50 phút cho 18+8+2 lệnh: Phần I trung bình ~1,5 phút/câu.",
        "Câu tính toán: chọn chiều dương → viết công thức → thay số → đơn vị.",
        "Phần II Đ/S: mỗi ý là một khẳng định độc lập — tính lại từ đầu, không suy từ ý trước.",
        "Phần III tự luận trình bày đầy đủ 4 bước, kết quả kèm đơn vị.",
      ];
    case "anh":
      return [
        "Nghe: đọc trước câu hỏi trong lúc nghe hướng dẫn, gạch từ khóa.",
        "Ngôn ngữ + Đọc: làm câu dễ trước, đánh dấu câu phân vân.",
        "Viết sắp xếp: tìm cặp hỏi–đáp và từ chỉ thứ tự để khóa chuỗi nhanh.",
        "Tự luận viết: dàn ý 3 phần trong đầu, viết 150–180 từ, đọc rà thì và mạo từ ở 3 phút cuối.",
      ];
  }
}

export function buildScenes(): Scene[] {
  const scenes: Scene[] = [...buildSpecialScenes()];

  for (const q of ALL_QUESTIONS) {
    const idx = Number(q.id.match(/(\d+)\s*$/)?.[1] ?? 0);
    const base = `${q.subject}.${q.id}`;
    const passageLines = q.passage
      ? q.passage.split("\n").filter(Boolean).map((l) => shortText(l, 110))
      : [];

    scenes.push({
      id: `${base}-Q`, subject: q.subject, subjectLabel: q.subjectLabel,
      kicker: `${q.part} · ${q.unit}`,
      title: q.kind.startsWith("listening") ? "Nghe và trả lời (bấm dừng để nghe lại trong đầu)" : "Câu hỏi: tự làm trước khi xem lời giải",
      body: [
        ...passageLines.slice(0, q.subject === "van" ? 2 : 4).map((l) => `“${l}”`),
        shortText(q.stem, 520),
        ...(q.options ?? []).map((o) => o.length > 90 ? shortText(o, 90) : o),
      ],
      footer: `${FOOTER} · Mức ${q.level} · ${q.points} điểm — Hãy tự làm, bấm dừng video nếu cần`,
      durationSec: q.passage && q.passage.length > 350 ? 34 : DUR.question,
      narration: q.narration ?? `${q.subjectLabel}. ${q.part}. ${q.unit}. Đề bài: ${q.stem} ${q.options ? "Các lựa chọn: " + q.options.join("; ") : ""} Hãy tạm dừng video và tự làm trong vòng một phút.`,
      chapter: `${q.subjectLabel} — ${q.id}`,
    });

    scenes.push({
      id: `${base}-S`, subject: q.subject, subjectLabel: q.subjectLabel,
      kicker: `LỜI GIẢI TỪNG BƯỚC · ${q.id}`,
      title: "Lời giải chi tiết",
      body: q.solution.map((s) => shortText(s, 300)),
      highlight: q.answer.length <= 120 ? q.answer : shortText(q.answer, 120),
      footer: FOOTER, durationSec: DUR.solution,
      narration: `Lời giải câu ${q.id}. ${q.solution.join(" ")} Đáp án: ${q.answer}`,
      chapter: `${q.subjectLabel} — ${q.id} (lời giải)`,
    });

    scenes.push({
      id: `${base}-T`, subject: q.subject, subjectLabel: q.subjectLabel,
      kicker: `BẪY THƯỜNG GẶP + GHI NHỚ · ${q.id}`,
      title: "Đừng mắc lại bẫy này",
      body: [
        `Bẫy: ${shortText(q.trap, 320)}`,
        `Ghi nhớ: ${shortText(q.memory, 320)}`,
        `Đáp án chốt: ${shortText(q.answer, 200)}`,
        "Hành động: ghi câu này vào danh sách làm lại của bạn nếu vừa rồi bạn sai.",
      ],
      footer: FOOTER, durationSec: DUR.trap,
      narration: `Bẫy thường gặp của câu này: ${q.trap} Ghi nhớ: ${q.memory}`,
      chapter: `${q.subjectLabel} — ${q.id} (bẫy & ghi nhớ)`,
    });
    void idx; void pad;
  }
  return scenes;
}

export function totalDurationSec(scenes: Scene[]): number {
  return scenes.reduce((a, s) => a + s.durationSec, 0);
}

export function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}′${pad(s)}″ (${(sec / 60).toFixed(1)} phút)`;
}

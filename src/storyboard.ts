import type { BankQuestion, Scene, SceneKind, Storyboard, SubjectId } from "./types.js";
import { QUESTION_BY_ID } from "./data/questions.js";
import { SUBJECTS, TOTAL_TARGET_SEC } from "./data/subjects.js";

const FX_CORE = [
  "Vòng nhịp (beat ring) lan tỏa mỗi giây (đúng nhịp 1 giây)",
  "Đồng hồ giây lật số từ đầu cảnh",
  "Hạt bụi bay theo hàm hạt giống của giây hiện tại",
  "Từ khóa được tô sáng lần lượt theo giây",
  "Thanh tiến độ toàn video (96 phút) chảy liên tục",
  "Chữ bóng ma của chương trôi chậm theo thời gian thực",
];

interface Opts {
  formula?: string;
  question?: BankQuestion;
  passage?: string;
  fx?: string[];
  revealAtSec?: number;
}

let seq = 0;
function S(
  subject: SubjectId,
  chapter: string,
  kind: SceneKind,
  title: string,
  subtitle: string,
  durationSec: number,
  bullets: string[],
  opts: Opts = {},
): Scene {
  seq += 1;
  const fx = [...FX_CORE, ...(opts.fx ?? [])];
  return {
    id: `SC-${String(seq).padStart(3, "0")}`,
    subject,
    chapter,
    kind,
    title,
    subtitle,
    durationSec,
    bullets,
    formula: opts.formula,
    question: opts.question,
    revealAtSec: opts.revealAtSec ?? Math.round(durationSec * 0.62),
    perSecondFx: fx,
    caption: `${subtitle} ${opts.question ? `Đáp án: ${opts.question.answer}` : bullets[0] ?? ""}`,
  };
}

const Q = (id: string) => QUESTION_BY_ID.get(id)!;

/** Chuẩn hoá tổng thời lượng một môn đúng mục tiêu 24/28/22/22 phút. */
function normalize(scenes: Scene[], targetSec: number): Scene[] {
  const sum = scenes.reduce((a, s) => a + s.durationSec, 0);
  let diff = targetSec - sum;
  if (diff > 0) {
    scenes[scenes.length - 1].durationSec += diff;
    diff = 0;
  }
  // Thiếu: rút dần từ cảnh dài nhất (giữ mỗi cảnh tối thiểu 45s) cho tới khi đủ.
  let guard = 0;
  while (diff < 0 && guard++ < 10000) {
    const cand = [...scenes].filter((s) => s.durationSec > 45).sort((a, b) => b.durationSec - a.durationSec)[0];
    if (!cand) throw new Error("Không chuẩn hoá được môn: mọi cảnh đã ở mức tối thiểu 45s");
    const cut = Math.min(-diff, 5, cand.durationSec - 45);
    cand.durationSec -= cut;
    diff += cut;
  }
  for (const s of scenes) s.revealAtSec = Math.min(s.revealAtSec, Math.max(20, Math.round(s.durationSec * 0.62)));
  return scenes;
}

// ---------------- NGỮ VĂN — 1 440 s (24 phút) ----------------
function vanScenes(): Scene[] {
  const scenes: Scene[] = [
    S("van", "Mở đầu toàn khóa", "intro", "96 PHÚT · 4 MÔN · MỘT KỲ THI", "Video ôn thi cuối HK1 lớp 10 năm 2026–2027: toàn bộ ma trận Ngữ Văn — Toán KNTT — Tiếng Anh — Vật Lý trong một video MP4 duy nhất.", 90,
      ["Chạy một mạch không ngắt: hết môn này sang môn khác, có thanh tiến độ toàn video", "Mỗi giây đều có hoạt hình: vòng nhịp, hạt bay, đồng hồ đếm, tô sáng từ khóa", "Cách học: dừng video làm bài trước khi đáp án hiện (thường ở khoảng 62% cảnh)"]),
    S("van", "Bản đồ đề thi", "matrix-map", "ĐỌC 60% · VIẾT 40% · 40–30–30", "Ma trận Ngữ Văn: Đọc hiểu thơ trữ tình hiện đại 6đ (Biết 3đ + Hiểu 2đ + Vận dụng 1đ) · Viết thuyết phục 4đ tích hợp cả 3 mức.", 90,
      ["Đọc hiểu — Biết (3,0đ): thể thơ, bố cục, hình ảnh, vần nhịp, BPTT, nhân vật trữ tình, giọng điệu", "Đọc hiểu — Hiểu (2,0đ): phân tích nghệ thuật, lí giải tình cảm, chủ đề/thông điệp", "Viết (4,0đ): thuyết phục từ bỏ một thói quen hay quan niệm của tuổi trẻ"], { fx: ["Ba cột tỉ lệ 40–30–30 phóng to lần lượt theo từng giây"] }),
    S("van", "Thơ trữ tình hiện đại", "concept", "NHÂN VẬT TRỮ TÌNH LÀ TRUNG TÂM", "Thơ trữ tình hiện đại không kể chuyện bằng cốt truyện mà bộc lộ cảm xúc của chủ thể trữ tình qua hình ảnh, giọng điệu.", 105,
      ["Thể thơ: tự do hoặc cổ thể cách tân — phân biệt bằng vần và nhịp, không đoán mò", "Đối tượng trữ tình: thiên nhiên, quê hương, con người — sự vật khơi gợi cảm xúc", "Hỏi 'cảm xúc hướng về đâu?' trước khi phân tích từng hình ảnh"], { formula: "Nhân vật trữ tình → đối tượng trữ tình → cảm xúc/giọng điệu" }),
    S("van", "Đọc chậm một bài thơ", "worked-example", "ĐỌC CHẬM: BẾN SÔNG CUỐI NĂM", "Bài thơ luyện tập tự sáng tác: đọc hai lần — lần 1 cảm nhận chung, lần 2 gạch từ khóa cảm xúc.", 120,
      ["Câu 1–4: cảnh sông, bến, đèn vàng — không gian cuối năm lặng lẽ, ấm mà mong manh", "Câu 5–6: 'tôi' hồi tưởng những ngày mưa nắng — tri ân quá khứ", "Câu 7–8: lời nguyện mang hồn quê — điểm bùng nổ cảm xúc"], { passage: "Chiều cuối năm, sông rút dòng lặng lẽ… (toàn văn hiện trên màn hình trong lúc học)" }),
    S("van", "Đọc hiểu — Biết", "question", "CÂU BIẾT 1–2 · THỂ THƠ, VẦN, NHỊP", "Thể thơ nào? Bố cục/mạch cảm xúc? Nêu nhận xét về vần và ngắt nhịp.", 120,
      ["Làm bài trong đầu trước đáp án — tự luận chấm theo ý, không có A/B/C/D", "Trả lời theo mẫu: Nhận định + dẫn chứng từ ngữ + kết luận", "V06 · Vần không đều theo niêm luật; nhịp chậm, ngắt nhiều → tâm trạng trầm tư"], { question: Q("V01"), fx: ["Đếm ngược 20 giây đầu cảnh bằng vòng tròn"] }),
    S("van", "Đọc hiểu — Biết", "question", "CÂU BIẾT 3–4 · HÌNH ẢNH & NHÂN VẬT TRỮ TÌNH", "Ba hình ảnh tiêu biểu là gì? Nhân vật trữ tình và đối tượng trữ tình là ai/cái gì?", 120,
      ["V02 · Hình ảnh tiêu biểu: sông lặng lẽ, đèn vàng run rẩy, nửa hồn quê", "Nhân vật trữ tình 'tôi' — người con sắp xa quê; không đồng nhất máy móc với tác giả"], { question: Q("V04") }),
    S("van", "Đọc hiểu — Biết", "question", "CÂU BIẾT 5–6 · BPTT & GIỌNG ĐIỆU", "Biện pháp tu từ nổi bật? Những biểu hiện trực tiếp nào cho thấy tình cảm, giọng điệu?", 90,
      ["Điệp 'nửa…nửa', ẩn dụ 'nửa hồn quê', nhân hoá 'run rẩy/thở nhẹ'", "V05 · Từ cảm xúc trực tiếp: thương, xin mang theo — giọng trầm lắng, lưu luyến, tri ân"], { question: Q("V03") }),
    S("van", "Đọc hiểu — Hiểu", "question", "CÂU HIỂU · PHÂN TÍCH HÌNH ẢNH ĐÈN VÀNG", "Vì sao hình ảnh 'đèn vàng run rẩy giữa đồng sâu' là hình ảnh đặc sắc?", 120,
      ["Tả thực → đối lập sáng yếu/phê mênh mông → nhân hoá → biểu tượng hồn quê", "Phân tích phải quay về cảm xúc nhân vật trữ tình"], { question: Q("V07") }),
    S("van", "Đọc hiểu — Hiểu", "question", "CÂU HIỂU · 'MANG THEO MỘT NỬA'", "Lí giải tình cảm qua câu thơ cuối: vì sao chỉ 'một nửa' mà không phải toàn bộ?", 120,
      ["'Một nửa' là ẩn dụ hồn cốt quê hương — phần thiêng liêng nhất mang theo khi đi xa", "Điệp từ + chữ 'xin' khiêm nhường, tha thiết"], { question: Q("V08") }),
    S("van", "Đọc hiểu — Hiểu", "question", "CÂU HIỂU · CHỦ ĐỀ & THÔNG ĐIỆP", "Cảm hứng chủ đạo, chủ đề và thông điệp của bài thơ là gì?", 75,
      ["Chủ đề ≠ cảm hứng chủ đạo ≠ thông điệp — ba khái niệm ba câu riêng", "Học mẹo phân biệt bằng 3 câu hỏi tủ"], { question: Q("V09") }),
    S("van", "Đọc hiểu — Vận dụng", "question", "CÂU VẬN DỤNG · LIÊN HỆ BÀI 2", "Rút bài học cho bản thân và liên hệ một tác phẩm ở Bài 2 'Vẻ đẹp của thơ ca'.", 105,
      ["Liên hệ phải nêu tên tác phẩm cụ thể của lớp + điểm gần về hình ảnh/giọng điệu", "Bài học gắn bằng hành động cụ thể của chính em"], { question: Q("V10") }),
    S("van", "Phòng bẫy sai lầm", "trap-lab", "5 BẪY MẤT ĐIỂM PHẦN ĐỌC HIỂU", "Những lỗi khiến bài làm rơi điểm dù hiểu bài: liệt kê mà không phân tích, gọi thơ tự do là lục bát, đồng nhất nhân vật trữ tình với tác giả…", 90,
      ["Bẫy 1: Chỉ nêu hình ảnh, không nói tác dụng đối với cảm xúc", "Bẫy 2: Trả lời lan man quá độ dài yêu cầu (5–7 dòng)", "Bẫy 3: Liên hệ không nêu tên tác phẩm"]),
    S("van", "Viết — Xưởng viết", "writing-studio", "THUYẾT PHỤC TỪ BỎ TRÌ HOÃN (4,0 ĐIỂM)", "Dàn ý chuẩn đặc tả: mở bài thấu cảm → biểu hiện → lí do cần bỏ → cách bỏ → kết kêu gọi khích lệ.", 150,
      ["Biết (1đ): xác định đúng thói quen cần bỏ + mục đích/đối tượng thuyết phục", "Hiểu (1đ): hệ thống luận điểm, lí lẽ + bằng chứng đời sống tuổi trẻ", "Vận dụng (2đ): giọng cảm thông, dự đoán-hoá giải tâm lí, biểu cảm/BPTT linh hoạt"], { question: Q("V11"), fx: ["Con trỏ viết dàn ý chạy theo từng chữ theo giây"] }),
    S("van", "Viết — Xưởng viết", "writing-studio", "BIẾN THỂ: THUYẾT PHỤC BẠN BỎ LƯỚT ĐIỆN THOẠI KHUYA", "Cùng một khung dàn ý, thay thói quen: hoá giải lập luận 'chỉ 5 phút nữa' bằng bằng chứng tích cực.", 105,
      ["Mở bài thừa nhận mặt hữu ích của điện thoại trước khi thuyết phục", "Đoạn phản biện: dự đoán lời bào chữa rồi hoá giải nhẹ nhàng", "Kết: 'điện thoại phục vụ ta, không điều khiển ta'"], { question: Q("V12") }),
    S("van", "Tổng kết môn", "checklist", "CHECKLIST 10 ĐIỂM NGỮ VĂN", "Trước khi nộp bài tự luận: đủ 6 câu Biết? 3 câu Hiểu có dẫn chứng? Vận dụng có liên hệ cụ thể? Bài viết đúng 3 phần, có thấu cảm?", 60,
      ["Đọc mỗi câu hỏi đúng một lần, gạch từ khóa yêu cầu (chỉ ra/phân tích/lí giải)", "Mỗi ý trả lời: kết luận trước — dẫn chứng — giải thích", "Dành 5 phút cuối soát cấu trúc bài viết và chính tả"]),
  ];
  return normalize(scenes, 24 * 60);
}

// ---------------- TOÁN — 1 680 s (28 phút) ----------------
function toanScenes(): Scene[] {
  const scenes: Scene[] = [
    S("toan", "Mở đầu môn Toán", "intro", "TOÁN: 34 ĐƠN VỊ TRONG 90 PHÚT", "12 câu trắc nghiệm nhiều lựa chọn · 4 câu đúng–sai (16 ý) · 6 câu trả lời ngắn. Phân bổ thời gian: TNKQ ~35′ · Đ-S ~25′ · TLN ~25′ · soát bài 5′.", 75,
      ["TNKQ: đọc kỹ ∀/∃, dấu ngoặc tập hợp, đơn vị — sai ngớ ngẩn tốn điểm nhất", "Đ-S: chấm từng ý nhỏ a/b/c/d độc lập, không để ý này ảnh hưởng ý kia", "TLN: viết đáp số kèm đơn vị; làm tròn đúng yêu cầu"]),
    S("toan", "Bản đồ ma trận", "matrix-map", "5 CHƯƠNG · MỌI Ô ĐỀU CÓ MẶT", "C1 Mệnh đề–Tập hợp · C2 Hệ BPT 2 ẩn · C3 Hệ thức lượng · C4 Vectơ · C5 Thống kê. Mỗi chương học theo 3 nhịp: khái niệm → câu mẫu → bẫy.", 75,
      ["Trọng số lớn nhất: Vectơ + Tích vô hướng và Thống kê (nhiều ý Đ-S)", "Chương 2 và 3 gỡ điểm bằng bài toán thực tế (cực trị, chiều cao, hợp lực)"]),
    S("toan", "C1 · Mệnh đề & Tập hợp", "concept", "PHỦ ĐỊNH PHẢI ĐỔI CẢ LƯỢNG TỪ", "∀→∃, ∃→∀; > → ≤; kèm điều kiện cần/đủ. Tập hợp nhớ ngoặc tròn (loại) và ngoặc vuông (lấy).", 75,
      ["Phủ định của 'mọi' là 'có ít nhất một không…'", "A\\B: phần thuộc A mà không thuộc B — chú ý điểm biên 0"], { formula: "¬(∀x, P(x))  ⇔  ∃x, ¬P(x)" }),
    S("toan", "C1 · Luyện tập tốc độ", "question", "TNKQ 1 · 10 & TLN 1 · LUYỆN TỐC ĐỘ", "Phủ định ∀x∈ℝ, x²>0? Và đếm |A∪B| theo nguyên lí bao hàm–loại trừ.", 105,
      ["Làm trong 45 giây/câu như thi thật trước khi đáp án hiện", "TN14 · A=[−2;4), B=(0;5] → A\\B = [−2; 0] vì 0 không thuộc B", "TLN1 · 25 + 18 − 10 = 33 em thích ít nhất một môn"], { question: Q("TN01") }),
    S("toan", "C2 · Hệ bất phương trình", "concept", "MIỀN NGHIỆM LÀ GIAO CỦA CÁC NỬA MẶT PHẲNG", "Thay điểm kiểm tra vào từng BPT — nghiệm của hệ phải thỏa mãn đồng thời tất cả.", 75,
      ["Biên liền (≥, ≤) thuộc miền; biên đứt (<, >) bị loại", "TN13 · (2; 3) KHÔNG là nghiệm của 2x − 3y ≥ 6 vì 4 − 9 = −5 < 6", "Cực trị F=ax+by: giá trị lớn/nhỏ nhất tại đỉnh miền đa giác (hoặc biên)"],
      { formula: "x + 2y ≥ 6;  2x − y < 4;  x ≥ 0   →   miền nghiệm là đa giác lồi" }),
    S("toan", "C2 · Phòng thí nghiệm Đ-S", "question", "Đ-S CÂU 1 · HỆ BPT (a–d)", "Bốn ý: nghiệm của hệ, điểm thuộc miền, biên, cực trị F = 2x + y.", 120,
      ["Ý d là ý Vận dụng — suy ra bằng cách thay y theo biên", "Chấm từng ý độc lập như chấm 4 câu nhỏ"], { question: Q("DS1") }),
    S("toan", "C2 · Trả lời ngắn thực tế", "question", "TLN 2 · CỰC TRỊ TIỀN THỊÊP", "24 giờ, thiệp nhỏ 12 nghìn/2h, thiệp lớn 30 nghìn/3h, ít nhất 10 tấm — tối đa bao nhiêu tiền?", 90,
      ["Mô hình hoá bằng hệ ràng buộc rồi xét đỉnh khả thi", "Quên ràng buộc 'ít nhất 10 tấm' là bẫy lớn nhất"], { question: Q("TLN2") }),
    S("toan", "C3 · Hệ thức lượng", "concept", "SIN BÙ GIỮ NGUYÊN · COS ĐỔI DẤU", "GTLG 0°–180° và định lí sin/cosin, diện tích: S = ½bc·sinA.", 75,
      ["sin(180°−α) = sinα; cos(180°−α) = −cosα; tan/cot đổi dấu", "Định lí cosin cứu mọi bài tính cạnh khi biết hai cạnh và góc xen giữa"], { formula: "a² = b² + c² − 2bc·cosA" }),
    S("toan", "C3 · Luyện tập", "question", "TNKQ 2 · TLN 3 · GIẢI TAM GIÁC", "sin60° và sin120° quan hệ thế nào? Đo chiều cao tòa nhà từ hai điểm cách 18 m.", 105,
      ["TN02 · sin60° = sin120° (góc bù nhau, sin giữ nguyên)", "TN15 · AB=6, AC=8, A=60° → BC² = 52 → BC = 2√13", "TLN3 · Bài chiều cao: h√3 − h = 18 → h ≈ 24,6 m"], { question: Q("TLN3") }),
    S("toan", "C4 · Vectơ — khái niệm & phép toán", "concept", "HÌNH BÌNH HÀNH LÀ CHÌA KHÓA", "Tổng hai vectơ chung điểm đầu là đường chéo; trung tuyến bằng nửa tổng hai cạnh kề.", 75,
      ["Vectơ-không cùng phương với mọi vectơ", "Nhân vectơ với số: nhân cả hai tọa độ, giữ dấu theo hệ số"], { formula: "AD→ = ½(AB→ + AC→)    (D trung điểm BC)" }),
    S("toan", "C4 · Luyện tập TNKQ", "question", "TNKQ 3–5 · VECTƠ TỐC ĐỘ", "Tổng hại vectơ từ D? Trung tuyến? Tính 3a→ khi a→=(2;−3)?", 105,
      ["TN03 · DA→ + DC→ = DB→ (quy tắc hình bình hành xuất phát từ D)", "TN05 · a→=(2;−3) → 3a→ = (6; −9) nhân cả hai tọa độ"], { question: Q("TN04") }),
    S("toan", "C4 · Tích vô hướng & tọa độ", "concept", "VUÔNG GÓC ⇔ TÍCH VÔ HƯỚNG BẰNG 0", "a→·b→ = |a→||b→|cosθ = x₁x₂ + y₁y₂. Trung điểm/trọng tâm từ tọa độ.", 75,
      ["TN06 · A(1;2), B(4;6) → AB→=(3;4), |AB→| = 5", "TN07–TN08 · a→·b→ = |a||b|cosθ; (2;−3)·(4;1) = 5", "Điểm D để ABCD là hình bình hành: D = A + C − B"], { formula: "a→·b→ = x₁x₂ + y₁y₂    •    |a→| = √(x₁² + y₁²)" }),
    S("toan", "C4 · Phòng thí nghiệm Đ-S", "question", "Đ-S CÂU 2 & 3 · VECTƠ + TỌA ĐỘ", "Tổng/hiệu/tích vectơ; trung điểm, độ dài, tích vô hướng, điểm D hình bình hành.", 135,
      ["DS2 · a-Đ, b-S (BD→ = b→ − a→), c-Đ, d-Đ", "Ý tích vô hướng tự tính lại, không tin số cho sẵn"], { question: Q("DS3") }),
    S("toan", "C4 · Trả lời ngắn", "question", "TLN 4–5 · HỢP LỰC & GTNN ĐỘ DÀI", "Hợp hai lực 20 N và 30 N góc 60°. GTNN của MA² + MB² với A(1;2), B(5;4)?", 105,
      ["TLN4 · Hợp lực 20 N + 30 N góc 60° = 50 N ⇒ lực cân bằng F3 = 50 N", "GTNN MA²+MB² đạt tại trung điểm (3;3), bằng 10"], { question: Q("TLN5") }),
    S("toan", "C5 · Thống kê", "concept", "TRUNG BÌNH KỂ CÂU CHUYỆN · PHƯƠNG SAI ĐO ĐỘ RÀI RỘNG", "Số gần đúng & sai số; trung bình/trung vị/tứ phân vị/mốt; phương sai, độ lệch chuẩn, ngoại lệ bằng hộp.", 90,
      ["TN09 · 5,214 m, d=0,01 → quy tròn 5,21", "TN10 · δ = Δa/|a| = 0,2/37,4 ≈ 0,53%", "Ngoại lệ: ngoài [Q1 − 1,5·IQR; Q3 + 1,5·IQR]"], { formula: "s² = Σ(xᵢ − x̄)² / n    •    δ = Δa / |a|" }),
    S("toan", "C5 · Luyện tập & Đ-S", "question", "TNKQ 9–12 · Đ-S CÂU 4 · THỐNG KÊ", "Quy tròn 5,214 m (d=0,01); sai số tương đối; trung bình/trung vị/mốt; phương sai; ngoại lệ hộp.", 135,
      ["TN11–TN12 · Mẫu 4;5;6;6;7;8: trung bình = trung vị = mốt = 6; phương sai = 10/6 ≈ 1,67", "Giữ phân số tới cuối khi tính phương sai (bẫy làm tròn sớm)"], { question: Q("DS4") }),
    S("toan", "C5 · Trả lời ngắn", "question", "TLN 6 · PHƯƠNG SAI THỰC TẾ", "Điểm sáu bạn: 3; 5; 7; 7; 8; 10. Phương sai (hai chữ số thập phân)?", 75,
      ["Trung bình 20/3; tổng bình phương độ lệch ≈ 29,33", "Phương sai ≈ 4,89"], { question: Q("TLN6") }),
    S("toan", "Thi thử trong video", "mock-exam", "MÔ PHỎNG 90 PHÚT · CHIẾN THUẬT ĐIỂM 10", "Chạy mô phỏng theo đúng tỉ lệ đề: 12 TNKQ (làm trong ~35′), Đ-S từng ý nhỏ (~25′), TLN (~25′), soát bài 5′ cuối.", 90,
      ["Không biết chắc: khoanh đáp án khả dĩ nhất rồi đánh dấu để quay lại", "Đ-S: ý bị kẹt không được làm chậm các ý còn lại", "TLN: trình bày bước cốt lõi (mô hình hoá/minh hoạ) — có điểm theo các ý dù đáp số trượt"]),
  ];
  return normalize(scenes, 28 * 60);
}

// ---------------- TIẾNG ANH — 1 320 s (22 phút) ----------------
function anhScenes(): Scene[] {
  const scenes: Scene[] = [
    S("anh", "Mở đầu Tiếng Anh", "intro", "ENGLISH: NGHE TRƯỚC · LÀM SAU", "5 chủ đề của đặc tả: Family life · Humans and Environment · Music · For a better community · Inventions. Tất cả luyện qua đoạn nghe tự soạn phát lại hai lần như đề thật.", 75,
      ["Nghe lần 1: bắt ý chính · Lần 2: điền chi tiết đúng/sai, chọn đáp án", "Đọc: gạch từ khóa câu hỏi trước khi đọc đoạn", "Viết & Nói: khung mở–thân–kết, luyện theo chủ đề"]),
    S("anh", "Bản đồ đề thi", "matrix-map", "NGHE 20 · NGÔN NGỮ 20 · ĐỌC 20 · VIẾT 20 · NÓI 20", "Nghe 1 đúng/sai 5 ý · Nghe 2 chọn đáp án 5 câu · Từ vựng + Ngữ pháp (tenses, passive, compound, to-inf/gerund) · Đọc điền từ + đọc hiểu · Sắp xếp & viết đoạn · Nói hỏi đáp & trình bày.", 75,
      ["Ngôn ngữ chiếm hai mảng: theo cụm cố định và theo cấu trúc ngữ pháp", "Đọc hiểu kiểm tra cả từ đồng nghĩa trong ngữ cảnh"]),
    S("anh", "Nghe 1 — Phòng nghe", "listening-lab", "LISTENING 1 · FAMILY LIFE (ĐÚNG/SAI)", "Sóng âm chạy hai lượt; lần hai hiện transcript để đối chiếu. Bẫy: đổi chủ ngữ người thực hiện việc.", 150,
      ["Trước khi nghe: đọc 5 mệnh đề, gạch động từ chính", "Nghe lần 2: kiểm tra từng mệnh đề theo lượt thoại", "Transcript hiện sau khi đã tự chọn — tự chấm trung thực"], { question: Q("AN01"), fx: ["Sóng âm (waveform) nhấp nháy theo từng giây"] }),
    S("anh", "Nghe 2 — Phòng nghe", "listening-lab", "LISTENING 2 · INVENTIONS (CHỌN A–D)", "5 câu hỏi chọn đáp án, có một câu phủ định (NOT) — đọc kỹ chữ NOT trước khi nghe.", 120,
      ["Đánh dấu câu đã qua để không quay lại phân vân", "Câu NOT: tìm trực tiếp cụm 'don't need' trong thoại"], { question: Q("AN02") }),
    S("anh", "Ngôn ngữ — Ngữ pháp tốc độ", "concept", "4 CẤU TRÚC · 4 TÍN HIỆU NHẬN DIỆN", "Tenses (by + mốc tương lai → will have V3) · Passive (by + người) · Compound (and/but + mệnh đề độc lập) · enjoy + V-ing / decide + to-V.", 120,
      ["AG01 · 'By this time tomorrow' → will have + V3 (will have cleaned)", "AG02 · 'by + người thực hiện' → bị động is cleaned", "AG03 · Câu ghép = mệnh đề độc lập + , and/but/so", "AG04 · enjoy + V-ing (listening); decide + to-V (to help)"], { formula: "will have + V3  •  be + V3  •  , and + clause  •  enjoy V-ing" }),
    S("anh", "Ngôn ngữ — Luyện tập", "question", "TỪ VỰNG & NGỮ PHÁP · CHỌN ĐÁP ÁN", "take part in? preserve ≈ ? will have cleaned? is cleaned? listening/to help?", 120,
      ["AV02 · preserve ≈ protect (nghĩa trong ngữ cảnh 'for future generations')", "Nghĩa từ luôn xét trong ngữ cảnh câu"], { question: Q("AV01") }),
    S("anh", "Đọc 1 — Điền từ", "question", "READING 1 · MUSIC FESTIVAL (CLOZE)", "Bài ~200 từ rút gọn luyện tập: 5 chỗ trống kiểm tra lượng từ, collocation, bị động và nghĩa từ.", 135,
      ["Đọc cả đoạn trước khi điền", "Mỗi chỗ trống xét đồng thời: ngữ pháp + nghĩa"], { question: Q("AR01") }),
    S("anh", "Đọc 2 — Đọc hiểu", "question", "READING 2 · COMMUNITY & INVENTIONS", "5 câu hỏi gồm truy tìm thông tin, ví dụ cụ thể và từ đồng nghĩa 'safer'.", 135,
      ["Câu hỏi nào cũng có một câu chứa đáp án — đánh dấu câu đó", "Trả lời bằng paraphrase ngắn, tránh chép nguyên câu dài"], { question: Q("AR02") }),
    S("anh", "Viết 1 — Sắp xếp", "question", "WRITING 1 · SẮP XẾP HỘI THOẠI", "5 câu hội thoại mời tham gia clean-up: neo thứ tự bằng cặp hỏi–đáp.", 90,
      ["Câu mời (Would you…?) phải đứng trước câu đồng ý", "Câu hẹn giờ đặt ở giữa; câu chốt ở cuối"], { question: Q("AW01") }),
    S("anh", "Viết 2 — Xưởng viết", "writing-studio", "WRITING 2 · ĐOẠN VĂN 150–180 TỪ", "Phát minh cho cộng đồng: mở–vấn đề–cách hoạt động–lợi ích–bằng chứng–kết kêu gọi, viết trực tiếp theo giây.", 135,
      ["Thiếu bằng chứng cụ thể = bài văn rỗng", "Đếm từ và chia đoạn trước khi viết câu cuối"], { question: Q("AW02"), fx: ["Bộ đếm từ chạy tăng dần theo từng giây viết"] }),
    S("anh", "Nói — Luyện khẩu ngữ", "listening-lab", "SPEAKING · HỎI ĐÁP CÁ NHÂN & TRÌNH BÀY 2 PHÚT", "Khung hỏi đáp cá nhân 4–5 câu và khung trình bày chủ đề First/Second/Finally + mời đặt câu hỏi.", 120,
      ["Nói theo cụm ý, không thuộc lòng đoạn văn", "Mở đầu — thân 3 ý — kết lời cảm ơn và mời hỏi"], { question: Q("AS02") }),
    S("anh", "Tổng kết môn", "checklist", "CHECKLIST 10 ĐIỂM TIẾNG ANH", "Nghe: đọc trước mệnh đề?? Đọc: gạch từ khóa? Ngữ pháp: nhận diện tín hiệu by/by+agent/enjoy? Viết: đủ mở–thân–kết và đếm từ?", 90,
      ["Không bỏ trống câu TNKQ nào — đoán có cơ sở vẫn có xác suất đúng", "Câu viết: kiểm tra thì chính và bị động ở phút cuối"], { question: Q("AS01") }),
  ];
  return normalize(scenes, 22 * 60);
}

// ---------------- VẬT LÝ — 1 320 s (22 phút) ----------------
function lyScenes(): Scene[] {
  const scenes: Scene[] = [
    S("ly", "Mở đầu Vật Lý", "intro", "PHYSICS: 70% TRẮC NGHIỆM + 30% TỰ LUẬN", "50 phút: 18 TNKQ · 2 câu Đ-S (mỗi câu 4 ý) · 2 tự luận. Động học (1.1–1.9) và Động lực học (2.1–2.8) — chọn g = 10 m/s² cho các số đẹp, đề có thể dùng 9,8.", 75,
      ["TNKQ: đơn vị và chiều dương quyết định một nửa đáp án", "Tự luận: viết phương trình gốc trước khi thay số — có điểm từng bước"]),
    S("ly", "Bản đồ ma trận", "matrix-map", "ĐỘNG HỌC → ĐỘNG LỰC HỌC", "Động học: dịch chuyển, tốc độ, đồ thị d–t, gia tốc, CĐT BĐĐ, rơi tự do, ném. Động lực: tổng hợp lực, 3 định luật Newton, ma sát, lực cản/nâng.", 75,
      ["Phần I TNKQ phủ đều các đơn vị 1.1–2.7", "Phần II Đ-S: câu I về chuyển động ném, câu II về động lực học"]),
    S("ly", "Động học 1.1–1.4", "concept", "ĐỊCH CHUYỂN ≠ QUÃNG ĐƯỜNG", "Độ dịch chuyển là vectơ đầu–cuối; quãng đường là độ dài đường đi. Đồ thị d–t: độ dốc cho vận tốc.", 105,
      ["Đi vòng về điểm đầu: vận tốc TB = 0, tốc độ TB > 0", "Hai cổng quang đo thời gian giữa hai vị trí với sai số nhỏ"], { formula: "v = Δd/Δt   •   tốc độ TB = quãng đường / thời gian" }),
    S("ly", "Động học — Luyện tập", "question", "TNKQ · DỊCH CHUYỂN, TỐC ĐỘ, ĐỒ THỊ", "Đi hình chữ L 3 m + 4 m; ô tô 120 km/2 h; đồ thị d–t đoạn thẳng rồi nằm ngang; cổng quang điện.", 120,
      ["L01 · Quãng đường 7 m, độ dịch chuyển 5 m", "L02 · 120 km / 2 h = 60 km/h", "L03 · Cổng quang điện đo thời gian chính xác, sai số nhỏ"], { question: Q("L04") }),
    S("ly", "Động học 1.5–1.9", "concept", "CÔNG THỨC NHÀO NHƯNG PHẢI ĐÚNG THỨ TỰ", "Gia tốc a = Δv/Δt; v = v₀ + at; d = v₀t + ½at²; rơi tự do từ nghỉ; ném phân tích hai thành phần độc lập.", 105,
      ["Rơi tự do: h = ½gt², v = gt với v₀ = 0", "Ném ngang: Ox đều, Oy rơi tự do — thời gian bay do độ cao quyết định"], { formula: "v = v₀ + at   •   d = v₀t + ½at²   •   h = ½gt²" }),
    S("ly", "Động học — Luyện tập", "question", "TNKQ · GIA TỐC, BĐĐ, RƠI, NÉM NGANG", "Tính a; tính v và quãng đường sau 5 s; rơi từ 45 m; ném ngang tầm xa.", 120,
      ["L05 · a = (20−5)/3 = 5 m/s²", "L06 · v = 20 m/s, s = 75 m sau 5 s", "L09 · Ném ngang: t=3 s, tầm xa = 20·3 = 60 m"], { question: Q("L07") }),
    S("ly", "Động học — Phòng thí nghiệm", "question", "Đ-S CÂU I · CHUYỂN ĐỘNG NÉM", "Phân tích hai thành phần; tầm xa cực đại ở 45°; thời gian bay; tính tầm xa với sin/cos cho trước.", 105,
      ["Ý bẫy: góc 90° cho tầm xa bằng 0", "Công thức tầm xa: L = v₀²·sin(2α)/g"], { question: Q("LD1") }),
    S("ly", "Động lực 2.1–2.4", "concept", "BA ĐỊNH LUẬT — BA CÂU THẦN CHÚ", "I: quán tính/giữ trạng thái khi hợp lực bằng 0. II: a = F/m. III: lực–phản lực trên hai vật khác nhau.", 105,
      ["Tổng hợp lực đồng quy: quy tắc hình bình hành", "Lực–phản lực không cân bằng nhau vì khác vật"], { formula: "F = m·a   •   lực = phản lực (đặt lên vật khác)" }),
    S("ly", "Động lực — Luyện tập", "question", "TNKQ · NEWTON I, II, III & TỔNG HỢP LỰC", "Hành khách chúi về trước; F = 6 N, m = 2 kg; cặp búa–đinh; hợp lực 8 N + 6 N vuông góc.", 120,
      ["L10 · 8 N + 6 N vuông góc → hợp lực 10 N", "L11 · Chúi về trước khi phanh = quán tính (Định luật I)", "L12 · a = F/m = 6/2 = 3 m/s²"], { question: Q("L13") }),
    S("ly", "Động lực 2.5–2.8", "concept", "TRỌNG LỰC · MA SÁT · LỰC CẢN", "P = mg; Fms trượt = μN ngược chiều chuyển động; lực cản tăng theo tốc độ; bài toán mặt phẳng nghiêng triệt tiêu m.", 90,
      ["L14 · P = mg = 50 N, lực căng khi treo đứng yên cũng 50 N", "L16 · Lực cản ngược chiều chuyển động, tăng theo tốc độ", "Mặt phẳng nghiêng: a = g(sinα − μcosα)"], { formula: "P = mg   •   Fms = μN   •   a = g(sinα − μ cosα)" }),
    S("ly", "Động lực — Luyện tập & Đ-S", "question", "TNKQ · Đ-S CÂU II · MA SÁT & ỨNG DỤNG", "Trọng lượng/lực căng 50 N; ma sát trượt 10 N; lực cản; Đ-S về Newton và ma sát.", 105,
      ["L15 · Fms trượt = μN = 0,2·50 = 10 N", "Kiểm tra đơn vị N ở đáp án cuối"], { question: Q("LD2") }),
    S("ly", "Tự luận — Xưởng giải bài", "worked-example", "TỰ LUẬN 1–2 · BĐĐ & MẶT PHẲNG NGHIÊNG", "Xe máy a = 2 m/s²: v sau 5 s, quãng đường, thời gian đạt 25 m/s. Vật trên mặt nghiêng sinα=0,6: a = 4 m/s², độc lập với m.", 135,
      ["LT1 · v = 15 m/s; s = 50 m; đạt 25 m/s sau 10 s", "LT2 · a = g(sinα − μcosα) = 4 m/s², không phụ thuộc m"], { question: Q("LT2"), fx: ["Sơ đồ lực trên mặt phẳng nghiêng vẽ dần theo giây"] }),
    S("ly", "Thực hành & tổng kết", "checklist", "CHECKLIST 10 ĐIỂM VẬT LÝ · TỔNG KẾT 96 PHÚT", "Đo g bằng cổng quang: lặp nhiều lần, báo cáo sai số. Cuối khóa: soát cả 4 môn — Ngữ Văn tự luận có dàn ý, Toán có phân bổ giờ, Anh có khung nói, Lý có phương trình gốc.", 90,
      ["96 phút khép lại: quay lại các chương còn yếu bằng ngân hàng câu hỏi JSON đi kèm", "Tải MP4 và phụ đề .srt trong cùng một Bản phát hành GitHub duy nhất"], { question: Q("L08") }),
  ];
  return normalize(scenes, 22 * 60);
}

export function buildStoryboard(): Storyboard {
  seq = 0;
  const scenes = [...vanScenes(), ...toanScenes(), ...anhScenes(), ...lyScenes()];
  const bySubjectSec: Record<SubjectId, number> = { van: 0, toan: 0, anh: 0, ly: 0 };
  for (const s of scenes) bySubjectSec[s.subject] += s.durationSec;
  const total = scenes.reduce((a, s) => a + s.durationSec, 0);
  return {
    title: "Ôn thi cuối HK1 Lớp 10 2026–2027 — Ngữ Văn · Toán KNTT · Tiếng Anh · Vật Lý (96 phút)",
    totalDurationSec: total,
    scenes,
    bySubjectSec,
  };
}

export { TOTAL_TARGET_SEC, SUBJECTS };

import type { Question, Lesson, Scene, Level, Diagram } from "./types.js";

// ── Helpers ────────────────────────────────────────────────────────────────
const fmt = (x: number): string => {
  const r = Math.round(x * 100) / 100;
  let s = String(r).replace(".", ",");
  return s;
};
const rot = <T,>(arr: T[], k: number): T[] => {
  if (!arr.length) return arr;
  const n = ((k % arr.length) + arr.length) % arr.length;
  return [...arr.slice(n), ...arr.slice(0, n)];
};
function mcq(
  id: string, subject: Question["subject"], chapter: string, level: Level,
  prompt: string, correct: string, wrongs: string[], explain: string[],
  opts: { formula?: string; diagram?: Diagram } = {},
): Question {
  const seed = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const w = rot(wrongs.slice(0, 3), seed);
  const pos = seed % 4;
  const options = [...w.slice(0, pos), correct, ...w.slice(pos)];
  return {
    kind: "question", id, subject, chapter, level, qtype: "Trắc nghiệm",
    prompt, options, answer: correct, explain,
    formula: opts.formula, diagram: opts.diagram ?? "none",
  };
}
function openQ(
  id: string, subject: Question["subject"], chapter: string, level: Level,
  qtype: Question["qtype"], prompt: string, answer: string, explain: string[],
  opts: { formula?: string; diagram?: Diagram } = {},
): Question {
  return {
    kind: "question", id, subject, chapter, level, qtype, prompt, answer, explain,
    formula: opts.formula, diagram: opts.diagram ?? "none",
  };
}
const eachWrong = (c: number, a: number): string => `(${c + a + 2}; 0)`;
const L = (subject: Lesson["subject"], chapter: string, title: string, bullets: string[], formula?: string, diagram?: Diagram): Lesson =>
  ({ kind: "lesson", subject, chapter, title, bullets, formula, diagram: diagram ?? "none" });

// ── TỔNG QUAN ─────────────────────────────────────────────────────────────
const introLessons: Lesson[] = [
  L("Tổng quan", "Chiến lược phòng thi", "VIDEO ÔN THI CUỐI HK1 LỚP 10 — 2026-2027",
    ["4 môn trong một video: Ngữ Văn • Toán • Vật Lý • Tiếng Anh — bám đúng ma trận cuối HK1 đã nộp.",
     "Mỗi câu gồm 4 nhịp: đọc đề → suy nghĩ có đồng hồ đếm ngược → chốt đáp án → giải thích từng bước.",
     "Hiệu ứng xuất hiện MỖI GIÂY: thẻ đáp án luân phiên phát sáng, linh vật nhảy theo nhịp, thanh tiến trình chạy liên tục.",
     "Cách dùng để tự chấm: bấm dừng khi đồng hồ đang chạy, tự chọn đáp án, rồi xem phần chốt đáp án.",
     "Mục tiêu: phủ kín mọi đơn vị kiến thức trong ma trận — không học lan man ngoài trọng tâm."]),
  L("Tổng quan", "Ma trận 4 môn", "ĐỌC MA TRẬN TRƯỚC — HỌC ĐÚNG TRỌNG TÂM",
    ["Ngữ Văn (90 phút, 100% tự luận): Đọc hiểu thơ trữ tình hiện đại 6 điểm + Viết thuyết phục từ bỏ thói quen/quan niệm 4 điểm. Tỉ lệ Biết 40% – Hiểu 30% – Vận dụng 30%.",
     "Toán KNTT (90 phút): Mệnh đề–Tập hợp; Bất phương trình bậc nhất hai ẩn; Hệ thức lượng; Vectơ; Số gần đúng & Thống kê. Ba dạng: trắc nghiệm, đúng–sai, trả lời ngắn.",
     "Vật Lý (50 phút, 70% TN + 30% tự luận): Phần I 18 câu trắc nghiệm; Phần II 2 câu đúng–sai (mỗi câu 4 ý); Phần III 2 câu tự luận. Động học + Động lực học.",
     "Tiếng Anh: Nghe hiểu; Từ vựng–Ngữ pháp (Units 1–5: Family life, Humans and Environment, Music, For a better community, Inventions); Đọc hiểu; Viết; Nói.",
     "Quy tắc vàng: câu dễ làm trước, câu khó đánh dấu — phân bổ thời gian theo điểm số của từng phần."]),
  L("Tổng quan", "Kỹ năng làm bài", "CÁCH ĐẠT ĐIỂM TỐI ĐA TRONG PHÒNG THI",
    ["Đọc đề 2 lần: gạch chân từ khóa (phủ định, ít nhất, tối đa, ngoại trừ...).",
     "Trắc nghiệm: loại trừ 2 phương án sai rõ ràng trước, rồi so sánh 2 phương án còn lại.",
     "Đúng–Sai: chấm từng ý độc lập — một ý sai không kéo theo ý khác sai.",
     "Tự luận/Trả lời ngắn: viết đơn vị, trình bày đủ bước trung gian — điểm nằm ở bước đúng, không chỉ ở kết quả.",
     "5 phút cuối: rà soát đáp án — kiểm tra dấu, đơn vị, đầu mút khoảng, hướng vectơ."]),
];

// ── NGỮ VĂN ───────────────────────────────────────────────────────────────
const vanL: Lesson[] = [
  L("Ngữ Văn", "Đọc hiểu — Thơ trữ tình hiện đại", "THƠ TRỮ TÌNH HIỆN ĐẠI: BỘ KHUNG ĐỌC HIỂU",
    ["Bước 1 — Thể thơ & bố cục: số tiếng mỗi dòng, số dòng mỗi khổ, vần (vần lưng/vần chân/vần liền ôm), nhịp (2/2, 3/3, 4/3...), phép đối.",
     "Bước 2 — Nhân vật trữ tình: người trực tiếp bộc lộ cảm xúc trong bài thơ (thường xưng tôi/chúng ta/con...), khác với nhân vật trong văn tự sự.",
     "Bước 3 — Hình ảnh & biện pháp tu từ: so sánh, ẩn dụ, nhân hóa, nói giảm nói tránh, từ láy... phải nêu TÁC DỤNG, không chỉ gọi tên.",
     "Bước 4 — Mạch cảm xúc: cảm hứng chủ đạo đi từ đâu đến đâu (trăn trở → phản kháng → khát vọng...).",
     "Bước 5 — Chủ đề, tư tưởng, thông điệp + liên hệ bản thân (mức Vận dụng 1 điểm)."],
    "Công thức trả lời: Nhận diện → Dẫn chứng câu thơ → Phân tích tác dụng → Kết luận cảm xúc/thông điệp.", "none"),
  L("Ngữ Văn", "Đọc hiểu — Tự tình I (Hồ Xuân Hương)", "TỰ TÌNH I — PHÂN TÍCH MẪU",
    ["Thể thơ: thất ngôn bát cú Đường luật — 8 dòng, mỗi dòng 7 chữ, gieo vần ở các dòng 2, 4, 6, 8 (om).",
     "Hai câu đầu: 'Tiếng gà văng vẳng gáy trên bom / Oán hận trông ra khắp mọi chòm' — tiếng gà trống canh khuya gợi không gian tĩnh mịch, nhân vật trữ tình bất bình, phẫn uất.",
     "Phép đối ở hai câu 3–4: 'Mõ thảm không khua mà cũng cốc / Chuông sầu chẳng đánh cớ sao om' — đối thanh/từ ngữ làm nổi bật nỗi sầu kéo dài, vô cớ mà dai dẳng.",
     "Câu kết: 'Tài tử văn nhân ai đó tá? / Thân này đâu đã chịu già tom' — ngang nhiên, thách thức số phận; 'thân này' là cách nhân vật trữ tình tự chỉ mình.",
     "Cảm hứng chủ đạo: bi phẫn trước duyên phận bạc bẽo + khát vọng sống, khát vọng hạnh phúc lứa đôi không chịu già cỗi, mòn mỏi."]),
  L("Ngữ Văn", "Viết — Thuyết phục từ bỏ thói quen/quan niệm", "VIẾT THUYẾT PHỤC: DÀN Ý CHUẨN 4 ĐIỂM",
    ["Mở bài: nêu vấn đề cần từ bỏ + cảm thông ('Ai cũng có lúc...') — tránh lên lớp, áp đặt người đọc.",
     "Thân bài — Luận điểm 1: Biểu hiện của thói quen/quan niệm (dẫn chứng đời sống tuổi trẻ gần gũi, cụ thể).",
     "Thân bài — Luận điểm 2: Lí do cần từ bỏ (tác hại cho sức khỏe, học tập, quan hệ, tương lai...).",
     "Thân bài — Luận điểm 3: Cách từ bỏ từng bước (nhận diện trigger → thay thế thói quen nhỏ → kiên trì, nhờ người thân hỗ trợ).",
     "Kết bài: khẳng định lại + lời động viên, khích lệ; giọng điệu tôn trọng, thuyết phục bằng cảm thông chứ không hô hào chung chung."]),
];

const vanQ: Question[] = [];
vanQ.push(
  mcq("VAN-01", "Ngữ Văn", "Đọc hiểu — Khái niệm", "Biết",
    "Nhân vật trữ tình trong bài thơ là gì?",
    "Hình tượng người trực tiếp bộc lộ cảm xúc, suy nghĩ trong bài thơ",
    ["Nhân vật được kể lại theo một cốt truyện có mở đầu và kết thúc", "Người đọc đang tiếp nhận bài thơ", "Người có thật được nhắc đến bằng tên riêng trong bài thơ"],
    ["Nhân vật trữ tình thường xưng 'tôi', 'con', 'ta' và là chủ thể cảm xúc của bài thơ.", "Khác với nhân vật trong truyện: không nhất thiết có cốt truyện, hành động."]),
  mcq("VAN-02", "Ngữ Văn", "Đọc hiểu — Thể thơ", "Biết",
    "Đặc điểm nổi bật của thơ tự do là gì?",
    "Không bị ràng buộc cố định về số tiếng, số dòng; vần và nhịp linh hoạt theo mạch cảm xúc",
    ["Mỗi bài gồm tám dòng, mỗi dòng bảy tiếng", "Các dòng sáu tiếng và tám tiếng xen kẽ nhau", "Bắt buộc có niêm, luật, đối chặt chẽ"],
    ["Thơ tự do tổ chức theo mạch cảm xúc của nhà thơ.", "Thất ngôn bát cú và lục bát là hai thể thơ có khuôn cố định ở các phương án nhiễu."]),
  mcq("VAN-03", "Ngữ Văn", "Đọc hiểu — Thể thơ", "Biết",
    "Dấu hiệu nhận biết thể thơ lục bát là:",
    "Các dòng sáu tiếng và tám tiếng xen kẽ, hiệp vần chân",
    ["Mỗi dòng bảy tiếng, tám dòng một bài", "Số tiếng mỗi dòng không bằng nhau, tự do ngắt dòng", "Mỗi khổ bốn dòng, vần ôm liên tiếp"],
    ["Lục bát: 6–8–6–8..., hai dòng kề nhau hiệp vần.", "VD: 'Trăm năm trong cõi người ta / Chữ tài chữ mệnh khéo là ghét nhau'."]),
  mcq("VAN-04", "Ngữ Văn", "Đọc hiểu — Biện pháp tu từ", "Biết",
    "Trong câu 'Mõ thảm không khua mà cũng cốc / Chuông sầu chẳng đánh cớ sao om', biện pháp nghệ thuật nổi bật ở cặp câu là:",
    "Phép đối",
    ["Phép nhân hóa", "Điệp ngữ", "Nói giảm nói tránh"],
    ["Đối giữa 'không khua' ↔ 'chẳng đánh', 'mõ thảm' ↔ 'chuông sầu' — cân xứng thanh điệu và từ loại.", "Đối làm âm hưởng trầm buồn, nỗi sầu dai dẳng trái lí thường."], { diagram: "none" }),
  mcq("VAN-05", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Biết",
    "Bài thơ 'Tiếng gà văng vẳng gáy trên bom...' (Tự tình I) được viết theo thể thơ nào?",
    "Thất ngôn bát cú Đường luật",
    ["Thơ tự do", "Thơ lục bát", "Thơ thất ngôn tứ tuyệt"],
    ["8 dòng × 7 tiếng; vần 'om' ở cuối dòng 2, 4, 6, 8.", "Tứ tuyệt chỉ có 4 dòng nên bị loại."]),
  mcq("VAN-06", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Hiểu",
    "Hai câu thơ 'Tiếng gà văng vẳng gáy trên bom / Oán hận trông ra khắp mọi chòm' thể hiện tâm trạng gì của nhân vật trữ tình?",
    "Oán hận, bất bình trước cảnh đời",
    ["Hạnh phúc, vui vẻ", "Nhớ nhung người thân", "Bình thản, an nhiên"],
    ["Từ 'oán hận' nói trực tiếp cảm xúc; tiếng gà canh khuya gợi đêm dài trằn trọc.", "Đây là biểu hiện trực tiếp của tình cảm nhân vật trữ tình (mức Biết–Hiểu trong ma trận)."]),
  mcq("VAN-07", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Hiểu",
    "Từ láy 'văng vẳng' trong 'Tiếng gà văng vẳng gáy trên bom' gợi cảm giác gì?",
    "Âm thanh xa xăm, thưa thớt trong đêm khuya tĩnh mịch",
    ["Tiếng trống hội rộn ràng", "Thời gian ồn ào náo nhiệt", "Tiếng khóc bi thương gần kề"],
    ["Từ láy tượng thanh gợi khoảng cách xa và sự thưa vắng.", "Không gian tĩnh mịch càng làm nỗi oán hận thêm miên man."]),
  mcq("VAN-08", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Hiểu",
    "Câu thơ 'Thân này đâu đã chịu già tom' thể hiện điều gì ở nhân vật trữ tình?",
    "Sự ngang nhiên, không cam chịu số phận, khát vọng sống trẻ trung",
    ["Sự đầu hàng trước tuổi già", "Niềm tự hào về công danh", "Sự ân hận về quá khứ"],
    ["'Đâu đã chịu' là phủ định mạnh mẽ: không chịu già cỗi, mòn mỏi.", "Tính cách cứng cỏi, khát khao hạnh phúc của người phụ nữ tài hoa."]),
  mcq("VAN-09", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Hiểu",
    "Khát vọng lớn nhất của nhân vật trữ tình trong Tự tình I là gì?",
    "Khát vọng hạnh phúc lứa đôi, được sống trọn vẹn tuổi trẻ",
    ["Khát vọng công danh, sự nghiệp", "Khát vọng ngao du sơn thủy", "Khát vọng giàu sang phú quý"],
    ["Bài thơ bộc lộ niềm kiêu hãnh của người phụ nữ có tài nhưng duyên phận bạc bẽo.", "Đó cũng là điểm gặp gỡ với Tự tình II (cùng buồn tủi, phẫn uất vì duyên phận)."]),
  mcq("VAN-10", "Ngữ Văn", "Đọc hiểu — Thơ hiện đại", "Biết",
    "Khi phân tích một biện pháp tu từ trong thơ, câu trả lời đạt điểm cao phải có đủ mấy phần?",
    "Nhận diện biện pháp + dẫn chứng + phân tích tác dụng đối với cảm xúc/ý nghĩa",
    ["Chỉ gọi đúng tên biện pháp", "Diễn giải lại ý thơ bằng văn xuôi", "Kể thêm tiểu sử của tác giả"],
    ["Ma trận mức Hiểu yêu cầu: phân tích giá trị thẩm mĩ, tác dụng biểu đạt của yếu tố nghệ thuật.", "Chỉ gọi tên là mức Biết — chưa đạt phần phân tích."]),
  mcq("VAN-11", "Ngữ Văn", "Đọc hiểu — Thơ hiện đại", "Hiểu",
    "Ý nào KHÔNG phải cách xác định 'cảm hứng chủ đạo' của một bài thơ?",
    "Đếm số câu thơ có trong bài",
    ["Xác định mạch vận động cảm xúc từ đầu đến cuối", "Chỉ ra những hình ảnh, từ ngữ tiêu biểu lặp lại", "Nêu tâm trạng bao trùm nhân vật trữ tình"],
    ["Cảm hứng chủ đạo là cảm xúc chi phối toàn bài, không phải con số đếm được.", "Câu hỏi dạng phủ định 'KHÔNG' — gạch chân để tránh chọn nhầm."]),
  mcq("VAN-12", "Ngữ Văn", "Đọc hiểu — Chân quê", "Hiểu",
    "Đọc đoạn 'Hoa chanh nở giữa vườn chanh / Thầy u mình với chúng mình chân quê' (Nguyễn Bính). 'Chân quê' ở đây thể hiện điều gì?",
    "Vẻ đẹp mộc mạc, thủy chung của tình quê và tình người",
    ["Sự lạc hậu đáng chê cười", "Nỗi buồn vì nghèo khó", "Khát vọng đổi đời bằng tiền bạc"],
    ["Nguyễn Bính trân trọng cái chất quê mùa chân thật, đối lập với sự phô trương nơi tỉnh thành.", "Hình ảnh hoa chanh trắng trong gợi sự trong sạch, hồn hậu."]),
  openQ("VAN-13", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Vận dụng", "Trả lời ngắn",
    "Từ Tự tình I và Tự tình II, hãy nêu điểm giống nhau về tâm trạng của Hồ Xuân Hương (trả lời 3–4 dòng).",
    "Cùng buồn tủi, xót xa, phẫn uất trước duyên phận bạc bẽo; đồng thời cùng khát khao hạnh phúc và ý thức về giá trị bản thân.",
    ["Tự tình I: oán hận, 'đâu đã chịu già tom' — phẫn uất + kiêu hãnh.", "Tự tình II: hồng nhan 'trơ' với nước non, trăng khuyết chưa tròn — xót xa cho nhan sắc, tài hoa.", "Giống nhau: số phận người phụ nữ tài hoa trong xã hội phong kiến bất công."]),
  openQ("VAN-14", "Ngữ Văn", "Viết — Thuyết phục", "Biết", "Trả lời ngắn",
    "Bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay quan niệm gồm mấy phần cơ bản? Kể tên.",
    "Ba phần: Mở bài — Thân bài — Kết bài.",
    ["Mở bài giới thiệu vấn đề và cảm thông với đối tượng thuyết phục.", "Thân bài: biểu hiện → lí do cần từ bỏ → cách từ bỏ.", "Kết bài khẳng định lại và động viên."]),
  openQ("VAN-15", "Ngữ Văn", "Viết — Thuyết phục", "Hiểu", "Tự luận",
    "Viết mở bài (4–6 dòng) thuyết phục bạn từ bỏ thói quen thức khuya lướt điện thoại.",
    "Mẫu mở bài: 'Mình hiểu cảm giác khó dứt chiếc điện thoại mỗi đêm — cả ngày mệt mỏi, chỉ còn khoảng thời gian riêng cho bản thân. Nhưng chính khoảng thời gian tưởng như thư giãn ấy đang âm thầm lấy đi giấc ngủ, sức khỏe và kết quả học tập của cậu...' (mở đầu bằng cảm thông, nêu vấn đề, tránh áp đặt).",
    ["Mở bài đạt điểm khi: nêu đúng vấn đề + thể hiện cảm thông với nguyên nhân của thói quen.", "Tuyệt đối tránh: lên giọng dạy bảo, dọa nạt, hô hào chung chung."]),
  openQ("VAN-16", "Ngữ Văn", "Viết — Thuyết phục", "Vận dụng", "Tự luận",
    "Nêu hệ thống luận điểm cho bài thuyết phục từ bỏ quan niệm 'học tài thi mệnh' (chỉ trông chờ may mắn).",
    "1) Biểu hiện: thờ ơ ôn tập, cầu may trước ngày thi, đổ lỗi cho 'số'. 2) Lí do cần bỏ: may mắn không thay được năng lực; tư tưởng này giết chết động lực cố gắng. 3) Cách bỏ: đặt mục tiêu nhỏ mỗi ngày, ghi lại tiến bộ, nhìn vào người nỗ lực đạt kết quả thật.",
    ["Mỗi luận điểm cần bằng chứng gần gũi đời sống học sinh.", "Dùng lí lẽ + bằng chứng kết hợp; có câu văn biểu cảm, tự sự ngắn làm sinh động."]),
  openQ("VAN-17", "Ngữ Văn", "Viết — Thuyết phục", "Vận dụng", "Tự luận",
    "Hãy dự đoán một tâm lí e ngại của người được thuyết phục từ bỏ thói quen trì hoãn, và cách hóa giải trong đoạn văn.",
    "E ngại: 'Bắt đầu bây giờ có muộn không? Việc khó thế này mình làm không nổi đâu.' Hóa giải: chia việc thành bước 5 phút đầu tiên thật nhỏ, khen ngợi tiến bộ dù nhỏ, nhấn mạnh 'bắt đầu muộn còn hơn không bắt đầu'.",
    ["Ma trận mức Vận dụng yêu cầu: dự đoán và hóa giải tâm lí e ngại của người nghe.", "Giọng điệu cảm thông, tôn trọng là điểm cộng thuyết phục."]),
  mcq("VAN-18", "Ngữ Văn", "Đọc hiểu — Khái niệm", "Biết",
    "Đối tượng trữ tình khác nhân vật trữ tình ở chỗ:",
    "Đối tượng trữ tình là người/vật mà cảm xúc hướng tới; nhân vật trữ tình là người bộc lộ cảm xúc",
    ["Hai khái niệm hoàn toàn giống nhau", "Đối tượng trữ tình chỉ có trong thơ Đường", "Nhân vật trữ tình là tác giả có thật"],
    ["VD trong 'Chân quê': nhân vật trữ tình là 'anh', đối tượng trữ tình là 'em'.", "Phân biệt đúng 2 khái niệm này là câu Biết thường gặp trong đề."]),
  mcq("VAN-19", "Ngữ Văn", "Đọc hiểu — Thơ hiện đại", "Hiểu",
    "Nhận định nào đúng về hình ảnh trong thơ trữ tình?",
    "Hình ảnh ngoài việc tả thực còn mang ý nghĩa biểu tượng, gợi nhiều tầng nghĩa",
    ["Hình ảnh thơ chỉ dùng để tả sự vật cho sinh động", "Mỗi hình ảnh chỉ có một ý nghĩa duy nhất", "Hình ảnh thơ không liên quan đến cảm xúc"],
    ["Đọc hiểu mức Hiểu đòi hỏi lí giải được vì sao hình ảnh đó gợi cảm xúc/phúng dụ.", "VD: 'hoa chanh' — trắng trong, thơm ngát của tuổi trẻ quê nhà."]),
  mcq("VAN-20", "Ngữ Văn", "Đọc hiểu — Tự tình I", "Biết",
    "Nhan đề 'Tự tình' của Hồ Xuân Hương có nghĩa là:",
    "Tự bộc lộ tâm tình, nỗi lòng của mình",
    ["Tự kể chuyện đời mình theo trình tự thời gian", "Nói chuyện một mình cho khuây khỏa", "Tự viết tặng sinh nhật mình"],
    ["'Tự tình' = giãi bày tình cảm, tâm trạng thầm kín của nhân vật trữ tình.", "Đây là câu nhận diện ý nghĩa nhan đề thường xuất hiện ở mức Biết."]),
);

// ── TOÁN ──────────────────────────────────────────────────────────────────
const toanL: Lesson[] = [
  L("Toán", "Chương 1 — Mệnh đề & Tập hợp", "MỆNH ĐỀ — TẬP HỢP: QUY TẮC VÀNG",
    ["Mệnh đề là câu khẳng định đúng hoặc sai. Câu hỏi, câu cảm thán, câu mệnh lệnh KHÔNG phải mệnh đề.",
     "Phủ định: ∀ ↔ ∃; '>' ↔ '≤'; '=' ↔ '≠'. Đảo ngược lượng từ là lỗi sai kinh điển.",
     "Điều kiện cần/đủ: P ⇒ Q thì P là điều kiện ĐỦ của Q, Q là điều kiện CẦN của P.",
     "Tập hợp: A∪B (ít nhất một), A∩B (cả hai), A\\B (thuộc A không thuộc B). Vẽ trục số để tránh sai đầu mút: ngoặc vuông = lấy đầu mút, ngoặc tròn = không lấy.",
     "|A∪B| = |A| + |B| − |A∩B|; số tập con của tập n phần tử = 2ⁿ."],
    "Phủ định ∀x: P(x)  ⇔  ∃x: không P(x).", "sets"),
  L("Toán", "Chương 2 — Bất phương trình bậc nhất hai ẩn", "BPT HAI ẨN & BÀI TOÁN TỐI ƯU",
    ["Điểm (x₀;y₀) là nghiệm ⇔ thay vào bất phương trình ra khẳng định đúng.",
     "Miền nghiệm của hệ là phần mặt phẳng thỏa mãn đồng thời mọi bất phương trình — thường là một miền đa giác.",
     "Dấu ≤, ≥: đường thẳng biên thuộc miền nghiệm (nét liền). Dấu <, >: nét đứt.",
     "Giá trị lớn nhất/nhỏ nhất của F = ax + by trên miền đa giác luôn đạt tại một ĐỈNH của miền.",
     "Bài toán thực tế: đặt ẩn → lập hệ ràng buộc → xác định miền → xét F tại các đỉnh."],
    "max F=ax+by: xét F tại mọi đỉnh miền nghiệm.", "axes"),
  L("Toán", "Chương 3 — Hệ thức lượng trong tam giác", "GTLG — COSIN — SIN — DIỆN TÍCH",
    ["Góc bù nhau: sin(180°−α)=sinα; cos(180°−α)=−cosα; tan(180°−α)=−tanα.",
     "Định lí côsin: a² = b² + c² − 2bc·cosA  (góc vuông → Pythagoras).",
     "Định lí sin: a/sinA = b/sinB = c/sinC = 2R.",
     "Diện tích: S = ½·ab·sinC = abc/(4R) = √(p(p−a)(p−b)(p−c)).",
     "Giải tam giác: biết 2 cạnh + góc xen giữa → dùng cosin; biết 1 cạnh + 2 góc → dùng sin."],
    "a²=b²+c²−2bc·cosA;  S=½ab·sinC.", "triangle"),
  L("Toán", "Chương 4 — Vectơ", "VECTƠ: TỌA ĐỘ — PHÉP TOÁN — TÍCH VÔ HƯỚNG",
    ["AB⃗ = (xB−xA; yB−yA) — điểm CUỐI trừ điểm ĐẦU. Đây là lỗi sai số 1 của học sinh.",
     "Trung điểm: ((xA+xB)/2; (yA+yB)/2). Trọng tâm: trung bình cộng tọa độ 3 đỉnh.",
     "Quy tắc 3 điểm: PQ⃗ + QR⃗ = PR⃗. Quy tắc hình bình hành: AB⃗+AD⃗ = AC⃗.",
     "Độ dài |u| = √(x²+y²). Tích vô hướng u·v = x·x' + y·y'; vuông góc ⇔ tích vô hướng = 0.",
     "Hai vectơ cùng phương ⇔ tọa độ tỉ lệ: x/x' = y/y' (khi mẫu ≠ 0)."],
    "AB=(xB−xA; yB−yA);  u·v=xx'+yy'.", "vector"),
  L("Toán", "Chương 5 — Số gần đúng & Thống kê", "SỐ GẦN ĐÚNG — THỐNG KÊ MẪU SỐ LIỆU",
    ["Làm tròn với độ chính xác d: giữ lại hàng có giá trị = d, nhìn chữ số ngay sau để tròn lên/xuống.",
     "Sai số tương đối δ = |Δa|/|a| — càng nhỏ phép đo càng chính xác.",
     "Xu thế trung tâm: số trung bình, trung vị (sắp xếp rồi lấy giữa), mốt (giá trị xuất hiện nhiều nhất).",
     "Độ phân tán: khoảng biến thiên R = max − min; khoảng tứ phân vị ΔQ = Q3 − Q1; phương sai & độ lệch chuẩn.",
     "Biểu đồ hộp: phát hiện giá trị bất thường nằm ngoài [Q1−1,5ΔQ; Q3+1,5ΔQ]."],
    "δa=Δa/|a|;  s²=Σ(xi−x̄)²/(n−1) (mẫu).", "graph"),
];

const toanQ: Question[] = [];
const T = toanQ.push.bind(toanQ);
// Chương 1 — Mệnh đề (Câu 1 TNKQ trong ma trận)
T(mcq("TOA-01", "Toán", "Ch1 — Mệnh đề", "Biết",
  "Phủ định của mệnh đề \"∀x∈ℝ: x² + 1 > 0\" là:",
  "\"∃x∈ℝ: x² + 1 ≤ 0\"", ["\"∀x∈ℝ: x² + 1 = 0\"", "\"∃x∈ℝ: x² + 1 > 0\"", "\"∀x∈ℝ: x² + 1 < 0\""],
  ["Đổi lượng từ ∀ thành ∃.", "Đổi dấu '>' thành '≤' (phủ định của > là ≤)."]));
T(mcq("TOA-02", "Toán", "Ch1 — Mệnh đề", "Hiểu",
  "Trong các câu sau, câu nào KHÔNG phải mệnh đề?",
  "\"Bạn có thích học môn Toán không?\"",
  ["\"2 là số nguyên âm\"", "\"13 là số nguyên tố\"", "\"Số 15 chia hết cho 2\""],
  ["Mệnh đề phải là câu khẳng định có thể gán đúng/sai.", "Câu hỏi không khẳng định điều gì nên không phải mệnh đề."]));
T(mcq("TOA-03", "Toán", "Ch1 — Mệnh đề", "Hiểu",
  "Cho P: \"Nếu x = 2 thì x² = 4\". Khẳng định nào đúng?",
  "\"x = 2\" là điều kiện đủ của \"x² = 4\"",
  ["\"x = 2\" là điều kiện cần của \"x² = 4\"", "\"x = 2\" là điều kiện cần và đủ của \"x² = 4\"", "\"x² = 4\" là điều kiện đủ của \"x = 2\""],
  ["Vì x=2 ⇒ x²=4 đúng, nên điều kiện đứng trước dấu ⇒ là điều kiện đủ.", "Chiều ngược lại sai: x²=4 còn có x=−2."]));
T(openQ("TOA-04", "Toán", "Ch1 — Tập hợp", "Vận dụng", "Trả lời ngắn",
  "Lớp 10A có 40 học sinh. Số học sinh giỏi Toán là 22, giỏi Văn là 25, giỏi cả hai là 12. Số học sinh không giỏi môn nào là bao nhiêu?",
  "5 học sinh", ["|Toán ∪ Văn| = 22+25−12 = 35.", "Không giỏi môn nào = 40 − 35 = 5.", "Công thức bao hàm–loại trừ."]));
// Tập hợp — nhiều dạng
T(mcq("TOA-05", "Toán", "Ch1 — Tập hợp", "Hiểu",
  "Cho A = [−2; 3) và B = (1; 5]. Tập A ∪ B là:",
  "[−2; 5]", ["(−2; 5]", "[−2; 3]", "[−2; 5)"],
  ["Hợp lấy từ đầu mút trái nhỏ nhất đến phải lớn nhất.", "A chứa −2 (ngoặc vuông) nên hợp có −2; B chứa 5 nên hợp có 5."], { diagram: "sets" }));
T(mcq("TOA-06", "Toán", "Ch1 — Tập hợp", "Biết",
  "Cho A = {1; 2; 3; 4; 5}. Tập hợp nào là tập con của A?",
  "{4; 5}", ["{1; 6}", "{0; 1; 3}", "{0}"],
  ["Tập con: mọi phần tử đều thuộc A.", "{1;6} có 6 không thuộc A; {0} có 0 không thuộc A."], { diagram: "sets" }));
T(mcq("TOA-07", "Toán", "Ch1 — Tập hợp", "Hiểu",
  "Cho M = {0; 2; 4; 6} và N = {2; 3; 6}. Tập M \\ N là:",
  "{0; 4}", ["{2; 6}", "{0; 3; 4}", "{3}"],
  ["M\\N gồm phần tử thuộc M mà không thuộc N.", "Loại 2, 6 (có trong N), còn {0;4}."], { diagram: "sets" }));
for (const [n, ans] of [[4, 16], [5, 32], [6, 64]] as const) {
  T(mcq(`TOA-08${n}`, "Toán", "Ch1 — Tập hợp", "Hiểu",
    `Tập hợp có ${n} phần tử thì có bao nhiêu tập con?`,
    `${ans} tập con`, [`${ans - 2} tập con`, `${n * 2} tập con`, `${ans + 2} tập con`],
    [`Số tập con = 2^${n} = ${ans}.`, "Muốn đếm cả tập rỗng và tập chính nó thì dùng 2ⁿ."]));
}
for (const [a, b, g] of [[12, 9, 4], [15, 10, 6], [20, 14, 7]] as const) {
  T(openQ(`TOA-09${a}`, "Toán", "Ch1 — Tập hợp", "Vận dụng", "Trả lời ngắn",
    `|A| = ${a}, |B| = ${b}, |A ∩ B| = ${g}. Tính |A ∪ B|.`,
    `${a + b - g}`, ["|A∪B| = |A|+|B|−|A∩B|.", `${a}+${b}−${g} = ${fmt(a + b - g)}.`]));
}
T(mcq("TOA-10", "Toán", "Ch1 — Tập hợp", "Hiểu",
  "Cho A = {x∈ℝ | (x² − 7x + 6)(x² − 4) = 0}. Tập A có bao nhiêu phần tử?",
  "4 phần tử", ["2 phần tử", "3 phần tử", "5 phần tử"],
  ["(x²−7x+6)=0 → x=1, 6. (x²−4)=0 → x=±2.", "A = {−2; 1; 2; 6} — đủ 4 phần tử phân biệt."], { diagram: "sets" }));
T(mcq("TOA-11", "Toán", "Ch1 — Tập hợp", "Hiểu",
  "Cho A = [−5; 1) và B = (−3; 3]. Tập A ∩ B là:",
  "(−3; 1)", ["[−5; 3]", "(−3; 3]", "[−5; 1)"],
  ["Giao = phần chung của hai khoảng.", "Lấy đầu trái lớn hơn (−3), đầu phải nhỏ hơn (1); cả hai đầu đều không thuộc ít nhất một tập nên dùng ngoặc tròn."], { diagram: "sets" }));
// Chương 2 — BPT hai ẩn
for (const [a, b, c, px, py, wrong] of [
  [2, -1, 3, 1, 0, "(2; 0)"], [1, 1, 5, 2, 2, "(3; 3)"], [3, 2, 12, 2, 1, "(4; 2)"],
] as const) {
  const expr = `${a}x ${b < 0 ? "− " + Math.abs(b) : "+ " + b}y ≤ ${c}`;
  T(mcq(`TOA-12${px}${py}`, "Toán", "Ch2 — Bất phương trình hai ẩn", "Hiểu",
    `Điểm nào thuộc miền nghiệm của bất phương trình ${expr}?`,
    `(${px}; ${py})`,
    [wrong, eachWrong(c, a), `(${px + 4}; ${py + 4})`],
    [`Thay (${px};${py}): ${fmt(a * px + b * py)} ≤ ${c} — đúng.`, "Mẹo: thay lần lượt từng điểm, loại điểm cho bất đẳng thức sai."]));
}
T(mcq("TOA-13", "Toán", "Ch2 — Hệ BPT", "Biết",
  "Miền nghiệm của hệ {x ≥ 0; y ≥ 0; x + y ≤ 4} là:",
  "Tam giác có đỉnh (0;0), (4;0), (0;4), kể cả biên",
  ["Tam giác trên, bỏ cả ba cạnh", "Chỉ gồm cạnh nối (4;0) và (0;4)", "Mọi điểm trong góc phần tư thứ nhất"],
  ["x≥0, y≥0: góc phần tư I kể cả trục.", "x+y≤4 cắt hai trục tại (4;0), (0;4) — dấu ≤ nên biên thuộc miền."], { diagram: "axes" }));
for (const verts of [
  [[0, 0], [4, 0], [0, 3]],
  [[0, 0], [5, 0], [0, 4]],
  [[0, 0], [6, 0], [0, 2]],
] as const) {
  const f = verts.map(([x, y]) => ({ pt: `(${x}; ${y})`, v: 2 * x + 3 * y }));
  const best = f.reduce((m, c) => (c.v > m.v ? c : m));
  T(openQ(`TOA-14${verts[1][0]}`, "Toán", "Ch2 — Hệ BPT", "Vận dụng", "Trả lời ngắn",
    `Tìm giá trị lớn nhất của F = 2x + 3y trên miền tam giác có đỉnh (${verts.map(v => v.join("; ")).join("), (")}).`,
    `${best.v} tại ${best.pt}`,
    ["F đạt cực trị tại một đỉnh của miền đa giác.", `Xét đỉnh: ${f.map(o => `${o.pt} → F=${o.v}`).join("; ")}.`, `Lớn nhất = ${best.v} tại ${best.pt}.`]));
}
T(mcq("TOA-15", "Toán", "Ch2 — Hệ BPT", "Biết",
  "Cặp số nào KHÔNG là nghiệm của hệ {x + y ≥ 2; x − y ≤ 1}?",
  "(2; 0)", ["(0; 5)", "(1; 1)", "(3; 2)"],
  ["Thay (2;0): x+y=2≥2 đúng nhưng x−y=2≤1 SAI → không là nghiệm của hệ.", "(0;5): 5≥2 và −5≤1 — là nghiệm. (1;1): 2≥2 và 0≤1 — là nghiệm. (3;2): 5≥2 và 1≤1 — là nghiệm.", "Mẹo thi thật: điểm phải thỏa mãn đồng thời MỌI bất phương trình trong hệ."]));
T(openQ("TOA-16", "Toán", "Ch2 — Hệ BPT", "Vận dụng", "Đúng – Sai",
  "Cho hệ BPT mô tả bài toán sản xuất: x ≥ 0; y ≥ 0; 2x + y ≤ 10; x + 2y ≤ 10. Xét các ý:\na) (2; 3) là nghiệm của hệ.\nb) (6; 0) là nghiệm của hệ.\nc) Miền nghiệm là tứ giác có đỉnh (0; 5).\nd) F = x + y lớn nhất tại (10/3; 10/3).",
  "a) Đ — b) S — c) Đ — d) Đ",
  ["a) 2·2+3=7≤10; 2+2·3=8≤10 → Đ.", "b) x+2y=6≤10 nhưng 2x+y=12>10 → S.", "c) Đỉnh (0;5) thỏa hệ và là đỉnh miền → Đ.", "d) Giao hai đường 2x+y=10, x+2y=10 → (10/3;10/3), F=20/3 lớn nhất tại đỉnh này → Đ."]));
// Chương 3 — Hệ thức lượng
for (const [fn, ang, val, wrongs] of [
  ["cos", 120, "−1/2", ["1/2", "√3/2", "−√3/2"]],
  ["sin", 150, "1/2", ["−1/2", "√3/2", "0"]],
  ["cos", 135, "−√2/2", ["√2/2", "−1", "1"]],
  ["sin", 90, "1", ["0", "−1", "1/2"]],
] as const) {
  T(mcq(`TOA-2${ang}${fn}`, "Toán", "Ch3 — Giá trị lượng giác", "Biết",
    `Giá trị của ${fn} ${ang}° là:`,
    val,
    wrongs as unknown as unknown as string[],
    [`${fn} ${ang}°: ${ang > 90 && fn === "cos" ? "góc tù nên cos âm; sin vẫn dương." : "tra bảng GTLG góc đặc biệt."}`, "Ghi nhớ bảng GTLG các góc đặc biệt 0°,30°,45°,60°,90°,120°,135°,150°,180°."]));
}
T(mcq("TOA-21", "Toán", "Ch3 — Giá trị lượng giác", "Hiểu",
  "Cho α là góc tù. Khẳng định nào đúng?",
  "sin(180° − α) = sin α và cos(180° − α) = −cos α",
  ["sin(180° − α) = −sin α", "cos(180° − α) = cos α", "tan(180° − α) = tan α"],
  ["Hai góc bù nhau: sin bằng nhau, cos/tan đối dấu.", "Ứng dụng: đổi góc tù về góc nhọn để tra bảng."]));
for (const [ab, ac, angDeg] of [[5, 7, 60], [3, 5, 60], [4, 6, 120]] as const) {
  const bc2 = ab * ab + ac * ac - 2 * ab * ac * Math.cos((angDeg * Math.PI) / 180);
  const bc = Math.sqrt(Math.round(bc2));
  T(openQ(`TOA-22${ab}${ac}`, "Toán", "Ch3 — Định lí côsin", "Hiểu", "Trả lời ngắn",
    `Tam giác ABC có AB = ${ab}, AC = ${ac}, góc A = ${angDeg}°. Tính độ dài BC.`,
    `√${Math.round(bc2)}`,
    ["Định lí côsin: BC² = AB² + AC² − 2·AB·AC·cosA.", `BC² = ${ab * ab} + ${ac * ac} − 2·${ab}·${ac}·cos${angDeg}° = ${Math.round(bc2)}.`, `BC = √${Math.round(bc2)}.`],
    { diagram: "triangle" }));
}
for (const [b, c, angDeg] of [[8, 5, 30], [6, 4, 30], [10, 6, 60]] as const) {
  const s = 0.5 * b * c * Math.sin((angDeg * Math.PI) / 180);
  T(openQ(`TOA-23${b}${c}`, "Toán", "Ch3 — Diện tích", "Hiểu", "Trả lời ngắn",
    `Tam giác có hai cạnh dài ${b} cm và ${c} cm, góc xen giữa bằng ${angDeg}°. Diện tích tam giác là bao nhiêu cm²?`,
    `${fmt(s)} cm²`,
    ["S = ½·b·c·sin(góc xen giữa).", `S = ½·${b}·${c}·sin${angDeg}° = ${fmt(s)} cm².`],
    { diagram: "triangle" }));
}
T(openQ("TOA-24", "Toán", "Ch3 — Ứng dụng thực tế", "Vận dụng", "Trả lời ngắn",
  "Một cột cờ có bóng dài 8 m trên mặt đất phẳng. Tại thời điểm đó tia nắng tạo góc 45° với mặt đất. Chiều cao cột cờ (bỏ qua độ dày cột) là bao nhiêu mét?",
  "8 m", ["tan45° = chiều cao / bóng → chiều cao = 8·tan45° = 8 m.", "Tam giác vuông cân tại đỉnh cột."],
  { diagram: "trig" }));
T(mcq("TOA-25", "Toán", "Ch3 — Định lí sin", "Biết",
  "Theo định lí sin trong tam giác ABC, khẳng định nào đúng?",
  "a/sinA = b/sinB = c/sinC = 2R",
  ["a/sinA = b/cosB", "sinA/a = 2R", "a·sinA = 2R"],
  ["Định lí sin: cạnh đối diện tỉ lệ với sin góc đối diện.", "2R là đường kính đường tròn ngoại tiếp."]));
// Chương 4 — Vectơ
for (const [p, q, r] of [["P", "Q", "R"], ["A", "B", "C"], ["M", "N", "K"]] as const) {
  T(mcq(`TOA-3${p}`, "Toán", "Ch4 — Tổng hiệu vectơ", "Biết",
    `Với ba điểm ${p}, ${q}, ${r} bất kì, vectơ ${p}${q} + ${q}${r} bằng vectơ nào?`,
    `${p}${r}`, [`${r}${p}`, `${q}${p}`, `${r}${q}`],
    ["Quy tắc ba điểm: điểm cuối của vectơ trước = điểm đầu của vectơ sau thì triệt tiêu.", `${p}${q} + ${q}${r} = ${p}${r}.`]));
}
for (const [ax, ay, bx, by] of [[1, 2, 4, 6], [-2, 3, 5, -1], [0, 0, 3, -4], [2, -3, -1, 5]] as const) {
  T(openQ(`TOA-4${ax}${bx}`, "Toán", "Ch4 — Tọa độ vectơ", "Hiểu", "Trả lời ngắn",
    `Trong mặt phẳng tọa độ, cho A(${ax}; ${ay}), B(${bx}; ${by}). Tìm tọa độ vectơ AB.`,
    `(${bx - ax}; ${by - ay})`,
    ["AB = (xB − xA; yB − yA) — cuối trừ đầu.", `AB = (${bx}−(${ax}); ${by}−(${ay})) = (${bx - ax}; ${by - ay}).`],
    { diagram: "vector" }));
}
for (const [ax, ay, bx, by] of [[-3, 4, 5, -2], [1, 1, 7, 9], [2, 0, 8, 6]] as const) {
  T(mcq(`TOA-5${ax}${bx}`, "Toán", "Ch4 — Tọa độ vectơ", "Hiểu",
    `Trung điểm của đoạn thẳng nối P(${ax}; ${ay}) và Q(${bx}; ${by}) là:`,
    `(${fmt((ax + bx) / 2)}; ${fmt((ay + by) / 2)})`,
    [`(${ax + bx}; ${ay + by})`, `(${bx - ax}; ${by - ay})`, `(${fmt((ax + bx) / 2)}; ${ay + by})`],
    ["Trung điểm = trung bình cộng tọa độ hai đầu mút.", `x = (${ax}+${bx})/2 = ${fmt((ax + bx) / 2)}; y = (${ay}+${by})/2 = ${fmt((ay + by) / 2)}.`]));
}
for (const [x, y, x2, y2] of [[3, -4, -1, 4], [2, -3, 5, 1], [-1, 5, 4, 2]] as const) {
  const dot = x * x2 + y * y2;
  T(openQ(`TOA-6${x}${x2}`, "Toán", "Ch4 — Tích vô hướng", "Hiểu", "Trả lời ngắn",
    `Cho u = (${x}; ${y}), v = (${x2}; ${y2}). Tính tích vô hướng u·v.`,
    `${fmt(dot)}`, [`u·v = x·x' + y·y' = (${x})·(${x2}) + (${y})·(${y2}) = ${fmt(dot)}.`, "Tích vô hướng bằng 0 ⇔ hai vectơ vuông góc."]));
}
for (const [x, y] of [[3, 4], [6, 8], [5, 12]] as const) {
  T(mcq(`TOA-7${x}${y}`, "Toán", "Ch4 — Độ dài vectơ", "Biết",
    `Độ dài của vectơ u = (${x}; ${y < 0 ? y : y}) là:`,
    `${fmt(Math.hypot(x, y))}`, [`${fmt(Math.hypot(x, y) + 1)}`, `${x + y}`, `${x * y}`],
    ["|u| = √(x²+y²).", `|u| = √(${x}²+${y}²) = √${x * x + y * y} = ${fmt(Math.hypot(x, y))}.`]));
}
T(openQ("TOA-70", "Toán", "Ch4 — Tích vô hướng", "Hiểu", "Đúng – Sai",
  "Cho u = (2; −3), v = (−4; 6). Xét:\na) u·v = −26.\nb) u và v cùng phương.\nc) v = −2u.\nd) u ⊥ v.",
  "a) Đ — b) Đ — c) Đ — d) S",
  ["a) u·v = 2·(−4) + (−3)·6 = −8 − 18 = −26 → Đ.", "b), c) v = (−4; 6) = −2·(2; −3) = −2u → cùng phương → Đ.", "d) u⊥v ⇔ u·v=0, ở đây −26≠0 → S."], { diagram: "vector" }));
for (const [f1, f2] of [[30, 40], [6, 8], [5, 12]] as const) {
  const f = Math.hypot(f1, f2);
  T(openQ(`TOA-71${f1}`, "Toán", "Ch4 — Ứng dụng vectơ", "Vận dụng", "Trả lời ngắn",
    `Hai lực F₁ = ${f1} N hướng đông và F₂ = ${f2} N hướng bắc tác dụng lên một vật. Độ lớn hợp lực là bao nhiêu N?`,
    `${fmt(f)} N`,
    ["Hai lực vuông góc: hợp lực F = √(F₁²+F₂²) (định lí Pythagoras).", `F = √(${f1}²+${f2}²) = ${fmt(f)} N.`],
    { diagram: "forces" }));
}
T(mcq("TOA-72", "Toán", "Ch4 — Ba điểm thẳng hàng", "Hiểu",
  "Ba điểm A(1;1), B(3;5), C(5;9) có thẳng hàng không?",
  "Có, thẳng hàng", ["Không thẳng hàng", "Tạo thành tam giác đều", "Không xác định được"],
  ["AB = (2;4), AC = (4;8) = 2·AB — cùng phương nên A, B, C thẳng hàng.", "Điều kiện thẳng hàng: hai vectơ chung điểm đầu cùng phương."]));
// Chương 5 — Thống kê
for (const [val, d, rounded] of [[12.3456, "0,01", "12,35"], [7.8912, "0,1", "7,9"], [3.14159, "0,01", "3,14"]] as const) {
  T(mcq(`TOA-8${val}`, "Toán", "Ch5 — Số gần đúng", "Hiểu",
    `Làm tròn số ${fmt(val)} với độ chính xác d = ${d}:`,
    rounded, ["Làm tròn sai hàng", "Cắt bỏ phần thập phân", "Tròn lên luôn"],
    [`Độ chính xác ${d}: giữ đến hàng tương ứng, nhìn chữ số ngay sau.`, `${fmt(val)} → ${rounded}.`]));
}
for (const arr of [[2, 4, 6, 8], [5, 5, 7, 9, 10], [10, 12, 14, 16, 18]] as const) {
  const mean = arr.reduce((s, v) => s + v, 0) / arr.length;
  const sorted = [...arr].sort((a, b) => a - b);
  const med = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
  T(openQ(`TOA-9${arr[0]}${arr.length}`, "Toán", "Ch5 — Thống kê", "Hiểu", "Trả lời ngắn",
    `Mẫu số liệu: ${arr.join(", ")}. Tìm số trung bình và trung vị.`,
    `Trung bình = ${fmt(mean)}; trung vị = ${fmt(med)}`,
    [`Trung bình cộng = tổng/${arr.length} = ${fmt(mean)}.`, `Sắp xếp sẵn tăng dần: trung vị = ${fmt(med)}.`]));
}
T(openQ("TOA-90", "Toán", "Ch5 — Thống kê", "Hiểu", "Đúng – Sai",
  "Mẫu số liệu: 3; 5; 5; 6; 9. Xét:\na) Mốt Mo = 5.\nb) Số trung bình = 5,6.\nc) Khoảng biến thiên R = 6.\nd) Trung vị = 6.",
  "a) Đ — b) Đ — c) Đ — d) S",
  ["a) 5 xuất hiện 2 lần, nhiều nhất → Đ.", "b) (3+5+5+6+9)/5 = 28/5 = 5,6 → Đ.", "c) R = 9−3 = 6 → Đ.", "d) Phần tử giữa (thứ 3) là 5 → S."]));
T(mcq("TOA-91", "Toán", "Ch5 — Số gần đúng", "Biết",
  "Sai số tương đối của số gần đúng a = 2,45 với sai số tuyệt đối Δa = 0,02 là:",
  "δ ≈ 0,0082", ["δ = 0,02", "δ ≈ 0,816", "δ ≈ 0,245"],
  ["δa = Δa/|a| = 0,02/2,45 ≈ 0,0082.", "Sai số tương đối càng nhỏ, phép đo càng chính xác."]));

// ── VẬT LÝ ────────────────────────────────────────────────────────────────
const lyL: Lesson[] = [
  L("Vật Lý", "Động học (1.1–1.9)", "ĐỘNG HỌC: CÔNG THỨC CỐT LÕI",
    ["Độ dịch chuyển: vị trí cuối − vị trí đầu (có hướng). Quãng đường:length đường đi thực tế (không hướng).",
     "Tốc độ trung bình = quãng đường/thời gian. Vận tốc trung bình = độ dịch chuyển/thời gian.",
     "Đồ thị d–t: độ dốc = vận tốc. Đường cong lõm lên = nhanh dần; lõm xuống = chậm dần.",
     "Chuyển động thẳng biến đổi đều: v = v₀ + at;  s = v₀t + ½at²;  v² − v₀² = 2as.",
     "Rơi tự do: v = gt;  h = ½gt² (g ≈ 9,8–10 m/s²). Ném ngang: t = √(2h/g), L = v₀t."],
    "v=v₀+at;  s=v₀t+½at²;  h=½gt².", "graph"),
  L("Vật Lý", "Động lực học (2.1–2.8)", "ĐỘNG LỰC HỌC: BA ĐỊNH LUẬT NEWTON",
    ["Tổng hợp lực: quy tắc hình bình hành. Hai lực vuông góc: F = √(F₁²+F₂²).",
     "Định luật I: vật giữ nguyên vận tốc (đứng yên hoặc thẳng đều) khi hợp lực = 0 — quán tính.",
     "Định luật II: a = F/m — gia tốc tỉ lệ thuận với hợp lực, tỉ lệ nghịch với khối lượng.",
     "Định luật III: lực và phản lực cùng độ lớn, ngược chiều, tác dụng lên HAI vật khác nhau.",
     "Trọng lực P = mg. Ma sát trượt F = μN. Luôn vẽ hình + chọn chiều dương trước khi chiếu công thức."],
    "ΣF = ma;  P = mg;  Fms = μN.", "forces"),
];

const lyQ: Question[] = [];
const P = lyQ.push.bind(lyQ);
P(mcq("LY-01", "Vật Lý", "1.2 Tốc độ và vận tốc", "Biết",
  "Một học sinh chạy hết một vòng khép kín dài 240 m trong 60 s rồi trở lại đúng điểm xuất phát. Tốc độ trung bình và độ lớn vận tốc trung bình lần lượt là:",
  "4 m/s và 0 m/s", ["0 m/s và 4 m/s", "4 m/s và 4 m/s", "0 m/s và 0 m/s"],
  ["Tốc độ TB = quãng đường/thời gian = 240/60 = 4 m/s.", "Độ dịch chuyển = 0 (về điểm đầu) nên vận tốc TB = 0."], { diagram: "motion" }));
P(mcq("LY-02", "Vật Lý", "1.1 Độ dịch chuyển", "Hiểu",
  "Bạn An đi 60 m về phía đông rồi quay lại 20 m về phía tây trên cùng một đường thẳng. Độ dịch chuyển của An là:",
  "40 m về phía đông", ["80 m về phía đông", "40 m về phía tây", "20 m về phía đông"],
  ["Chọn chiều đông là dương: d = +60 −20 = +40 m.", "Quãng đường = 80 m (khác độ dịch chuyển)."]));
for (const [s, t] of [[120, 30], [90, 15], [200, 40]] as const) {
  P(openQ(`LY-03${s}`, "Vật Lý", "1.2 Tốc độ và vận tốc", "Hiểu", "Trả lời ngắn",
    `Một xe máy đi được ${s} m trong ${t} s. Tốc độ trung bình của xe là bao nhiêu m/s?`,
    `${fmt(s / t)} m/s`, [`vTB = s/t = ${s}/${t} = ${fmt(s / t)} m/s.`]));
}
P(mcq("LY-04", "Vật Lý", "1.4 Đồ thị d–t", "Hiểu",
  "Trên đồ thị độ dịch chuyển – thời gian, đường biểu diễn là đoạn thẳng có độ dốc −2,0 m/s. Vận tốc của vật trong khoảng đó bằng:",
  "−2,0 m/s", ["+2,0 m/s", "0 m/s", "−4,0 m/s"],
  ["Vận tốc = độ dốc của đồ thị d–t.", "Độ dốc âm → chuyển động ngược chiều dương với vận tốc 2,0 m/s."], { diagram: "graph" }));
for (const [v0, v, t] of [[4, 10, 3], [0, 12, 4], [20, 8, 6]] as const) {
  const a = (v - v0) / t;
  P(openQ(`LY-05${v0}${v}`, "Vật Lý", "1.5 Gia tốc", "Hiểu", "Trả lời ngắn",
    `Một vật chuyển động thẳng với vận tốc ban đầu ${v0} m/s. Sau ${t} s vận tốc là ${v} m/s. Gia tốc trung bình là bao nhiêu m/s²?`,
    `${fmt(a)} m/s²`, [`a = (v − v₀)/t = (${v} − ${v0})/${t} = ${fmt(a)} m/s².`, a < 0 ? "a âm: chuyển động chậm dần đều." : "a dương: chuyển động nhanh dần đều."]));
}
for (const [v0, a, t] of [[5, 2, 3], [0, 3, 4], [10, 1, 5]] as const) {
  const v = v0 + a * t, s = v0 * t + 0.5 * a * t * t;
  P(openQ(`LY-06${v0}${a}`, "Vật Lý", "1.6 Chuyển động thẳng biến đổi đều", "Hiểu", "Trả lời ngắn",
    `Vật chuyển động thẳng nhanh dần đều với v₀ = ${v0} m/s, a = ${a} m/s². Sau ${t} s, vận tốc và quãng đường đi được là:`,
    `v = ${fmt(v)} m/s; s = ${fmt(s)} m`,
    [`v = v₀ + at = ${v0} + ${a}·${t} = ${fmt(v)} m/s.`, `s = v₀t + ½at² = ${fmt(s)} m.`], { diagram: "motion" }));
}
for (const [h, g] of [[45, 10], [20, 10], [80, 10]] as const) {
  const t = Math.sqrt((2 * h) / g);
  P(openQ(`LY-07${h}`, "Vật Lý", "1.7 Sự rơi tự do", "Hiểu", "Trả lời ngắn",
    `Thả rơi tự do một vật từ độ cao ${h} m (g = ${g} m/s², bỏ qua sức cản không khí). Thời gian rơi đến đất là bao nhiêu giây?`,
    `${fmt(t)} s`, [`h = ½gt² → t = √(2h/g) = √(2·${h}/${g}) = ${fmt(t)} s.`]));
}
P(mcq("LY-08", "Vật Lý", "1.7 Sự rơi tự do", "Hiểu",
  "Một viên bi thả rơi tự do từ trạng thái nghỉ. Lấy g = 10 m/s². Sau 0,40 s, bi đi được:",
  "0,80 m", ["0,40 m", "1,6 m", "4,0 m"],
  ["s = ½gt² = ½·10·(0,4)² = 0,80 m.", "Rơi tự do là chuyển động nhanh dần đều từ v₀=0."], { diagram: "motion" }));
for (const [h, v0, g] of [[20, 10, 10], [45, 20, 10], [80, 15, 10]] as const) {
  const t = Math.sqrt((2 * h) / g);
  P(openQ(`LY-09${h}${v0}`, "Vật Lý", "1.9 Chuyển động ném", "Vận dụng", "Trả lời ngắn",
    `Ném ngang một vật từ độ cao ${h} m với vận tốc ban đầu ${v0} m/s (g = ${g} m/s², bỏ qua sức cản). Tầm ném xa là bao nhiêu mét?`,
    `${fmt(v0 * t)} m`, [`Thời gian bay t = √(2h/g) = ${fmt(t)} s.`, `Tầm xa L = v₀·t = ${fmt(v0 * t)} m.`], { diagram: "motion" }));
}
P(mcq("LY-10", "Vật Lý", "1.9 Chuyển động ném", "Biết",
  "Trong chuyển động ném ngang (bỏ qua sức cản), thành phần vận tốc nào giữ nguyên trong suốt quá trình bay?",
  "Thành phần vận tốc theo phương ngang", ["Thành phần vận tốc theo phương thẳng đứng", "Độ lớn vận tốc toàn phần", "Cả hai thành phần đều thay đổi"],
  ["Theo phương ngang không có lực tác dụng (bỏ qua cản) nên vx không đổi.", "Theo phương đứng, trọng lực làm vy tăng dần."]));
P(mcq("LY-11", "Vật Lý", "1.5 Chuyển động biến đổi", "Biết",
  "Chuyển động nào sau đây là chuyển động biến đổi?",
  "Xe chạy nhanh dần khi qua ngã tư", ["Xe chạy thẳng đều trên cao tốc", "Viên bi lăn đều trên mặt phẳng lý tưởng", "Trái Đất quay (coi như đều)"],
  ["Chuyển động biến đổi: vận tốc thay đổi theo thời gian.", "Chạy nhanh dần → vận tốc tăng → có gia tốc."]));
P(mcq("LY-12", "Vật Lý", "1.3 Thực hành đo tốc độ", "Biết",
  "Ưu điểm của cổng quang điện so với bấm đồng hồ cầm tay khi đo tốc độ là:",
  "Đo thời gian chính xác hơn, loại bỏ sai số phản xạ của người đo", ["Không cần dụng cụ hỗ trợ", "Đo được tốc độ mọi chuyển động phức tạp", "Cho kết quả không bao giờ có sai số"],
  ["Cổng quang điện tự động ghi thời gian chắn sáng — khách quan và chính xác.", "Mọi phép đo vẫn có sai số, chỉ là nhỏ hơn."]));
P(mcq("LY-20", "Vật Lý", "2.1 Tổng hợp lực", "Hiểu",
  "Hai lực F₁ = 3 N và F₂ = 4 N vuông góc nhau tác dụng lên một chất điểm. Hợp lực có độ lớn:",
  "5 N", ["7 N", "1 N", "12 N"],
  ["F = √(F₁²+F₂²) = √(9+16) = 5 N.", "Góc lớn nhất/khi hợp lực của hai lực: cùng hướng → tổng, ngược hướng → hiệu."], { diagram: "forces" }));
P(mcq("LY-21", "Vật Lý", "2.2 Định luật I Newton", "Hiểu",
  "Một hành khách đứng trong xe buýt đang chạy. Xe phanh gấp, hành khách chúi người về phía trước. Hiện tượng này giải thích bằng:",
  "Quán tính (định luật I Newton)", ["Định luật II Newton", "Định luật III Newton", "Lực ma sát trượt"],
  ["Khi xe dừng, thân người vẫn giữ xu hướng chuyển động thẳng đều theo quán tính.", "Định luật I: vật giữ nguyên vận tốc nếu hợp lực bằng 0."]));
for (const [m, a] of [[2, 4], [5, 3], [10, 2.5]] as const) {
  P(openQ(`LY-22${m}${a}`, "Vật Lý", "2.3 Định luật II Newton", "Hiểu", "Trả lời ngắn",
    `Một vật khối lượng ${m} kg chịu hợp lực không đổi làm nó có gia tốc ${fmt(a)} m/s². Độ lớn hợp lực là bao nhiêu N?`,
    `${fmt(m * a)} N`, [`F = ma = ${m}·${fmt(a)} = ${fmt(m * a)} N.`]));
}
P(mcq("LY-23", "Vật Lý", "2.4 Định luật III Newton", "Biết",
  "Phát biểu nào đúng về lực và phản lực trong định luật III Newton?",
  "Cùng độ lớn, ngược chiều, cùng giá, tác dụng lên hai vật khác nhau",
  ["Cùng độ lớn, ngược chiều, tác dụng lên cùng một vật", "Luôn triệt tiêu nhau trên cùng một vật", "Có thể có độ lớn khác nhau"],
  ["Lực–phản lực không cân bằng nhau vì đặt lên hai vật khác nhau.", "Ví dụ: tay đẩy tường, tường đẩy lại tay."]));
for (const [m, g] of [[2, 10], [5, 10], [0.5, 10]] as const) {
  P(openQ(`LY-24${m}`, "Vật Lý", "2.5 Trọng lực và lực căng", "Biết", "Trả lời ngắn",
    `Tính trọng lượng của vật khối lượng ${fmt(m)} kg (lấy g = ${g} m/s²).`,
    `${fmt(m * g)} N`, [`P = mg = ${fmt(m)}·${g} = ${fmt(m * g)} N.`]));
}
for (const [mu, n] of [[0.3, 20], [0.1, 50], [0.25, 40]] as const) {
  P(openQ(`LY-25${mu}`, "Vật Lý", "2.6 Lực ma sát", "Hiểu", "Trả lời ngắn",
    `Hệ số ma sát trượt μ = ${fmt(mu)}. Áp lực N = ${n} N. Độ lớn lực ma sát trượt là bao nhiêu N?`,
    `${fmt(mu * n)} N`, [`Fms = μN = ${fmt(mu)}·${n} = ${fmt(mu * n)} N.`, "Hệ số ma sát phụ thuộc vật liệu hai mặt tiếp xúc."]));
}
P(mcq("LY-26", "Vật Lý", "2.7 Lực cản và lực nâng", "Biết",
  "Hướng của lực cản chất lưu tác dụng lên vật chuyển động là:",
  "Ngược chiều chuyển động của vật", ["Cùng chiều chuyển động", "Vuông góc với chuyển động", "Luôn hướng xuống dưới"],
  ["Lực cản chống lại chuyển động và tăng theo tốc độ.", "Lực nâng giúp vật bay/lướt trong chất lưu (cánh máy bay, chim)."]));
P(openQ("LY-27", "Vật Lý", "2.8 Bài toán động lực học", "Vận dụng", "Tự luận",
  "Một vật m = 2 kg nằm trên mặt sàn ngang, μt = 0,25. Tác dụng lực kéo ngang F = 9 N. Lấy g = 10 m/s². Tính gia tốc của vật.",
  "a = 2 m/s²", ["Chọn chiều dương theo chiều kéo: F − Fms = ma.", "Fms = μt·mg = 0,25·2·10 = 5 N.", "a = (9 − 5)/2 = 2 m/s²."],
  { diagram: "incline" }));
P(openQ("LY-28", "Vật Lý", "2.2–2.4 Định luật Newton", "Hiểu", "Đúng – Sai",
  "Xét xe đang chạy thẳng đều rồi các lực tác dụng mất đi:\na) Xe dừng lại ngay lập tức.\nb) Xe tiếp tục chuyển động thẳng đều theo hướng cũ.\nc) Xe chuyển động chậm dần rồi dừng.\nd) Hiện tượng thể hiện quán tính.",
  "a) S — b) Đ — c) S — d) Đ",
  ["a) Sai: không có lực nào làm vận tốc thay đổi đột ngột.", "b) Đúng theo định luật I Newton.", "c) Sai vì không có lực cản nào trong tình huống lí tưởng này.", "d) Đúng — quán tính."]));
P(openQ("LY-29", "Vật Lý", "1.6–1.7 Tự luận Phần III", "Vận dụng", "Tự luận",
  "Một xe đang đi với tốc độ 15 m/s thì hãm phanh chuyển động chậm dần đều. Sau khi đi được 50 m tốc độ còn 36 km/h. Tính quãng đường xe đi được kể từ lúc hãm phanh đến khi dừng hẳn.",
  "90 m", ["Đổi 36 km/h = 10 m/s.", "v² − v₀² = 2as → a = (100 − 225)/100 = −1,25 m/s².", "Đến khi dừng: s = v₀²/(2|a|) = 225/2,5 = 90 m."]));

// ── TIẾNG ANH ─────────────────────────────────────────────────────────────
const anhL: Lesson[] = [
  L("Tiếng Anh", "Tổng quan Units 1–5", "TIẾNG ANH CUỐI HK1: BẢN ĐỒ NGỮ PHÁP",
    ["Present simple vs continuous: 'usually/every day' → simple; 'now/look/at the moment' → continuous.",
     "will (quyết định ngay lúc nói) vs be going to (dự định/dấu hiệu nhìn thấy trước mắt).",
     "Passive voice: am/is/are + V3 (hiện tại); was/were + V3 (quá khứ) — giữ nguyên thì của câu chủ động.",
     "Compound sentence: nối bằng and/but/so/or. Trước liên từ thường có dấu phẩy.",
     "Verb patterns: enjoy/like + V-ing; decide/want/hope + to V; let/make sb + V (không 'to')."],
    "be + V3 (passive);  enjoy + V-ing;  decide + to V.", "none"),
  L("Tiếng Anh", "Nghe hiểu", "NGHE HIỂU: CHIẾN THUẬT NGHE ĐÚNG/SAI & CHỌN ĐÁP ÁN",
    ["Nghe hiểu 1 (đúng/sai): đọc lướt câu hỏi, gạch từ khóa, chỉ nghe thông tin liên quan.",
     "Nghe hiểu 2 (chọn A–D): nghe ý chính + chi tiết số liệu/tên riêng — bẫy thường là thông tin gần đúng.",
     "Đoạn nghe dài khoảng 200–230 từ về một chủ đề đã học (Family life, Environment, Music, Community, Inventions).",
     "Trong video: script hiện lần lượt từng dòng để luyện nghe–đọc — khi thi thật hãy nghe 2 lượt: lượt 1 ý chính, lượt 2 chi tiết."]),
  L("Tiếng Anh", "Viết & Nói", "VIẾT + NÓI: KHUNG BÀI ĐẠT ĐIỂM",
    ["Viết 1 — Sắp xếp: tìm câu mở đầu (nêu chủ đề), nối bằng từ nối (First, Then, Finally), kết luận ở cuối.",
     "Viết 2 — Đoạn văn 150–180 từ: câu chủ đề → 2–3 ý có từ nối → câu kết. Mỗi ý kèm ví dụ cụ thể.",
     "Nói 1 — Trả lời cá nhân: trả lời trực tiếp + mở rộng 1 câu lí do/ví dụ (đừng chỉ trả lời Yes/No).",
     "Nói 2 — Trình bày chủ đề: mở đầu → ý chính 1 → ý chính 2 → kết luận + cảm nghĩ cá nhân."]),
];

const anhQ: Question[] = [];
const A = anhQ.push.bind(anhQ);
// Từ vựng theo unit
for (const [unit, word, def, wrongs] of [
  ["Unit 1 — Family life", "breadwinner", "Người lao động chính kiếm tiền cho gia đình", ["Người làm nội trợ ở nhà", "Trẻ em trong gia đình", "Hàng xóm thân thiết"]],
  ["Unit 1 — Family life", "household chores", "Các công việc nhà như nấu ăn, dọn dẹp, giặt giũ", ["Các chuyến du lịch gia đình", "Lịch học tập ở trường", "Các hoạt động thể thao"]],
  ["Unit 2 — Humans and the Environment", "carbon footprint", "Lượng khí thải nhà kính do hoạt động của con người tạo ra", ["Dấu chân trên cát", "Diện tích rừng bị chặt phá", "Năng lượng điện tiêu thụ"]],
  ["Unit 2 — Humans and the Environment", "eco-friendly", "Thân thiện với môi trường", ["Gây hại cho môi trường", "Tiêu tốn nhiều năng lượng", "Thiết kế lỗi thời"]],
  ["Unit 3 — Music", "audience", "Khán thính giả xem biểu diễn", ["Nhạc sĩ chơi nhạc cụ", "Bài hát được phát hành", "Cuộc thi tài năng"]],
  ["Unit 3 — Music", "perform", "Biểu diễn (trước khán giả)", ["Sáng tác bài hát", "Mua album nhạc", "Phê bình âm nhạc"]],
  ["Unit 4 — For a Better Community", "volunteer", "Tình nguyện viên — người tự nguyện giúp đỡ cộng đồng", ["Người được giúp đỡ", "Nhà tài trợ giàu có", "Nhân viên chính thức"]],
  ["Unit 4 — For a Better Community", "donate", "Quyên góp (tiền, đồ dùng cho người cần)", ["Vay tiền ngân hàng", "Bán đồ cũ", "Tổ chức tiệc tùng"]],
  ["Unit 5 — Inventions", "inventor", "Nhà phát minh", ["Người sử dụng phát minh", "Nhà sản xuất thiết bị", "Kỹ thuật viên sửa chữa"]],
  ["Unit 5 — Inventions", "portable", "Có thể mang theo dễ dàng (nhỏ gọn, di động)", ["Chạy bằng điện", "Giá thành đắt đỏ", "Thiết kế cổ điển"]],
] as const) {
  A(mcq(`ANH-V${anhQ.length + 1}`, "Tiếng Anh", unit, "Biết",
    `Nghĩa của từ \"${word}\" là:`,
    def, wrongs as unknown as string[],
    [`\"${word}\": ${def}.`, "Học từ vựng theo cụm (collocation), không học từng chữ rời rạc."]));
}
// Ngữ pháp — dạng mẫu có biến thể theo tín hiệu thời gian
for (const [sig, ques, correct, wrongs, why] of [
  ["usually", "My father usually ___ the laundry.", "does", ["is doing", "do", "did"], "Trạng từ 'usually' → hiện tại đơn; chủ ngữ số ít → 'does'."],
  ["now", "Look! Dad ___ the dishes now.", "is washing", ["washes", "washed", "wash"], "'now' + hành động đang diễn ra → hiện tại tiếp diễn."],
  ["dark clouds", "Look at those dark clouds! It ___ rain.", "is going to", ["will rains", "rained", "rains"], "Dấu hiệu nhìn thấy trước mắt → be going to (dự đoán có căn cứ)."],
  ["yesterday", "We ___ books into boxes when the lights went out yesterday.", "were putting", ["put", "have put", "are putting"], "Hành động dài đang diễn ra bị cắt ngang bởi hành động ngắn (went out) → quá khứ tiếp diễn + quá khứ đơn."],
  ["since", "Our group ___ this lamp three times since last month.", "has tested", ["tests", "tested", "is testing"], "'since + mốc thời gian' + kết quả đến hiện tại → hiện tại hoàn thành."],
  ["enjoy", "I enjoy ___ the guitar every evening.", "playing", ["to play", "play", "played"], "enjoy + V-ing (gerund)."],
  ["decided", "The band decided ___ a short concert for charity.", "to give", ["give", "giving", "gave"], "decide + to V (to-infinitive)."],
  ["let", "The teacher let the students ___ their own song.", "choose", ["to choose", "choosing", "chosen"], "let sb + V nguyên thể không 'to'."],
  ["passive now", "Plastic bottles ___ in this centre every week.", "are collected", ["collect", "collected", "is collecting"], "Bị động hiện tại đơn: are + V3 (chủ ngữ số nhiều)."],
  ["passive past", "The telephone ___ by Alexander Graham Bell.", "was invented", ["invented", "is inventing", "invents"], "Bị động quá khứ đơn: was + V3."],
  ["but", "She loves music, ___ she has never learnt an instrument.", "but", ["so", "because", "and"], "Hai vế đối lập nghĩa → 'but'."],
  ["so", "It was raining heavily, ___ we stayed at home.", "so", ["but", "or", "because (vị trí này)"], "Vế sau là kết quả của vế trước → 'so'."],
  ["will", "\"I've decided to help you.\" — Cách nói quyết định ngay lúc nói là 'I ___ help you.'", "will", ["am going to helps", "helped", "am help"], "'will' dùng cho quyết định tức thời khi nói."],
  ["made", "My mother made me ___ my room before going out.", "tidy", ["to tidy", "tidying", "tidied"], "make sb + V nguyên thể không 'to'."],
] as const) {
  A(mcq(`ANH-G${anhQ.length + 1}`, "Tiếng Anh", "Ngữ pháp Units 1–5", "Hiểu",
    `Choose the correct answer: ${ques}`,
    correct, wrongs as unknown as string[],
    [why, "Mẹo: tìm dấu hiệu thời gian (usually/now/yesterday/since...) trước khi nhìn động từ."]));
}
// Nghe hiểu — script gốc + câu hỏi
const ngheScript1: Lesson =
  L("Tiếng Anh", "Nghe hiểu 1 — Family life", "NGHE HIỂU 1 (SCRIPT LUYỆN NGHE): SHARING HOUSEWORK",
    ["Narrator: \"In the Nguyen family, everyone shares the housework. Mr Nguyen is a factory worker. He usually does the heavy lifting and takes out the rubbish.\"",
     "\"Mrs Nguyen works in a hospital. She cooks dinner and does the laundry, but on Sundays her husband helps her with the washing-up.\"",
     "\"Their daughter Lan often lays the table and feeds the pets. Their son Nam waters the plants and cleans his own room.\"",
     "\"Last weekend, the family cleaned the whole house together before Tet. Mrs Nguyen said sharing chores makes everyone closer and saves a lot of time.\"",
     "→ Nghe lại trong đầu, rồi trả lời 5 ý đúng/sai ở các cảnh tiếp theo."]);
A(openQ("ANH-L1", "Tiếng Anh", "Nghe hiểu 1", "Biết", "Đúng – Sai",
  "Nghe đoạn về gia đình Nguyễn. Đúng hay Sai?\na) Mr Nguyen usually does the cooking.\nb) Mrs Nguyen works in a hospital.\nc) Lan feeds the pets.\nd) The family cleaned the house together last weekend.",
  "a) S — b) Đ — c) Đ — d) Đ",
  ["a) Sai: ông làm việc nặng và đổ rác; nấu ăn là bà Nguyễn.", "b) Đúng: 'works in a hospital'.", "c) Đúng: 'feeds the pets'.", "d) Đúng: 'cleaned the whole house together'."]));
A(mcq("ANH-L2", "Tiếng Anh", "Nghe hiểu 2 — Inventions", "Hiểu",
  "Nghe: \"This small device can translate 40 languages. It weighs only 100 grams, so travellers can easily put it in a pocket. It runs for 10 hours on one charge.\" — Thiết bị này có đặc điểm gì?",
  "Nhỏ gọn, dịch được 40 ngôn ngữ, pin dùng 10 giờ", ["Nặng 1 kg, chỉ dịch 4 ngôn ngữ", "Chạy bằng năng lượng mặt trời", "Giá rất rẻ, không cần pin"],
  ["Nghe bắt chi tiết số liệu: 40 languages, 100 grams, 10 hours.", "Bẫy sai thường là số liệu gần đúng — nghe kỹ số mới chọn."]));
const ngheScript2: Lesson =
  L("Tiếng Anh", "Nghe hiểu 2 — Environment", "NGHE HIỂU 2 (SCRIPT LUYỆN NGHE): A CLEANER SCHOOLYARD",
    ["Teacher: \"Good morning, class. Our school will start a recycling programme next month.\"",
     "\"Students will collect plastic bottles and old paper. The money will be used to buy new books for the library.\"",
     "\"Please bring bottles every Monday. Our class will compete with Class 10B — the class with the most bottles wins a prize.\"",
     "→ Trả lời câu hỏi chọn đáp án ở cảnh tiếp theo."]);
A(mcq("ANH-L3", "Tiếng Anh", "Nghe hiểu 2", "Hiểu",
  "Theo đoạn nghe, tiền thu được từ tái chế sẽ dùng để làm gì?",
  "Mua sách mới cho thư viện", ["Trồng cây trong sân trường", "Tổ chức chuyến dã ngoại", "Mua máy tính cho lớp học"],
  ["'The money will be used to buy new books for the library.'", "Nghe hiểu 2 kiểm tra cả chi tiết và ý chính (ma trận: 3 Biết + 2 Hiểu)."]));
// Đọc hiểu 1 — điền từ
const reading1: Lesson =
  L("Tiếng Anh", "Đọc hiểu 1 — Điền từ (Family life)", "ĐỌC HIỂU 1: ĐIỀN TỪ VÀO CHỖ TRỐNG",
    ["\"In many families today, both parents work outside the home, so children should help with (1) ___ chores.Sharing housework teaches responsibility and saves time for everyone.\"",
     "Hesitation khiến ta chọn sai: đọc cả đoạn trước, xác định chủ đề 'chia việc nhà', mỗi chỗ trống xét collocation.",
     "Ví dụ collocation: do/share housework, lay the table, take out the rubbish, do the washing-up.",
     "→ 3 cảnh MCQ tiếp theo là 3 chỗ trống luyện tập theo dạng đề thật."]);
for (const [n, ques, correct, wrongs, why] of [
  [1, "\"children should help with ___ chores.\"", "household", ["house", "homework", "houses"], "Cụm cố định: household chores (việc nhà). 'Homework' là bài tập về nhà — bẫy đồng dạng."],
  [2, "\"Sharing housework teaches ___ and saves time.\"", "responsibility", ["responsible", "responsibly", "irresponsible"], "Sau động từ 'teaches' cần danh từ; tính từ/trạng từ bị loại."],
  [3, "\"When everyone shares the work, parents have more time to ___ with their children.\"", "spend (time)", ["take", "make", "do"], "Cụm: spend time (with sb) — dành thời gian."],
] as const) {
  A(mcq(`ANH-R1-${n}`, "Tiếng Anh", "Đọc hiểu 1 — Điền từ", "Hiểu",
    `Choose the best word: ${ques}`, correct, wrongs as unknown as string[], [why]));
}
// Đọc hiểu 2 — đọc và trả lời
const reading2: Lesson =
  L("Tiếng Anh", "Đọc hiểu 2 — Đọc hiểu", "ĐỌC HIỂU 2: MỘT PHÁT MINH NHỎ, LỢI ÍCH LỚN",
    ["\"A group of students in Da Nang designed a solar-powered lamp for children in mountainous areas. The lamp charges during the day and lights a small room at night.\"",
     "\"It is made from recycled plastic bottles, so it is cheap and eco-friendly. The students hope it will help local pupils study after dark without candles or oil lamps.\"",
     "\"Their invention won first prize at the school science fair and will now be produced with the help of a local company.\"",
     "→ Trả lời 2 câu hỏi đọc hiểu ở các cảnh tiếp theo."]);
A(mcq("ANH-R2-1", "Tiếng Anh", "Đọc hiểu 2", "Biết",
  "Đèn năng lượng mặt trời trong đoạn văn được dùng để làm gì chủ yếu?",
  "Giúp học sinh vùng núi học bài vào buổi tối", ["Thắp sáng quảng trường thành phố", "Chạy máy tính xách tay", "Trang trí phòng khách sạn"],
  ["'help local pupils study after dark' — mục đích chính ghi rõ ngay trong đoạn.", "Đọc hiểu mức Biết: tìm thông tin chi tiết trực tiếp."]));
A(mcq("ANH-R2-2", "Tiếng Anh", "Đọc hiểu 2", "Hiểu",
  "Vì sao chiếc đèn được gọi là 'eco-friendly' (thân thiện môi trường)?",
  "Vì nó làm từ chai nhựa tái chế và dùng năng lượng mặt trời", ["Vì nó có màu xanh lá cây", "Vì nó giá rất đắt", "Vì nó sản xuất ở nước ngoài"],
  ["Đoạn nêu 2 lí do: recycled plastic bottles + solar-powered.", "Đọc hiểu mức Hiểu: suy từ thông tin đã cho, không thêm ngoài đoạn."]));
// Viết 1 sắp xếp
A(openQ("ANH-W1", "Tiếng Anh", "Viết 1 — Sắp xếp", "Hiểu", "Đúng – Sai",
  "Thứ tự đúng của đoạn văn sau là gì?\n(1) Finally, our school bought many plants for the yard.\n(2) First, we cleaned the schoolyard last Sunday.\n(3) In my opinion, small actions can protect the environment.\n(4) Then, students collected plastic bottles around the school.",
  "Thứ tự: (2) → (4) → (1) → (3)",
  ["(2) First — câu mở đầu hoạt động.", "(4) Then — hành động tiếp theo.", "(1) Finally — kết quả hoạt động.", "(3) Ý kiến kết luận — câu cuối đoạn."]));
A(openQ("ANH-W2", "Tiếng Anh", "Viết 2 — Đoạn văn mẫu", "Vận dụng", "Tự luận",
  "Viết đoạn văn 150–180 từ về lợi ích của việc chia sẻ việc nhà trong gia đình (khung mẫu trong video).",
  "Mẫu mở đầu: 'In my opinion, sharing housework brings many benefits to a family. First, it reduces the burden on one person, usually the mother, who often has to work outside the home as well...' — bài mẫu đầy đủ theo khung: câu chủ đề → First/Second/Finally + ví dụ → câu kết.",
  ["Đoạn văn cần: câu chủ đề, ít nhất 3 từ nối, ví dụ cụ thể, câu kết khẳng định lại.", "Độ dài mục tiêu 150–180 từ theo ma trận."]));
A(openQ("ANH-S1", "Tiếng Anh", "Nói 1 — Trả lời cá nhân", "Vận dụng", "Tự luận",
  "Nói: 'Tell me about your favourite music.' (Gợi ý trả lời mẫu)",
  "Mẫu: 'My favourite music is Vietnamese folk-pop because it mixes traditional instruments with a modern beat. I often listen to it while studying because it helps me relax. In the future, I want to learn to play a traditional instrument.'",
  ["Trả lời trực tiếp câu hỏi + thêm lí do (because) + ví dụ — không chỉ trả lời 1 câu ngắn.", "Nói 1 chiếm 10% theo ma trận — luyện nói thành tiếng, không đọc thầm."]));
A(mcq("ANH-P1", "Tiếng Anh", "Kiến thức ngôn ngữ — Phát âm", "Biết",
  "Từ nào có phần gạch chân phát âm khác với các từ còn lại?",
  "head", ["team", "meal", "clean"],
  ["'head' phát âm /e/, ba từ còn lại phát âm /iː/: team, meal, clean.", "Dạng phát âm là câu 'Biết' trong phần Kiến thức ngôn ngữ."]));
A(mcq("ANH-P2", "Tiếng Anh", "Kiến thức ngôn ngữ — Trọng âm", "Biết",
  "Từ nào có trọng âm rơi vào âm tiết KHÁC các từ còn lại?",
  "device", ["music", "housework", "useful"],
  ["music /ˈmjuːzɪk/, housework /ˈhaʊswɜːk/, useful /ˈjuːsfʊl/ đều nhấn âm 1.", "device /dɪˈvaɪs/ nhấn âm 2 — là đáp án khác biệt."]));

// ── FLASHCARD TỔNG KẾT (công thức) ────────────────────────────────────────
const flashLessons: Lesson[] = [
  L("Toán", "Flashcard công thức", "TOÁN: BẢNG CÔNG THỨC GIẢI NHANH",
    ["Mệnh đề: phủ định ∀→∃, đổi dấu. Tập hợp: |A∪B|=|A|+|B|−|A∩B|; tập con = 2ⁿ.",
     "BPT 2 ẩn: thay điểm kiểm tra. Tối ưu F=ax+by: xét mọi đỉnh miền đa giác.",
     "Lượng giác: góc bù sin giữ nguyên, cos đối dấu. Cosin: a²=b²+c²−2bc·cosA. Diện tích: ½ab·sinC.",
     "Vectơ: AB=(xB−xA; yB−yA); trung điểm chia 2; trọng tâm chia 3; u·v=xx'+yy'.",
     "Thống kê: trung bình, trung vị (sắp xếp!), mốt, R=max−min, ΔQ=Q3−Q1."],
    "Học thuộc bảng này = xử lý 70% câu trắc nghiệm Toán.", "triangle"),
  L("Vật Lý", "Flashcard công thức", "LÝ: BẢNG CÔNG THỨC GIẢI NHANH",
    ["Tốc độ TB = s/t; vận tốc TB = d/t; gia tốc a=(v−v₀)/t.",
     "BĐĐ đều: v=v₀+at; s=v₀t+½at²; v²−v₀²=2as.",
     "Rơi tự do: v=gt; h=½gt². Ném ngang: t=√(2h/g); L=v₀t.",
     "Newton: ΣF=ma; P=mg; Fms=μN; hợp lực vuông góc F=√(F₁²+F₂²).",
     "Mẹo tam giác số: 3-4-5, 6-8-10, 5-12-13 — gặp là dùng ngay."],
    "Vẽ hình + chọn chiều dương trước khi thay số.", "forces"),
  L("Ngữ Văn", "Flashcard dàn ý", "VĂN: KHUNG BÀI ĐẠT ĐIỂM TỐI ĐA",
    ["Đọc hiểu 6đ: mỗi câu trả lời theo khung Nhận diện → Dẫn chứng → Phân tích → Kết luận.",
     "Câu Vận dụng (1đ): bài học rút ra cho bản thân + liên hệ một tác phẩm đã học (Bài 2).",
     "Viết 4đ: Mở (cảm thông) — Thân (biểu hiện → lí do bỏ → cách bỏ) — Kết (động viên).",
     "Giọng điệu thuyết phục: tôn trọng, cảm thông — tuyệt đối tránh áp đặt, hô hào.",
     "5 phút cuối: kiểm tra chính tả, liên kết câu/đoạn, độ dài bài viết."]),
  L("Tiếng Anh", "Flashcard ngữ pháp", "ANH: BẢNG NGỮ PHÁP GIẢI NHANH Units 1–5",
    ["usually → V(s/es); now/look → am/is/are + V-ing; yesterday → V2; since → have/has + V3.",
     "will = quyết định tức thì; be going to = dự định/dấu hiệu rõ.",
     "Bị động: be + V3, giữ nguyên thì gốc. enjoy/like + V-ing; decide/want + to V; let/make sb + V.",
     "but (đối lập) / so (kết quả) / and (liệt kê) / or (lựa chọn).",
     "Đọc điền từ: đọc hết đoạn → collocation → loại từ loại sai trước."],
    "Tìm tín hiệu thời gian trước khi chọn động từ."),
];

const outroLesson: Lesson =
  L("Tổng quan", "Tổng kết", "HOÀN THÀNH VIDEO — BƯỚC TIẾP THEO TRƯỚC NGÀY THI",
    ["Xem lại video lần 2 theo từng môn: làm theo — dừng video ở nhịp suy nghĩ, tự chấm, ghi lại câu sai.",
     "Lập danh sách lỗi cá nhân (dấu, đầu mút, đơn vị, hướng vectơ...) và đọc lại mỗi tối.",
     "Tự làm một đề giấy bấm giờ đúng 90 phút (Văn/Toán) và 50 phút (Lý) để quen nhịp thi thật.",
     "Đêm trước ngày thi: ngủ đủ giấc — trí nhớ ngắn hạn cần giấc ngủ sâu để chuyển thành trí nhớ dài hạn.",
     "Vào phòng thi: đọc toàn bộ đề 2 phút đầu, làm câu chắc chắn trước, câu khó bỏ qua rồi quay lại. Chúc các em đạt kết quả cao nhất!"]);


// ── LUYỆN TẬP BỔ SUNG (biến thể số liệu, cùng đơn vị kiến thức ma trận) ────
const extraQ: Question[] = [];
const X = extraQ.push.bind(extraQ);
for (const arr of [[4, 6, 8, 10, 12], [7, 7, 8, 9, 11], [15, 17, 19, 21]] as const) {
  const mean = arr.reduce((a2, v) => a2 + v, 0) / arr.length;
  const sorted = [...arr].sort((a2, b2) => a2 - b2);
  const med = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
  X(openQ(`TOA-X${arr[0]}${arr.length}`, "Toán", "Ch5 — Thống kê", "Hiểu", "Trả lời ngắn",
    `Mẫu số liệu: ${arr.join(", ")}. Tìm số trung bình cộng và trung vị.`,
    `Trung bình = ${fmt(mean)}; trung vị = ${fmt(med)}`,
    [`Trung bình = tổng/${arr.length} = ${fmt(mean)}.`, `Trung vị (phần tử giữa) = ${fmt(med)}.`]));
}
for (const [ax, ay, bx, by] of [[3, 1, 9, 7], [-4, 2, 2, 8]] as const) {
  X(openQ(`TOA-Y${ax}${bx}`, "Toán", "Ch4 — Tọa độ vectơ", "Vận dụng", "Trả lời ngắn",
    `Cho A(${ax}; ${ay}), B(${bx}; ${by}). Tìm tọa độ trung điểm của AB và độ dài AB.`,
    `Trung điểm (${fmt((ax + bx) / 2)}; ${fmt((ay + by) / 2)}); AB = ${fmt(Math.hypot(bx - ax, by - ay))}`,
    [`Trung điểm: trung bình cộng tọa độ → (${fmt((ax + bx) / 2)}; ${fmt((ay + by) / 2)}).`, `AB = √((dx)²+(dy)²) = ${fmt(Math.hypot(bx - ax, by - ay))}.`],
    { diagram: "vector" }));
}
X(mcq("TOA-XIN", "Toán", "Ch1 — Tập hợp", "Vận dụng",
  "Một lớp có 35 học sinh thích Toán hoặc Văn; 20 bạn thích Toán, 18 bạn thích Văn. Số bạn thích cả hai môn là:",
  "3 bạn", ["5 bạn", "38 bạn", "2 bạn"],
  ["|A∩B| = |A|+|B|−|A∪B| = 20+18−35 = 3.", "Đếm bằng biểu đồ Ven cũng ra kết quả tương tự."]));
for (const [m, a] of [[3, 5], [4, 2]] as const) {
  X(openQ(`LY-X${m}${a}`, "Vật Lý", "2.3 Định luật II Newton", "Vận dụng", "Trả lời ngắn",
    `Vật khối lượng ${m} kg chịu hợp lực ${fmt(m * a)} N. Gia tốc của vật là bao nhiêu m/s²?`,
    `${fmt(a)} m/s²`, [`a = F/m = ${fmt(m * a)}/${m} = ${fmt(a)} m/s².`]));
}
for (const [h, g] of [[125, 10], [5, 10]] as const) {
  const t = Math.sqrt(2 * h / g);
  X(openQ(`LY-Y${h}`, "Vật Lý", "1.7 Sự rơi tự do", "Vận dụng", "Trả lời ngắn",
    `Thả vật rơi tự do từ độ cao ${h} m (g = ${g} m/s²). Vận tốc của vật ngay trước khi chạm đất là bao nhiêu m/s?`,
    `${fmt(g * t)} m/s`, [`t = √(2h/g) = ${fmt(t)} s.`, `v = gt = ${fmt(g * t)} m/s (hoặc v = √(2gh)).`]));
}
for (const [v0, a, t] of [[0, 2, 6], [15, -1, 5]] as const) {
  const v = v0 + a * t;
  X(openQ(`LY-Z${v0}${t}`, "Vật Lý", "1.6 Chuyển động thẳng biến đổi đều", "Hiểu", "Trả lời ngắn",
    `Vật có v₀ = ${v0} m/s, a = ${a} m/s². Vận tốc sau ${t} s là bao nhiêu m/s?`,
    `${fmt(v)} m/s`, [`v = v₀ + at = ${v0} + (${a})·${t} = ${fmt(v)} m/s.`]));
}
for (const [ques, correct, wrongs, why] of [
  ["She ___ her homework every afternoon.", "does", ["is doing", "did", "do"], "Chuỗi thói quen lặp lại mỗi ngày → hiện tại đơn."],
  ["Listen! Someone ___ at the door.", "is knocking", ["knocks", "knocked", "knock"], "'Listen!' — hành động đang xảy ra → hiện tại tiếp diễn."],
  ["The room ___ every morning by the caretaker.", "is cleaned", ["cleans", "cleaned", "is cleaning"], "Câu bị động: căn phòng ĐƯỢC dọn mỗi sáng → is cleaned (be + V3)."],
  ["He is good at ___ football.", "playing", ["to play", "play", "played"], "good at + V-ing."],
] as const) {
  X(mcq(`ANH-X${extraQ.length}`, "Tiếng Anh", "Ngữ pháp Units 1–5", "Hiểu",
    `Choose the correct answer: ${ques}`, correct, wrongs as unknown as string[], [why]));
}
X(openQ("VAN-X1", "Ngữ Văn", "Đọc hiểu — Thơ trữ tình hiện đại", "Vận dụng", "Tự luận",
  "Viết đoạn 5–7 dòng rút ra thông điệp ý nghĩa nhất đối với bản thân từ Tự tình I của Hồ Xuân Hương.",
  "Mẫu: 'Bài thơ dạy em không cúi đầu trước số phận... Người phụ nữ xưa bị chèn ép vẫn dám cất tiếng nói khát vọng hạnh phúc. Em rút ra bài học: dù hoàn cảnh khó khăn, con người cần giữ phẩm giá, tin vào giá trị của mình và dũng cảm theo đuổi điều mình tin là đúng.'",
  ["Câu Vận dụng 1 điểm cần: nêu thông điệp + lí giải bám vào nội dung bài thơ.", "Tránh chép lại nguyên văn cảm xúc chung chung không gắn dẫn chứng."]));
X(openQ("VAN-X2", "Ngữ Văn", "Viết — Thuyết phục", "Vận dụng", "Tự luận",
  "Viết thân bài cho bài thuyết phục từ bỏ thói quen 'đổ lỗi cho hoàn cảnh' (gồm lí do cần bỏ + cách bỏ).",
  "Mẫu thân bài: 'Đổ lỗi khiến ta đứng yên trong khi thời gian vẫn trôi. Người đổ lỗi cho 'môi trường không tốt' sẽ không bao giờ nhìn lại phương pháp học của chính mình. Muốn bỏ, hãy viết ra điều mình kiểm soát được mỗi tối và bắt đầu từ việc nhỏ nhất ngày mai.'",
  ["Thân bài thuyết phục cần luận điểm rõ + bằng chứng đời sống + biện pháp cụ thể.", "Kết thúc thân bài bằng câu chuyển ý sang kết bài."]));
X(openQ("TOA-Z1", "Toán", "Ch2 — Hệ BPT", "Vận dụng", "Tự luận",
  "Một xưởng làm áo (x) và quần (y): mỗi áo lãi 30 nghìn, mỗi quần lãi 20 nghìn. Ràng buộc: x ≥ 0, y ≥ 0, 2x + y ≤ 20 (vải), x + 3y ≤ 24 (giờ công), x + y ≤ 12 (nhân công). Tìm phương án lãi cao nhất.",
  "Phương án (10; 0) cho lãi 300 nghìn; phương án (8; 4) cho lãi 320 nghìn — cao nhất trong các đỉnh nguyên khả thi",
  ["Liệt kê đỉnh miền nghiệm nguyên: (0;0), (10;0), (8;4) [giao x+y=12 với 2x+y=20], (0;8) [giao x+3y=24 với x+y=12].", "Lãi F=30x+20y: (0;0)→0; (10;0)→300; (8;4)→320; (0;8)→160 (nghìn đồng).", "Lớn nhất tại (8; 4): lãi 320 nghìn đồng."]));

// ── ASSEMBLY ──────────────────────────────────────────────────────────────
export const SCENES: Scene[] = [
  ...introLessons,
  ...vanL, ...vanQ,
  ...toanL, ...toanQ,
  ...lyL, ...lyQ,
  anhL[0],
  ...anhQ.slice(0, 24),
  anhL[1], ngheScript1,
  anhQ[24],
  ngheScript2,
  anhQ[25], anhQ[26],
  reading1, ...anhQ.slice(27, 30),
  reading2, ...anhQ.slice(30, 32),
  anhL[2], ...anhQ.slice(32),
  ...extraQ,
  ...flashLessons,
  outroLesson,
];

export function previewScenes(): Scene[] {
  const pick = (pred: (s: Scene) => boolean, n = 1): Scene[] => {
    const out: Scene[] = [];
    for (const s of SCENES) { if (pred(s)) { out.push(s); if (out.length >= n) break; } }
    return out;
  };
  return [
    SCENES[0],
    ...pick(s => s.kind === "lesson" && s.subject === "Ngữ Văn"),
    ...pick(s => s.kind === "question" && s.subject === "Ngữ Văn"),
    ...pick(s => s.kind === "question" && s.subject === "Toán"),
    ...pick(s => s.kind === "question" && s.subject === "Vật Lý"),
    ...pick(s => s.kind === "question" && s.subject === "Tiếng Anh"),
    SCENES[SCENES.length - 1],
  ];
}

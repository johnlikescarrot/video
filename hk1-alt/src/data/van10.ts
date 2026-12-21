import type { QuestionCluster } from "../types.js";

/**
 * NGU VAN 10 - theo "MA TRAN CUOI HKI NGU VAN 10 NAM 2026-2027.docx"
 * Hinh thuc: TU LUAN 100%, 90 phut.
 * Doc hieu: van ban tho tru tinh hien dai - 6 cau Biet (3,0d) + 3 cau Hieu (2,0d = 0,5+0,5+1,0)
 *           + 1 cau Van dung (1,0d) = 6,0d (60%).
 * Viet: thuyet phuc nguoi khac tu bo mot thoi quen/ quan niem - tich hop 1* (Biet 1,0 + Hieu 1,0
 *       + Van dung 2,0) = 4,0d (40%). Tong: Biet 40% - Hieu 30% - Van dung 30%.
 * Bai tho o day la tho GOC do nhom bien soan (de tranh ban quyen), theo dung the loai ma tran yeu cau.
 */
const POEM = `Mưa qua đảo nhỏ
Đêm qua mưa ghé đảo xa,
mưa làm dịu cát, mưa sa rặng bàng.
Chim hải âu nép cánh vàng,
nghe mưa gõ nhịp ngập tràn đảo khuya.
Mưa ơi, mưa mát đồng quê,
mưa cho san hô hóa thành vườn xanh.
Dẫu mưa có tạnh rất nhanh,
đảo vẫn đứng giữa đại dương hiền hòa.
Chúng tôi những người lính xa,
giữ đảo như giữ một nhà giữa khơi.`;

// (Trích đoạn minh họa gốc, 10 dòng - đủ để trả lời cả 10 câu đọc hiểu bên dưới)

export const VAN10: QuestionCluster[] = [
  {
    id: "VAN-DH01", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 1 (Biết, 0,5đ)", unit: "Thơ trữ tình hiện đại: thể thơ, bố cục",
    level: "Biết", points: 0.5, kind: "essay",
    stem: "Xác định thể thơ của văn bản “Mưa qua đảo nhỏ” và nêu dấu hiệu nhận biết.",
    passage: POEM,
    answer: "Thơ tự do (thơ trữ tình hiện đại, nhịp không cố định, số chữ mỗi dòng thay đổi).",
    solution: ["Văn bản gồm các dòng thơ có số tiếng không đều nhau, không theo một niêm luật cố định của thơ lục bát hay thất ngôn.", "Cách ngắt dòng tự do theo nhịp cảm xúc, gieo vần linh hoạt → thơ tự do hiện đại.", "Nội dung trữ tình: bộc lộ cảm xúc của chủ thể trước thiên nhiên và cuộc sống nơi đảo xa."],
    trap: "Thấy thơ có vần liền kề là vội kết luận lục bát. Phải đếm số tiếng mỗi dòng: đều 6–8 mới là thể niêm luật.",
    memory: "Thể thơ: đếm tiếng/dòng + cách gieo vần + ngắt nhịp. Tự do = không niêm cố định nhưng vẫn gieo vần, nhịp.",
  },
  {
    id: "VAN-DH02", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 2 (Biết, 0,5đ)", unit: "Thơ trữ tình hiện đại: hình ảnh tiêu biểu",
    level: "Biết", points: 0.5, kind: "essay",
    stem: "Chỉ ra những hình ảnh tiêu biểu trong văn bản và nêu cảm nhận ban đầu về chúng.",
    passage: POEM,
    answer: "Đảo xa, mưa, cát, rặng bàng, chim hải âu, san hô, người lính giữ đảo.",
    solution: ["Hình ảnh thiên nhiên đảo khơi: cát, rặng bàng, chim hải âu, san hô, đại dương.", "Hình ảnh con người: “chúng tôi những người lính xa” — chủ thể trữ tình đặt trong không gian đảo.", "Các hình ảnh gắn với mưa: mưa hông cát, mưa gõ nhịp, mưa cho san hô hóa vườn xanh — mưa là nguồn sống."],
    trap: "Liệt kê lan man mọi danh từ. Chỉ chọn hình ảnh tiêu biểu (xuất hiện ở vị trí nhấn, gắn với cảm xúc).",
    memory: "Tìm hình ảnh: đọc chậm từng khổ, khoanh các hình ảnh lặp, hình ảnh ở câu nhấn (đầu/cuối khổ).",
  },
  {
    id: "VAN-DH03", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 3 (Biết, 0,5đ)", unit: "Thơ trữ tình hiện đại: biện pháp tu từ",
    level: "Biết", points: 0.5, kind: "essay",
    stem: "Chỉ ra một biện pháp tu từ nổi bật trong văn bản và nêu tác dụng sơ bộ.",
    passage: POEM,
    answer: "Nhân hóa (“mưa ghé”, “mưa gõ nhịp”, “đảo vẫn đứng”) / Ẩn dụ (“giữ đảo như giữ một nhà giữa khơi”).",
    solution: ["Nhân hóa: “mưa ghé đảo xa”, “nghe mưa gõ nhịp” — mưa được miêu tả như người bạn đến thăm, gõ cửa ban đêm.", "Ẩn dụ/so sánh: “giữ đảo như giữ một nhà” — đảo khơi được ví như mái nhà.", "Tác dụng sơ bộ: làm thiên nhiên gần gũi, ấm áp; gợi tình cảm gắn bó với đảo."],
    trap: "Nêu tên biện pháp mà không dẫn chứng dòng thơ cụ thể → không được điểm tối đa.",
    memory: "Trả lời tu từ theo mẫu: Tên biện pháp + trích dẫn dòng thơ + tác dụng (gợi hình/gợi cảm).",
  },
  {
    id: "VAN-DH04", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 4 (Biết, 0,5đ)", unit: "Thơ trữ tình hiện đại: nhân vật trữ tình",
    level: "Biết", points: 0.5, kind: "essay",
    stem: "Xác định nhân vật trữ tình (chủ thể trữ tình) và đối tượng trữ tình trong văn bản.",
    passage: POEM,
    answer: "Chủ thể: “chúng tôi — những người lính xa” trên đảo. Đối tượng: đảo nhỏ giữa khơi và cơn mưa trên đảo.",
    solution: ["Đại từ “chúng tôi” ở cuối bài tự giới thiệu: “Chúng tôi những người lính xa”.", "Toàn bài là lời của tập thể người lính nơi đảo — cảm xúc phát ra từ họ.", "Đối tượng được hướng cảm xúc tới: hòn đảo nhỏ và cơn mưa khơi đảo."],
    trap: "Nhầm tác giả ngoài đời với nhân vật trữ tình trong bài. Chỉ căn cứ dấu hiệu trong văn bản.",
    memory: "Chủ thể trữ tình: tìm đại từ xưng hô (tôi/chúng tôi/ta/tớ...) và cảm xúc xuyên suốt.",
  },
  {
    id: "VAN-DH05", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 5 (Biết, 0,5đ)", unit: "Thơ trữ tình hiện đại: nhip, van, giong dieu",
    level: "Biết", points: 0.5, kind: "essay",
    stem: "Nhận xét cách gieo vần, ngắt nhịp và giọng điệu của bài thơ.",
    passage: POEM,
    answer: "Vần liền linh hoạt, nhịp chậm rãi, giọng điệu tha thiết, trầm lắng mà lạc quan.",
    solution: ["Vần: thơ tự do nên gieo vần linh hoạt, chủ yếu dựa vào sự cộng hưởng âm cuối ở các dòng nhấn (ví dụ cặp ý khép lại bằng từ quen thuộc, dễ đọc).", "Nhịp: dòng ngắn–dài xen kẽ, ngắt nhịp tự do làm chậm tốc độ đọc, hợp với tâm trạng ngắm mưa đêm trên đảo.", "Giọng điệu: thủ thỉ, tha thiết (“Mưa ơi…”), không bi ai mà ấm áp, tin yêu."],
    trap: "Nói “nhịp 2/2” như thơ lục bát khi bài là thơ tự do. Phải mô tả theo cảm nhận nhịp thực tế.",
    memory: "Đọc thành tiếng một lượt: chỗ ngắt tự nhiên sau dấu câu là ngắt nhịp; cuối dòng là điểm gieo vần.",
  },
  {
    id: "VAN-DH06", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 6 (Biết, 0,5đ)", unit: "Thơ trữ tình hiện đại: biểu hiện trực tiếp của cảm xúc",
    level: "Biết", points: 0.5, kind: "essay",
    stem: "Chỉ ra những biểu hiện trực tiếp của tình cảm, cảm xúc trong văn bản.",
    passage: POEM,
    answer: "Lời gọi tha thiết “Mưa ơi”, niềm vui khi mưa đến, tự hào “giữ đảo như giữ một nhà”.",
    solution: ["Cảm thán trực tiếp: “Mưa ơi, mưa mát đồng quê” — niềm mong mưa, yêu mưa lộ rõ.", "Động thái bộc lộ: “nghe mưa gõ nhịp”, “chúng tôi” cùng đón mưa trên đảo khuya.", "Khẳng định tình cảm: “đảo vẫn đứng giữa đại dương hiền hòa”, “giữ đảo như giữ một nhà giữa khơi”."],
    trap: "Chỉ nêu “tác giả yêu thiên nhiên” chung chung mà không trích biểu hiện cụ thể.",
    memory: "Cảm xúc trực tiếp: câu cảm thán, từ ngữ biểu cảm (ôi, hỡi, tha thiết...), giọng điệu toàn bài.",
  },
  {
    id: "VAN-DH07", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 7 (Hiểu, 0,5đ)", unit: "Thơ trữ tình hiện đại: phân tích giá trị thẩm mỹ",
    level: "Hiểu", points: 0.5, kind: "essay",
    stem: "Phân tích giá trị biểu đạt của hình ảnh “mưa” trong bài thơ.",
    passage: POEM,
    answer: "Mưa là nguồn sống, là tín hiệu của sự sống nơi đảo khô cằn và là nhịp cầu cảm xúc giữa người với đảo.",
    solution: ["Mưa làm mềm cát nóng, rặng bàng, san hô: “mưa cho san hô hóa thành vườn xanh” — mưa biến đảo khô thành không gian sống.", "Mưa tới trong đêm khuya với nhịp “gõ” nhẹ: gợi sự tĩnh lặng, ấm áp, gần gũi như người bạn ghé thăm.", "Kết hợp “dẫu mưa có tạnh nhanh, đảo vẫn đứng” — mưa đi qua nhưng sức sống ở lại; hình ảnh mưa vì thế mang giá trị thẩm mỹ về sự hồi sinh."],
    trap: "Chỉ tả mưa đẹp mà không gắn với đời sống đảo và ý nghĩa tượng trưng.",
    memory: "Phân tích hình ảnh: hình ảnh đó làm gì cho khung cảnh → gợi cảm xúc gì → tượng trưng điều gì.",
  },
  {
    id: "VAN-DH08", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 8 (Hiểu, 0,5đ)", unit: "Thơ trữ tình hiện đại: lí giải tâm trạng chủ thể",
    level: "Hiểu", points: 0.5, kind: "essay",
    stem: "Lí giải tâm trạng của nhân vật trữ tình được thể hiện qua ngôn từ, hình ảnh thơ.",
    passage: POEM,
    answer: "Vừa mong mỏi, vừa tự hào, yên tâm: nơi đảo xa nhưng tình người và ý chí bám đảo rất trọn vẹn.",
    solution: ["Mong mỏi: lời gọi “Mưa ơi” và cách mưa được nhân hóa như khách ghé thăm cho thấy người lính trông mưa như trông một người thân.", "Yên tâm, ấm áp: đảo khuya nghe mưa gõ nhịp — sự tĩnh lặng dễ chịu, không cô đơn vì có đồng đội (“chúng tôi”).", "Tự hào, gắn bó: “giữ đảo như giữ một nhà giữa khơi” — tâm trạng chủ động, không phải chịu đựng xa nhà."],
    trap: "Gán tâm trạng “buồn, cô đơn” áp đặt định kiến về lính đảo mà bỏ qua tín hiệu lạc quan trong bài.",
    memory: "Lí giải tâm trạng: lấy 2–3 chi tiết ngôn ngữ làm bằng chứng, tránh suy diễn ngoài văn bản.",
  },
  {
    id: "VAN-DH09", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 9 (Hiểu, 1,0đ)", unit: "Thơ trữ tình hiện đại: chủ đề, cảm hứng chủ đạo, thông điệp",
    level: "Hiểu", points: 1.0, kind: "essay",
    stem: "Nêu cảm hứng chủ đạo, chủ đề, tư tưởng và thông điệp của bài thơ.",
    passage: POEM,
    answer: "Chủ đề: tình yêu đảo khơi và ý chí bám đảo của người lính. Cảm hứng chủ đạo: yêu thương, tự hào, lạc quan giữa thiên nhiên gian khó.",
    solution: ["Chủ đề: đời sống/cảm xúc của người lính trên đảo nhỏ — mưa, đảo và con người hòa làm một.", "Cảm hứng chủ đạo: ngợi ca vẻ đẹp giản dị mà bền bỉ của người giữ đảo và thiên nhiên nơi khơi xa.", "Thông điệp: dù không gian xa xôi, thiếu thốn, con người vẫn tìm thấy niềm vui và gắn bó; nơi nào có tình người, nơi đó thành mái nhà.", "Tư tưởng: lạc quan là sức mạnh sinh tồn tinh thần."],
    trap: "Thông điệp viết thành khẩu hiệu chung chung (“phải yêu Tổ quốc”) không bắt nguồn từ bài thơ.",
    memory: "Thông điệp phải rút từ cảm hứng chủ đạo: chủ đề + thái độ tác giả → bài học cho người đọc.",
  },
  {
    id: "VAN-DH10", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "I. Đọc hiểu - Câu 10 (Vận dụng, 1,0đ)", unit: "Thơ trữ tình hiện đại: liên hệ tác phẩm đã học (Bài 2)",
    level: "Vận dụng", points: 1.0, kind: "essay",
    stem: "Liên hệ bài thơ với một tác phẩm thơ đã học trong Bài 2 (Vẻ đẹp của thơ ca) về nội dung hoặc cách biểu đạt cảm xúc; rút ra bài học cho bản thân.",
    passage: POEM,
    answer: "Gần với “Đợi mưa trên đảo Sinh Tồn” (Trần Đăng Khoa): đều viết về lính đảo và khao khát mưa; bài học: lạc quan, bám trụ, trân trọng thiên nhiên.",
    solution: ["Điểm gần: cùng chủ thể “chúng tôi” là người lính đảo, cùng motif mưa nơi đảo xa, cùng cách nhân hóa thiên nhiên để bộc lộ cảm xúc.", "Khác (nêu thêm càng chắc): bài “Đợi mưa…” khát khao mưa dữ dội, cháy bỏng; bài mẫu mưa đến rồi tạnh nhanh nhưng tình yêu đảo vẫn bền.", "Bài học cho bản thân: rèn ý chí bền bỉ, biết nhìn thấy niềm vui trong điều kiện thiếu thốn; sống có trách nhiệm với nơi mình gắn bó.", "Cách biểu đạt đáng học: dùng hình ảnh giản dị (mưa, cát, bàng) để nói tình cảm lớn."],
    trap: "Liên hệ lan man sang thơ tình yêu quê nhà chung chung, không chỉ ra điểm gần cụ thể.",
    memory: "Liên hệ tốt: nêu tên tác phẩm + điểm giống (nội dung/cảm xúc) + điểm khác + bài học rút ra cho mình.",
  },
  {
    id: "VAN-VT01", subject: "van", subjectLabel: "Ngữ văn 10",
    part: "II. Viết - Tự luận tích hợp 1* (Biết 1,0 + Hiểu 1,0 + Vận dụng 2,0 = 4,0đ)", unit: "Viết: Thuyết phục người khác từ bỏ một thói quen hay một quan niệm",
    level: "Vận dụng", points: 4.0, kind: "essay",
    stem: "Viết bài văn nghị luận thuyết phục người trẻ từ bỏ thói quen trì hoãn (hoặc một thói quen/quan niệm em chọn), đảm bảo cấu trúc 3 phần và giọng điệu thuyết phục tôn trọng người đọc.",
    answer: "Bài mẫu khung: Mở bài nêu vấn đề + luận điểm; Thân 3 luận điểm; Kết bài kêu gọi hành động. (Bản văn mẫu đầy đủ kèm trong docs/van-mau-thuyet-phuc.md)",
    solution: [
      "Biết (1,0đ): Xác định rõ vấn đề = thói quen trì hoãn ở tuổi trẻ; mục đích thuyết phục bạn trẻ thay đổi; đối tượng là bạn cùng lứa; bố cục 3 phần Mở–Thân–Kết.",
      "Hiểu (1,0đ): Hệ thống luận điểm logic: (1) Biểu hiện trì hoãn; (2) Lí do phải từ bỏ: mất cơ hội, tích tụ áp lực, hình thành tính dựa dẫm; (3) Cách từ bỏ: chia việc nhỏ, đặt hạn chót ngắn, tự thưởng nhỏ.",
      "Hiểu: Mỗi luận điểm gắn bằng chứng sát thực (học tủ phút cuối, việc dồn cuối kỳ) + lí lẽ phân tích, câu chuyển ý mạch lạc.",
      "Vận dụng (2,0đ): Giọng điệu cảm thông (hiểu vì sao người trẻ trì hoãn: sợ khó, mệt, thiếu động lực), tôn trọng, không hô hào áp đặt; dự đoán tâm lí e ngại và hóa giải; khích lệ bằng bằng chứng tích cực; dùng yếu tố biểu cảm/miêu tả ngắn để tăng sức hấp dẫn.",
      "Kết bài: khẳng định lại luận điểm, nêu một hành động bắt đầu ngay hôm nay (làm việc 15 phút đầu tiên).",
    ],
    trap: "Viết thành văn tự sự kể chuyện bản thân là chính, thiếu luận điểm thuyết phục; hoặc giọng điệu ra lệnh, phán xét người đọc.",
    memory: "Checklist 4 điểm: đúng vấn đề + đúng đối tượng/mục đích + luận điểm có bằng chứng + giọng thuyết phục tôn trọng.",
  },
];

export const VAN_MATRIX_SUMMARY = [
  "Đọc hiểu (6,0đ/60%): Thơ trữ tình hiện đại — Biết 6 câu (3,0đ), Hiểu 3 câu (2,0đ: 0,5+0,5+1,0), Vận dụng 1 câu (1,0đ).",
  "Viết (4,0đ/40%): Nghị luận thuyết phục từ bỏ thói quen/quan niệm — 1* tích hợp Biết 1,0 + Hiểu 1,0 + Vận dụng 2,0.",
  "Tổng chuẩn hoá: Biết 40% (4,0đ) — Hiểu 30% (3,0đ) — Vận dụng 30% (3,0đ). Tự luận 100%, 90 phút.",
];

/**
 * NGỮ VĂN 10 – CUỐI HKI 2026–2027 (ma trận: tự luận 100%, 90 phút)
 * Đọc hiểu thơ trữ tình hiện đại: 6 câu Biết (3,0đ) + 3 câu Hiểu (2,0đ) + 1 câu Vận dụng (1,0đ) = 6,0đ
 * Viết: bài văn nghị luận thuyết phục người khác từ bỏ một thói quen / quan niệm = 4,0đ
 * Các bài thơ dưới đây là SÁNG TÁC RIÊNG cho video (không sao chép tác phẩm có bản quyền).
 */
import type {Scene} from '../engine/types.js';
import {essay, mcq, reading, theory} from './helpers.js';

const S = (id: string, topic: string, level: 'NB' | 'TH' | 'VD' | 'VDC' = 'NB') => ({id, subject: 'nguvan' as const, topic, level});

/* -------------------- BÀI THƠ 1: “Mùa thu ngõ nhỏ” -------------------- */
const POEM1 = `MÙA THU NGÕ NHỎ (trích)
Sáng nay ra ngõ gặp mùa thu,
Nắng rót vàng phai lối cỏ mù.
Mẹ gánh rau thơm qua đầu chợ,
Cha chèo thuyền nhỏ lướt sương thu.
Con đứng lặng nhìn quê trong mắt,
Nghe lòng mình hát khúc quê hương.
(Trần Minh Khôi – sáng tác cho video ôn tập)`;

/* -------------------- BÀI THƠ 2: “Tiếng vọng phố” -------------------- */
const POEM2 = `TIẾNG VỌNG PHỐ (trích)
Phố khuya nghiêng bóng đèn vàng,
Tiếng rao lạc giữa mênh mang gió lùa.
Bàn tay tháng cũ xanh mùa,
Ai mang hạt bụi đường xưa trở về?
Người đi – để lại câu thề,
Người về – nhặt được lời quê rơi thầm.
(Trần Minh Khôi – sáng tác cho video ôn tập)`;

/* -------------------- BÀI THƠ 3: “Biển chiều” -------------------- */
const POEM3 = `BIỂN CHIỀU (trích)
Chiều buông sợi nắng ngang trời,
Biển xanh như tấm gương vời vợi xa.
Sóng reo từng nhịp gọi nhà,
Thuyền về bến cũ, ngân nga tiếng chèo.
Ai đem biển gửi vào chiều,
Để con thuyền nhỏ chở theo nỗi niềm.
(Trần Minh Khôi – sáng tác cho video ôn tập)`;

const V: Scene[] = [
  // ================= LÝ THUYẾT =================
  theory(S('V00', 'Đọc hiểu thơ · Phương pháp', 'NB'), 'Lý thuyết', 'NẮM CẤU TRÚC BÀI THI NGỮ VĂN 10 CUỐI HKI', [
    '**Cấu trúc đề:** Đọc hiểu văn bản thơ trữ tình hiện đại (6,0 điểm) + Viết bài văn nghị luận thuyết phục (4,0 điểm). Thời gian 90 phút, tự luận 100%.',
    '**Đọc hiểu 6,0đ = 10 câu:** 6 câu Biết (3,0đ) — nhận diện thể thơ, bố cục, từ ngữ, hình ảnh, vần, nhịp, đối, biện pháp tu từ, nhân vật trữ tình; 3 câu Hiểu (2,0đ: 0,5 + 0,5 + 1,0) — phân tích tác dụng, lí giải cảm xúc, nêu cảm hứng – chủ đề – thông điệp; 1 câu Vận dụng (1,0đ) — rút bài học, liên hệ, bày tỏ quan điểm.',
    '**Viết 4,0đ = 1 câu tích hợp 3 mức:** Biết 1,0đ (đúng vấn đề, mục đích, cấu trúc 3 phần) + Hiểu 1,0đ (hệ thống luận điểm, lí lẽ + bằng chứng, mạch lạc) + Vận dụng 2,0đ (giọng điệu thuyết phục, cảm thông, bằng chứng khích lệ, biểu cảm, cá tính).',
    'Vấn đề viết: thuyết phục người khác **từ bỏ một thói quen hay quan niệm chưa phù hợp** của giới trẻ hiện nay.',
  ], {formula: 'Đọc hiểu 6,0đ + Viết 4,0đ = 10 điểm — 90 phút', tip: 'Phân bổ thời gian: 25–30 phút đọc hiểu, 55–60 phút viết, 5 phút soát bài.'}),

  // ================= BÀI THƠ 1 — 10 CÂU THEO MA TRẬN =================
  reading(S('V01', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'NB'), 'Câu 1 (Biết) · Thể thơ, bố cục',
    POEM1,
    '**Câu 1 (0,5 điểm – Biết):** Bài thơ được viết theo thể thơ nào? Nhận xét ngắn gọn về bố cục của đoạn thơ.',
    'Thể thơ: thơ trữ tình hiện đại (thể tự do, câu 7 chữ / dòng dài ngắn theo nhịp cảm xúc, dựa trên thể thất ngôn). Bố cục: 6 câu chia 2 phần — 4 câu đầu là bức tranh thiên nhiên – sinh hoạt quê hương mùa thu; 2 câu cuối là cảm xúc của nhân vật trữ tình “con”.',
    [
      'Nhận diện thể thơ: nhìn số chữ mỗi dòng (chủ yếu 7 chữ) và cách ngắt nhịp tự do, vần chân → thơ trữ tình hiện đại, thể thất ngôn (biến thể), không ép niêm luật.',
      'Bố cục: phần 1 (4 câu đầu) tả cảnh — mùa thu, mẹ gánh rau, cha chèo thuyền; phần 2 (2 câu cuối) tả tình — “con đứng lặng”, “lòng mình hát”.',
      'Kết luận: kết cấu **cảnh → tình** (tả cảnh ngụ tình), rất điển hình của thơ trữ tình.',
    ], {formula: 'Thể thơ → số chữ mỗi dòng + cách gieo vần + nhịp', tip: 'Câu “Biết” chỉ cần trả lời ngắn, đúng thuật ngữ: thể thơ + bố cục 2 phần.'}),

  reading(S('V02', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'NB'), 'Câu 2 (Biết) · Từ ngữ, hình ảnh',
    POEM1,
    '**Câu 2 (0,5 điểm – Biết):** Chỉ ra hai hình ảnh tiêu biểu làm nên bức tranh quê hương trong 4 câu đầu.',
    'Hai hình ảnh tiêu biểu: “mẹ gánh rau thơm qua đầu chợ” và “cha chèo thuyền nhỏ lướt sương thu” — hình ảnh con người lao động bình dị, gần gũi; kèm hình ảnh thiên nhiên “nắng rót vàng phai lối cỏ mù”.',
    [
      'Đọc kỹ 4 câu đầu, chọn hình ảnh **cụ thể**, không chọn khái niệm trừu tượng.',
      'Có thể chọn: “nắng rót vàng” (thiên nhiên) và “mẹ gánh rau thơm” / “cha chèo thuyền nhỏ” (con người lao động).',
      'Nêu ngắn tác dụng: gợi bức tranh mùa thu quê hương bình dị, ấm áp tình thân.',
    ], {formula: 'Hình ảnh thơ = từ ngữ gợi hình gợi cảm cụ thể', tip: 'Trả lời gọn: gọi tên 2 hình ảnh + 1 câu nhận xét.'}),

  reading(S('V03', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'NB'), 'Câu 3 (Biết) · Vần và nhịp',
    POEM1,
    '**Câu 3 (0,5 điểm – Biết):** Xác định cách gieo vần và nhịp thơ chủ đạo của đoạn thơ.',
    'Gieo vần: vần chân “thu – mù – thu” (vần u) ở cuối các câu 1, 2, 4 tạo âm hưởng êm ái, ngân vang. Nhịp thơ chủ đạo: nhịp 3/4 hoặc 4/3 (câu 7 chữ) ngắt nhịp chậm rãi, nhẹ nhàng như bước chân người đi trong buổi sớm mùa thu.',
    [
      'Vần: tìm các tiếng cuối câu lặp lại âm “u”: thu – mù – thu → vần chân.',
      'Nhịp: đọc thành tiếng để nhận nhịp: “Sáng nay / ra ngõ / gặp mùa thu” → nhịp 3/4, ngắt nhẹ nhàng.',
      'Tác dụng: nhịp chậm + vần êm tạo không khí thanh bình, lắng đọng của buổi sớm mùa thu.',
    ], {formula: 'Vần chân = vần ở tiếng cuối câu', tip: 'Chỉ rõ tiếng vần cụ thể: thu – mù – thu (vần “u”).'}),

  reading(S('V04', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'NB'), 'Câu 4 (Biết) · Nhân vật trữ tình',
    POEM1,
    '**Câu 4 (0,5 điểm – Biết):** Xác định nhân vật trữ tình (chủ thể trữ tình) và đối tượng trữ tình trong đoạn thơ.',
    'Nhân vật trữ tình: “con” — người con đứng ở ngõ quê, quan sát và lắng nghe quê hương buổi sớm mùa thu. Đối tượng trữ tình: quê hương, mùa thu, hình ảnh mẹ và cha lao động bình dị.',
    [
      'Tìm từ xưng “con” ở câu 5 → đó là chủ thể trữ tình (người trực tiếp bộc lộ cảm xúc).',
      'Đối tượng trữ tình là cái mà cảm xúc hướng tới: quê hương, mùa thu, cha mẹ.',
      'Phân biệt: nhân vật trữ tình = người nói/người cảm; đối tượng trữ tình = cái được nói tới.',
    ], {formula: 'Chủ thể trữ tình: ai đang bộc lộ cảm xúc?', tip: 'Đừng nhầm chủ thể với tác giả — ở đây là “con”.'}),

  reading(S('V05', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'NB'), 'Câu 5 (Biết) · Biện pháp tu từ',
    POEM1,
    '**Câu 5 (0,5 điểm – Biết):** Tìm và gọi tên một biện pháp tu từ được sử dụng trong câu thơ “Nắng rót vàng phai lối cỏ mù”.',
    'Biện pháp tu từ: nhân hóa / ẩn dụ (chuyển đổi cảm giác) ở từ “rót” — nắng được nhân hóa như bàn tay con người đang “rót” màu vàng xuống lối cỏ; gợi sự chuyển động mềm mại, sinh động của nắng mùa thu.',
    [
      'Đọc câu thơ: “Nắng rót vàng phai lối cỏ mù” — từ “rót” vốn dùng cho hành động của người (rót nước).',
      'Nắng được dùng như vật có thể “rót” → biện pháp **nhân hóa** (kết hợp ẩn dụ chuyển đổi cảm giác về màu sắc).',
      'Nêu tác dụng: gợi hình ảnh nắng mùa thu đẹp, có hồn, làm bức tranh quê thêm sống động.',
    ], {formula: 'Nhân hóa = gán hành động/thuộc tính người cho vật', tip: 'Gọi đúng tên biện pháp + chỉ đúng từ ngữ “rót”.'}),

  reading(S('V06', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'NB'), 'Câu 6 (Biết) · Cảm xúc trực tiếp',
    POEM1,
    '**Câu 6 (0,5 điểm – Biết):** Chỉ ra những biểu hiện trực tiếp của tình cảm, cảm xúc của nhân vật trữ tình trong hai câu cuối.',
    'Hai câu cuối: “Con đứng lặng nhìn quê trong mắt” và “Nghe lòng mình hát khúc quê hương” — cảm xúc trực tiếp: xúc động lặng người (“đứng lặng”), ánh mắt chứa đầy hình ảnh quê (“nhìn quê trong mắt”), tiếng hát trào dâng trong tâm hồn (“lòng mình hát”) → tình yêu quê hương tha thiết, sâu lắng.',
    [
      'Tìm dấu hiệu cảm xúc trực tiếp: từ ngữ chỉ trạng thái, hành động của “con”: “đứng lặng”, “nhìn quê trong mắt”, “nghe lòng mình hát”.',
      'Giải thích ngắn: đứng lặng → rung động lắng sâu; lòng hát → cảm xúc trào dâng, tự hào.',
      'Kết luận: tình yêu quê hương chân thành, không ồn ào mà lắng đọng.',
    ], {formula: 'Cảm xúc trực tiếp = từ ngữ chỉ trạng thái/cảm xúc', tip: 'Trích đúng từ ngữ và gọi tên cảm xúc: xúc động, yêu thương, tự hào.'}),

  reading(S('V07', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'TH'), 'Câu 7 (Hiểu) · Phân tích tác dụng',
    POEM1,
    '**Câu 7 (0,5 điểm – Hiểu):** Phân tích giá trị biểu đạt (tác dụng thẩm mĩ) của biện pháp tu từ trong câu “Nắng rót vàng phai lối cỏ mù”.',
    'Biện pháp nhân hóa (ẩn dụ) “nắng rót vàng”: gợi hình ảnh nắng mùa thu như dòng mật vàng đang được rót xuống, gợi hình ảnh cụ thể, sinh động và gợi cảm giác ấm áp; làm cho thiên nhiên có hồn, có hành động; tạo nhịp chậm rãi, thơ mộng cho bức tranh quê, đồng thời thể hiện sự rung động tinh tế của nhân vật trữ tình trước vẻ đẹp mùa thu.',
    [
      'Bước 1 — gọi tên: nhân hóa/ẩn dụ “rót”. Bước 2 — chỉ cái được gợi: nắng được nhân cách hóa, màu vàng như chất lỏng được rót xuống.',
      'Bước 3 — hiệu quả nghệ thuật: **gợi hình** (bức tranh nắng thu vàng), **gợi cảm** (ấm áp, dịu êm), khiến cảnh vật sống động, có hồn.',
      'Bước 4 — nâng lên: thể hiện cái tôi trữ tình tinh tế, yêu thiên nhiên quê hương.',
    ], {formula: 'Tác dụng BPTT = gợi hình + gợi cảm + biểu đạt cảm xúc', tip: 'Câu Hiểu phải nêu “tác dụng gì”, không dừng ở gọi tên.'}),

  reading(S('V08', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'TH'), 'Câu 8 (Hiểu) · Lí giải cảm xúc',
    POEM1,
    '**Câu 8 (0,5 điểm – Hiểu):** Lí giải tâm trạng của nhân vật trữ tình thể hiện qua hai từ “lặng” và “hát” trong hai câu cuối.',
    '“Đứng lặng” gợi tâm trạng xúc động, lắng đọng — con người sững lại trước vẻ đẹp bình dị của quê hương; “lòng mình hát” là cảm xúc trào dâng, niềm vui, niềm tự hào không nói thành lời. Hai trạng thái tưởng đối lập (im lặng – hát vang) nhưng lại hòa hợp: sự lặng yên bên ngoài chứa đựng tiếng hát bên trong → tình yêu quê hương sâu sắc, tha thiết.',
    [
      'Tách hai từ khóa: “lặng” → trạng thái bên ngoài, tĩnh tại, rung động lắng sâu.',
      '“Hát” → chuyển động bên trong tâm hồn, cảm xúc dâng trào, tự hào.',
      'Tổng hợp: cặp từ tạo sự cộng hưởng “tĩnh – động”; cảm xúc không ồn ào mà thấm thía → người đọc cảm nhận được chiều sâu tâm hồn nhân vật trữ tình.',
    ], {formula: 'Lí giải cảm xúc = từ ngữ + trạng thái + nguyên nhân', tip: 'Đặt câu: “Từ … cho thấy … bởi vì …”.'}),

  reading(S('V09', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'TH'), 'Câu 9 (Hiểu) · Cảm hứng chủ đạo – chủ đề – thông điệp',
    POEM1,
    '**Câu 9 (1,0 điểm – Hiểu):** Nêu cảm hứng chủ đạo, chủ đề và thông điệp mà tác giả muốn gửi gắm qua đoạn thơ.',
    'Cảm hứng chủ đạo: cảm hứng về vẻ đẹp bình dị của quê hương trong khoảnh khắc mùa thu. Chủ đề: tình yêu quê hương, gắn bó với những điều giản dị của cuộc sống. Thông điệp: hãy biết dừng lại, lắng nghe và trân trọng vẻ đẹp bình yên, ấm áp nơi quê nhà, gia đình — hạnh phúc đến từ những điều thân thuộc nhất.',
    [
      'Cảm hứng chủ đạo = nguồn cảm xúc xuyên suốt: ở đây là quê hương mùa thu, hình ảnh mẹ cha lao động.',
      'Chủ đề = vấn đề trung tâm: tình yêu quê hương qua cái nhìn của người con.',
      'Thông điệp = lời nhắn gửi: trân trọng cái bình dị, sống chậm lại để cảm nhận hạnh phúc quanh mình.',
      'Trình bày rõ 3 ý — mỗi ý 1–2 dòng, có dẫn chứng ngắn (“nắng rót vàng”, “lòng mình hát”).',
    ], {formula: 'Cảm hứng (nguồn cảm xúc) – Chủ đề (vấn đề) – Thông điệp (lời gửi)', tip: 'Câu 1,0 điểm phải tách rõ 3 ý: cảm hứng / chủ đề / thông điệp.'}),

  reading(S('V10', 'Đọc hiểu · Bài thơ “Mùa thu ngõ nhỏ”', 'VD'), 'Câu 10 (Vận dụng) · Bài học & liên hệ',
    POEM1,
    '**Câu 10 (1,0 điểm – Vận dụng):** Từ nội dung đoạn thơ, hãy rút ra một bài học về cách nghĩ, cách ứng xử có ý nghĩa với bản thân và liên hệ với một bài thơ đã học (Bài 2 – Vẻ đẹp của thơ ca).',
    'Bài học: cần biết dừng lại, quan sát và trân trọng những điều bình dị quanh mình — tình cảm gia đình, vẻ đẹp quê hương, những khoảnh khắc yên bình của cuộc sống; từ đó sống chậm hơn, biết ơn cha mẹ, gắn bó với quê hương. Liên hệ: bài thơ “Mùa xuân nho nhỏ” (Thanh Hải) — cũng lấy vẻ đẹp thiên nhiên quê hương và khát vọng sống đẹp làm mạch cảm xúc; đều khơi lên tình yêu quê đất nước và lòng biết ơn cuộc sống.',
    [
      'Bước 1 — rút bài học: nêu ngắn gọn, cụ thể, gắn với “cách nghĩ, cách ứng xử” của bản thân (trân trọng, biết ơn, sống chậm…).',
      'Bước 2 — liên hệ tác phẩm đã học: chọn bài có điểm gần gũi về nội dung hoặc cách biểu đạt (vd “Mùa xuân nho nhỏ” — vẻ đẹp mùa xuân quê hương, tình yêu đất nước; hoặc “Đây thôn Vĩ Dạ” — thiên nhiên quê hương).',
      'Bước 3 — bày tỏ quan điểm cá nhân: sau khi đọc thơ, em cảm nhận thế nào về vẻ đẹp thiên nhiên, con người, cuộc sống; em sẽ làm gì?',
      'Lưu ý: trình bày thành đoạn văn ngắn 4–6 câu, có cảm xúc chân thật, không sáo rỗng.',
    ], {formula: 'Bài học → Liên hệ tác phẩm → Quan điểm cá nhân', tip: 'Câu Vận dụng chấm ở sự chân thành, liên hệ hợp lý; tránh kể lại nội dung bài thơ.'}),

  // ================= BÀI THƠ 2 — LUYỆN ĐỌC HIỂU =================
  reading(S('V11', 'Đọc hiểu · Luyện tập thơ “Tiếng vọng phố”', 'NB'), 'Luyện tập 1 · Thể thơ – vần',
    POEM2,
    '**Luyện tập 1 (Biết):** Xác định thể thơ và cách gieo vần của đoạn thơ “Tiếng vọng phố”.',
    'Thể thơ: thơ trữ tình hiện đại viết theo thể lục bát biến thể (dòng 6 chữ xen dòng 8 chữ: câu 1, 3, 5 là 6 chữ/7 chữ). Vần: vần chân “vàng – mang”, “mùa – xưa”, “về – quê” (vần theo từng cặp câu), gieo vần chân kiểu lục bát truyền thống.',
    [
      'Đếm số chữ các dòng: dòng 1–2 là 6/7, dòng 3–4 là 6/7, dòng 5–6 là 6/7 → gần với lục bát.',
      'Chỉ ra vần: “vàng – mang” (ang), “mùa – xưa” (ưa/ua), “về – quê” (ê) → vần chân.',
      'Kết luận: thể lục bát hiện đại, vần chân tạo nhịp nhẹ nhàng, phù hợp không khí phố khuya.',
    ], {formula: 'Lục bát: 6 – 8, vần chân thường gieo tiếng cuối câu 6 với câu 8', tip: 'Khi nhận diện lục bát: nhìn cặp dòng 6/8 và vần chân.'}),

  reading(S('V12', 'Đọc hiểu · Luyện tập thơ “Tiếng vọng phố”', 'NB'), 'Luyện tập 2 · Hình ảnh – biện pháp tu từ',
    POEM2,
    '**Luyện tập 2 (Biết):** Chỉ ra một biện pháp tu từ trong hai câu “Bàn tay tháng cũ xanh mùa / Ai mang hạt bụi đường xưa trở về?” và gọi tên.',
    'Biện pháp tu từ: nhân hóa / ẩn dụ “bàn tay tháng cũ” — thời gian (“tháng cũ”) được gán hình ảnh bàn tay con người; kết hợp nhân hóa “xanh mùa” (tháng cũ làm xanh lại mùa). Gợi cảm giác thời gian như có sự sống, ký ức như đang hồi sinh.',
    [
      'Tìm từ ngữ mang hình ảnh con người gắn cho sự vật: “bàn tay tháng cũ”, “xanh mùa”.',
      'Gọi tên: nhân hóa (ẩn dụ nhân hóa).',
      'Nêu tác dụng ngắn: thời gian và ký ức trở nên sống động, có hồn.',
    ], {formula: 'Ẩn dụ chuyển đổi cảm giác: màu sắc/mùi vị dùng tả đối tượng khác', tip: 'Chỉ cần 1 biện pháp + dẫn chứng + tác dụng ngắn.'}),

  reading(S('V13', 'Đọc hiểu · Luyện tập thơ “Tiếng vọng phố”', 'TH'), 'Luyện tập 3 · Tác dụng tu từ',
    POEM2,
    '**Luyện tập 3 (Hiểu):** Phân tích tác dụng của câu hỏi tu từ “Ai mang hạt bụi đường xưa trở về?”.',
    'Câu hỏi tu từ không nhằm hỏi mà để bộc lộ cảm xúc: “hạt bụi đường xưa” là ẩn dụ cho ký ức, những điều cũ kỹ thân thương của quá khứ; câu hỏi gợi niềm hoài niệm, nỗi bâng khuâng trước sự trôi qua của thời gian, đồng thời khẳng định ai trong chúng ta cũng mang trong mình một phần ký ức quê hương khi trở về. Tạo giọng điệu day dứt, lắng sâu.',
    [
      'Nhận diện: có từ hỏi “Ai…” nhưng không chờ câu trả lời → câu hỏi tu từ.',
      'Phân tích hình ảnh: “hạt bụi đường xưa” → ẩn dụ ký ức, quá khứ; “mang trở về” → trở lại, hồi tưởng.',
      'Tác dụng: bộc lộ niềm hoài niệm, sự bâng khuâng; gợi liên tưởng cho người đọc về ký ức quê hương.',
    ], {formula: 'Câu hỏi tu từ = hỏi để bộc lộ cảm xúc, không cần trả lời', tip: 'Chỉ rõ đó là câu hỏi tu từ + tác dụng cảm xúc.'}),

  reading(S('V14', 'Đọc hiểu · Luyện tập thơ “Tiếng vọng phố”', 'TH'), 'Luyện tập 4 · Chủ đề – thông điệp',
    POEM2,
    '**Luyện tập 4 (Hiểu):** Nêu ngắn gọn chủ đề và thông điệp của đoạn thơ.',
    'Chủ đề: nỗi hoài niệm về quá khứ, về quê hương và những ký ức êm đềm giữa nhịp sống phố phường hiện đại. Thông điệp: hãy giữ gìn và trân trọng ký ức, cội nguồn của mình; dù đi đâu, về đâu, quê hương vẫn là “lời quê” vọng mãi trong lòng.',
    [
      'Gom lại hình ảnh: “phố khuya”, “tiếng rao”, “bàn tay tháng cũ”, “lời quê” → tất cả gợi ký ức.',
      'Chủ đề: hoài niệm quê hương giữa đời sống đô thị.',
      'Thông điệp: trân trọng cội nguồn, giữ “lời quê” trong tâm hồn.',
    ], {formula: 'Chủ đề = trục nội dung; Thông điệp = lời nhắn gửi', tip: 'Thông điệp nên viết dưới dạng lời khuyên/mong ước chân thành.'}),

  reading(S('V15', 'Đọc hiểu · Luyện tập thơ “Tiếng vọng phố”', 'VD'), 'Luyện tập 5 · Vận dụng',
    POEM2,
    '**Luyện tập 5 (Vận dụng):** Từ đoạn thơ, anh/chị hãy bày tỏ suy nghĩ về giá trị của ký ức quê hương đối với mỗi người (đoạn văn 4–6 câu).',
    'Ký ức quê hương là điểm tựa tinh thần giúp con người bình an giữa nhịp sống hối hả; là sợi dây gắn kết thế hệ, nhắc ta nhớ về cội nguồn, về những điều bình dị đã nuôi lớn tâm hồn. Khi ta đi xa hay trưởng thành, ký ức ấy luôn là “lời quê” vọng về, an ủi và định hướng cho ta sống tốt hơn. Vì vậy, hãy trân trọng, gìn giữ và lan tỏa những giá trị ấy.',
    [
      'Nêu luận điểm: ký ức quê hương là điểm tựa tinh thần.',
      'Giải thích + bằng chứng: nhịp sống hiện đại gấp gáp → ký ức giúp ta cân bằng; dẫn đoạn thơ “lời quê rơi thầm”.',
      'Bày tỏ thái độ: trân trọng, gìn giữ, sống có trách nhiệm với quê hương.',
    ], {formula: 'Đoạn văn nghị luận: Mở – Thân (luận điểm + lí lẽ + dẫn chứng) – Kết', tip: 'Giữ giọng điệu chân thành, tránh sáo rỗng.'}),

  // ================= BÀI THƠ 3 — LUYỆN ĐỌC HIỂU =================
  reading(S('V16', 'Đọc hiểu · Luyện tập thơ “Biển chiều”', 'NB'), 'Luyện tập 6 · Nhân vật trữ tình',
    POEM3,
    '**Luyện tập 6 (Biết):** Xác định nhân vật trữ tình và thời gian, không gian được gợi ra trong đoạn thơ.',
    'Nhân vật trữ tình: có thể là người quan sát (“ai đem biển gửi vào chiều”, “con thuyền nhỏ chở theo nỗi niềm”) — cái tôi trữ tình đứng trước biển chiều, bâng khuâng nhớ quê. Thời gian: buổi chiều (“chiều buông”). Không gian: bờ biển quê hương, bến cũ, mặt biển mênh mông.',
    [
      'Tìm dấu hiệu thời gian: “chiều buông sợi nắng ngang trời” → buổi chiều tà.',
      'Không gian: “biển xanh”, “bến cũ”, “thuyền về”, “tiếng chèo” → biển – bến quê.',
      'Nhân vật trữ tình: người đứng ngắm biển chiều, chất chứa nỗi niềm qua hình ảnh “con thuyền nhỏ”.',
    ], {formula: 'Thời gian – Không gian – Nhân vật trữ tình', tip: 'Luôn căn cứ vào từ ngữ cụ thể trong bài thơ.'}),

  reading(S('V17', 'Đọc hiểu · Luyện tập thơ “Biển chiều”', 'NB'), 'Luyện tập 7 · Biện pháp tu từ',
    POEM3,
    '**Luyện tập 7 (Biết):** Chỉ ra và gọi tên biện pháp tu từ trong câu “Sóng reo từng nhịp gọi nhà” và “Biển xanh như tấm gương vời vợi xa”.',
    'Câu “Sóng reo từng nhịp gọi nhà”: nhân hóa (sóng “reo”, “gọi nhà” gợi âm thanh và tình cảm của sóng như con người gọi nhau về). Câu “Biển xanh như tấm gương vời vợi xa”: so sánh (biển – tấm gương), gợi mặt biển phẳng lặng, sáng trong, phản chiếu bầu trời.',
    [
      '“Sóng reo… gọi nhà” → sóng có hành động, tiếng nói của con người → **nhân hóa**.',
      '“Biển xanh như tấm gương” → từ so sánh “như” → **so sánh**.',
      'Tác dụng ngắn: gợi cảnh biển chiều sinh động, gần gũi, thấm đượm tình quê.',
    ], {formula: 'So sánh = như / là / tựa / hơn; Nhân hóa = gán hành động người', tip: 'Chỉ ra cả từ ngữ làm dấu hiệu (reo, gọi, như).'}),

  reading(S('V18', 'Đọc hiểu · Luyện tập thơ “Biển chiều”', 'TH'), 'Luyện tập 8 · Cảm xúc – tâm trạng',
    POEM3,
    '**Luyện tập 8 (Hiểu):** Lí giải nỗi niềm của nhân vật trữ tình thể hiện qua hai câu thơ cuối.',
    'Hai câu cuối “Ai đem biển gửi vào chiều / Để con thuyền nhỏ chở theo nỗi niềm”: biển như được gửi vào buổi chiều, con thuyền nhỏ trở thành hình ảnh ẩn dụ cho tâm hồn con người chở nặng nỗi nhớ quê. Câu hỏi tu từ “Ai đem…” bộc lộ niềm bâng khuâng, cô đơn nhẹ nhàng của người xa quê; tình cảm với biển – với quê hương sâu nặng mà khó nói thành lời.',
    [
      'Tách hình ảnh: “biển gửi vào chiều” → biển và thời gian hòa vào nhau; “con thuyền nhỏ chở theo nỗi niềm” → ẩn dụ cho tâm trạng.',
      'Nhận diện câu hỏi tu từ “Ai đem…” → bộc lộ cảm xúc bâng khuâng.',
      'Kết luận: nỗi niềm nhớ quê, tình yêu biển đảo quê hương sâu kín, dịu dàng.',
    ], {formula: 'Ẩn dụ “con thuyền nhỏ” = tâm hồn/nỗi niềm con người', tip: 'Chỉ rõ từ ngữ biểu cảm và cảm xúc được gợi ra.'}),

  reading(S('V19', 'Đọc hiểu · Luyện tập thơ “Biển chiều”', 'TH'), 'Luyện tập 9 · Chủ đề – thông điệp',
    POEM3,
    '**Luyện tập 9 (Hiểu):** Nêu cảm hứng chủ đạo, chủ đề và thông điệp của đoạn thơ.',
    'Cảm hứng chủ đạo: vẻ đẹp của biển chiều quê hương và nỗi niềm của con người trước biển. Chủ đề: tình yêu quê hương, biển đảo; nỗi nhớ quê của người con xa quê. Thông điệp: hãy yêu quý, giữ gìn vẻ đẹp quê hương – biển đảo; mỗi người luôn mang trong lòng một “con thuyền nhỏ chở nỗi niềm” về nơi chôn rau cắt rốn.',
    [
      'Cảm hứng: biển chiều đẹp, mênh mang; tình quê lắng đọng.',
      'Chủ đề: tình yêu quê hương – biển đảo, nỗi nhớ quê.',
      'Thông điệp: trân trọng, giữ gìn quê hương; nhớ về nguồn cội.',
    ], {formula: 'Cảm hứng – Chủ đề – Thông điệp', tip: 'Ba ý rõ ràng, mỗi ý một câu.'}),

  reading(S('V20', 'Đọc hiểu · Luyện tập thơ “Biển chiều”', 'VD'), 'Luyện tập 10 · Vận dụng',
    POEM3,
    '**Luyện tập 10 (Vận dụng):** Từ vẻ đẹp của biển chiều trong đoạn thơ, hãy trình bày suy nghĩ của em về trách nhiệm của thế hệ trẻ đối với quê hương, đất nước (đoạn văn ngắn).',
    'Vẻ đẹp biển chiều trong thơ gợi tình yêu quê hương tha thiết; thế hệ trẻ hôm nay cần biến tình yêu ấy thành hành động: học tập tốt, giữ gìn văn hóa và môi trường biển đảo, sống có trách nhiệm với cộng đồng, sẵn sàng cống hiến khi Tổ quốc cần. Mỗi người hãy là một “con thuyền nhỏ” chở niềm tin, góp phần làm giàu đẹp quê hương.',
    [
      'Luận điểm: tình yêu quê hương phải chuyển thành trách nhiệm và hành động.',
      'Lí lẽ + bằng chứng: học tập rèn đức luyện tài; giữ gìn văn hóa, môi trường; cống hiến cho cộng đồng.',
      'Liên hệ bản thân: là học sinh, em sẽ… (cụ thể).',
    ], {formula: 'Tình yêu quê hương → Trách nhiệm → Hành động cụ thể', tip: 'Kết đoạn bằng một cam kết hành động ngắn, chân thật.'}),

  // ================= PHẦN VIẾT (4,0đ) =================
  theory(S('V21', 'Viết · Thuyết phục từ bỏ thói quen', 'NB'), 'Lý thuyết · Bố cục bài viết', 'BÀI VĂN NGHỊ LUẬN THUYẾT PHỤC TỪ BỎ MỘT THÓI QUEN / QUAN NIỆM', [
    '**Yêu cầu:** Viết bài văn thuyết phục người khác (bạn trẻ) từ bỏ một thói quen hoặc quan niệm chưa phù hợp trong đời sống giới trẻ hiện nay. Thời lượng viết ~55 phút, bài dài khoảng 350–500 chữ.',
    '**Cấu trúc 3 phần:** Mở bài (giới thiệu thói quen/quan niệm cần từ bỏ, mục đích, đối tượng thuyết phục) — Thân bài (hệ thống luận điểm: biểu hiện → lí do cần từ bỏ → đề xuất cách từ bỏ) — Kết bài (khẳng định lại, kêu gọi, động viên).',
    '**Giọng điệu:** cảm thông, hiểu biết nguyên nhân; tôn trọng, tránh hô hào áp đặt; thể hiện suy nghĩ độc lập, góc nhìn sáng tạo.',
    '**Lí lẽ + bằng chứng:** bằng chứng thực tiễn gần gũi giới trẻ; bằng chứng tích cực khích lệ, động viên; hóa giải tâm lí e ngại của người nghe.',
    '**Vận dụng:** yếu tố biểu cảm, miêu tả, tự sự + biện pháp tu từ để tăng sức thuyết phục.',
  ], {formula: 'Mở bài → Thân bài (3 luận điểm) → Kết bài', tip: 'Mỗi luận điểm: nêu ý – lí lẽ – bằng chứng – (+) đề xuất.'}),

  essay(S('V22', 'Viết · Đề minh họa 1', 'VD'), 'Viết · Thuyết phục từ bỏ thói quen (đề 1)',
    '**ĐỀ 1 (4,0 điểm):** “Sự ra đời của túi ni lông từng được xem là một phát minh vĩ đại bởi tính tiện dụng của nó. Tuy nhiên, chính nó cũng là nguyên nhân gây ra tình trạng ô nhiễm môi trường nghiêm trọng.” Anh/chị hãy viết bài văn nghị luận thuyết phục mọi người dần từ bỏ thói quen sử dụng túi ni lông trong cuộc sống.',
    'Bài viết cần: đúng kiểu bài thuyết phục; rõ vấn đề + đối tượng + mục đích; hệ thống luận điểm: (1) biểu hiện thói quen (dùng túi ni lông mọi lúc, lạm dụng); (2) lí do cần từ bỏ (ô nhiễm môi trường, hại sức khỏe, tốn kém, ảnh hưởng sinh vật biển); (3) giải pháp từ bỏ + thay thế (túi vải, làn, tái sử dụng, phân loại); giọng điệu cảm thông, tôn trọng, động viên; có biểu cảm + dẫn chứng thực tế; kết bài kêu gọi nhẹ nhàng.',
    [
      '**Mở bài:** nêu nghịch lí “tiện dụng – ô nhiễm” của túi ni lông; khẳng định cần dần từ bỏ thói quen lạm dụng; hướng tới tất cả mọi người, đặc biệt người trẻ.',
      '**Thân bài – Luận điểm 1 (biểu hiện):** túi ni lông có mặt sau mỗi lần đi chợ, mua trà sữa, đồ ăn mang về; dùng một lần rồi vứt; vứt bừa bãi → không chỉ “tiện” mà đã thành thói quen phụ thuộc.',
      '**Luận điểm 2 (lí do):** mất hàng trăm năm để phân hủy; tắc cống thoát nước gây ngập lụt; vi nhựa xâm nhập nguồn nước và chuỗi thức ăn; ảnh hưởng sức khỏe con người; chi phí xử lý lớn — bằng chứng: nhiều quốc gia và thành phố đã áp dụng thuế/ lệnh hạn chế túi ni lông.',
      '**Luận điểm 3 (giải pháp):** thứ nhất, thay thế dần bằng túi vải, làn nhựa, hộp đựng cá nhân; thứ hai, tái sử dụng nhiều lần; thứ ba, phân loại rác, thu gom rác nhựa; thứ tư, truyền thông, lan tỏa lối sống xanh.',
      '**Giọng điệu + vận dụng:** thừa nhận sự tiện lợi để cảm thông: “Tôi hiểu vì sao chúng ta khó từ bỏ…”; dùng câu hỏi tu từ, điệp, liệt kê; dự đoán tâm lí e ngại “không thay đổi được” → động viên “bắt đầu từ một lần đi chợ không túi ni lông”.',
      '**Kết bài:** khẳng định từ bỏ túi ni lông là bảo vệ chính cuộc sống của chúng ta; kêu gọi hành động ngay hôm nay, mỗi người một bước nhỏ.',
    ], {formula: 'Biểu hiện → Lí do cần từ bỏ → Giải pháp từ bỏ', tip: 'Giọng điệu thuyết phục: cảm thông trước – đề xuất sau; không chỉ trích gay gắt.'}),

  essay(S('V23', 'Viết · Đề minh họa 2', 'VD'), 'Viết · Thuyết phục từ bỏ thói quen (đề 2)',
    '**ĐỀ 2 (4,0 điểm):** Nhiều bạn trẻ hiện nay có thói quen “lướt mạng xã hội không kiểm soát” hoặc “thức khuya dùng điện thoại”. Anh/chị hãy viết bài văn nghị luận thuyết phục các bạn từ bỏ thói quen đó.',
    'Bài viết cần: xác định đúng vấn đề (thói quen lướt mạng xã hội không kiểm soát / thức khuya dùng điện thoại); đối tượng các bạn trẻ; mục đích thuyết phục; cấu trúc 3 phần; luận điểm: biểu hiện → lí do cần từ bỏ (mất thời gian, giảm sức khỏe, giảm tập trung học tập, ảnh hưởng tâm lí) → giải pháp (đặt giới hạn giờ, tắt thông báo, tìm thú vui thay thế, ngủ đúng giờ); giọng điệu cảm thông, không áp đặt; vận dụng biểu cảm, câu hỏi tu từ, dẫn chứng gần gũi.',
    [
      '**Mở bài:** gợi tình huống gần gũi (đêm khuya, màn hình sáng, “chỉ xem thêm một chút nữa thôi”); chỉ ra thói quen cần thay đổi.',
      '**Thân bài – Biểu hiện:** xem mạng xã hội trước khi ngủ, trong giờ học, lúc ăn; thời gian lướt mạng ngày càng tăng; khó rời điện thoại.',
      '**Lí do cần từ bỏ:** các bạn trẻ dễ rơi vào “bẫy” vô hạn cuộn trang; ngủ muộn → cơ thể mệt mỏi, mắt mỏi, giảm trí nhớ và mức tập trung; thời gian cho học tập, gia đình, vận động bị thu hẹp; so sánh bản thân trên mạng gây lo âu.',
      '**Giải pháp:** đặt giới hạn thời gian (hẹn giờ, tắt thông báo); đặt điện thoại xa giường; thay bằng thói quen tốt (đọc sách, thể thao, trò chuyện); ngủ đúng giờ, ngủ đủ 7–8 giờ.',
      '**Giọng điệu + vận dụng:** đồng cảm, không phán xét: “Chúng ta đều từng thức khuya vì một video hay…”; dùng câu hỏi tu từ, điệp cấu trúc; đưa hình ảnh so sánh (màn hình như “vực sâu” hút thời gian); khích lệ bằng hình ảnh tích cực: buổi sáng tỉnh táo, tinh thần sảng khoái.',
      '**Kết bài:** khẳng định làm chủ công nghệ thay vì để công nghệ điều khiển; kêu gọi bắt đầu từ tối nay.',
    ], {formula: 'Biểu hiện → Lí do → Giải pháp → Kêu gọi', tip: 'Dùng “chúng ta” để đồng cảm; dùng “bạn” để thuyết phục nhẹ nhàng.'}),

  essay(S('V24', 'Viết · Đề minh họa 3', 'VD'), 'Viết · Thuyết phục từ bỏ quan niệm (đề 3)',
    '**ĐỀ 3 (4,0 điểm):** Có ý kiến cho rằng “Học đại học mới là con đường duy nhất để thành công”. Anh/chị hãy viết bài văn nghị luận thuyết phục những người đang mang quan niệm này từ bỏ hoặc điều chỉnh nó.',
    'Bài viết cần: xác định vấn đề (quan niệm “chỉ học đại học mới thành công”); mục đích thuyết phục điều chỉnh quan niệm; đối tượng (học sinh cuối cấp, phụ huynh); luận điểm: biểu hiện quan niệm → lí do cần điều chỉnh (không phải con đường duy nhất, mỗi người có thế mạnh riêng, thành công đa dạng, nhiều người thành công qua nghề nghiệp/kỹ năng) → đề xuất cách tư duy mới (tôn trọng lựa chọn, phát triển năng lực bản thân, học tập suốt đời); giọng điệu tôn trọng, lập luận mềm mỏng.',
    [
      '**Mở bài:** nêu quan niệm quen thuộc: “không đỗ đại học là thất bại”; nêu sự cần thiết phải nhìn lại quan niệm này.',
      '**Thân bài – Biểu hiện quan niệm:** gia đình, nhà trường tạo áp lực “phải vào đại học”; học sinh chọn ngành theo kỳ vọng người khác; coi nhẹ học nghề, lao động kỹ thuật.',
      '**Lí do cần điều chỉnh:** đại học là con đường tốt nhưng không duy nhất; xã hội cần đa dạng nhân lực (kỹ thuật, nghệ thuật, kinh doanh, công nghệ); nhiều tấm gương thành công học nghề, khởi nghiệp; chọn đúng năng lực – đam mê mới phát huy được tối đa.',
      '**Đề xuất:** đánh giá học sinh toàn diện, không chỉ qua điểm số – tấm bằng; học sinh hãy hiểu bản thân, tham khảo nhiều hướng đi; phụ huynh lắng nghe, đồng hành thay vì áp đặt; học tập suốt đời dù theo con đường nào.',
      '**Giọng điệu + vận dụng:** tôn trọng người mang quan niệm (hiểu nỗi lo của cha mẹ); lập luận bằng dẫn chứng và câu hỏi tu từ; khơi gợi khát vọng tích cực.',
      '**Kết bài:** khẳng định thành công có nhiều con đường — điều quan trọng là chọn con đường phù hợp với mình và nỗ lực không ngừng.',
    ], {formula: 'Biểu hiện → Lí do cần điều chỉnh → Hướng tư duy mới', tip: 'Đề nghị “điều chỉnh” quan niệm: thuyết phục mềm mỏng, không phủ định thô bạo.'}),

  mcq(S('V25', 'Viết · Kỹ năng nhận diện đề', 'NB'), 'Trắc nghiệm nhanh · Nhận diện đề',
    'Đề bài: “Viết bài văn thuyết phục các bạn trẻ từ bỏ thói quen chạy theo trào lưu trên mạng xã hội”. Đâu là mục đích nghị luận của đề?',
    ['Phân tích vẻ đẹp của mạng xã hội', 'Thuyết phục người đọc từ bỏ thói quen chạy theo trào lưu', 'Kể lại trải nghiệm dùng mạng xã hội', 'Giới thiệu các trào lưu mới'],
    'B', [
      'Kiểu bài: nghị luận thuyết phục người khác từ bỏ một thói quen.',
      'Vấn đề: thói quen chạy theo trào lưu trên mạng xã hội; đối tượng: bạn trẻ; mục đích: thuyết phục từ bỏ.',
      'Đáp án **B**.',
    ], {formula: 'Mục đích = thuyết phục từ bỏ thói quen/quan niệm', tip: 'Đọc kỹ yêu cầu “thuyết phục… từ bỏ…” để xác định kiểu bài.'}),

  mcq(S('V26', 'Viết · Kỹ năng lập luận', 'TH'), 'Trắc nghiệm nhanh · Cấu trúc luận điểm',
    'Trong bài văn thuyết phục từ bỏ thói quen, phần Thân bài cần triển khai theo trình tự nào hợp lí nhất?',
    ['Đề xuất cách từ bỏ → Biểu hiện → Lí do cần từ bỏ', 'Biểu hiện → Lí do cần từ bỏ → Đề xuất cách từ bỏ', 'Lí do cần từ bỏ → Kết bài → Mở bài', 'Kể chuyện cá nhân → Chê trách → Kêu gọi'],
    'B', [
      'Trình tự logic của bài thuyết phục: giúp người đọc nhận diện thói quen (biểu hiện) → hiểu vì sao phải thay đổi (lí do) → biết làm thế nào (giải pháp).',
      'Đáp án **B**.',
    ], {formula: 'Biểu hiện → Lí do → Giải pháp', tip: 'Luôn đi từ “nhận ra” → “thay đổi nhận thức” → “hành động”.'}),

  mcq(S('V27', 'Viết · Kỹ năng lập luận', 'TH'), 'Trắc nghiệm nhanh · Giọng điệu',
    'Câu văn nào thể hiện giọng điệu thuyết phục phù hợp (cảm thông, tôn trọng, không áp đặt)?',
    ['Những kẻ nghiện điện thoại thật đáng thương hại!', 'Tôi hiểu vì sao đôi khi việc quên điện thoại là rất khó, nhưng chúng ta có thể bắt đầu từ một thay đổi nhỏ.', 'Từ nay ai không bỏ điện thoại sẽ bị kỷ luật.', 'Điện thoại là thứ vô bổ, hãy vứt đi!'],
    'B', [
      'Giọng điệu phù hợp: đồng cảm (“tôi hiểu…”), đề xuất nhẹ nhàng (“bắt đầu từ một thay đổi nhỏ”), tôn trọng người đọc.',
      'A, C, D dùng giọng miệt thị, áp đặt, cực đoan → chưa đạt yêu cầu về giọng điệu.',
      'Đáp án **B**.',
    ], {formula: 'Giọng điệu thuyết phục = cảm thông + tôn trọng + nhẹ nhàng', tip: 'Tránh từ ngữ phán xét, miệt thị người mang thói quen.'}),

  mcq(S('V28', 'Đọc hiểu · Tổng hợp kỹ năng', 'TH'), 'Trắc nghiệm nhanh · Phân biệt các biện pháp tu từ',
    'Câu thơ “Sóng reo từng nhịp gọi nhà” sử dụng biện pháp tu từ nào sau đây?',
    ['So sánh', 'Nhân hóa', 'Điệp ngữ', 'Đảo ngữ'],
    'B', [
      'Sóng được gán hành động của con người (“reo”, “gọi”) → **nhân hóa**.',
      'Không có từ so sánh, không lặp từ ngữ để điệp, không đảo trật tự ngữ pháp.',
      'Đáp án **B**.',
    ], {formula: 'Nhân hóa: gán thuộc tính/hành động người cho vật', tip: 'Nhìn động từ gắn cho vật vô tri: reo, gọi, cười, khóc… → nhân hóa.'}),

  mcq(S('V29', 'Đọc hiểu · Tổng hợp kỹ năng', 'NB'), 'Trắc nghiệm nhanh · Nhận diện vần',
    'Câu thơ “Phố khuya nghiêng bóng đèn vàng / Tiếng rao lạc giữa mênh mang gió lùa” gieo vần gì?',
    ['Vần chân “vàng – mang”', 'Vần lưng “khuya – nghiêng”', 'Vần chân “khuya – vàng”', 'Vần lưng “vàng – mang”'],
    'A', [
      'Hai tiếng cuối câu “vàng” và “mang” cùng vần “ang” và nằm ở cuối câu → vần chân.',
      'Vần lưng là vần ở giữa câu; ở đây vần ở cuối câu.',
      'Đáp án **A**.',
    ], {formula: 'Vần chân: tiếng cuối câu; vần lưng: tiếng giữa câu', tip: 'Đọc hai tiếng cuối câu, kiểm tra phần vần giống nhau.'}),

  mcq(S('V30', 'Viết · Kỹ năng lập luận', 'TH'), 'Trắc nghiệm nhanh · Bằng chứng',
    'Bằng chứng nào sau đây phù hợp nhất để làm sáng tỏ luận điểm “lướt mạng xã hội quá mức gây hại cho sức khỏe và học tập của người trẻ”?',
    ['Một câu chuyện cổ tích', 'Kết quả khảo sát: học sinh dùng mạng xã hội trên 4 giờ/ngày thường ngủ dưới 6 giờ và giảm tập trung khi học', 'Một bài thơ về mùa xuân', 'Một con số không có nguồn gốc'],
    'B', [
      'Bằng chứng cần thực tiễn, xác thực, gần gũi, tiêu biểu và phải liên quan trực tiếp luận điểm.',
      'Kết quả khảo sát về thời gian dùng mạng xã hội – giấc ngủ – mức tập trung là bằng chứng trực tiếp, thuyết phục.',
      'Đáp án **B**.',
    ], {formula: 'Bằng chứng = thực tế + xác thực + tiêu biểu + liên quan luận điểm', tip: 'Mỗi luận điểm ít nhất một bằng chứng cụ thể, có thể kiểm chứng.'}),
];

export const NGU_VAN: Scene[] = V;

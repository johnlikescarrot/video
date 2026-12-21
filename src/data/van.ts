import type {SceneItem} from './types';

/**
 * NGỮ VĂN 10 cuối HKI — tự luận 100%: Đọc hiểu thơ trữ tình hiện đại (60%)
 * + Viết thuyết phục từ bỏ thói quen/quan niệm (40%). Bài thơ dưới đây là
 * sáng tác riêng cho video ôn tập (không sao chép văn bản có bản quyền).
 */
const POEM = `Sáng nay ra ngõ gặp mùa thu,
Nắng rót vàng phai lối cỏ mù.
Mẹ gánh rau thơm qua đầu chợ,
Cha chèo thuyền nhỏ lướt sương thu.
Con đứng lặng nhìn quê trong mắt,
Nghe lòng mình hát khúc quê hương.`;

export const VAN: SceneItem[] = [
  {
    id: 'V01', subject: 'nguvan', chapter: 'Đọc hiểu · Ngữ liệu', title: 'Ngữ liệu mẫu + 6 câu mức Biết (3,0đ)',
    level: 'Biết', kind: 'Đọc hiểu', seconds: 240,
    passage: POEM,
    prompt: 'Đọc kĩ bài thơ và trả lời 6 câu mức Biết: (1) Bài thơ thuộc thể thơ nào, gồm mấy khổ? (2) Chỉ ra hai hình ảnh quê hương tiêu biểu. (3) Xác định cách gieo vần và nhịp thơ chủ đạo ở hai câu đầu. (4) Nhân vật trữ tình là ai, đứng ở đâu quan sát? (5) Tìm một biện pháp tu từ và nêu tên. (6) Cảm xúc trực tiếp nào lộ rõ ở hai câu cuối?',
    answer: '1) Lục bát cách điệu/hai khổ 3 câu tự do hiện đại — cần đọc đúng cấu trúc bản in; 2) gánh rau, thuyền nhỏ; 3) vần “thu/u” xen kẽ, nhịp tự do; 4) “con” đứng ở ngõ quê; 5) nhân hoá “nắng rót”; 6) rung động, tự hào.',
    steps: [
      'Câu 1 — Thể thơ: nhìn số dòng mỗi khổ và cách ngắt nhịp; thơ hiện đại tự do phá vỡ niêm luật nhưng vẫn giữ vần — trả lời đúng cấu trúc bản in trong đề thật.',
      'Câu 2 — Hình ảnh: chọn hình ảnh cụ thể, không chọn khái niệm trừu tượng (“quê hương” không phải hình ảnh).',
      'Câu 3 — Vần, nhịp: nêu vần chân câu (thu – mù – thu…) và nhịp chủ đạo (nhịp 2–3 tự do, không ép 4/4).',
      'Câu 4 — Nhân vật trữ tình: chủ thể “con”, vị trí quan sát ở ngõ đầu xóm — người trong cuộc, không phải người kể chuyện.',
      'Câu 5 — Tu từ: mỗi biện pháp nêu đúng tên + chỉ đúng từ ngữ (VD: “nắng rót” là nhân hoá/ẩn dụ chuyển đổi cảm giác).',
      'Câu 6 — Cảm xúc trực tiếp: “đứng lặng”, “nghe lòng hát” — xúc động, gắn bó; viết nguyên trạng cảm xúc lộ qua ngôn từ.',
    ],
    tip: '6 câu Biết = 3,0 điểm “cho không” nếu trả lời ngắn gọn, chính xác, đúng thuật ngữ. Đừng phân tích dài ở phần này.',
  },
  {
    id: 'V02', subject: 'nguvan', chapter: 'Đọc hiểu · Mức Biết', title: 'Đáp án mẫu 6 câu Biết — chấm điểm',
    level: 'Biết', kind: 'Đọc hiểu', seconds: 240,
    passage: POEM,
    prompt: 'Xem đáp án mẫu từng câu Biết và thang điểm: mỗi câu đúng ý cốt lõi được 0,5 điểm.',
    answer: 'Trọn 3,0đ khi đủ: thể thơ + 2 hình ảnh + vần/nhịp + nhân vật trữ tình + tu từ + cảm xúc trực tiếp.',
    steps: [
      'Thể thơ: trình bày “gồm 2 khổ, mỗi khổ 3 dòng, gieo vần tự do theo nhịp cảm xúc” theo đúng bản in của đề.',
      'Hình ảnh: “mẹ gánh rau thơm”, “cha chèo thuyền nhỏ” — hai hình ảnh lao động quê hương, bình dị mà giàu sức gợi.',
      'Vần nhịp: vần “u” nối hai câu đầu (thu – mù) tạo âm hưởng êm đềm; nhịp tự do theo mạch cảm xúc.',
      'Nhân vật trữ tình: “con” — người con trở về, đứng ở ngõ, quan sát mẹ cha bằng ánh mắt trìu mến.',
      'Tu từ: nhân hoá “nắng rót vàng” (nắng như rót mật) + liệt kê hoạt động mẹ/cha → bức tranh sống động.',
      'Cảm xúc: lặng ngắm, lắng nghe “lòng mình hát” — niềm tự hào, yêu thương quê hương chưa nói thành tuyên ngôn.',
    ],
  },
  {
    id: 'V03', subject: 'nguvan', chapter: 'Đọc hiểu · Mức Hiểu', title: '3 câu Hiểu (2,0đ): phân tích – lí giải – chủ đề',
    level: 'Hiểu', kind: 'Đọc hiểu', seconds: 300,
    passage: POEM,
    prompt: 'Ba câu mức Hiểu hay ra trong đề thật: (1) Phân tích giá trị biểu đạt của một biện pháp tu từ/hình ảnh. (2) Lí giải cảm xúc của nhân vật trữ tình qua ngôn từ, hình ảnh. (3) Nêu cảm hứng chủ đạo, chủ đề và thông điệp của bài thơ.',
    answer: 'Hình ảnh mẹ/cha tạo điểm tựa cảm xúc; cảm xúc được lí giải từ “đứng lặng – nghe lòng hát”; chủ đề: vẻ đẹp bình dị của quê hương trong khoảnh khắc mùa thu, thông điệp: biết trân trọng những điều giản dị nhất.',
    steps: [
      'Câu 1 — muốn điểm tối đa: nêu tu từ → phân tích hiệu quả (gợi hình, gợi cảm, liên kết mạch thơ), không dừng ở gọi tên.',
      'Câu 2 — lí giải: cảm xúc “lặng” và “hát trong lòng” cho thấy rung động vừa lắng đọng vừa trào dâng — yêu thương không ồn ào mà sâu sắc.',
      'Câu 3 — chủ đề: quê hương hiện lên qua lao động bình thường của cha mẹ; thông điệp: hạnh phúc là biết dừng lại và trân trọng khoảnh khắc bình dị.',
      'Cấu trúc trả lời 3 câu này ăn 2,0đ: mỗi câu 2–3 dòng chặt, có dẫn chứng từ ngữ.',
    ],
    tip: 'Mức Hiểu chấm ở chữ “vì sao” và “tác dụng gì” — chỉ gọi tên tu từ mà không phân tích tác dụng thì chỉ được một nửa điểm.',
  },
  {
    id: 'V04', subject: 'nguvan', chapter: 'Đọc hiểu · Vận dụng', title: '1 câu Vận dụng (1,0đ): liên hệ + bài học',
    level: 'Vận dụng', kind: 'Đọc hiểu', seconds: 240,
    passage: POEM,
    prompt: 'Câu Vận dụng mẫu: “Rút ra bài học cho bản thân từ bài thơ; liên hệ với một tác phẩm thơ đã học ở Bài 2 (Vẻ đẹp của thơ ca) có điểm gần gũi về nội dung hoặc cách biểu đạt cảm xúc.”',
    answer: 'Bài học: tập quan sát và trân trọng vẻ đẹp bình thường quanh mình. Liên hệ: cùng cảm hứng ngợi ca nét đẹp bình dị quê hương/đất nước như nhiều bài thơ đã học trong chương trình.',
    steps: [
      'Nửa điểm 1 — bài học cá nhân: viết từ trải nghiệm thật (“em nhận ra mình mải chạy theo điểm số mà quên ngắm mùa thu cùng mẹ”).',
      'Nửa điểm 2 — liên hệ tác phẩm: nêu tên tác phẩm đã học + một điểm chung cụ thể (cùng đối tượng cảm hứng, hoặc cùng thủ pháp: hình ảnh đời thường, giọng trữ tình trong sáng).',
      'Tránh liên hệ chung chung kiểu “cũng hay về quê hương” — phải chỉ ra được dòng thơ/hình ảnh tương ứng.',
    ],
  },
  {
    id: 'V05', subject: 'nguvan', chapter: 'Viết · Xác định vấn đề', title: 'Viết (4,0đ): chọn thói quen & mở bài',
    level: 'Biết', kind: 'Viết', seconds: 240,
    prompt: 'Bài viết: “thuyết phục người khác từ bỏ một thói quen hay một quan niệm” (khoảng 600 chữ). Bước 1–2: chọn vấn đề tuổi trẻ và viết mở bài đạt 1,0đ mức Biết (cấu trúc 3 phần).',
    answer: 'Vấn đề mẫu: thói quen “thức khuya lướt điện thoại” — mở bài nêu đúng vấn đề + thái độ + dự báo luận điểm.',
    steps: [
      'Biết 1 (xác định vấn đề): một thói quen cụ thể, gần gũi tuổi trẻ, có thể thay đổi được: thức khuya xem điện thoại, xả rác bừa bãi, trì hoãn, tiêu tiền phung phí…',
      'Mục đích + đối tượng: viết cho “những bạn trẻ đang mắc thói quen này”, giọng điệu cảm thông — không lên lớp, không áp đặt.',
      'Mở bài mẫu: “Đã bao lần bạn tự hứa ngủ sớm mà lại mở điện thoại đến 1–2 giờ sáng? Thói quen tưởng vô hại ấy đang âm thầm đánh cắp giấc ngủ, sức khoẻ và cả những buổi sáng học tập của chính chúng ta.”',
      'Cuối mở bài dự báo 3 luận điểm thân bài → giám khảo thấy ngay cấu trúc.',
    ],
    tip: 'Mức Biết của phần Viết (1,0đ) nằm ở: đúng kiểu bài + cấu trúc 3 phần + vấn đề rõ. Sai kiểu bài là mất điểm theo chuỗi.',
  },
  {
    id: 'V06', subject: 'nguvan', chapter: 'Viết · Triển khai luận điểm', title: 'Thân bài: biểu hiện – tác hại – giải pháp',
    level: 'Hiểu', kind: 'Viết', seconds: 300,
    prompt: 'Mức Hiểu (1,0đ): triển khai hệ thống luận điểm mạch lạc, lí lẽ + bằng chứng thực tiễn gần gũi đời sống tuổi trẻ.',
    answer: '3 luận điểm: biểu hiện phổ biến → tác hại nhiều mặt → nguyên nhân & giải pháp khả thi, kèm dẫn chứng đời thường.',
    steps: [
      'Luận điểm 1 — Biểu hiện: “12 giờ đêm lớp mình vẫn sáng đèn điện thoại”, ngủ gật giờ đầu, mắt thâm quầng — dẫn chứng quan sát thật.',
      'Luận điểm 2 — Tác hại: sức khoẻ (mất ngủ, giảm trí nhớ), học tập (không tập trung), tâm trạng (dễ cáu gắt với cha mẹ) — mỗi tác hại một câu dẫn chứng ngắn.',
      'Luận điểm 3 — Nguyên nhân & giải pháp: sợ bỏ lỡ (FOMO) → giải pháp: đặt giờ tắt thông báo, sạc điện thoại ngoài phòng ngủ, thay bằng việc đọc sách 15 phút.',
      'Liên kết: mỗi đoạn mở đầu bằng câu chủ đề, cuối đoạn nối sang đoạn sau — mạch lạc chính là nửa điểm của mức Hiểu.',
    ],
  },
  {
    id: 'V07', subject: 'nguvan', chapter: 'Viết · Vận dụng', title: 'Giọng điệu thuyết phục & kết bài',
    level: 'Vận dụng', kind: 'Viết', seconds: 240,
    prompt: 'Mức Vận dụng (2,0đ): giọng điệu cảm thông, tôn trọng đối tượng, hoá giải tâm lí e ngại, có bằng chứng khích lệ và yếu tố biểu cảm.',
    answer: 'Kết bài mẫu chốt bằng lời khích lệ + cam kết nhỏ bắt đầu tối nay, không hô hào chung chung.',
    steps: [
      'Cảm thông trước: “Ai trong chúng ta cũng từng bị màn hình giữ chân — điều đó không đáng xấu hổ.”',
      'Hoá giải e ngại: thừa nhận bỏ điện thoại ngay là khó, đề xuất bước nhỏ 15 phút/ngày — người đọc thấy khả thi.',
      'Bằng chứng tích cực: kể một người bạn ngủ sớm hơn, sáng dậy sảng khoái và học tốt hơn.',
      'Kết bài: nhắc lại vấn đề + lời kêu gọi nhẹ nhàng: “Đêm nay, hãy thử sạc điện thoại ở phòng khách và ngủ sớm hơn 30 phút — vì một ngày mai tỉnh táo hơn.”',
    ],
  },
  {
    id: 'V08', subject: 'nguvan', chapter: 'Viết · Bài mẫu', title: 'Bài văn mẫu hoàn chỉnh (đọc mẫu) — phần 1',
    level: 'Vận dụng', kind: 'Viết', seconds: 300,
    prompt: 'Nghe bài văn mẫu hoàn chỉnh (khoảng 600 chữ) về chủ đề từ bỏ thói quen thức khuya lướt điện thoại — phần 1: mở bài và hai luận điểm đầu.',
    answer: 'Bài mẫu đạt đủ cấu trúc 40% Biết – 30% Hiểu – 30% Vận dụng theo ghi chú ma trận (1*).',
    steps: [
      'Mở bài: nêu thói quen, thái độ phản đối nhẹ nhàng, dự báo hướng giải quyết.',
      'Luận điểm 1: biểu hiện — “điện thoại là thứ cuối cùng chạm vào trước khi ngủ và thứ đầu tiên cầm khi mở mắt”.',
      'Luận điểm 2: tác hại — sức khoẻ suy giảm, kết quả học tập trượt dần, cha mẹ lo lắng.',
      'Mỗi luận điểm: câu chủ đề + 2–3 câu triển khai + dẫn chứng đời thường xác thực.',
    ],
    narration:
      'Bây giờ các bạn hãy nghe bài văn mẫu. Mở bài: Đã bao lần bạn tự hứa với mình sẽ ngủ sớm, vậy mà đến một hai giờ sáng, ánh sáng màn hình điện thoại vẫn hắt lên mặt? Thức khuya lướt điện thoại tưởng chỉ là một thói quen nhỏ trong thời đại số, nhưng nó đang âm thầm lấy đi giấc ngủ, sức khoẻ và sự tỉnh táo của biết bao bạn trẻ, trong đó có thể có cả chúng ta. Luận điểm một, biểu hiện của thói quen này rất quen thuộc: điện thoại là vật cuối cùng ta chạm vào trước khi ngủ và cũng là thứ đầu tiên ta cầm lên khi vừa mở mắt. Thông báo, tin nhắn, video ngắn cứ cuốn ta đi, hết cái này đến cái khác, cho đến khi đồng hồ điểm qua nửa đêm. Sáng hôm sau, ta mệt mỏi vào lớp, đầu óc lơ mơ, bài học trôi qua như sương khói. Luận điểm hai, tác hại thì rõ ràng và nhiều mặt. Trước hết là sức khoẻ: thiếu ngủ kéo dài khiến mắt thâm quầng, trí nhớ giảm sút, dễ cáu gắt vô cớ với cha mẹ và bạn bè. Về lâu dài, thói quen này còn làm ta đánh mất thói quen học tập tốt, vì buổi tối đáng lẽ dành cho ôn bài lại bị màn hình chiếm trọn. Nghe đến phần hai của bài mẫu ở cảnh tiếp theo nhé.',
  },
  {
    id: 'V09', subject: 'nguvan', chapter: 'Viết · Bài mẫu', title: 'Bài mẫu hoàn chỉnh — phần 2 + tiêu chí chấm',
    level: 'Vận dụng', kind: 'Viết', seconds: 300,
    prompt: 'Phần 2 của bài mẫu: nguyên nhân, giải pháp, kết luận. Sau đó đối chiếu tiêu chí chấm 1* (1,0đ Biết + 1,0đ Hiểu + 2,0đ Vận dụng).',
    answer: 'Nguyên nhân FOMO + giải pháp từng bước nhỏ; kết bài khích lệ. Bài viết đủ 600 chữ, 3 phần rõ ràng.',
    steps: [
      'Luận điểm 3 — nguyên nhân: sợ bỏ lỡ tin tức (FOMO), chán học, thiếu kế hoạch buổi tối.',
      'Giải pháp: đặt báo thức “đi ngủ” 22 giờ 30, tắt thông báo, sạc điện thoại ngoài phòng ngủ, đọc sách thay thế 15 phút.',
      'Kết bài: khẳng định lại + khích lệ bắt đầu từ việc nhỏ tối nay.',
      'Tiêu chí chấm: Biết 1,0 (đúng vấn đề + cấu trúc) · Hiểu 1,0 (luận điểm + dẫn chứng + liên kết) · Vận dụng 2,0 (giọng điệu + biểu cảm + sáng tạo).',
    ],
    narration:
      'Phần hai của bài mẫu. Luận điểm ba, nguyên nhân sâu xa khiến nhiều bạn trẻ không dứt ra được là tâm lí sợ bỏ lỡ: sợ bỏ lỡ tin nhắn của nhóm bạn, bỏ lỡ một video đang thịnh hành, hay đơn giản là chán nản sau một ngày học căng thẳng. Thế nhưng, hiểu được nguyên nhân chính là chìa khoá để tháo gỡ. Giải pháp bắt đầu bằng những bước nhỏ. Hãy đặt một “điểm dừng” cố định cho màn hình vào lúc hai mươi hai giờ ba mươi, tắt thông báo không cần thiết và sạc điện thoại ở phòng khách thay vì đầu giường. Thay vào đó, năm mươi phút cuối ngày dành cho việc đọc vài trang sách hay trò chuyện cùng người thân. Ban đầu sẽ khó, nhưng chỉ sau một tuần, bạn sẽ nhận ra giấc ngủ sâu hơn, buổi sáng tỉnh táo hơn và giờ học hiệu quả hơn biết bao. Một người bạn của tôi đã làm như vậy và điểm kiểm tra của bạn ấy cải thiện rõ rệt. Tóm lại, thức khuya lướt điện thoại không phải thói quen của riêng ai, nhưng từ bỏ nó hoàn toàn nằm trong tay ta. Đêm nay, hãy thử bắt đầu bằng việc ngủ sớm hơn ba mươi phút. Một ngày mai tràn đầy năng lượng đang chờ bạn ở phía trước. Và đó chính là một bài văn thuyết phục đạt đủ ba tiêu chí: xác định đúng cấu trúc, triển khai luận điểm mạch lạc, và giọng điệu cảm thông biết khích lệ người đọc.',
  },
  {
    id: 'V10', subject: 'nguvan', chapter: 'Tổng kết · Cách đạt 10', title: 'Tổng ôn: khung trả lời 6-3-1 và bài viết 600 chữ',
    level: 'Vận dụng', kind: 'Tự luận', seconds: 180,
    prompt: 'Nhớ khung toàn bài: Đọc hiểu 6 câu Biết (3đ) + 3 câu Hiểu (2đ) + 1 câu Vận dụng (1đ); Viết 1 bài tích hợp 3 mức (4đ). Tổng 10đ.',
    answer: 'Khung ghi nhớ: Biết — ngắn, đúng thuật ngữ · Hiểu — có “vì sao/tác dụng” · Vận dụng — trải nghiệm thật + liên hệ tác phẩm đã học. Viết — 3 phần, 3 luận điểm, giọng cảm thông.',
    steps: [
      'Đọc hiểu: câu Biết trả lời trong 1–2 dòng; câu Hiểu mỗi câu 3–5 dòng có dẫn chứng; câu Vận dụng nửa điểm trải nghiệm, nửa điểm liên hệ.',
      'Viết: mở bài có dự báo luận điểm; thân bài 3 đoạn (biểu hiện – tác hại/nguyên nhân – giải pháp); kết bài khích lệ, tránh hô hào.',
      'Chữ viết và trình bày: dàn ý ra nháp 2 phút, chia đoạn rõ, giữ dung lượng khoảng 600 chữ.',
    ],
    tip: 'Văn tự luận 100% không có may rủi trắc nghiệm — điểm nằm ở việc trả lời đúng dạng của từng câu theo ma trận.',
  },
];

import { Section } from '../types';

/**
 * NGỮ VĂN 10 - CĂN CỨ: "MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx"
 * + Nguồn: vietjack.com, loigiaihay.com (đề thi cuối kì 1 Ngữ văn 10 năm 2026-2027)
 *
 * Ma trận: Đọc hiểu (10 câu, 6,0 điểm) = 6 câu Biết (3,0) + 3 câu Hiểu (2,0) + 1 câu Vận dụng (1,0)
 *          Viết (4,0 điểm): thuyết phục người khác từ bỏ một thói quen hay một quan niệm
 *          Tỉ lệ: 40% Biết - 30% Hiểu - 30% Vận dụng
 */

const POEM_1 = `Trái đất rộng giàu sang bao thứ tiếng
Cao quý thâm trầm rực rỡ vui tươi
Tiếng Việt rung rinh nhịp đập trái tim người
Như tiếng sáo như dây đàn máu nhỏ.

Buồm lộng sóng xô, mai về trúc nhớ
Phá cũi lồng vời vợi cánh chim bay
Tiếng nghẹn ngào như đời mẹ đắng cay
Tiếng trong trẻo như hồn dân tộc Việt.

Mỗi sớm dậy nghe bốn bề thân thiết
Người qua đường chung tiếng Việt cùng tôi
Như vị muối chung lòng biển mặn
Như dòng sông thương mến chảy muôn đời.`;

const POEM_2 = `Mẹ cõng con đi hết một kiếp người
Bằng đôi cánh thiên thần của lòng bao dung
Và đôi vai gầy nhọc nhằn năm tháng
Chắp cánh bay cao những ước mơ ngày mai tươi sáng.

Mẹ là bình minh trên dòng sông tinh khôi muôn đời vẫn chảy
Cho con về đắm mình trong hương đất chốn quê nhà
Mồ hôi mẹ ướt cánh đồng vàng thắm nghĩa ông cha
Lúa oằn bông nặng tình thương người giữ đất.

Mẹ trải năm tháng đời mình cho con chân vững bước
Mặc hoàng hôn đang tím dần nơi sóng mắt
Mẹ dang tay ôm hết mọi nỗi đời bất hạnh
Để tuổi thơ con chạm ánh trăng rằm!

Khi thuyền đời con chòng chành trong giông bão
Tấm lòng mẹ là con thuyền neo đậu bến sông quê
Con bình yên trong tình yêu dịu hiền của mẹ
Đi hết cuộc đời thảnh thơi giấc mơ hoa.

Mẹ thân yêu là ngọn lửa quê nhà
Sưởi ấm trái tim con trong dòng đời giông gió.`;

export const nguVanSections: Section[] = [
  {
    subject: 'ngu-van',
    title: 'ĐỀ 1 - ĐỌC HIỂU: "TIẾNG VIỆT"',
    subtitle: 'Thơ trữ tình hiện đại · Lưu Quang Vũ · 6,0 điểm (10 câu)',
    info: [
      'Ma trận: 6 câu Biết (3,0đ) + 3 câu Hiểu (2,0đ) + 1 câu Vận dụng (1,0đ)',
      'Nguồn: vietjack.com - Đề thi cuối kì 1 Ngữ văn 10 năm 2026-2027',
    ],
    questions: [
      {
        id: 'NV1-C1',
        kind: 'mcq',
        label: 'Câu 1 (0,5 điểm)',
        level: 'NB',
        topic: 'Nhân vật trữ tình',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        passageSource: 'Trích "Tiếng Việt", Lưu Quang Vũ - NXB GD, 2014, tr.901',
        stem: 'Nhân vật trữ tình (chủ thể trữ tình) trong bài thơ là ai?',
        options: ['Nhà thơ Lưu Quang Vũ', 'Nhân vật "tôi" - người nói trong bài thơ', 'Nhân dân Việt Nam', 'Người qua đường'],
        answer: 'B',
        solution: [
          'Nhân vật trữ tình = chủ thể phát ngôn = "tôi" xuất hiện trực tiếp:',
          '• "Mỗi sớm dậy nghe bốn bề thân thiết" - hành động của "tôi"',
          '• "Người qua đường chung tiếng Việt cùng tôi" - "tôi" được nhắc ở cuối khổ 3',
          '→ Đáp án B: nhân vật trữ tình là "tôi".',
        ],
        tip: 'NB: Tìm đại từ nhân xưng (tôi, ta, anh...) hoặc hành động của người nói để xác định nhân vật trữ tình.',
      },
      {
        id: 'NV1-C2',
        kind: 'mcq',
        label: 'Câu 2 (0,5 điểm)',
        level: 'NB',
        topic: 'Biện pháp tu từ',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Biện pháp tu từ đặc trưng, xuyên suốt bài thơ là gì?',
        options: ['So sánh', 'Nhân hóa', 'Hoán vị', 'Cụ thể hóa'],
        answer: 'A',
        solution: [
          'Bài thơ có hệ thống các câu so sánh nối tiếp:',
          '• "Như tiếng sáo như dây đàn..." (khổ 1)',
          '• "Như vị muối...", "Như dòng sông..." (khổ 3)',
          '→ Biện pháp tu từ chủ đạo: SO SÁNH. Đáp án A.',
        ],
        tip: 'Cứ thấy "như / tựa / là" nối 2 sự vật → so sánh; "tôi/cái X tự nói, tự làm" → nhân hóa.',
      },
      {
        id: 'NV1-C3',
        kind: 'mcq',
        label: 'Câu 3 (0,5 điểm)',
        level: 'NB',
        topic: 'Hình ảnh thơ',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Hình ảnh "tiếng sáo", "dây đàn" trong câu thơ "Như tiếng sáo như dây đàn máu nhỏ" gợi lên giá trị nào của tiếng Việt?',
        options: ['Giá trị vật chất', 'Giá trị âm điệu, âm nhạc', 'Giá trị lịch sử quân sự', 'Giá trị ngoại giao'],
        answer: 'B',
        solution: [
          'Sáo, dây đàn = nhạc cụ → gợi âm thanh, âm điệu.',
          '→ Hình ảnh khẳng định tiếng Việt có vẻ đẹp âm nhạc, giàu chất điệu. Đáp án B.',
        ],
        tip: 'NB: Đọc từ khóa của hình ảnh (sáo, đàn, trống, kèn...) → lĩnh vực gợi mở là âm thanh/âm nhạc.',
      },
      {
        id: 'NV1-C4',
        kind: 'mcq',
        label: 'Câu 4 (0,5 điểm)',
        level: 'NB',
        topic: 'Nhân hóa',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Câu thơ nào dưới đây sử dụng biện pháp NHÂN HÓA?',
        options: [
          'Như vị muối chung lòng biển mặn',
          'Như dòng sông thương mến chảy muôn đời',
          'Tiếng Việt rung rinh nhịp đập trái tim người',
          'Như tiếng sáo như dây đàn máu nhỏ',
        ],
        answer: 'C',
        solution: [
          'Nhân hóa: giao đặc điểm của con người (rung rinh, nhịp đập) cho sự vật (tiếng Việt).',
          '• C: "Tiếng Việt rung rinh nhịp đập" - tiếng Việt như có trái tim đang đập → NHÂN HÓA.',
          '• A, B, D: đều là SO SÁNH (có từ "như"). Đáp án C.',
        ],
        tip: 'Nhân hóa = sự vật sống dậy như người; so sánh = có "như/tựa". Tuyệt đối không nhầm hai dạng này!',
      },
      {
        id: 'NV1-C5',
        kind: 'mcq',
        label: 'Câu 5 (0,5 điểm)',
        level: 'NB',
        topic: 'Từ ngữ thơ',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Cụm từ nào thể hiện sự gắn bó, thân thuộc của tiếng Việt với đời sống hằng ngày?',
        options: ['Cao quý thâm trầm', 'Bốn bề thân thiết', 'Rực rỡ vui tươi', 'Dòng sông thương mến'],
        answer: 'B',
        solution: [
          '"Mỗi sớm dậy nghe BỐN BÊN THÂN THIẾT / Người qua đường chung tiếng Việt cùng tôi"',
          '→ Tiếng Việt hiện diện mọi nơi, mọi lúc, gần gũi như bạn bè. Đáp án B.',
        ],
        tip: 'NB: Câu trả lời nằm ngay trong bài - chỉ cần đối chiếu ngữ cảnh, không cần suy luận dài.',
      },
      {
        id: 'NV1-C6',
        kind: 'mcq',
        label: 'Câu 6 (0,5 điểm)',
        level: 'NB',
        topic: 'Cảm hứng, giọng điệu',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Giọng điệu chủ đạo của bài thơ là:',
        options: ['Tự hào, trân quý', 'Buồn bã, ai oán', 'Chê bai, đả kích', 'Hoang mang, nghi ngờ'],
        answer: 'A',
        solution: [
          'Xuyên suốt là lời ngợi ca: "cao quý", "thâm trầm", "rực rỡ", "thân thiết", "thương mến".',
          '→ Giọng điệu tự hào, trân quý tiếng Việt. Đáp án A.',
        ],
        tip: 'NB: Bắt từ ngữ cảm xúc mạnh nhất lặp lại → giọng điệu.',
      },
      {
        id: 'NV1-C7',
        kind: 'short',
        label: 'Câu 7 (0,5 điểm)',
        level: 'TH',
        topic: 'Lí giải hình ảnh',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Vì sao nhà thơ ví tiếng Việt "như dây đàn máu nhỏ"?',
        answer: 'Tượng trưng cho lịch sử đấu tranh đầy xương máu của nhân dân Việt Nam để bảo vệ đất nước.',
        solution: [
          '• "dây đàn" → âm nhạc, vẻ đẹp tiếng Việt (liên hệ Câu 3)',
          '• "máu nhỏ" → sự hy sinh, mất mát trong lịch sử',
          '→ Kết hợp: tiếng Việt được giữ gìn qua bao nhiêu máu xương của dân tộc.',
        ],
        tip: 'TH: Ghép nghĩa đen từng phần của hình ảnh, rồi rút ra ý nghĩa chung - không được bỏ qua chi tiết "máu".',
      },
      {
        id: 'NV1-C8',
        kind: 'short',
        label: 'Câu 8 (0,5 điểm)',
        level: 'TH',
        topic: 'Hình ảnh so sánh',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Các hình ảnh "vị muối", "dòng sông" đóng vai trò gì trong bài thơ? Lí giải.',
        answer: 'So sánh tiếng Việt với những gì bình dị, thiết yếu, hằng hữu nhất - khẳng định tiếng Việt là lẽ sống, gắn bó với mọi người muôn đời.',
        solution: [
          '• Vị muối: bình dị mà không thể thiếu trong bữa cơm → tiếng Việt thiết yếu trong đời sống.',
          '• Dòng sông: chảy mãi, hằng hữu → tiếng Việt trường tồn, "chảy muôn đời".',
          '→ Chức năng: củng cố niềm tự hào, khẳng định giá trị vĩnh hằng của tiếng Việt.',
        ],
        tip: 'TH: Hình ảnh so sánh trong thơ luôn KHÁNG ĐỊNH một giá trị - hãy nêu giá trị đó trước, lí giải sau.',
      },
      {
        id: 'NV1-C9',
        kind: 'short',
        label: 'Câu 9 (1,0 điểm)',
        level: 'TH',
        topic: 'Tình cảm, tâm trạng',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Lí giải tình cảm của nhân vật trữ tình thể hiện qua cặp hình ảnh: "Tiếng nghẹn ngào như đời mẹ đắng cay" và "Tiếng trong trẻo như hồn dân tộc Việt".',
        answer: 'Tình cảm tự hào, yêu thương và gắn bó sâu sắc với tiếng Việt - nơi chứa đựng nỗi đau và vẻ đẹp của dân tộc.',
        solution: [
          '1. "nghẹn ngào / đời mẹ đắng cay" → tiếng Việt mang hơi thở nỗi đau, sự nhọc nhằn của dân tộc qua lịch sử.',
          '2. "trong trẻo / hồn dân tộc Việt" → tiếng Việt trong lành, tinh khiết, là bản sắc dân tộc.',
          '3. Hai hình ảnh tương phản nhưng bổ sung → nhân vật trữ tình vừa xót xa, vừa tự hào: đó là tình yêu tiếng Việt',
          '   đặt trong tình yêu dân tộc (tính dân tộc của bài thơ).',
        ],
        tip: 'Câu 1,0 điểm: PHẢI có (a) nội dung hình ảnh, (b) loại tình cảm, (c) lí giải mối liên hệ với dân tộc. Thiếu ý nào mất 1/3 điểm.',
      },
      {
        id: 'NV1-C10',
        kind: 'short',
        label: 'Câu 10 (1,0 điểm)',
        level: 'VD',
        topic: 'Vận dụng - liên hệ bản thân',
        passageTitle: 'TIẾNG VIỆT - Lưu Quang Vũ',
        passage: POEM_1,
        stem: 'Từ bài thơ, em rút ra được bài học gì về cách nghĩ, cách ứng xử với tiếng Việt? Liên hệ với một tác phẩm thơ đã học trong Bài 2: "Vẻ đẹp của thơ ca".',
        answer: 'Bài học: biết trân trọng, gìn giữ và phát huy vẻ đẹp tiếng Việt; liên hệ với tác phẩm đã học để thấy sự thống nhất của cảm hứng dân tộc trong thơ ca.',
        solution: [
          'a) Bài học rút ra:/',
          '   - Ý thức giữ gìn sự trong sáng của tiếng Việt trong giao tiếp, học tập, mạng xã hội.',
          '   - Biết trân trọng, tự hào về ngôn ngữ dân tộc - di sản thiêng liêng của cha ông.',
          'b) Liên hệ (ví dụ: "Tây Tiến" - Quang Dũng, "Việt Bắc" - Tố Hữu):/',
          '   - Điểm gần gũi: cùng thể hiện niềm tự hào, tình yêu dân tộc, gắn tiếng Việt với lịch sử dân tộc.',
          '   - Khác biệt: "Tiếng Việt" ca ngợi ngôn ngữ; tác phẩm kia ca ngợi con người, cảnh sắc quê hương.',
          'c) Bày tỏ cá nhân: em thấy tự hào khi dùng tiếng Việt và sẽ cùng bạn bè gìn giữ sự trong sáng của tiếng Việt.',
        ],
        tip: 'VD 1,0 điểm: 3 khối BẮT BUỘC - bài học + liên hệ cụ thể (kèm tên tác phẩm) + cảm nhận cá nhân. Mắc lỗi chính tả bị trừ điểm!',
      },
    ],
  },
  {
    subject: 'ngu-van',
    title: 'ĐỀ 2 - ĐỌC HIỂU: "MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI"',
    subtitle: 'Thơ trữ tình hiện đại · 6,0 điểm (10 câu)',
    info: [
      'Ma trận: 6 câu Biết (3,0đ) + 3 câu Hiểu (2,0đ) + 1 câu Vận dụng (1,0đ)',
      'Nguồn: vietjack.com - Đề thi cuối kì 1 Ngữ văn 10 năm 2026-2027',
    ],
    questions: [
      {
        id: 'NV2-C1',
        kind: 'mcq',
        label: 'Câu 1 (0,5 điểm)',
        level: 'NB',
        topic: 'Nhân vật trữ tình',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        passageSource: 'Thơ Nguyễn Kim Hương - "Sự sống vươn mình trong lặng lẽ", Vanvn.vn',
        stem: 'Nhân vật trữ tình (chủ thể trữ tình) trong bài thơ là:',
        options: ['Người mẹ', 'Người con', 'Nhà thơ', 'Cả mẹ và con'],
        answer: 'B',
        solution: [
          'Cả bài nhìn về người mẹ qua đôi mắt của người con:',
          '• "Mẹ CÕNG CON...", "Cho CON về đắm mình...", "MẸ TRẢI năm tháng... CHO CON chân vững bước"',
          '→ Chủ thể trữ tình là người con. Đáp án B.',
        ],
        tip: 'NB: Bài viết về "ai" chưa chắc chủ thể là người đó - hãy xem đại từ xưng "con" hay "mẹ".',
      },
      {
        id: 'NV2-C2',
        kind: 'mcq',
        label: 'Câu 2 (0,5 điểm)',
        level: 'NB',
        topic: 'Phương thức biểu đạt',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Phương thức biểu đạt CHÍNH của văn bản là:',
        options: ['Miêu tả', 'Biểu cảm', 'Tự sự', 'Nghị luận'],
        answer: 'B',
        solution: [
          'Văn bản thơ - thể hiện trực tiếp: "bao dung", "nhọc nhằn", "thương mến", "bình yên", "yêu dịu hiền".',
          '→ Biểu cảm (tình mẫu tử thiêng liêng). Đáp án B.',
        ],
        tip: 'NB: Thơ trữ tình gần như luôn là biểu cảm - nhưng phải kiểm tra xem có kể chuyện (tự sự) lấn át không.',
      },
      {
        id: 'NV2-C3',
        kind: 'mcq',
        label: 'Câu 3 (0,5 điểm)',
        level: 'NB',
        topic: 'Hình ảnh người mẹ',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Hình ảnh nào khắc họa sự hi sinh, vất vả của người mẹ qua năm tháng?',
        options: ['Đôi cánh thiên thần', 'Đôi vai gầy nhọc nhằn năm tháng', 'Ánh trăng rằm', 'Ngọn lửa quê nhà'],
        answer: 'B',
        solution: [
          '"Và ĐÔI VAI GẦY NHỌC NHẰN NĂM THÁNG" - vai gầy vì gánh nặng, nhọc nhằn vì thời gian.',
          '→ Đáp án B: hình ảnh gánh nặng, hi sinh của mẹ. Đáp án B.',
        ],
        tip: 'NB: Chọn hình ảnh có từ chỉ sự vất vả (gầy, nhọc nhằn, mồ hôi, tím dần...).',
      },
      {
        id: 'NV2-C4',
        kind: 'mcq',
        label: 'Câu 4 (0,5 điểm)',
        level: 'NB',
        topic: 'Biện pháp tu từ',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Câu "Mẹ là bình minh trên dòng sông tinh khôi muôn đời vẫn chảy" sử dụng biện pháp:',
        options: ['So sánh', 'Ẩn dụ', 'Nhân hóa', 'Đối lập'],
        answer: 'B',
        solution: [
          'Cấu trúc "A là B" (không có từ so sánh "như") → ẨN dụ (ẩn nghĩa: mẹ = bình minh = sự sống, khởi đầu tươi sáng).',
          '→ Đáp án B. (Nếu có "như" mới là so sánh.)',
        ],
        tip: 'NB: "A là B" → ẩn dụ; "A như B" → so sánh. Hai công thức này hay ra nhất!',
      },
      {
        id: 'NV2-C5',
        kind: 'mcq',
        label: 'Câu 5 (0,5 điểm)',
        level: 'NB',
        topic: 'Từ ngữ tiêu biểu',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Từ ngữ nào dưới đây KHÔNG khắc họa hình ảnh người mẹ?',
        options: ['Nhọc nhằn', 'Mồ hôi', 'Chòng chành', 'Bao dung'],
        answer: 'C',
        solution: [
          '• Nhọc nhằn, mồ hôi, bao dung → miêu tả mẹ.',
          '• "Chòng chành" → mô tả chiếc thuyền đời của CON bị giông bão. Đáp án C.',
        ],
        tip: 'NB: Đọc kỹ ngữ cảnh - từ thuộc về hình ảnh nào, chứ không đoán theo cảm tính.',
      },
      {
        id: 'NV2-C6',
        kind: 'mcq',
        label: 'Câu 6 (0,5 điểm)',
        level: 'NB',
        topic: 'Chủ đề',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Chủ đề của bài thơ là:',
        options: ['Tình yêu thiên nhiên', 'Tình mẫu tử thiêng liêng', 'Nỗi nhớ quê hương', 'Ước mơ tuổi trẻ'],
        answer: 'B',
        solution: [
          'Xuyên suốt: mẹ cõng con, mẹ trải đời cho con, lòng mẹ neo đậu, ngọn lửa sưởi ấm con.',
          '→ Ca ngợi tình yêu thương, sự hi sinh của mẹ dành cho con. Đáp án B.',
        ],
        tip: 'NB: Chủ đề = vấn đề tình cảm được nói tới nhiều nhất trong toàn bài.',
      },
      {
        id: 'NV2-C7',
        kind: 'short',
        label: 'Câu 7 (0,5 điểm)',
        level: 'TH',
        topic: 'Ẩn dụ',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Phân tích hình ảnh "Mẹ dang tay ôm hết mọi nỗi đời bất hạnh".',
        answer: 'Ẩn dụ - tăng sức gợi hình, gợi cảm; khắc họa người mẹ giàu yêu thương, sẵn sàng nhận về mình mọi khổ đau để con được bình yên.',
        solution: [
          '• "ôm hết mọi nỗi đời bất hạnh" → không phải hành động thật mà là ẩn dụ:',
          '  mẹ gánh chịu, che chở mọi khổ đau thay con.',
          '• Tác dụng: tăng sức gợi hình (hình ảnh dang tay), gợi cảm (xúc động);',
          '  khắc họa đức hi sinh cao cả của người mẹ.',
        ],
        tip: 'TH: Luôn trả lời đủ 3 lớp: (1) tên biện pháp, (2) nội dung hình ảnh, (3) tác dụng + cảm xúc.',
      },
      {
        id: 'NV2-C8',
        kind: 'short',
        label: 'Câu 8 (0,5 điểm)',
        level: 'TH',
        topic: 'So sánh',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Phân tích cặp hình ảnh: "Khi thuyền đời con chòng chành trong giông bão / Tấm lòng mẹ là con thuyền neo đậu bến sông quê".',
        answer: 'So sánh - lòng mẹ được ví như chiếc thuyền neo đậu: khi đời con gặp sóng gió, tình yêu của mẹ là chỗ dựa bình yên, che chở cho con.',
        solution: [
          '• "thuyền đời con chòng chành" → cuộc sống con gặp nhiều khó khăn, trắc trở.',
          '• "lòng mẹ là con thuyền neo đậu" → mẹ là nơi trú ẩn an toàn, vững chãi.',
          '→ So sánh tương đồng: hai chiếc thuyền - một bão tố, một bình yên → mẹ là bến đỗ của con.',
        ],
        tip: 'TH: Phân tích ĐỐI XỨNG hai vế so sánh: vế 1 = hoàn cảnh, vế 2 = vai trò của mẹ.',
      },
      {
        id: 'NV2-C9',
        kind: 'short',
        label: 'Câu 9 (1,0 điểm)',
        level: 'TH',
        topic: 'Khổ thơ cuối',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Phân tích hai câu thơ cuối: "Mẹ thân yêu là ngọn lửa quê nhà / Sưởi ấm trái tim con trong dòng đời giông gió."',
        answer: 'Ẩn dụ - mẹ là ngọn lửa sưởi ấm, soi đường; thể hiện tình yêu, niềm hạnh phúc của con khi có mẹ bên đời.',
        solution: [
          '1. Nội dung hình ảnh: "ngọn lửa quê nhà" → ẩn dụ cho mẹ - nguồn ấm áp, gắn với cội nguồn.',
          '2. "sưởi ấm trái tim con / dòng đời giông gió" → mẹ xua đi giá lạnh, đớn đau của cuộc đời.',
          '3. Cảm xúc: niềm hạnh phúc, biết ơn và sự tựa nương vững chắc; khép lại bài thơ bằng',
          '   giọng điệu ngọt ngào, ấm áp - chốt lại trọn vẹn tình mẫu tử.',
        ],
        tip: 'Câu 1,0 điểm: ĐẶC BIỆT nêu được TÁC DỤNG của hình ảnh (sưởi ấm → xoa dịu, che chở) và CẢM XÚC cuối bài.',
      },
      {
        id: 'NV2-C10',
        kind: 'short',
        label: 'Câu 10 (1,0 điểm)',
        level: 'VD',
        topic: 'Vận dụng - cảm nhận cá nhân',
        passageTitle: 'MẸ CÕNG CON ĐI HẾT MỘT KIẾP NGƯỜI',
        passage: POEM_2,
        stem: 'Hình ảnh nào trong bài thơ để lại ấn tượng sâu sắc nhất với em? Vì sao? (Trả lời khoảng 7-9 dòng)',
        answer: 'Chọn 1 hình ảnh + lí do cảm xúc + liên hệ bản thân (VD mẫu: "đôi vai gầy nhọc nhằn năm tháng").',
        solution: [
          'Gợi ý làm bài (mẫu):',
          '• Hình ảnh: "Và đôi vai gầy nhọc nhằn năm tháng".',
          '• Vì sao: vai gầy là hình ảnh thật, mộc mạc nhưng chứa cả đời hi sinh của mẹ - mẹ đã',
          '  gánh cả "kiếp người" trên vai để con được bay cao (liên hệ "chắp cánh bay cao những ước mơ").',
          '• Cảm nhận cá nhân: em nhớ vai của mẹ mỗi khi về nhà sau những ngày xa; em muốn',
          '  chăm sóc mẹ nhiều hơn để "ngọn lửa quê nhà" luôn ấm.',
          '• (7-9 dòng, viết trọn vẹn 1 đoạn, không gạch đầu dòng trong bài thi thật).',
        ],
        tip: 'VD 1,0 điểm: Câu trả lời phải ĐÚNG HÌNH ẢNH (trích trong bài) + LÍ DO + CẢM NHẬN RIÊNG. Không được chép lại phân tích ở trên.',
      },
    ],
  },
  {
    subject: 'ngu-van',
    title: 'PHẦN VIẾT (4,0 ĐIỂM) - 2 ĐỀ',
    subtitle: 'Thuyết phục người khác từ bỏ một thói quen hay một quan niệm · 4,0 điểm',
    info: [
      'Ma trận: Biết 1,0đ + Hiểu 1,0đ + Vận dụng 2,0đ = 4,0đ',
      'Đây là câu tự luận tích hợp cả 3 mức độ (kí hiệu 1*) - chấm theo Hướng dẫn chấm',
    ],
    questions: [
      {
        id: 'NV-DOC1',
        kind: 'essay',
        label: 'Đề 1 - Viết (4,0 điểm)',
        level: 'VD',
        topic: 'Nghị luận xã hội - thuyết phục',
        stem: 'Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm chưa phù hợp với tuổi trẻ hôm nay.',
        answer: 'Bài văn 3 phần, lập luận chặt chẽ, giọng điệu thuyết phục (mẫu: từ bỏ thói quen nghiện mạng xã hội / trễ giờ).',
        solution: [
          'CẤU TRÚC BÀI VIẾT (theo ma trận - 3 mức độ):',
          '1. MỞ BÀI (Biết, 1,0đ): nêu vấn đề + khẳng định quan điểm cần từ bỏ (VD: "nghiện mạng xã hội").',
          '2. THÂN BÀI (Hiểu, 1,0đ):',
          '   Luận điểm 1 - Trình bày biểu hiện của thói quen đó trong giới trẻ hôm nay.',
          '   Luận điểm 2 - Phân tích LÍ DO cần từ bỏ (hại sức khỏe, học tập, quan hệ, tương lai).',
          '   Luận điểm 3 - Đề xuất CÁCH từ bỏ (thực tiễn, khả thi: đặt giờ giấc, thay bằng sở thích...).',
          '   + Bằng chứng thực tiễn gần gũi + lí lẽ sắc bén; liên kết câu, đoạn chặt chẽ.',
          '3. KẾT BÀI (Vận dụng, 2,0đ): kêu gọi hành động + bày tỏ niềm tin vào tuổi trẻ.',
          '   + Giọng điệu: cảm thông, tôn trọng (tránh hô hào, áp đặt); dự đoán và hóa giải',
          '     tâm lí e ngại của người nghe; thêm chi tiết biểu cảm/miêu tả tăng sức truyền cảm.',
        ],
        tip: 'Điểm 10: ĐÚNG 3 phần + có luận điểm rõ + lí lẽ có bằng chứng + giọng điệu biết cảm thông. Viết 400-450 chữ, chính tả chuẩn.',
      },
      {
        id: 'NV-DOC2',
        kind: 'essay',
        label: 'Đề 2 - Viết (4,0 điểm)',
        level: 'VD',
        topic: 'Nghị luận xã hội - thuyết phục',
        stem: 'Mở bài mẫu cho đề: "Thuyết phục bạn bè từ bỏ thói quen thức khuya trượt mạng xã hội".',
        answer: 'Mở bài nêu vấn đề + quan điểm + giới thiệu các luận điểm (gọn trong 3-4 câu).',
        solution: [
          'MỞ BÀI MẪU:',
          '“Trong khi nhiều bạn trẻ xem việc thức khuya “cày” mạng xã hội là điều bình thường thì',
          'hệ quả của nó - mắt thâm, học sút, dậy muộn - lại đang âm thầm lấy đi tuổi trẻ của chúng ta.',
          'Em thiết nghĩ, đã đến lúc mỗi chúng ta cần dũng cảm từ bỏ thói quen này. Với những lí',
          'dưới đây, em mong rằng các bạn sẽ cùng em thay đổi.”',
          '',
          'CÁCH HOÀN THIỆN BÀI (mẹo đạt 10 điểm):',
          '• Luận điểm 1: thói quen đó biểu hiện như thế nào (ví dụ: thức đến 2h sáng).',
          '• Luận điểm 2: vì sao phải từ bỏ (3 lí do có bằng chứng: sức khỏe - học tập - giao tiếp).',
          '• Luận điểm 3: từ bỏ bằng cách nào (kế hoạch 7 ngày, thay bằng đọc sách, thể thao...).',
          '• Luận điểm 4: lời lẽ chân thành, hiểu tâm lí bạn ("em biết rất khó chịu khi bị nhắc...").',
        ],
        tip: 'Mở bài là 1 điểm "dễ lấy": nêu ĐÚNG vấn đề + ĐÚNG quan điểm trong 3-4 câu, không lan man.',
      },
    ],
  },
];

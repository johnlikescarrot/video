// NGỮ VĂN 10 – dựa trên MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027
// Nguồn tham khảo: vietjack.com, loigiaihay.com (đề thi HK1 Văn 10 2026-2027)
import type { Subject } from './types';

export const VAN: Subject = {
  id: 'van',
  name: 'Ngữ Văn 10',
  short: ' Ngữ Văn',
  color: '#ff4b4b',
  meta: { time: '90 phút', form: 'Tự luận 100%' },
  intro:
    'Đọc hiểu thơ trữ tình hiện đại (60%) + Nghị luận thuyết phục (40%). ' +
    'Video ôn toàn bộ câu hỏi theo ma trận, kèm đáp án và hướng dẫn làm bài chi tiết.',
  matrix: {
    title: 'MA TRẬN ĐỀ KIỂM TRA CUỐI HKI – NGỮ VĂN 10',
    rows: [
      { topic: 'Đọc hiểu: Thơ trữ tình hiện đại', know: '6 câu (3,0đ)', understand: '3 câu (2,0đ)', apply: '1 câu (1,0đ)', pct: '60%' },
      { topic: 'Viết: Thuyết phục từ bỏ thói quen/quan niệm', know: '1* (1,0đ)', understand: '1* (1,0đ)', apply: '1* (2,0đ)', pct: '40%' },
      { topic: 'Tổng tỉ lệ nhận thức', know: '40% (4,0đ)', understand: '30% (3,0đ)', apply: '30% (3,0đ)', pct: '100%' },
    ],
    desc: [
      'Thời gian: 90 phút – Hình thức: tự luận 100%. Kí hiệu * ở phần Viết: câu tự luận tích hợp cả 3 mức ' +
      '(Biết 1,0đ – Hiểu 1,0đ – Vận dụng 2,0đ), chấm theo hướng dẫn để chuẩn hóa 40% – 30% – 30%.',
    ],
  },
  sections: [
    {
      title: 'PHẦN I. ĐỌC HIỂU – THƠ TRỮ TÌNH HIỆN ĐẠI',
      note: 'Mẹ và quả (Nguyễn Khoa Điềm) · Dặn con (Trần Nhuận Minh) · Tự tình II (Hồ Xuân Hương)',
      items: [
        {
          t: 'pass',
          title: 'MẸ VÀ QUẢ – Nguyễn Khoa Điềm',
          lines: [
            'Những mùa quả mẹ tôi hái được',
            'Mẹ vẫn trông vào tay mẹ vun trồng',
            'Những mùa quả lặn rồi lại mọc',
            'Như mặt trời, khi như mặt trăng',
            'Lũ chúng tôi từ tay mẹ lớn lên',
            'Còn những bí và bầu thì lớn xuống',
            'Chúng mang dáng giọt mồ hôi mặn',
            'Rỏ xuống lòng thầm lặng mẹ tôi.',
            'Và chúng tôi, một thứ quả trên đời',
            'Bảy mươi tuổi mẹ đợi chờ được hái',
            'Tôi hoảng sợ, ngày bàn tay mẹ mỏi',
            'Mình vẫn còn một thứ quả non xanh.',
            '(Thơ Việt Nam 1945 – 1985, NXB Văn học, Hà Nội, 1985)',
          ],
        },
        { t: 'rq', code: 'Câu 1 (1đ)', prompt: 'Nêu chủ đề của bài thơ?', ans: [
          'Chủ đề: sự nhận thức của người con về công ơn, tình yêu của mẹ – người đã cả đời vun trồng, hy sinh vì con.',
          'Qua đó bày tỏ nỗi lo lắng, day dứt của người con khi chưa trưởng thành, chưa đền đáp được mẹ.',
        ] },
        { t: 'rq', code: 'Câu 2 (1đ)', prompt: 'Tìm phép điệp trong khổ thơ đầu và phép đối trong khổ thơ thứ hai.', ans: [
          'Điệp ngữ: “Những mùa quả” (dòng 1 và dòng 3) – nhấn mạnh sự lặp đi lặp lại của mùa quả, của hi sinh mẹ.',
          'Đối: “Như mặt trời, khi như mặt trăng” (dòng 3–4): sáng–tối, tròn–khuyết → mẹ luôn thay đổi, luôn túc trực.',
          'Đối: “từ tay mẹ lớn lên” với “bí và bầu thì lớn xuống” (dòng 5–6): con khôn lớn thì mẹ già đi, quả “lớn xuống” là dáng mẹ còng xuống.',
          'Đối: “giọt mồ hôi mặn” với “lòng thầm lặng” (dòng 7–8): hình thức và tình cảm hòa vào nhau.',
        ] },
        { t: 'rq', code: 'Câu 3 (1đ)', prompt: 'Chữ “quả” ở dòng nào mang ý nghĩa tả thực? Dòng nào mang ý nghĩa biểu tượng?', ans: [
          'Tả thực: dòng 1 “Những mùa quả mẹ tôi hái được” và dòng 3 “Những mùa quả lặn rồi lại mọc” (quả thực của cây trái).',
          'Biểu tượng: dòng 9 “Và chúng tôi, một thứ quả trên đời” và dòng 12 “Mình vẫn còn một thứ quả non xanh” – người con là “quả” mẹ vun trồng.',
          'Ý nghĩa ẩn dụ chung: “quả” = kết quả lao động, là hiện thân của mồ hôi, hi sinh của mẹ.',
        ] },
        { t: 'rq', code: 'Câu 4 (1đ)', prompt: 'Giải nghĩa cụm từ “quả non xanh” trong hai dòng cuối bài thơ.', ans: [
          'Nghĩa đen: quả chưa chín, còn xanh.',
          'Nghĩa bóng: người con chưa trưởng thành, chưa làm được điều gì xứng đáng với mong đợi của mẹ.',
          'Trong ngữ cảnh: nỗi “hoảng sợ” khi bàn tay mẹ mỏi mà mình vẫn chưa nên người – thể hiện sự day dứt, tự trách.',
        ] },
        {
          t: 'es', code: 'Câu 5 (2đ)', level: 'VẬN DỤNG',
          prompt: 'Từ bài thơ, hãy viết đoạn văn khoảng 15–20 dòng trình bày suy nghĩ của anh/chị về tình mẫu tử.',
          outline: [
            { h: '1. Mở bài (giới thiệu vấn đề)', pts: [
              'Giới thiệu bài thơ “Mẹ và quả” – Nguyễn Khoa Điềm; nêu vấn đề: tình mẫu tử thiêng liêng, đời thường mà cao cả.',
            ] },
            { h: '2. Thân bài', pts: [
              'Phân tích hình ảnh người mẹ: “vun trồng”, “mồ hôi mặn”, “lòng thầm lặng” – mẹ hi sinh thầm lặng, cả đời vì con.',
              'Giải nghĩa “quả non xanh”: con chưa trưởng thành, chưa đền đáp công ơn – nỗi day dứt của người con.',
              'Liên hệ: tình mẫu tử trong đời sống hôm nay (bố mẹ lam lũ nuôi con ăn học, những cử chỉ hy sinh đời thường).',
              'Bài học: biết yêu thương, trân trọng và báo hiếu ngay từ những việc nhỏ; đừng để đến lúc “bàn tay mẹ mỏi”.',
            ] },
            { h: '3. Kết bài', pts: [
              'Khẳng định lại giá trị của tình mẫu tử; nêu cảm xúc, quyết tâm của bản thân.',
            ] },
          ],
        },
        {
          t: 'pass',
          title: 'DẶN CON – Trần Nhuận Minh',
          lines: [
            'Chẳng ai muốn làm hành khất,',
            'Tội trời đày ở nhân gian.',
            'Con không được cười giễu họ,',
            'Dù họ hôi hám úa tàn.',
            'Nhà mình sát đường, họ đến,',
            'Có cho thì có là bao.',
            'Con không bao giờ được hỏi,',
            'Quê hương họ ở nơi nào.',
            'Mình tạm gọi là no ấm,',
            'Ai biết cơ trời vần xoay,',
            'Lòng tốt gửi vào thiên hạ,',
            'Biết đâu nuôi bố sau này.',
            '(Nhà thơ và hoa cỏ, NXB Văn học, 1993)',
          ],
        },
        { t: 'rq', code: 'Câu 1 (1đ)', prompt: 'Chỉ ra phương thức biểu đạt chính được sử dụng trong đoạn trích.', ans: [
          'Phương thức biểu đạt chính: Biểu cảm.',
          'Kết hợp: miêu tả (“hôi hám úa tàn”, “nhà mình sát đường”) và tự sự (tình huống “họ đến” nhà) để làm đậm cảm xúc.',
        ] },
        { t: 'rq', code: 'Câu 2 (1đ)', prompt: 'Nêu nội dung chính của đoạn trích.', ans: [
          'Lời dặn của người cha với con: phải biết giúp đỡ, tôn trọng những người hành khất, khó khăn.',
          'Nhân văn: thương yêu – giúp đỡ – tôn trọng con người; khi mình no ấm thì phải nhớ “cơ trời vần xoay”, có lòng tốt với thiên hạ.',
        ] },
        { t: 'rq', code: 'Câu 3 (1đ)', prompt: 'Tìm từ đồng nghĩa với “hành khất”. Vì sao tác giả dùng “hành khất” thay vì các từ đó?', ans: [
          'Từ đồng nghĩa: ăn xin, ăn mày, kẻ ăn mày, người vô gia cư.',
          '“Hành khất” là từ Hán Việt, sắc thái trang trọng, nhân văn hơn → phù hợp với lời dặn con: tôn trọng, giữ thể diện cho họ.',
          'Dùng “ăn xin/ăn mày” sẽ hàm ý miệt thị, trái với thái độ nhân ái mà người cha muốn dạy con.',
        ] },
        {
          t: 'es', code: 'Câu 4 (2đ)', level: 'VẬN DỤNG',
          prompt: 'Từ đoạn trích, viết đoạn văn khoảng 200 chữ trình bày suy nghĩ về vấn đề cho và nhận ở đời.',
          outline: [
            { h: '1. Mở bài', pts: ['Giới thiệu đoạn trích “Dặn con” và nêu vấn đề: cho – nhận trong cuộc sống.'] },
            { h: '2. Thân bài', pts: [
              'Giải thích: “cho” là trao đi vật chất, tình cảm, sự giúp đỡ; “nhận” là điều ta nhận lại – trực tiếp hoặc từ lòng đời.',
              'Vì sao phải cho đi: “Lòng tốt gửi vào thiên hạ, biết đâu nuôi bố sau này” – cho đi là đầu tư cho nhân cách và tương lai.',
              'Bằng chứng: những hoàn cảnh “hành khất”, giúp đỡ người khó khăn trong cộng đồng; truyền thống “tương thân tương ái”.',
              'Phân tích mặt trái: cho vì vụ lợi, cho để khoe khoang; kêu gọi sự chân thành, đúng lúc, đúng cách.',
            ] },
            { h: '3. Kết bài', pts: ['Khẳng định: cho đi bằng lòng nhân ái sẽ nhận lại niềm tin và sự ấm áp; nêu quan điểm cá nhân.'] },
          ],
        },
        {
          t: 'pass',
          title: 'TỰ TÌNH II – Hồ Xuân Hương (trích)',
          lines: [
            'Đêm khuya văng vẳng trống canh dồn,',
            'Trơ cái hồng nhan với nước non.',
            'Chén rượu hương đưa say lại tỉnh,',
            'Vầng trăng bóng xế khuyết chưa tròn.',
            '(Thơ Hồ Xuân Hương, NXB Văn học, Hà Nội, 1987)',
          ],
        },
        { t: 'mc', code: 'Câu 1/10', topic: 'Thể thơ', stem: 'Bài thơ “Tự tình II” được viết theo thể thơ nào?', opts: ['Thất ngôn bát cú', 'Ngũ ngôn bát cú', 'Thơ tự do', 'Thơ sáu chữ'], ans: 0, exp: [
          'Bài thơ lục bát, mỗi câu 7 chữ (thất ngôn) theo thể bát cú Đường luật → chọn A.',
        ] },
        { t: 'mc', code: 'Câu 2/10', topic: 'Phương thức', stem: 'Phương thức biểu đạt chính của bài thơ là:', opts: ['Miêu tả', 'Tự sự', 'Biểu cảm', 'Nghị luận'], ans: 2, exp: [
          'Thơ trữ tình → bộc lộ cảm xúc, tâm trạng → Biểu cảm (C).',
        ] },
        { t: 'mc', code: 'Câu 3/10', topic: 'Nội dung', stem: 'Bài thơ thể hiện điều gì?', opts: [
          'Lời tâm sự của người phụ nữ, giãi bày nỗi cô đơn, buồn tủi, phẫn uất trước con đường tình duyên trắc trở',
          'Lời kêu than ai oán, xót thương của người phụ nữ về con đường tình duyên đầy trắc trở',
          'Lời kêu gọi của người phụ nữ chủ động trong chuyện tình cảm phong kiến xưa nhưng nhận lại sự chỉ trích',
          'Lời tâm sự của tác giả gửi đến những người phụ nữ thời phong kiến xưa'], ans: 0, exp: [
          '“Trơ cái hồng nhan với nước non”, “say lại tỉnh”, “trăng khuyết chưa tròn” → tự giãi bày tâm sự cô đơn, phẫn uất → A.',
        ] },
        { t: 'mc', code: 'Câu 4/10', topic: 'Tâm trạng', stem: 'Tâm trạng chủ đạo của nhân vật trữ tình trong đoạn trích là:', opts: ['Lo âu, phiền muộn', 'Cô đơn, buồn tủi', 'Vui mừng, phấn khởi', 'An nhiên, yêu đời'], ans: 1, exp: [
          'Khổ thơ: đêm khuya, trống canh dồn, hồng nhan “trơ”, trăng khuyết → cô đơn, buồn tủi (B).',
        ] },
        { t: 'mc', code: 'Câu 5/10', topic: 'Cảm xúc', stem: 'Cảm xúc thể hiện qua bài thơ được nhận xét như thế nào?', opts: [
          'Vừa đau buồn, vừa phẫn uất trước duyên phận, gắng gượng vươn lên nhưng vẫn rơi vào bi kịch',
          'Người phụ nữ luôn khao khát hạnh phúc, muốn cưỡng lại sự nghiệt ngã do con người tạo ra',
          'Sự cam chịu cuộc sống, kiếp lẻ mọn của tác giả',
          'Khát vọng sống, khát vọng hạnh phúc của Hồ Xuân Hương'], ans: 0, exp: [
          'Từ “say lại tỉnh”, “trơ”, “khuyết chưa tròn” → bi kịch tình duyên: đau buồn + phẫn uất + gắng gượng → A.',
        ] },
      ],
    },
    {
      title: 'PHẦN II. ĐỌC HIỂU – VĂN BẢN TỰ SỰ',
      note: 'Đoạn trích thư của con gửi cha – “Cha thân yêu nhất của con” (UBPU)',
      items: [
        {
          t: 'pass',
          title: 'CHA THÂN YÊU NHẤT CỦA CON (trích)',
          lines: [
            '“Suốt bao nhiêu năm, cha đã làm người đưa thư trong cái thị trấn này.',
            'Cha đã đạp xe dọc theo những đại lộ hay những phố nhỏ chật hẹp, gõ cửa',
            'và đem đến tin tức của một họ hàng, đem những lời chào nồng nhiệt từ một',
            'nơi xa xôi nào đó [...]. Chiếc phong bì nào cũng đều chứa đựng những tin tức',
            'được mong chờ từ lâu. Con muốn cha biết được rằng con vô cùng kính yêu cha',
            'cũng như khâm phục biết bao nhiêu cái công việc cha đã làm cho hàng vạn con người.',
            'Khi con nghĩ về hàng ngàn cây số cha đã đạp xe qua, đem theo một túi nặng',
            'đầy thư, ngày này qua ngày khác, năm này qua năm khác, dù trời nắng hay mưa,',
            'lòng con tràn ngập niềm tự hào khi tưởng tượng ra niềm vui mà cha đem lại',
            'cho những ai đợi chờ tin tức từ những người yêu dấu. Cha đã gắn kết những',
            'trái tim lại với nhau như một nhịp cầu vồng.”',
            '(Trích Cha thân yêu nhất của con, theo Những bức thư đoạt giải UPU)',
          ],
        },
        { t: 'rq', code: 'Câu 1 (1đ)', prompt: 'Xác định phương thức biểu đạt chính và phương thức biểu đạt kết hợp trong văn bản.', ans: [
          'Phương thức biểu đạt chính: Tự sự (kể lại công việc đưa thư của cha qua năm tháng).',
          'Kết hợp: Biểu cảm (“vô cùng kính yêu”, “khâm phục”, “niềm tự hào”) và miêu tả (hình ảnh đạp xe, túi nặng đầy thư).',
        ] },
        { t: 'rq', code: 'Câu 2 (1đ)', prompt: 'Phần được đánh dấu ngoặc vuông [...] trong đoạn văn có ý nghĩa gì?', ans: [
          'Đoạn bị lược bỏ dùng để bỏ qua các chi tiết phụ, giúp đoạn trích cô đọng, tập trung vào ý chính.',
          'Trong thư, […] là cách người viết bỏ qua phần liệt kê chi tiết, giữ nhịp điệu xúc tích, nhường chỗ cho cảm xúc.',
        ] },
        { t: 'rq', code: 'Câu 3 (1đ)', prompt: 'Người con đã bộc lộ tình cảm, thái độ như thế nào đối với người cha và công việc đưa thư của ông?', ans: [
          'Kính yêu cha: “vô cùng kính yêu cha”.',
          'Khâm phục công việc: “khâm phục biết bao nhiêu cái công việc cha đã làm cho hàng vạn con người”.',
          'Tự hào: “lòng con tràn ngập niềm tự hào” khi nghĩ về hàng ngàn cây số cha đã đi.',
          'Tấm lòng biết ơn: trân trọng từng lá thư, từng niềm vui cha mang lại.',
        ] },
        {
          t: 'es', code: 'Câu 4 (2đ)', level: 'VẬN DỤNG',
          prompt: 'Từ văn bản trên, hãy trình bày suy nghĩ của mình về tinh thần trách nhiệm trong cuộc sống hôm nay.',
          outline: [
            { h: '1. Mở bài', pts: [
              'Dẫn từ hình ảnh người đưa thư suốt bao nhiêu năm → nêu vấn đề: tinh thần trách nhiệm trong cuộc sống hôm nay.',
            ] },
            { h: '2. Thân bài', pts: [
              'Giải thích: trách nhiệm là ý thức làm tròn bổn phận, gắn bó với công việc, không ngại khó khăn.',
              'Phân tích qua văn bản: cha đạp xe “ngày này qua ngày khác, năm này qua năm khác, dù trời nắng hay mưa” – tận tâm, bền bỉ.',
              'Vì sao cần: trách nhiệm tạo nên niềm tin (hàng vạn người đợi thư), gắn kết cộng đồng (“nhịp cầu vồng”).',
              'Bằng chứng thực tế: thầy cô miệt mài dạy học, y bác sĩ trực đêm, người lao động nghiêm túc với nghề…',
              'Liên hệ bản thân: ý thức với việc học, việc nhà, lời hứa; không đổ lỗi, không làm nửa vời.',
            ] },
            { h: '3. Kết bài', pts: [
              'Khẳng định giá trị của tinh thần trách nhiệm; mỗi người sống có trách nhiệm thì xã hội tốt đẹp hơn.',
            ] },
          ],
        },
      ],
    },
    {
      title: 'PHẦN III. NGHỊ LUẬN XÃ HỘI – THUYẾT PHỤC',
      note: 'Theo ma trận: thuyết phục người khác từ bỏ một thói quen hay một quan niệm (4,0 điểm – 40%)',
      items: [
        {
          t: 'es', code: 'Câu Nghị luận (4đ)', level: 'TÍCH HỢP 3 MỨC',
          prompt: 'Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm (kiểu bài: thuyết phục – 4,0 điểm; tích hợp Biết 1,0 – Hiểu 1,0 – Vận dụng 2,0).',
          outline: [
            { h: 'Yêu cầu cần đạt theo ma trận', pts: [
              'Biết: xác định đúng vấn đề liên quan tuổi trẻ (thói quen/quan niệm cần từ bỏ), mục đích & đối tượng thuyết phục; cấu trúc 3 phần.',
              'Hiểu: lập hệ thống luận điểm mạch lạc (trình bày biểu hiện → lí do cần từ bỏ → cách từ bỏ); lí lẽ + bằng chứng sát thực tiễn.',
              'Vận dụng: giọng điệu cảm thông, tôn trọng; khích lệ, hóa giải tâm lí e ngại; dùng biểu cảm/miêu tả/tu từ; góc nhìn độc lập.',
            ] },
            { h: 'Dàn ý chung (mở bài)', pts: [
              'Giới thiệu vấn đề: nêu thẳng thói quen/quan niệm cần từ bỏ (vd: “cú đêm”, dậy muộn, nghiện điện thoại, quan niệm “đỗ bằng mọi giá”).',
              'Nêu mục đích: thuyết phục để người nghe thay đổi tích cực, không hô hào, không áp đặt.',
            ] },
            { h: 'Dàn ý chung (thân bài)', pts: [
              'Luận điểm 1 – Biểu hiện: thói quen/quan niệm đó xuất hiện như thế nào trong đời sống giới trẻ (dẫn chứng đời thường).',
              'Luận điểm 2 – Vì sao phải từ bỏ: hậu quả (sức khỏe, học tập, mối quan hệ, tương lai) + lí do tích cực khi thay đổi.',
              'Luận điểm 3 – Cách từ bỏ: giải pháp cụ thể, khả thi (lịch trình, môi trường, bạn tốt, thay thế bằng thói quen tốt…).',
              'Kết hợp lí lẽ sắc bén + bằng chứng thực tiễn, gần gũi; dự đoán tâm lí e ngại của người nghe và hóa giải nhẹ nhàng.',
            ] },
            { h: 'Dàn ý chung (kết bài)', pts: [
              'Khẳng định lại lợi ích của việc thay đổi; lời mời gọi thiện chí, chân thành, khích lệ.',
              'Chú ý: không quên cấu trúc 3 phần; dùng từ chuẩn chính tả; liên kết câu – đoạn chặt chẽ.',
            ] },
          ],
        },
        {
          t: 'es', code: 'Ví dụ mẫu A', level: 'THUYẾT PHỤC',
          prompt: 'Thuyết phục bạn bè từ bỏ thói quen “cú đêm” (ngủ muộn, dùng điện thoại thâu đêm).',
          outline: [
            { h: 'Mở bài', pts: [
              '“Cú đêm” đang trở thành thói quen phổ biến của nhiều bạn trẻ; em muốn cùng bạn nhìn lại để bỏ thói quen này.',
            ] },
            { h: 'Thân bài – 1. Biểu hiện', pts: [
              'Đêm nào cũng lướt điện thoại 1–2 giờ sáng, sáng dậy muộn, uể oải, học tập giảm sút.',
            ] },
            { h: 'Thân bài – 2. Lý do cần từ bỏ', pts: [
              'Thiếu ngủ → trí nhớ, phản xạ, chiều cao (vì tiết hormone lúc ngủ sâu) bị ảnh hưởng; mắt mỏi, da xấu.',
              'Thói quen tạo vòng lặp: dậy muộn → vội vàng → stress → lại thức khuya bù.',
              'Bằng chứng: các nghiên cứu khuyến nghị tuổi 15–17 cần 8–10 giờ ngủ/đêm.',
            ] },
            { h: 'Thân bài – 3. Cách từ bỏ', pts: [
              'Đặt giờ tắt màn hình 22:30, sạc điện thoại ngoài phòng ngủ; ngủ – dậy cố định 22:30 – 6:00.',
              'Thay bằng 10 phút đọc sách; rủ bạn bè cùng thực hiện để tạo động lực, nhắc nhau.',
              '“Nếu bạn từng thấy mệt vì ngủ muộn, thì chỉ cần 1 tuần đổi giờ ngủ, bạn sẽ thấy khác biệt” – hóa giải tâm lí “không bỏ được”.',
            ] },
            { h: 'Kết bài', pts: [
              'Thói quen tốt bắt đầu từ hôm nay; chúc bạn sớm thành “cú sớm” khỏe mạnh, tỉnh táo!',
            ] },
          ],
        },
        {
          t: 'es', code: 'Ví dụ mẫu B', level: 'THUYẾT PHỤC',
          prompt: 'Thuyết phục người khác từ bỏ quan niệm “Học để thi, thi xong là quên – bằng cấp quyết định tất cả”.',
          outline: [
            { h: 'Mở bài', pts: [
              'Nhiều bạn tin “chỉ cần bằng cấp”; nhưng quan niệm này đang khiến chúng ta bỏ lỡ điều quan trọng nhất của việc học.',
            ] },
            { h: 'Thân bài – 1. Biểu hiện quan niệm', pts: [
              'Học đối phó, học thuộc để thi, thi xong vứt sách; coi điểm số là mục đích cuối cùng.',
            ] },
            { h: 'Thân bài – 2. Vì sao cần từ bỏ', pts: [
              'Bằng cấp là điều kiện cần, không phải điều kiện đủ: nhà tuyển dụng cần năng lực thật, phẩm chất, sáng tạo.',
              '“Học để quên” khiến kiến thức rỗng, mất khả năng thích nghi khi nghề nghiệp thay đổi.',
              'Bằng chứng: nhiều thủ khoa, kỹ sư giỏi xuất phát từ nền tảng học tập chủ đích, không chỉ điểm số.',
            ] },
            { h: 'Thân bài – 3. Cách thay đổi', pts: [
              'Đặt mục tiêu “hiểu – vận dụng – sáng tạo”: sau mỗi bài, tự giải thích lại bằng lời mình.',
              'Kết hợp lý luận với thực hành: làm dự án, câu lạc bộ, rèn kỹ năng nghề tay phải.',
              'Xem lại mục tiêu dài hạn: nghề yêu thích cần năng lực gì → học đúng hướng.',
            ] },
            { h: 'Kết bài', pts: [
              'Bằng cấp mở cửa, năng lực giữ chỗ. Hãy học vì hiểu – vì mình, không chỉ vì tấm bằng!',
            ] },
          ],
        },
      ],
    },
  ],
  tips: [
    'Đọc hiểu: làm theo công thức 4 bước – Xác định phương thức → Trích dẫn → Phân tích (từ ngữ, hình ảnh, tu từ) → Cảm nhận, liên hệ.',
    'Bài thơ: luôn nhớ 3 tầng – thể thơ/bố cục (Biết), nghệ thuật & tình cảm (Hiểu), thông điệp/liên hệ (Vận dụng) – đúng chuẩn ma trận 40% – 30% – 30%.',
    'Nghị luận thuyết phục: CẤU TRÚC 3 PHẦN bắt buộc; luận điểm theo mẫu “Biểu hiện → Lý do → Cách thực hiện”.',
    'Giọng điệu quyết định điểm: cảm thông, tôn trọng, đưa giải pháp – tuyệt đối không hù dọa, không áp đặt.',
    'Dẫn chứng đời thường “gần gũi với đời sống tuổi trẻ” được cộng điểm vận dụng – hãy lấy ví dụ quanh mình.',
    'Trình bày: đoạn rõ đầu – cuối, không viết tắt, đúng chính tả; dành 5 phút cuối bài kiểm tra rà lại lỗi chính tả.',
  ],
};

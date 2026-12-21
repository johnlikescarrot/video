import { Item } from './model';

// Ngữ văn 10 cuối HKI: Đọc hiểu thơ trữ tình hiện đại (6 điểm) + Viết thuyết phục
// người khác từ bỏ một thói quen hay quan niệm (4 điểm). Đoạn thơ luyện tập dưới
// đây là thơ tự soạn phục vụ ôn tập, không trích nguyên văn tác phẩm có bản quyền.

const POEM = [
  'Mưa giăng trên mái lá chiều quê,',
  'Hạt nhớ rơi theo tiếng võng đưa.',
  'Bà ngồi hong nắng vào trang vở,',
  'Cha đội mưa về ướt cả vai.',
];

export const VAN_ITEMS: Item[] = [
  {
    id: 'V1', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Biết',
    title: 'Nhận biết thể thơ, bố cục và giọng điệu của đoạn thơ',
    prompt: [
      ...POEM,
      'Câu hỏi: Đoạn thơ trên thuộc thể thơ nào? Bố cục có mấy phần? Giọng điệu chủ đạo là gì?',
    ],
    options: ['A. Lục bát, hai phần, giọng hài hước', 'B. Thơ tự do, một phần, giọng trữ tình hoài niệm', 'C. Thất ngôn tứ tuyệt, hai phần, giọng hào hùng', 'D. Song thất lục bát, ba phần, giọng bi thương'],
    steps: [
      'Căn cứ thể thơ: các dòng không đều 6 hay 8 chữ, ngắt nhịp tự do - đó là thơ tự do.',
      'Căn cứ bố cục: từ đầu đến hết là một mạch cảm xúc liền, không chia khổ rõ rệt.',
      'Căn cứ giọng điệu: từ láy và hình ảnh mưa, võng, bà, cha gợi nỗi nhớ quê da diết.',
      'Vậy giọng điệu là trữ tình, hoài niệm, sâu lắng - phương án B.',
    ],
    answer: 'B. Thơ tự do, một phần, giọng trữ tình hoài niệm',
    duration: 85,
    tip: 'Trả lời câu nhận biết phải nêu căn cứ (số chữ, cách ngắt nhịp), đừng chỉ ghi tên thể thơ.',
  },
  {
    id: 'V2', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Biết',
    title: 'Nhận biết hình ảnh tiêu biểu và từ ngữ đặc sắc',
    prompt: [
      ...POEM,
      'Câu hỏi: Chỉ ra ba hình ảnh tiêu biểu nhất và nêu giá trị biểu cảm của chúng.',
    ],
    steps: [
      'Hình ảnh 1: "mưa giăng trên mái lá" - khung cảnh quê nghèo, đẫm nước, gợi không gian yên bình.',
      'Hình ảnh 2: "tiếng võng đưa" - âm thanh gợi tuổi thơ và bàn tay người thân.',
      'Hình ảnh 3: "cha đội mưa về" - hình ảnh người lao động tần tảo, giàu đức hi sinh.',
      'Từ ngữ "giăng, hong, đội" đều là động từ giàu hình ảnh, làm cảnh vật sống động.',
    ],
    answer: 'Mưa trên mái lá, tiếng võng đưa, cha đội mưa về',
    duration: 85,
  },
  {
    id: 'V3', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Hiểu',
    title: 'Phân tích biện pháp tu từ: ẩn dụ và nhân hoá',
    prompt: [
      ...POEM,
      'Câu hỏi: Phân tích tác dụng của phép nhân hoá trong "hạt nhớ rơi" và ẩn dụ trong "hong nắng vào trang vở".',
    ],
    steps: [
      '"Hạt nhớ rơi": nỗi nhớ được nhìn như hạt mưa hữu hình - nhân hoá biến cảm xúc trừu tượng thành hình ảnh cụ thể.',
      'Tác dụng: nỗi nhớ trở nên thấy được, nghe được, làm cảnh mưa mang hồn người.',
      '"Hong nắng vào trang vở": nắng được đối xử như vật có thể phơi, cất giữ - ẩn dụ giúp vẻ đẹp quê thành tri thức và kí ức.',
      'Cả hai phép tu từ khiến thiên nhiên và tình người hòa quyện, giàu chất thơ.',
    ],
    answer: 'Nhân hoá "hạt nhớ rơi" và ẩn dụ "hong nắng" làm cảnh thành cảm xúc hữu hình',
    duration: 95,
    tip: 'Công thức trả lời: chỉ ra phép tu từ - trích dẫn - nêu tác dụng trong cảm xúc chủ thể.',
  },
  {
    id: 'V4', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Hiểu',
    title: 'Xác định nhân vật trữ tình và dòng cảm xúc',
    prompt: [
      ...POEM,
      'Câu hỏi: Nhân vật trữ tình là ai? Cảm xúc của nhân vật thay đổi thế nào qua đoạn thơ?',
    ],
    steps: [
      'Nhân vật trữ tình xưng "tôi/toi" ngầm - người con xa quê đang nhớ về nhà, đứng ở hiện tại nhìn về quá khứ.',
      'Mở đầu: cảm xúc lắng đọng trước cảnh mưa chiều (quan sát, lắng nghe).',
      'Giữa đoạn: cảm xúc chuyển sang hoài niệm bà, cha - biết ơn và xúc động.',
      'Kết đoạn: nỗi nhớ và lòng biết ơn hòa làm một, tạo cảm hứng chủ đạo.',
    ],
    answer: 'Người con xa quê; cảm xúc lắng đọng - hoài niệm - biết ơn',
    duration: 90,
  },
  {
    id: 'V5', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Hiểu',
    title: 'Cảm hứng chủ đạo, chủ đề và thông điệp',
    prompt: [
      ...POEM,
      'Câu hỏi: Nêu cảm hứng chủ đạo, chủ đề của đoạn thơ và thông điệp tác giả gửi gắm.',
    ],
    steps: [
      'Cảm hứng chủ đạo: nỗi nhớ quê hương và lòng biết ơn những người thân lao động thầm lặng.',
      'Chủ đề: vẻ đẹp giản dị của quê nhà và tình người trong đời sống lao động.',
      'Thông điệp 1: biết trân trọng những điều bình thường quanh ta.',
      'Thông điệp 2: biết ơn và sống có trách nhiệm với nguồn cội, gia đình.',
    ],
    answer: 'Cảm hứng: nhớ quê, biết ơn; thông điệp: trân trọng điều bình dị, nhớ nguồn cội',
    duration: 90,
  },
  {
    id: 'V6', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Vận dụng',
    title: 'Vận dụng: bài học cho bản thân và liên hệ thơ đã học',
    prompt: [
      ...POEM,
      'Câu hỏi: Từ đoạn thơ, rút ra bài học cho bản thân. Liên hệ với một bài thơ đã học ở Bài 2 (Vẻ đẹp của thơ ca).',
    ],
    steps: [
      'Bài học: học cách quan sát điều bình thường - một cơn mưa chiều, một bàn tay cha - để nuôi dưỡng tình cảm.',
      'Hành động cụ thể: về quê thăm bà, phụ cha mẹ việc nhà, viết thư hay gọi điện hỏi thăm.',
      'Liên hệ thơ đã học: cùng đề tài quê hương, tình cảm gia đình như nhiều bài trong Bài 2; khác ở chỗ đoạn này dùng hình ảnh mưa và võng đưa.',
      'So sánh giúp thấy: mỗi tác giả chọn một "chất liệu" riêng để nói nỗi nhớ quê chung.',
    ],
    answer: 'Bài học: trân trọng điều bình dị, biết ơn gia đình; liên hệ thơ Bài 2 cùng đề tài quê hương',
    duration: 95,
    tip: 'Câu vận dụng phải có liên hệ thật với bản thân, tránh viết khẩu hiệu chung chung.',
  },
  {
    id: 'V7', subject: 'Van', part: 'Đọc hiểu thơ trữ tình hiện đại', level: 'Hiểu',
    title: 'Phương pháp làm phần đọc hiểu tự luận trong 55 phút',
    prompt: [
      'Phần đọc hiểu chiếm 6 điểm với nhiều câu nhỏ. Làm sao để không sót ý và không lạc đề?',
    ],
    steps: [
      'Đọc kỹ từng câu hỏi, gạch động từ yêu cầu: nhận biết, chỉ ra, phân tích, rút ra bài học.',
      'Đọc lại văn bản, đánh dấu câu thơ/hình ảnh liên quan đến từng câu hỏi.',
      'Trả lời theo cấu trúc: nêu nhận định - trích dẫn bằng chứng - phân tích ý nghĩa.',
      'Câu vận dụng để viết cuối cùng trong phần, khi đã hiểu văn bản và còn cảm xúc.',
    ],
    answer: 'Gạch từ khoá yêu cầu - trích dẫn bằng chứng - trả lời đúng dạng câu hỏi',
    duration: 80,
  },
  {
    id: 'V8', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Biết',
    title: 'Xác định vấn đề, mục đích và đối tượng thuyết phục',
    prompt: [
      'Đề mẫu: Anh/chị hãy viết bài văn thuyết phục một người bạn từ bỏ thói quen dùng điện thoại quá 3 giờ mỗi ngày.',
      'Câu hỏi: Vấn đề nghị luận là gì? Mục đích và đối tượng hướng tới là ai?',
    ],
    steps: [
      'Vấn đề nghị luận: thói quen dùng điện thoại quá nhiều trong đời sống học sinh hiện nay.',
      'Mục đích: thuyết phục người bạn nhận ra tác hại và quyết tâm giảm thời gian dùng điện thoại.',
      'Đối tượng: trực tiếp là người bạn; gián tiếp là các bạn trẻ có cùng thói quen.',
      'Bước đầu tiên khi viết: mở bài phải nêu rõ vấn đề, đối tượng và thái độ thiện chí.',
    ],
    answer: 'Vấn đề: lạm dụng điện thoại; đối tượng: người bạn và giới trẻ; mục đích: thuyết phục từ bỏ',
    duration: 80,
  },
  {
    id: 'V9', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Hiểu',
    title: 'Dàn ý ba phần: biểu hiện - nguyên nhân - hệ quả - giải pháp',
    prompt: [
      'Hãy lập hệ thống luận điểm cho bài văn thuyết phục từ bỏ thói quen dùng điện thoại quá nhiều.',
    ],
    steps: [
      'Mở bài: nêu vấn đề, đồng cảm ("mình cũng từng như vậy"), đặt mục đích thuyết phục.',
      'Thân bài luận điểm 1 - biểu hiện: cầm điện thoại mọi lúc, lướt vô định, thức khuya vì điện thoại.',
      'Thân bài luận điểm 2 - nguyên nhân và hệ quả: giải trí tức thì; hệ quả là mắt mờ, ngủ kém, học sa sút, xa cách người thân.',
      'Thân bài luận điểm 3 - giải pháp: đặt giờ dùng điện thoại, để điện thoại xa bàn học, thay bằng đọc sách, thể thao.',
      'Kết bài: khẳng định lại, khích lệ và lời hẹn cùng thực hiện.',
    ],
    answer: 'Mở bài thiện chí - Thân bài biểu hiện, nguyên nhân, hệ quả, giải pháp - Kết bài khích lệ',
    duration: 95,
  },
  {
    id: 'V10', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Vận dụng',
    title: 'Mở bài mẫu: đồng cảm trước, thuyết phục sau',
    prompt: [
      'Câu hỏi: Viết mở bài cho đề thuyết phục bạn từ bỏ thói quen dùng điện thoại quá nhiều. Chú ý giọng điệu tôn trọng, không áp đặt.',
    ],
    steps: [
      'Đoạn mẫu (đọc để học cấu trúc, không chép nguyên văn vào bài thi):',
      '"Mình hiểu cảm giác cầm điện thoại lúc rảnh rỗi dễ chịu đến thế nào - mình cũng từng dành cả buổi tối để lướt video ngắn."',
      '"Chỉ đến khi kết quả học tập đi xuống và mắt thường xuyên nhức mỏi, mình mới giật mình nhận ra điện thoại đang điều khiển mình."',
      'Mở bài đạt yêu cầu khi: có đồng cảm, có dẫn dắt vào vấn đề, không lên lớp hay trách mắng người nghe.',
    ],
    answer: 'Mở bài: đồng cảm - tự trải nghiệm - dẫn vào vấn đề một cách thiện chí',
    duration: 90,
    tip: 'Mở bài thuyết phục hay nhất là mở bằng sự đồng cảm, không phải bằng lời khiển trách.',
  },
  {
    id: 'V11', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Vận dụng',
    title: 'Thân bài mẫu: lí lẽ sắc bén gắn bằng chứng đời sống',
    prompt: [
      'Câu hỏi: Viết một luận điểm trong thân bài: phân tích hệ quả của việc dùng điện thoại quá nhiều, có bằng chứng cụ thể.',
    ],
    steps: [
      'Đoạn mẫu luận điểm hệ quả: "Ba giờ lướt điện thoại mỗi tối không chỉ là ba giờ mất đi."',
      '"Đó là thời gian đáng lẽ dùng để ôn bài, ngủ đủ giấc và nói chuyện với bố mẹ."',
      '"Nhiều bạn học sinh chia sẻ rằng sau một tháng giảm dùng điện thoại xuống một giờ mỗi ngày, điểm kiểm tra tăng rõ rệt và giấc ngủ sâu hơn."',
      'Công thức một luận điểm đạt điểm: câu chủ đề - lí lẽ - bằng chứng đời sống - câu chốt chuyển ý.',
    ],
    answer: 'Luận điểm = câu chủ đề + lí lẽ + bằng chứng cụ thể + câu chốt',
    duration: 95,
  },
  {
    id: 'V12', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Vận dụng',
    title: 'Kết bài và giải pháp khả thi, không nói chung chung',
    prompt: [
      'Câu hỏi: Nêu giải pháp cụ thể để từ bỏ thói quen và viết kết bài khích lệ, động viên người nghe.',
    ],
    steps: [
      'Giải pháp cụ thể theo thời gian biểu: điện thoại "ở nhà chung" từ 19h đến 21h để học bài.',
      'Đặt mục tiêu giảm dần: tuần 1 tối đa 2 giờ/ngày, tuần 2 tối đa 1,5 giờ/ngày.',
      'Thay thế thói quen: đọc sách 15 phút, đi bộ, chơi thể thao cùng bạn bè.',
      'Kết bài mẫu ý: "Chỉ cần bắt đầu từ tối nay - đặt điện thoại xa bàn học - chúng ta sẽ cùng làm được."',
    ],
    answer: 'Giải pháp theo thời gian biểu cụ thể + kết bài khích lệ, hẹn cùng thực hiện',
    duration: 90,
    tip: 'Giải pháp càng cụ thể (giờ giấc, con số) càng thuyết phục; tránh "hãy chăm chỉ hơn" chung chung.',
  },
  {
    id: 'V13', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Hiểu',
    title: 'Giọng điệu thuyết phục: tôn trọng, cảm thông, hoá giải e ngại',
    prompt: [
      'Câu hỏi: Vì sao bài thuyết phục không nên dùng giọng áp đặt, hô hào? Người viết cần hoá giải tâm lí e ngại của người nghe thế nào?',
    ],
    steps: [
      'Người nghe có thói quen xấu thường ngại thay đổi vì sợ buồn tẻ, sợ bị bỏ lại phía sau.',
      'Giọng áp đặt ("phải bỏ ngay!") dễ gây phản kháng; giọng đồng cảm dễ được lắng nghe.',
      'Hoá giải e ngại: thừa nhận khó khăn, gợi ý thay thế thú vị, nhấn mạnh lợi ích có thể thấy được.',
      'Thêm yếu tố biểu cảm, tự sự ngắn làm bài sinh động, tăng sức thuyết phục.',
    ],
    answer: 'Đồng cảm + khích lệ + giải pháp thay thế thú vị thay cho áp đặt, hô hào',
    duration: 85,
  },
  {
    id: 'V14', subject: 'Van', part: 'Viết thuyết phục từ bỏ thói quen', level: 'Vận dụng',
    title: 'Checklist tự chấm bài viết trước khi nộp',
    prompt: [
      'Trước khi nộp bài văn nghị luận, hãy tự rà soát theo những tiêu chí nào?',
    ],
    steps: [
      'Đúng cấu trúc ba phần, mỗi luận điểm có lí lẽ và bằng chứng, liên kết đoạn mạch lạc.',
      'Không lạc đề: luôn nhớ mình đang thuyết phục từ bỏ thói quen/quan niệm, không kể lan man.',
      'Chính tả, dùng từ, ngữ pháp đúng; câu văn không quá dài, không lặp ý.',
      'Giọng điệu tôn trọng người nghe, có đoạn kết khích lệ và giải pháp cụ thể.',
    ],
    answer: 'Cấu trúc đủ - lí lẽ + bằng chứng - đúng chính tả - giọng điệu tôn trọng',
    duration: 80,
    tip: 'Dành 3 phút cuối giờ để đọc lại bài văn thành tiếng trong đầu - lỗi chính tả sẽ lộ ra.',
  },
];

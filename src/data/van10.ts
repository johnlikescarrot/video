/** Ngữ Văn 10 - Ma trận đề kiểm tra cuối HKI 2026-2027 (MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx)
 * Hình thức: Tự luận 100%, 90 phút, 10 điểm.
 * I. Đọc hiểu - Văn bản thơ trữ tình hiện đại (6,0 điểm = 60%):
 *    Biết 6 câu (3,0đ) + Hiểu 3 câu (2,0đ) + Vận dụng 1 câu (1,0đ).
 * II. Viết - Nghị luận thuyết phục người khác từ bỏ thói quen/quan niệm (4,0 điểm = 40%).
 * Văn bản đọc hiểu: "Tây Tiến" - Quang Dũng (thơ trữ tình hiện đại, trong chương trình Ngữ văn 10).
 * Nguồn tham khảo: vietjack.com, loigiaihay.com.
 */
import type { Question } from '../types';

const READ = 'ĐỌC HIỂU - "TÂY TIẾN" (Quang Dũng) - 6,0 điểm';
const WRITE = 'VIẾT - NGHỊ LUẬN THUYẾT PHỤC (4,0 điểm)';

export const VAN10: Question[] = [
  /* ---------- ĐỌC HIỂU: 6 câu Biết ---------- */
  {
    id: 'van-r-1', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 1 - Hoàn cảnh sáng tác (Biết)', level: 'Nhận biết', points: '0,5 điểm',
    prompt: [
      'Em biết gì về hoàn cảnh sáng tác bài thơ "Tây Tiến"?',
      'Gợi ý: ai - sáng tác ở đâu - năm nào - tên ban đầu.',
    ],
    answer: 'Quang Dũng, 1948, Phù Lưu Chanh',
    solution: [
      '"Tây Tiến" do Quang Dũng sáng tác cuối năm 1948 tại làng Phù Lưu Chanh',
      '(cũ thuộc Hà Đông, nay là Hà Nội), một năm sau khi ông chuyển đơn vị.',
      'Ban đầu bài thơ có tên "Nhớ Tây Tiến", sau đổi thành "Tây Tiến".',
      'Bài in trong tập "Mây đầu ô" (1986). Đăng trên báo Quân Bạch Đằng (1948).',
      'Chấm: nêu đúng tác giả + thời gian + nơi sáng tác = 0,5 điểm.',
    ],
  },
  {
    id: 'van-r-2', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 2 - Thể thơ và bố cục (Biết)', level: 'Nhận biết', points: '0,5 điểm',
    prompt: [
      'Xác định thể thơ và bố cục của bài thơ "Tây Tiến".',
    ],
    answer: 'Thơ thất ngôn, 4 đoạn',
    solution: [
      'Thể thơ: thất ngôn (7 chữ).',
      'Bố cục 4 đoạn:',
      '• Đoạn 1 (14 câu đầu): hành quân gian khổ giữa thiên nhiên Tây Bắc hùng vĩ.',
      '• Đoạn 2 (8 câu): kỉ niệm đêm liên hoan, tình quân dân ấm áp.',
      '• Đoạn 3 (8 câu): chân dung người lính bi tráng mà lãng mạn.',
      '• Đoạn 4 (4 câu): lời thề gắn bó với Tây Tiến.',
      'Chấm: đúng thể thơ + chia đoạn = 0,5 điểm.',
    ],
  },
  {
    id: 'van-r-3', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 3 - Nhan đề (Biết)', level: 'Nhận biết', points: '0,5 điểm',
    prompt: [
      'Nhan đề "Tây Tiến" có những nghĩa gì?',
    ],
    answer: 'Tên binh đoàn + hướng hành quân',
    solution: [
      'Nghĩa 1: "Tây Tiến" là tên của trung đoàn (binh đoàn) được thành lập năm 1947,',
      'nhiệm vụ bảo vệ biên giới Việt – Lào, đánh quân Pháp ở Thượng Lào.',
      'Nghĩa 2: hướng hành quân của đoàn binh – "tiến về phía Tây".',
      'Việc bỏ chữ "Nhớ" khỏi nhan đề làm tiêu đề cô đọng, chắc khỏe, rắn rỏi.',
      'Chấm: nêu được 1 trong 2 nghĩa chính = 0,25; đủ 2 nghĩa = 0,5 điểm.',
    ],
  },
  {
    id: 'van-r-4', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 4 - Từ láy (Biết)', level: 'Nhận biết', points: '0,5 điểm',
    prompt: [
      'Hệ thống từ láy nào tiêu biểu trong đoạn 1? Tác dụng của chúng?',
    ],
    answer: 'Khúc khuỷu, thăm thẳm, heo hút, chơi vơi',
    solution: [
      'Các từ láy tiêu biểu: "chơi vơi", "khúc khuỷu", "thăm thẳm", "heo hút".',
      'Tác dụng: tạo hình ảnh – dốc núi quanh co (khúc khuỷu), vực sâu hun hút',
      '(thăm thẳm), mây trời mênh mông (heo hút); gợi cảm giác hiểm trở, hoang sơ,',
      'và nỗi chơi vơi, bâng khuâng của người lính trước thiên nhiên.',
      'Chấm: nêu đúng từ láy + tác dụng hình ảnh = 0,5 điểm.',
    ],
  },
  {
    id: 'van-r-5', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 5 - Hình ảnh tiêu biểu (Biết)', level: 'Nhận biết', points: '0,5 điểm',
    prompt: [
      'Hãy nêu 2 hình ảnh tiêu biểu miêu tả thiên nhiên và con người trong đoạn 1.',
    ],
    answer: '"Dốc lên khúc khuỷu..." và "Anh bạn dãi dầu..."',
    solution: [
      'Thiên nhiên: "Dốc lên khúc khuỷu dốc thăm thẳm / Heo hút cồn mây súng ngửi',
      'trời / Ngàn thước lên cao, ngàn thước xuống" – hiểm trở, hùng vĩ.',
      'Con người: "Anh bạn dãi dầu không bước nữa / Gục lên súng mũ bỏ quên đời!" –',
      'chân dung người lính mệt mỏi, gục bên súng giữa đường hành quân.',
      'Chấm: mỗi hình ảnh đúng 0,25 điểm.',
    ],
  },
  {
    id: 'van-r-6', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 6 - Biện pháp tu từ (Biết)', level: 'Nhận biết', points: '0,5 điểm',
    prompt: [
      'Đoạn 3 sử dụng biện pháp tu từ nào nổi bật? Dẫn chứng minh họa.',
    ],
    answer: 'Nhân hóa và nói giảm nói tránh',
    solution: [
      'Nhân hóa: "Chiều chiều oai linh thác gầm thét", "Đêm đêm Mường Hịch cọp',
      'trêu người", "Quân xanh màu lá dữ oai hùm" – thiên nhiên và con người hóa',
      'hùng, dữ dội, có linh hồn.',
      'Nói giảm nói tránh: "Áo bào thay chiếu anh về đất" – "về đất" thay cho',
      'cái chết, làm vơi sắc thái bi thương, nâng niu sự hi sinh.',
      'Chấm: đúng tên biện pháp + dẫn chứng = 0,5 điểm.',
    ],
  },

  /* ---------- ĐỌC HIỂU: 3 câu Hiểu ---------- */
  {
    id: 'van-r-7', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 7 - Mở bài (Hiểu)', level: 'Thông hiểu', points: '0,5 điểm',
    prompt: [
      'Hai câu mở bài "Sông Mã xa rồi Tây Tiến ơi! / Nhớ về rừng núi nhớ chơi',
      'vơi" thể hiện cảm xúc gì? Phương thức biểu đạt nào?',
    ],
    answer: 'Nỗi nhớ da diết, gọi tên – phương thức cảm thán',
    solution: [
      'Cảm xúc: nỗi nhớ da diết, khắc khoải về núi rừng và đồng đội Tây Tiến;',
      'chữ "ơi" kéo dài âm hưởng gọi mời, xao xuyến.',
      'Phương thức biểu đạt: cảm thán (biểu cảm) kết hợp miêu tả.',
      'Mở bài bài thơ bằng nỗi nhớ – "mạch cảm xúc" xuyên suốt toàn bài.',
      'Chấm: đúng cảm xúc + phương thức = 0,5 điểm.',
    ],
  },
  {
    id: 'van-r-8', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 8 - Hình ảnh người lính (Hiểu)', level: 'Thông hiểu', points: '1,0 điểm',
    prompt: [
      'Câu "Gục lên súng mũ bỏ quên đời" khắc họa người lính như thế nào?',
      'Đó có phải hình ảnh bi lụy không? Vì sao?',
    ],
    answer: 'Hiện thực gian khổ mà lãng mạn, không bi lụy',
    solution: [
      '"Gục lên súng mũ bỏ quên đời": người lính mệt mỏi, gục bên súng mũ ngủ thiếp –',
      'hiện thực gian khổ, khắc nghiệt của hành quân (sốt rét, thiếu ăn, đường xa).',
      'Nhưng KHÔNG bi lụy: "bỏ quên đời" lại rất lãng mạn, hồn nhiên – người lính',
      'thản nhiên trước hiểm nguy, giữ được sự yêu đời, vô tư.',
      'Hình ảnh vừa hiện thực vừa lãng mạn – nét đặc sắc của chân dung người lính.',
      'Chấm: miêu tả đúng + cảm nhận "không bi lụy" = 1,0 điểm.',
    ],
  },
  {
    id: 'van-r-9', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 9 - "Áo bào thay chiếu anh về đất" (Hiểu)', level: 'Thông hiểu', points: '0,5 điểm',
    prompt: [
      'Phân tích nghệ thuật và cảm xúc trong câu thơ',
      '"Áo bào thay chiếu anh về đất / Sông Mã gầm lên khúc độc hành".',
    ],
    answer: 'Nói giảm + nhân hóa → bi tráng, thiêng liêng',
    solution: [
      'Nghệ thuật: cách nói giảm nói tránh ("về đất" = hi sinh); gọi "áo lính" là',
      '"áo bào" (áo các tướng thời xưa) → trang trọng, thiêng liêng; nhân hóa',
      '("Sông Mã gầm lên khúc độc hành") – sông gầm đưa tiễn người lính.',
      'Cảm xúc: đau xót nhưng không bi lụy – sự hi sinh trở nên bất tử, hóa thân',
      'với đất mẹ; tinh thần bi tráng, đậm chất anh hùng ca.',
      'Chấm: đúng biện pháp + cảm xúc bi tráng = 0,5 điểm.',
    ],
  },

  /* ---------- ĐỌC HIỂU: 1 câu Vận dụng ---------- */
  {
    id: 'van-r-10', subject: 'van', kind: 'short', part: READ,
    topic: 'Câu 10 - Liên hệ bản thân (Vận dụng)', level: 'Vận dụng', points: '1,0 điểm',
    prompt: [
      'Từ bài thơ "Tây Tiến", em rút ra được bài học gì cho tuổi trẻ hôm nay?',
      'Hãy liên hệ với bản thân.',
    ],
    answer: 'Sức trẻ, trách nhiệm với Tổ quốc',
    solution: [
      'Bài học: người lính Tây Tiến tuổi đôi mươi đã hy sinh vì độc lập dân tộc –',
      'tuổi trẻ phải sống có trách nhiệm, có lý tưởng, sẵn sàng cống hiến.',
      'Liên hệ bản thân: noi gương tinh thần "chiến trường đi chẳng tiếc đời xanh"',
      'để học tập thật tốt, rèn luyện sức khỏe, sống tử tế với cộng đồng.',
      'Biểu đạt cá nhân: nêu được suy nghĩ riêng + hành động cụ thể = điểm tối đa.',
      'Chấm: bài học đúng + liên hệ cụ thể = 1,0 điểm.',
    ],
  },

  /* ---------- VIẾT: Nghị luận thuyết phục (4,0 điểm) ---------- */
  {
    id: 'van-w-1', subject: 'van', kind: 'essay', part: WRITE,
    topic: 'Đề bài & xác định vấn đề (Biết)', level: 'Nhận biết', points: '1,0 điểm',
    prompt: [
      'ĐỀ BÀI: Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen',
      'hay một quan niệm chưa phù hợp với tuổi trẻ (ví dụ: thói quen trì hoãn,',
      'nghiện mạng xã hội, bỏ bữa sáng...).',
      'Yêu cầu: cấu trúc 3 phần, 400–600 từ, giọng điệu thuyết phục.',
      'Bước 1 (mức Biết): Xác định đúng vấn đề và đối tượng thuyết phục.',
    ],
    answer: 'Vấn đề: từ bỏ thói quen trì hoãn của giới trẻ',
    solution: [
      'Vấn đề nghị luận: "thói quen trì hoãn (procrastination) – kẻ thù thầm lặng',
      'đang giết chết giới trẻ" (hoặc chọn 1 thói quen/quan niệm khác).',
      'Đối tượng hướng tới: học sinh – những bạn trẻ đang chần chừ với việc học.',
      'Mục đích: thuyết phục từ bỏ, không phải chỉ nêu lên vấn đề.',
      'Lưu ý chấm: xác định đúng vấn đề = 0,5đ; đúng đối tượng + mục đích = 0,5đ.',
    ],
  },
  {
    id: 'van-w-2', subject: 'van', kind: 'essay', part: WRITE,
    topic: 'Bố cục & luận điểm (Hiểu)', level: 'Thông hiểu', points: '1,0 điểm',
    prompt: [
      'Bước 2 (mức Hiểu): Trình bày bố cục 3 phần và hệ thống luận điểm',
      'cho bài văn "Thuyết phục từ bỏ thói quen trì hoãn".',
    ],
    answer: 'Mở – Thân (3 luận điểm) – Kết',
    solution: [
      'MỞ BÀI: nêu vấn đề (trì hoãn đang phổ biến ở giới trẻ) + khẳng định lập trường.',
      'THÂN BÀI – 3 luận điểm:',
      '• LUẬN ĐIỂM 1: Biểu hiện của thói quen trì hoãn (luôn hẹn "ngày mai").',
      '• LUẬN ĐIỂM 2: Lí do cần từ bỏ (hậu quả: lỡ deadline, stress, tự ti).',
      '• LUẬN ĐIỂM 3: Cách từ bỏ (chia nhỏ công việc, quản lý thời gian, kỷ luật).',
      'KẾT BÀI: kêu gọi hành động + tin vào sự thay đổi.',
      'Lưu ý: liên kết câu – đoạn chặt chẽ, chính tả chuẩn (chấm Hiểu).',
    ],
  },
  {
    id: 'van-w-3', subject: 'van', kind: 'essay', part: WRITE,
    topic: 'Lí lẽ & dẫn chứng (Hiểu)', level: 'Thông hiểu', points: 'Điểm tích hợp',
    prompt: [
      'Bước 2 tiếp: Nêu cách kết hợp lí lẽ và dẫn chứng cho luận điểm 2',
      '"Hậu quả của việc trì hoãn".',
    ],
    answer: 'Lí lẽ + dẫn chứng thực tiễn',
    solution: [
      'Lí lẽ: "Việc hôm nay chốt lại ngày mai sẽ tạo áp lực gấp đôi cho ngày mai".',
      'Dẫn chứng thực tiễn: khảo sát sinh viên – 80% từng trì hoãn bài tập tới',
      'hạn chót; câu chuyện "nghịch lý chiếc cốc" (đặt deadline sớm hơn 1 tuần).',
      'Dẫn chứng cá nhân: từng thức khuya chữa bài vì để dồn tới tối Chủ nhật.',
      'Nguyên tắc: mỗi luận điểm = 1 lí lẽ + 1 dẫn chứng cụ thể, gần gũi tuổi trẻ.',
    ],
  },
  {
    id: 'van-w-4', subject: 'van', kind: 'essay', part: WRITE,
    topic: 'Giọng điệu & tiêu chí điểm 10 (Vận dụng)', level: 'Vận dụng', points: '2,0 điểm',
    prompt: [
      'Bước 3 (mức Vận dụng): Làm thế nào để bài văn thuyết phục và đạt điểm cao?',
    ],
    answer: 'Giọng điệu cảm thông + sáng tạo + bằng chứng tích cực',
    solution: [
      'Giọng điệu: cảm thông, hiểu biết (không hô hào, không áp đặt) – thể hiện',
      'sự tôn trọng người nghe; dùng "chúng mình" thay vì "các bạn phải".',
      'Bằng chứng tích cực: khích lệ, động viên ("bạn hoàn toàn có thể thay đổi").',
      'Hóa giải tâm lí e ngại: thừa nhận khó khăn → đưa giải pháp nhỏ, khả thi.',
      'Vận dụng linh hoạt biểu cảm – miêu tả + biện pháp tu từ để truyền cảm.',
      'Sáng tạo: giọng văn riêng, ví dụ gần gũi đời sống học đường.',
      'Chấm: tiêu chí "ấn tượng, sáng tạo, thuyết phục" = 2,0 điểm tối đa.',
    ],
  },
  {
    id: 'van-w-5', subject: 'van', kind: 'essay', part: WRITE,
    topic: 'Bài văn mẫu - Mở & Thân', level: 'Vận dụng', points: 'Tham khảo',
    prompt: [
      'BÀI VĂN MẪU (phần 1): "Trì hoãn – thói quen cần từ bỏ".',
      'Mở bài: "Có một thói quen thầm lặng...",',
      'Thân bài: biểu hiện và hậu quả (xem lời giải).',
    ],
    answer: 'Mở bài + 2 đoạn thân bài mẫu',
    solution: [
      'MỞ: "Có một thói quen thầm lặng luôn giành chiến thắng trong mỗi chúng ta –',
      'đó là trì hoãn. Câu "Để mai làm" đã khiến biết bao kế hoạch tốt đẹp trở thành mây khói."',
      'THÂN 1 (biểu hiện): "Hẹn học 7 giờ tối, tới 9 giờ ta vẫn lướt điện thoại;',
      'bài tập để tới đêm trước hạn chót; mọi việc đều bị hẹn sang ngày mai..."',
      'THÂN 2 (hậu quả): "Trì hoãn mang lại khoái cảm nhất thời nhưng để lại stress',
      'dự báo, ngủ không đủ giấc, và hơn tất cả – niềm tự tin với chính mình."',
      'Lưu ý: giữ nguyên quan điểm, dùng ví dụ cụ thể, chính tả chuẩn.',
    ],
  },
  {
    id: 'van-w-6', subject: 'van', kind: 'essay', part: WRITE,
    topic: 'Bài văn mẫu - Cách từ bỏ & Kết bài', level: 'Vận dụng', points: 'Tham khảo',
    prompt: [
      'BÀI VĂN MẪU (phần 2): giải pháp và kết bài.',
      'Kết: kêu gọi hành động mạnh mẽ.',
    ],
    answer: 'Giải pháp + kết bài mẫu',
    solution: [
      'GIẢI PHÁP: "Hãy chia việc lớn thành việc 5 phút; đặt deadline sớm hơn;',
      'bắt đầu bằng việc nhỏ nhất; thưởng cho mình sau mỗi mốc hoàn thành."',
      'KẾT: "Tuổi trẻ có quyền mắc lỗi, nhưng không có quyền để lỡ tuổi trẻ.',
      'Hôm nay, hãy nói không với trì hoãn – bởi điều kì diệu chỉ đến với người',
      'biết bắt đầu. Hãy hành động ngay từ phút giây này!"',
      'Đánh giá: bài đủ 3 phần, lí lẽ – dẫn chứng đan xen, giọng điệu thuyết phục,',
      'sáng tạo → đạt điểm tối đa theo bảng đặc tả (Biết 1đ + Hiểu 1đ + Vận dụng 2đ).',
    ],
  },
];

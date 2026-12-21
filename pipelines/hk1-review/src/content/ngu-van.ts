import type { Segment } from "./types";

/**
 * NGỮ VĂN 10 — MA TRẬN CUỐI HKI 2026-2027 (tự luận 100%, 90 phút, 10 điểm)
 * Nguồn: file "MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx"
 * Đối chiếu dạng đề trên vietjack.com/de-kiem-tra-lop-10 và loigiaihay.com/lop-10
 * (đọc hiểu thơ trữ tình hiện đại + viết thuyết phục).
 * Tỉ lệ: Đọc hiểu 6,0đ (60%) — Viết 4,0đ (40%). Biết 40% — Hiểu 30% — Vận dụng 30%.
 */
export const NGU_VAN_SEGMENTS: Segment[] = [
  {
    id: "van-tongquan",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Tổng quan đề 90 phút — 10 điểm",
    question:
      "Đề Ngữ Văn cuối HK1 lớp 10 gồm 2 phần: Đọc hiểu thơ trữ tình hiện đại (10 câu, 6 điểm) và Viết thuyết phục từ bỏ một thói quen hay quan niệm (1 bài, 4 điểm). Làm sao phân bổ thời gian và đạt 10 điểm?",
    explanation:
      "Chào các bạn! Đề Ngữ Văn 10 cuối học kỳ một năm học hai ngàn hai mươi sáu hai ngàn hai mươi bảy là đề tự luận một trăm phần trăm, thời gian làm bài chín mươi phút. Ma trận đề chia thành hai kỹ năng lớn. Thứ nhất là Đọc hiểu văn bản thơ trữ tình hiện đại, chiếm sáu điểm tương đương sáu mươi phần trăm. Phần này gồm mười câu hỏi: sáu câu mức Biết ba điểm, ba câu mức Hiểu hai điểm, một câu mức Vận dụng một điểm. Thứ hai là Viết, chiếm bốn điểm tương đương bốn mươi phần trăm, gồm một bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm, được chấm tích hợp cả ba mức Biết một điểm, Hiểu một điểm, Vận dụng hai điểm. Tổng tỉ lệ chuẩn hóa là Biết bốn mươi phần trăm, Hiểu ba mươi phần trăm, Vận dụng ba mươi phần trăm. Chiến lược đạt điểm tuyệt đối là: dành mười phút đầu đọc kỹ thơ, gạch chân từ ngữ hình ảnh, vần nhịp, bố cục. Dành năm mươi phút làm mười câu đọc hiểu, mỗi câu trung bình năm phút. Dành ba mươi phút viết bài thuyết phục, trong đó năm phút lập dàn ý, hai mươi phút viết, năm phút soát lỗi chính tả. Nhớ quy tắc vàng: câu Biết trả lời ngắn gọn, chính xác, có dẫn chứng thơ. Câu Hiểu phải phân tích, không chỉ nêu. Câu Vận dụng phải có giọng cá nhân, liên hệ bản thân và so sánh với tác phẩm đã học trong Bài hai Vẻ đẹp của thơ ca.",
    example:
      "Ví dụ phân bổ thời gian mẫu: phút một đến mười đọc thơ và gạch chân. Phút mười một đến sáu mươi làm mười câu đọc hiểu. Phút sáu mươi một đến sáu mươi lăm lập dàn ý bài viết. Phút sáu mươi sáu đến tám mươi lăm viết bài. Phút tám mươi sáu đến chín mươi soát lỗi. Nếu bạn làm đúng nhịp này, bạn sẽ không bị thiếu thời gian ở phần Viết, nơi quyết định hai điểm Vận dụng.",
    tip: "Mẹo đạt mười: luôn mở đầu câu đọc hiểu bằng cụm từ khóa của ma trận, ví dụ Thể thơ là, Bố cục gồm, Hình ảnh tiêu biểu là, Biện pháp tu từ là. Câu Viết phải có ba phần Mở bài, Thân bài, Kết bài rõ ràng, và giọng thuyết phục cảm thông, không áp đặt.",
    points: "10,0đ (Đọc hiểu 6đ + Viết 4đ)",
    level: "Tổng hợp",
    durationSec: 120,
    bullets: [
      "Đọc hiểu thơ trữ tình hiện đại: 10 câu — 6,0đ (60%)",
      "Viết thuyết phục từ bỏ thói quen/quan niệm: 1 bài — 4,0đ (40%)",
      "Tỉ lệ: Biết 40% • Hiểu 30% • Vận dụng 30%",
      "Thời gian 90 phút: 10 đọc thơ + 50 đọc hiểu + 30 viết",
    ],
    animationCue: "Sơ đồ thời gian 90 phút hiện dần từng cột",
  },
  {
    id: "van-biet-01-the-tho-bo-cuc",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Biết 1: Thể thơ & bố cục",
    question:
      "Câu Biết: Nhận biết thể thơ và bố cục của bài thơ trữ tình hiện đại trong đề. Cách trả lời chuẩn để lấy trọn 0,5 điểm?",
    explanation:
      "Câu Biết đầu tiên luôn hỏi về thể thơ và bố cục. Thể thơ là hình thức tổ chức ngôn ngữ của bài thơ: thơ tự do, thơ lục bát, thơ năm chữ, thơ bảy chữ, thơ tám chữ, hay thơ hiện đại không theo niêm luật chặt chẽ. Bố cục là cách tác giả sắp xếp mạch cảm xúc, thường gồm ba đến bốn đoạn hoặc khổ. Cách làm: đếm số chữ mỗi dòng để đoán thể, đếm số dòng và số khổ để mô tả bố cục, xác định khổ nào mở đầu, khổ nào phát triển, khổ nào kết thúc. Trả lời mẫu: Bài thơ thuộc thể thơ tự do, gồm mười hai dòng chia thành ba khổ. Khổ một mở đầu bằng hình ảnh thiên nhiên gợi cảm xúc. Khổ hai phát triển tâm trạng nhân vật trữ tình. Khổ ba kết thúc bằng suy ngẫm, lắng đọng. Nhớ bám sát đề trên vietjack và loigiaihay: họ luôn cho thơ hiện đại, không phải thơ cổ, nên đừng trả lời thơ Đường luật. Hãy nêu rõ số dòng, số khổ, và mạch cảm xúc từ mở đầu đến kết thúc.",
    example:
      "Ví dụ: Nếu đề cho bài thơ mười sáu dòng, bốn khổ, mỗi khổ bốn dòng, bạn viết: Bài thơ gồm mười sáu dòng, bốn khổ, bố cục theo mạch cảm xúc: khổ một gợi cảnh, khổ hai tả tình, khổ ba suy tưởng, khổ bốn kết thúc bằng thông điệp. Một câu trả lời có số liệu cụ thể sẽ được điểm tối đa.",
    tip: "Bẫy thường gặp: trả lời chung chung như Bài thơ hay, bố cục hợp lý. Hãy luôn có số: bao nhiêu dòng, bao nhiêu khổ, khổ nào làm gì.",
    points: "0,5đ",
    level: "Biết",
    durationSec: 55,
    bullets: ["Thể thơ: đếm chữ/dòng, nhận diện tự do/lục bát/5-7-8 chữ", "Bố cục: đếm dòng, đếm khổ, mở đầu — phát triển — kết thúc", "Trả lời có số liệu: X dòng, Y khổ, mạch cảm xúc"],
    animationCue: "Đếm dòng thơ chạy từng dòng",
  },
  {
    id: "van-biet-02-tu-ngu-hinh-anh-van-nhip",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Biết 2: Từ ngữ, hình ảnh, vần, nhịp, đối, tu từ",
    question:
      "Câu Biết: Nhận biết từ ngữ, hình ảnh tiêu biểu, cách gieo vần, ngắt nhịp, đối và các biện pháp tu từ trong bài thơ. Làm sao liệt kê đủ mà không thiếu?",
    explanation:
      "Câu Biết thứ hai là câu liệt kê kỹ thuật. Từ ngữ tiêu biểu là những từ lặp lại, mang cảm xúc mạnh, hoặc khác lạ. Hình ảnh tiêu biểu là hình ảnh trung tâm, xuất hiện nhiều lần, gợi liên tưởng sâu. Cách gieo vần: vần cuối dòng, vần trong, vần liền hay vần cách. Ngắt nhịp: nhịp hai hai, nhịp ba ba, nhịp bốn ba, có chỗ ngắt nhanh, chỗ kéo dài để nhấn cảm xúc. Đối: đối ý, đối thanh, đối hình ảnh giữa hai dòng. Biện pháp tu từ: so sánh, nhân hóa, ẩn dụ, hoán dụ, điệp từ, nói quá, tương phản, chiasmus. Cách trả lời chuẩn: liệt kê theo nhóm, mỗi nhóm một ví dụ có trích dẫn. Ví dụ: Từ ngữ tiêu biểu là từ mưa, nắng, sông, người. Hình ảnh tiêu biểu là hình ảnh người phụ nữ gánh nắng qua sông. Gieo vần liền ở các dòng một, hai, ba. Ngắt nhịp ba ba ở dòng bốn để nhấn nhịp thở. Có phép đối giữa nắng và mưa, giữa đi và về. Có biện pháp nhân hóa khi tác giả cho thiên nhiên biết nói, biết buồn. Hãy trích dẫn nguyên văn ngắn gọn, đừng paraphrase quá nhiều.",
    example:
      "Ví dụ trả lời: Hình ảnh tiêu biểu là cánh đồng, con sông, người mẹ. Biện pháp so sánh: như, tựa, như thể. Biện pháp nhân hóa: sông chảy buồn, nắng ngủ. Biện pháp điệp: lặp từ nhớ, thương. Mỗi biện pháp kèm một dòng thơ minh họa sẽ được điểm cao.",
    tip: "Mẹo đạt điểm: dùng dấu gạch ngang để liệt kê, mỗi ý một dòng. Trích dẫn chính xác từng chữ, vì sai một chữ cũng mất điểm chính tả.",
    points: "0,5đ",
    level: "Biết",
    durationSec: 60,
    bullets: ["Từ ngữ & hình ảnh tiêu biểu: lặp lại, cảm xúc mạnh", "Vần: cuối dòng/trong, liền/cách • Nhịp: 2-2, 3-3, 4-3", "Đối + tu từ: so sánh, nhân hóa, ẩn dụ, điệp, nói quá", "Mỗi ý kèm trích dẫn nguyên văn"],
    animationCue: "Các thẻ tu từ hiện lần lượt quanh hình ảnh trung tâm",
  },
  {
    id: "van-biet-03-nhan-vat-tru-tinh",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Biết 3: Nhân vật trữ tình & đối tượng trữ tình",
    question:
      "Câu Biết: Xác định nhân vật trữ tình (chủ thể trữ tình) và đối tượng trữ tình trong bài thơ. Phân biệt hai khái niệm này thế nào?",
    explanation:
      "Nhân vật trữ tình là người nói, người cảm, người nhìn trong bài thơ, thường là cái tôi trữ tình, có thể là tác giả hoặc một nhân vật được xây dựng. Đối tượng trữ tình là người hoặc vật được hướng tới, được yêu thương, được nhớ, được ca ngợi. Cách xác định: tìm đại từ tôi, ta, em, anh, mẹ, người, và tìm động từ cảm xúc như nhớ, thương, yêu, buồn, vui. Nếu bài thơ nói về mẹ, đối tượng trữ tình là mẹ, nhân vật trữ tình là con. Nếu bài thơ nói về quê hương, đối tượng là quê hương, nhân vật là người con xa xứ. Hãy đọc kỹ các từ xưng hô và các động từ cảm xúc. Trả lời mẫu: Nhân vật trữ tình là người con xa quê, xưng tôi, mang nỗi nhớ quê. Đối tượng trữ tình là hình ảnh quê hương, con sông, cánh đồng, và người mẹ. Đừng nhầm nhân vật trữ tình với tác giả: tác giả là người viết, nhân vật trữ tình là người cảm trong thơ, hai người có thể trùng nhưng không bắt buộc. Hãy nêu rõ cả hai, kèm dẫn chứng.",
    example:
      "Ví dụ: Trong bài thơ về sông, nhân vật trữ tình là người đi xa nhớ sông, đối tượng trữ tình là dòng sông và những kỷ niệm tuổi thơ bên sông. Trả lời hai ý rõ ràng sẽ lấy trọn điểm.",
    tip: "Bẫy: chỉ nêu đối tượng mà quên nhân vật, hoặc ngược lại. Luôn trả lời đủ hai ý, mỗi ý một câu có dẫn chứng.",
    points: "0,5đ",
    level: "Biết",
    durationSec: 50,
    bullets: ["Nhân vật trữ tình = người nói/cảm (tôi, ta)", "Đối tượng trữ tình = người/vật được hướng tới", "Tìm từ xưng hô + động từ cảm xúc", "Phân biệt tác giả vs nhân vật trữ tình"],
    animationCue: "Hai vòng tròn tôi — đối tượng nối với nhau",
  },
  {
    id: "van-biet-04-cam-xuc-giong-dieu",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Biết 4: Tình cảm, cảm xúc, giọng điệu",
    question:
      "Câu Biết: Nhận biết biểu hiện trực tiếp của tình cảm, cảm xúc, giọng điệu của nhân vật trữ tình. Làm sao mô tả cảm xúc mà không chung chung?",
    explanation:
      "Câu Biết thứ tư hỏi về cảm xúc trực tiếp. Biểu hiện trực tiếp là những từ cảm xúc rõ ràng: buồn, vui, nhớ, thương, yêu, tự hào, cô đơn, hy vọng. Giọng điệu là thái độ của người nói: trầm buồn, tha thiết, sôi nổi, chiêm nghiệm, ngậm ngùi. Cách làm: tìm các tính từ và động từ cảm xúc, tìm các câu cảm thán, câu hỏi tu từ, các từ láy như nao nao, bâng khuâng, xao xuyến. Trả lời mẫu: Nhân vật trữ tình thể hiện nỗi buồn man mác, nỗi nhớ quê tha thiết, giọng điệu trầm buồn nhưng vẫn có hy vọng. Hãy nêu ít nhất hai cảm xúc và một nhận xét về giọng điệu, kèm dẫn chứng. Đừng viết cảm xúc của em, hãy viết cảm xúc của nhân vật trữ tình trong thơ. Đây là câu Biết nên trả lời ngắn, đúng trọng tâm, không phân tích dài.",
    example:
      "Ví dụ: Từ buồn, nhớ, thương là biểu hiện trực tiếp của nỗi nhớ. Giọng điệu trầm, chậm, nhiều khoảng ngắt nhịp, thể hiện sự ngậm ngùi. Một câu trả lời có từ ngữ trích dẫn sẽ được điểm tối đa.",
    tip: "Mẹo: liệt kê cảm xúc bằng tính từ, không bằng câu dài. Ví dụ: buồn, nhớ, thương, tự hào, hy vọng.",
    points: "0,5đ",
    level: "Biết",
    durationSec: 50,
    bullets: ["Biểu hiện trực tiếp: buồn, vui, nhớ, thương, yêu", "Giọng điệu: trầm buồn, tha thiết, chiêm nghiệm", "Tìm tính từ cảm xúc + câu cảm thán + từ láy", "Trả lời ngắn, đúng trọng tâm"],
    animationCue: "Sóng cảm xúc lên xuống theo giọng điệu",
  },
  {
    id: "van-biet-05-06-gia-tri-tham-mi",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Biết 5-6: Giá trị thẩm mỹ & tác dụng biểu đạt",
    question:
      "Hai câu Biết còn lại: nhận biết giá trị thẩm mỹ và tác dụng biểu đạt của các yếu tố nghệ thuật đặc sắc (từ ngữ, hình ảnh, vần, nhịp, đối, tu từ). Cách trả lời để đạt điểm cao nhất?",
    explanation:
      "Hai câu Biết cuối cùng trong phần Đọc hiểu yêu cầu nêu giá trị thẩm mỹ và tác dụng biểu đạt của các yếu tố nghệ thuật. Giá trị thẩm mỹ là vẻ đẹp của ngôn từ, hình ảnh, âm điệu. Tác dụng biểu đạt là cách yếu tố đó làm nổi bật cảm xúc, tư tưởng. Cách trả lời: chọn hai đến ba yếu tố nổi bật nhất, mỗi yếu tố nêu tác dụng. Ví dụ: Hình ảnh cánh đồng vàng gợi vẻ đẹp quê hương và nỗi nhớ. Nhịp thơ chậm, nhiều ngắt nhịp, tạo cảm giác trầm lắng, phù hợp nỗi buồn. Phép nhân hóa làm thiên nhiên có tâm hồn, tăng sức gợi cảm. Phép điệp từ lặp lại từ nhớ, tạo âm hưởng vang vọng. Hãy nối yếu tố nghệ thuật với cảm xúc, đừng chỉ nêu tên biện pháp. Công thức trả lời: Yếu tố X có tác dụng Y, thể hiện cảm xúc Z. Đây là cầu nối sang phần Hiểu, nên trả lời chắc chắn, có dẫn chứng.",
    example:
      "Ví dụ: So sánh như nắng như mật ong vừa gợi hương vị, vừa thể hiện sự ngọt ngào của ký ức. Đối giữa nắng và mưa làm nổi bật sự biến đổi của thiên nhiên và tâm trạng con người.",
    tip: "Mẹo: mỗi yếu tố nghệ thuật phải có một câu tác dụng. Đừng liệt kê tên mà không giải thích tác dụng.",
    points: "1,0đ (2 câu)",
    level: "Biết",
    durationSec: 55,
    bullets: ["Chọn 2-3 yếu tố nổi bật nhất", "Công thức: Yếu tố X → tác dụng Y → cảm xúc Z", "Nối nghệ thuật với cảm xúc, có dẫn chứng", "Đây là cầu nối sang phần Hiểu"],
    animationCue: "Ba yếu tố nghệ thuật tỏa sáng và nối vào cảm xúc",
  },
  {
    id: "van-hieu-01-phan-tich-nghe-thuat",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Hiểu 1: Phân tích nghệ thuật đặc sắc",
    question:
      "Câu Hiểu 1: Phân tích và đánh giá giá trị thẩm mỹ, tác dụng biểu đạt của một số yếu tố nghệ thuật đặc sắc trong thơ (từ ngữ, hình ảnh, vần, nhịp, đối, tu từ). Làm sao phân tích sâu để lấy 0,5-1,0 điểm?",
    explanation:
      "Câu Hiểu đầu tiên là câu phân tích. Phân tích nghĩa là đi sâu vào cách yếu tố nghệ thuật hoạt động, không chỉ nêu tên. Đánh giá nghĩa là nhận xét mức độ hiệu quả, vẻ đẹp, sức gợi. Cấu trúc trả lời ba bước: một, nêu yếu tố nghệ thuật và trích dẫn. Hai, phân tích cách nó tạo hình, tạo âm, tạo nhịp. Ba, đánh giá tác dụng đối với cảm xúc và tư tưởng. Ví dụ: Hình ảnh con sông chảy buồn là nhân hóa, sông vốn vô tri nhưng được gán cảm xúc buồn, tạo hình ảnh dòng sông mang nỗi buồn của con người, vừa gợi cảnh vừa gợi tình. Nhịp thơ ba ba, ngắt nhịp đều, tạo cảm giác chậm rãi, nặng nề, phù hợp nỗi nhớ. Vần liền tạo âm hưởng khép kín, vang vọng. Hãy phân tích ít nhất hai yếu tố, mỗi yếu tố có trích dẫn và đánh giá. Đừng viết chung chung như bài thơ hay, nghệ thuật đặc sắc. Hãy đi vào chi tiết: từ ngữ nào, hình ảnh nào, nhịp nào, và vì sao nó hay.",
    example:
      "Ví dụ phân tích: Điệp từ nhớ lặp lại ba lần, mỗi lần là một lớp nghĩa sâu hơn: nhớ cảnh, nhớ người, nhớ mình. Sự lặp lại tạo âm hưởng như sóng nước, càng lặp càng thấm, làm nổi bật nỗi nhớ không dứt.",
    tip: "Mẹo đạt điểm Hiểu: dùng từ phân tích, đánh giá, thể hiện, gợi, làm nổi bật. Tránh dùng từ hay, đẹp chung chung mà không giải thích.",
    points: "0,5–1,0đ",
    level: "Hiểu",
    durationSec: 60,
    bullets: ["3 bước: nêu + trích dẫn → phân tích → đánh giá", "Phân tích ít nhất 2 yếu tố, mỗi yếu tố có dẫn chứng", "Nối nghệ thuật với cảm xúc & tư tưởng", "Tránh: hay, đẹp chung chung"],
    animationCue: "Kính lúp soi từng yếu tố nghệ thuật",
  },
  {
    id: "van-hieu-02-cam-xuc-tam-trang",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Hiểu 2: Giải thích cảm xúc, tâm trạng",
    question:
      "Câu Hiểu 2: Lí giải tình cảm, cảm xúc, tâm trạng của nhân vật trữ tình thể hiện qua ngôn từ, hình ảnh thơ. Làm sao giải thích tâm trạng một cách thuyết phục?",
    explanation:
      "Câu Hiểu thứ hai yêu cầu giải thích tâm trạng. Tâm trạng là trạng thái cảm xúc sâu, kéo dài, như nỗi buồn, nỗi nhớ, sự cô đơn, niềm hy vọng, sự chiêm nghiệm. Cách giải thích: tìm các hình ảnh gợi tâm trạng, tìm các từ ngữ cảm xúc, tìm các biện pháp tu từ làm sâu tâm trạng. Trả lời mẫu: Tâm trạng của nhân vật trữ tình là nỗi buồn man mác pha lẫn hy vọng. Nỗi buồn thể hiện qua hình ảnh mưa, sông chảy chậm, nhịp thơ chậm. Hy vọng thể hiện qua hình ảnh nắng, mầm non, giọng điệu ấm lên ở khổ cuối. Hãy giải thích vì sao hình ảnh đó gợi tâm trạng đó, đừng chỉ nêu tên tâm trạng. Hãy liên hệ giữa cảnh và tình: cảnh buồn gợi tình buồn, cảnh sáng gợi tình sáng. Đây là câu Hiểu nên cần phân tích, không chỉ nêu.",
    example:
      "Ví dụ: Hình ảnh cánh chim bay xa không chỉ tả cảnh chim, mà còn gợi tâm trạng muốn thoát khỏi cô đơn, muốn trở về. Hình ảnh nắng lên sau mưa gợi hy vọng sau buồn.",
    tip: "Mẹo: dùng cấu trúc Cảnh X gợi tình Y, vì X có đặc điểm Z. Ví dụ: Cảnh sông chảy chậm gợi tình buồn, vì sự chậm chạp gợi nỗi nặng nề.",
    points: "0,5–1,0đ",
    level: "Hiểu",
    durationSec: 55,
    bullets: ["Tâm trạng = cảm xúc sâu, kéo dài", "Cảnh → Tình: cảnh buồn gợi tình buồn", "Giải thích vì sao hình ảnh gợi tâm trạng", "Cần phân tích, không chỉ nêu tên"],
    animationCue: "Cảnh và tình nối nhau bằng sợi chỉ cảm xúc",
  },
  {
    id: "van-hieu-03-chu-de-thong-diep",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Hiểu 3: Cảm hứng, chủ đề, tư tưởng, thông điệp",
    question:
      "Câu Hiểu 3: Nêu cảm hứng chủ đạo, chủ đề, tư tưởng và thông điệp mà tác giả muốn gửi gắm qua bài thơ. Làm sao nêu thông điệp mà không áp đặt?",
    explanation:
      "Câu Hiểu thứ ba là câu tổng kết ý nghĩa. Cảm hứng chủ đạo là cảm xúc bao trùm bài thơ, như yêu quê, nhớ mẹ, trân trọng thiên nhiên, chiêm nghiệm cuộc sống. Chủ đề là vấn đề chính bài thơ đề cập. Tư tưởng là nhận thức, quan điểm của tác giả. Thông điệp là điều tác giả muốn người đọc rút ra, mang tính giáo dục, nhân văn. Cách trả lời: nêu cảm hứng chủ đạo trong một câu, nêu chủ đề trong một câu, nêu thông điệp trong một đến hai câu, kèm dẫn chứng khổ thơ kết thúc. Trả lời mẫu: Cảm hứng chủ đạo là tình yêu quê hương tha thiết. Chủ đề là vẻ đẹp và nỗi nhớ quê. Thông điệp là hãy trân trọng, gìn giữ vẻ đẹp quê hương và những giá trị giản dị, vì đó là nguồn nuôi dưỡng tâm hồn. Hãy bám sát bài thơ, đừng suy diễn quá xa. Thông điệp phải có ý nghĩa với bản thân, nhưng vẫn xuất phát từ bài thơ.",
    example:
      "Ví dụ: Nếu bài thơ ca ngợi người lao động, thông điệp là lao động là vinh quang, là nguồn hạnh phúc. Nếu bài thơ về thiên nhiên, thông điệp là sống chậm, biết ơn thiên nhiên.",
    tip: "Mẹo: thông điệp thường nằm ở khổ cuối. Hãy trích dẫn khổ cuối để chứng minh thông điệp.",
    points: "0,5–1,0đ",
    level: "Hiểu",
    durationSec: 55,
    bullets: ["Cảm hứng chủ đạo: yêu quê, nhớ mẹ, chiêm nghiệm", "Chủ đề: vấn đề chính • Tư tưởng: quan điểm tác giả", "Thông điệp: điều rút ra, có ý nghĩa nhân văn", "Dẫn chứng khổ cuối"],
    animationCue: "Thông điệp tỏa sáng từ khổ thơ cuối",
  },
  {
    id: "van-vandung-lien-he-so-sanh",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Đọc hiểu — Vận dụng: Bài học, liên hệ, so sánh",
    question:
      "Câu Vận dụng: Rút ra bài học về cách nghĩ, cách ứng xử hoặc thông điệp có ý nghĩa với bản thân. Liên hệ, so sánh với một tác phẩm thơ đã học trong Bài 2 Vẻ đẹp của thơ ca. Bày tỏ rung động, quan điểm cá nhân. Làm sao viết để đạt 1,0 điểm?",
    explanation:
      "Câu Vận dụng là câu mở, yêu cầu bày tỏ suy nghĩ cá nhân, nên điểm cao phụ thuộc vào sự chân thành, logic và khả năng liên hệ. Cấu trúc trả lời ba phần: một, rút ra bài học từ bài thơ, ví dụ bài học về tình yêu quê, về cách ứng xử với thiên nhiên, về cách đối diện nỗi buồn. Hai, liên hệ, so sánh với một tác phẩm thơ đã học trong Bài hai Vẻ đẹp của thơ ca. Hãy nêu tên tác phẩm, tên tác giả, điểm giống và khác về nội dung hoặc cách biểu đạt cảm xúc. Ba, bày tỏ rung động, quan điểm cá nhân trước vẻ đẹp của thiên nhiên, con người, cuộc sống được gợi ra từ tác phẩm. Hãy dùng ngôi thứ nhất: Em cảm nhận, em rút ra, em liên tưởng. Hãy viết chân thành, có hình ảnh, có cảm xúc, nhưng vẫn logic, không lan man. Đây là câu duy nhất được phép viết theo cảm nhận cá nhân, nên hãy tận dụng để tạo dấu ấn.",
    example:
      "Ví dụ: Em rút ra bài học về việc trân trọng những điều giản dị. Em liên hệ với bài thơ đã học, cả hai đều ca ngợi vẻ đẹp quê hương, nhưng bài thơ trong đề tập trung vào nỗi nhớ, còn bài đã học tập trung vào niềm tự hào. Em rung động trước hình ảnh nắng vàng, vì nó gợi ký ức tuổi thơ của em.",
    tip: "Mẹo đạt điểm Vận dụng: nêu rõ tên tác phẩm để so sánh, dùng từ liên hệ, so sánh, em cảm nhận. Tránh viết chung chung không có tên tác phẩm.",
    points: "1,0đ",
    level: "Vận dụng",
    durationSec: 60,
    bullets: ["Bài học: cách nghĩ / ứng xử / thông điệp", "Liên hệ + so sánh với tác phẩm Bài 2 (nêu tên)", "Rung động cá nhân: Em cảm nhận, em rút ra", "Chân thành, logic, có hình ảnh"],
    animationCue: "Hai bài thơ nối nhau, rung động lan tỏa",
  },
  {
    id: "van-viet-thuyet-phuc",
    subject: "Ngữ Văn",
    title: "Ngữ Văn • Viết — Thuyết phục từ bỏ thói quen/quan niệm (4,0đ)",
    question:
      "Bài Viết 4,0đ: Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm (liên quan tuổi trẻ, đời sống giới trẻ hiện nay). Bài viết tích hợp Biết 1,0đ + Hiểu 1,0đ + Vận dụng 2,0đ. Làm sao viết đạt trọn 4 điểm?",
    explanation:
      "Bài Viết bốn điểm là bài quyết định. Đề yêu cầu thuyết phục người khác từ bỏ một thói quen hay một quan niệm trong đời sống giới trẻ hiện nay. Ví dụ thói quen cần từ bỏ: thức khuya chơi điện thoại, lười vận động, sống ảo, thờ ơ với gia đình, học tủ, gian lận trong học tập. Ví dụ quan niệm cần từ bỏ: chỉ học để thi, thành công chỉ do may mắn, sống cho mình không cần quan tâm người khác, ngoại hình là tất cả. Cấu trúc ba phần: Mở bài xác định vấn đề, mục đích thuyết phục, đối tượng hướng tới, nêu luận đề. Thân bài triển khai hệ thống luận điểm rõ ràng, mạch lạc, logic: biểu hiện của thói quen, phân tích lý do cần từ bỏ, đề xuất cách từ bỏ. Kết bài khẳng định lại, kêu gọi hành động. Mức Biết một điểm: xác định đúng vấn đề, mục đích, đối tượng, cấu trúc ba phần, kiểu bài thuyết phục. Mức Hiểu một điểm: luận điểm rõ ràng, lý lẽ sắc bén, bằng chứng thực tiễn tiêu biểu, xác thực, gần gũi đời sống tuổi trẻ, mạch lạc, chính tả chuẩn. Mức Vận dụng hai điểm: giọng điệu thuyết phục phù hợp, thể hiện cảm thông, hiểu biết nguyên nhân, tôn trọng đối tượng, tránh hô hào chung chung hay áp đặt, nêu bằng chứng tích cực khích lệ, dự đoán và hóa giải tâm lý e ngại, vận dụng yếu tố biểu cảm, miêu tả, tự sự và tu từ để tăng sức hấp dẫn, thể hiện suy nghĩ độc lập, góc nhìn sáng tạo, cá tính người viết. Hãy viết khoảng hai trăm đến hai trăm năm mươi từ, có dẫn chứng cụ thể, có câu kêu gọi, có giọng cá nhân.",
    example:
      "Ví dụ dàn ý: Thói quen thức khuya chơi điện thoại. Biểu hiện: thức đến hai giờ sáng, ngủ gật trong lớp, mắt thâm, học kém. Lý do cần từ bỏ: hại sức khỏe, giảm tập trung, mất kết nối gia đình. Cách từ bỏ: đặt điện thoại xa giường, đọc sách trước ngủ, ngủ trước mười một giờ. Hóa giải e ngại: bạn sẽ sợ mất kết nối bạn bè, nhưng bạn có thể hẹn bạn bè gặp trực tiếp. Giọng điệu cảm thông: Tôi hiểu bạn thức khuya vì muốn thư giãn sau học, nhưng...",
    tip: "Mẹo đạt bốn điểm: mở bài có câu hỏi tu từ hoặc hình ảnh, thân bài có ít nhất ba luận điểm, kết bài có lời kêu gọi. Luôn dùng từ thuyết phục: tôi tin, chúng ta, hãy, đừng. Tránh hô hào chung chung, hãy đưa bằng chứng cụ thể.",
    points: "4,0đ (Biết 1 + Hiểu 1 + Vận dụng 2)",
    level: "Vận dụng",
    durationSec: 120,
    bullets: ["Mở bài: vấn đề + mục đích + đối tượng + luận đề", "Thân bài: biểu hiện → lý do → cách từ bỏ", "Vận dụng 2đ: cảm thông, khích lệ, hóa giải e ngại", "Tu từ + biểu cảm + cá tính • 200-250 từ"],
    animationCue: "Dàn ý 3 phần hiện từng khối, giọng thuyết phục lan tỏa",
  },
];

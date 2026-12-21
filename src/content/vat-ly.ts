import type { Segment } from "./types";

/**
 * VẬT LÝ 10 — MA TRẬN ĐẶC TẢ CUỐI HK1 2026-2027 (file "Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf")
 * Hình thức: 70% trắc nghiệm (18 câu) + 30% tự luận (2 câu Đ-S 4 ý + 2 câu TL). Thời gian 50 phút.
 * Chủ đề: Động học (1.1–1.9) + Động lực học (2.1–2.8).
 * Đối chiếu dạng đề trên vietjack.com/de-kiem-tra-lop-10 và loigiaihay.com/lop-10.
 */
export const VAT_LY_SEGMENTS: Segment[] = [
  {
    id: "ly-tongquan",
    subject: "Vật Lý",
    title: "Vật Lý • Tổng quan 50 phút — 70% TNKQ + 30% tự luận",
    question:
      "Đề Vật Lý 10 cuối HK1: 18 câu trắc nghiệm (Phần I), 2 câu đúng-sai mỗi câu 4 ý (Phần II), 2 câu tự luận (Phần III). Động học 1.1-1.9 và Động lực học 2.1-2.8. Chiến lược làm bài?",
    explanation:
      "Chào các bạn! Đề Vật Lý mười cuối học kỳ một năm học hai ngàn hai mươi sáu hai ngàn hai mươi bảy, thời gian năm mươi phút, hình thức bảy mươi phần trăm trắc nghiệm cộng ba mươi phần trăm tự luận. Phần một gồm mười tám câu trắc nghiệm, kiểm tra mười hai câu Biết, sáu câu Hiểu. Phần hai gồm hai câu đúng sai, mỗi câu bốn ý, kiểm tra năm câu Biết, ba câu Hiểu. Phần ba gồm hai câu tự luận, kiểm tra hai câu Biết, ba câu Vận dụng. Động học gồm chín đơn vị: độ dịch chuyển và quãng đường, tốc độ và vận tốc, thực hành đo tốc độ, đồ thị độ dịch chuyển thời gian, chuyển động biến đổi và gia tốc, chuyển động thẳng biến đổi đều, sự rơi tự do, thực hành đo gia tốc rơi tự do, chuyển động ném. Động lực học gồm tám đơn vị: tổng hợp và phân tích lực, định luật một Newton, định luật hai Newton, định luật ba Newton, trọng lực và lực căng, lực ma sát, lực cản và lực nâng, bài toán động lực học. Chiến lược: làm trắc nghiệm trước, mỗi câu tối đa một phút. Làm đúng sai bằng cách kiểm tra từng ý. Làm tự luận cuối cùng, vì cần tính toán và vẽ hình. Hãy mang máy tính, kiểm tra pin, và vẽ hình trước khi tính.",
    example:
      "Ví dụ nhịp làm bài: mười tám câu trắc nghiệm trong hai mươi phút. Hai câu đúng sai trong mười phút. Hai câu tự luận trong mười lăm phút. Còn năm phút soát lại. Nếu bạn làm đúng nhịp này, bạn sẽ đủ thời gian cho các bài toán vận dụng.",
    tip: "Mẹo đạt điểm cao: đọc đề hai lần, gạch chân đơn vị, công thức. Với trắc nghiệm, hãy thử thay số để loại đáp án sai.",
    points: "10,0đ (70% TNKQ + 30% TL)",
    level: "Tổng hợp",
    durationSec: 90,
    bullets: ["18 TNKQ + 2×4 Đ-S + 2 TL • 50 phút", "Động học 1.1–1.9 • Động lực học 2.1–2.8", "Nhịp: 20p TNKQ + 10p Đ-S + 15p TL + 5p soát", "Vẽ hình trước khi tính"],
    animationCue: "Bản đồ Động học và Động lực học hiện dần",
  },
  {
    id: "ly-11-do-dich-chuyen",
    subject: "Vật Lý",
    title: "Vật Lý • 1.1 — Độ dịch chuyển & quãng đường (Biết)",
    question:
      "Đơn vị 1.1: Nêu độ dịch chuyển là gì, so sánh độ dịch chuyển và quãng đường đi được. Xác định độ dịch chuyển và quãng đường. Cách phân biệt?",
    explanation:
      "Độ dịch chuyển là vectơ nối vị trí đầu và vị trí cuối, có hướng và độ lớn. Quãng đường là độ dài đường đi thực tế, không có hướng, luôn không âm. So sánh: độ dịch chuyển có thể âm, dương, bằng không, tùy hướng. Quãng đường luôn dương. Nếu vật đi thẳng không đổi chiều, độ dịch chuyển bằng quãng đường. Nếu vật đổi chiều, quãng đường lớn hơn độ dịch chuyển. Ví dụ: vật đi từ A đến B mười mét, rồi quay lại A năm mét. Quãng đường bằng mười lăm mét. Độ dịch chuyển bằng năm mét theo hướng từ A đến B. Cách xác định: chọn chiều dương, tính vị trí cuối trừ vị trí đầu để được độ dịch chuyển. Cộng độ dài từng đoạn để được quãng đường. Hãy vẽ trục tọa độ trước khi tính, đừng tính nhẩm.",
    example:
      "Ví dụ: Vật chuyển động trên trục x, từ x bằng hai đến x bằng mười, rồi quay lại x bằng sáu. Quãng đường bằng tám cộng bốn bằng mười hai. Độ dịch chuyển bằng sáu trừ hai bằng bốn theo chiều dương.",
    tip: "Bẫy: nhầm độ dịch chuyển và quãng đường khi vật đổi chiều. Độ dịch chuyển có hướng, quãng đường không.",
    points: "Phần I (Biết)",
    level: "Biết",
    durationSec: 50,
    bullets: ["Độ dịch chuyển: vectơ đầu→cuối, có hướng", "Quãng đường: độ dài đường đi, luôn ≥ 0", "Đổi chiều → quãng đường > độ dịch chuyển", "Vẽ trục tọa độ trước khi tính"],
    animationCue: "Vật trượt trên trục, quãng đường và độ dịch chuyển hiện",
  },
  {
    id: "ly-12-toc-do-van-toc",
    subject: "Vật Lý",
    title: "Vật Lý • 1.2 — Tốc độ & vận tốc (Biết/Hiểu/Vận dụng)",
    question:
      "Đơn vị 1.2: Ý nghĩa và công thức tốc độ trung bình, tốc độ tức thời, cách đo tốc độ, định nghĩa vận tốc, công thức cộng vận tốc. Tính tốc độ trung bình, phân biệt tốc độ và vận tốc, xác định vectơ vận tốc, giải bài toán tổng hợp vận tốc. Cách làm?",
    explanation:
      "Tốc độ trung bình bằng quãng đường trên thời gian, đơn vị mét trên giây hoặc kilômét trên giờ. Tốc độ tức thời là tốc độ tại một thời điểm, đo bằng đồng hồ tốc độ. Vận tốc là vectơ, gồm độ lớn và hướng, bằng độ dịch chuyển trên thời gian. Phân biệt: tốc độ chỉ có độ lớn, vận tốc có cả hướng. Công thức cộng vận tốc: vận tốc của vật so với đất bằng vận tốc của vật so với thuyền cộng vận tốc của thuyền so với đất. Ví dụ: thuyền chạy mười mét trên giây so với đất, người đi một mét trên giây so với thuyền cùng chiều, thì người chạy mười một mét trên giây so với đất. Nếu ngược chiều, người chạy chín mét trên giây. Cách đo tốc độ trong cuộc sống: đo quãng đường và thời gian, tính tốc độ. Trong phòng thí nghiệm: dùng cổng quang điện và đồng hồ hiện số. Hãy chú ý đơn vị khi tính, đổi kilômét trên giờ sang mét trên giây bằng cách chia cho ba phẩy sáu.",
    example:
      "Ví dụ: Xe đi một trăm kilômét trong hai giờ. Tốc độ trung bình bằng năm mươi kilômét trên giờ, bằng mười ba phẩy chín mét trên giây. Nếu xe đi cùng chiều với gió, vận tốc cộng thêm vận tốc gió.",
    tip: "Mẹo: đổi đơn vị trước khi tính. Nhớ tốc độ không có hướng, vận tốc có hướng.",
    points: "Phần I + Phần III",
    level: "Hiểu",
    durationSec: 55,
    bullets: ["Tốc độ TB = quãng đường / thời gian", "Vận tốc = độ dịch chuyển / thời gian (vectơ)", "Cộng vận tốc: v(đất)=v(thuyền)+v(người/thuyền)", "Đổi km/h → m/s: ÷3,6"],
    animationCue: "Thuyền và người trượt, vận tốc cộng nhau",
  },
  {
    id: "ly-13-do-toc-do",
    subject: "Vật Lý",
    title: "Vật Lý • 1.3 — Thực hành đo tốc độ (Biết/Hiểu)",
    question:
      "Đơn vị 1.3: Ưu điểm, nhược điểm của đồng hồ hiện số và cổng quang điện, ý nghĩa của hai cổng quang điện. Đo tốc độ bằng dụng cụ thực hành. Cách thực hành?",
    explanation:
      "Đồng hồ đo thời gian hiện số đo thời gian chính xác đến phần nghìn giây, ưu điểm là chính xác, nhược điểm là đắt. Cổng quang điện phát và nhận tia hồng ngoại, khi vật đi qua, cổng ngắt tia, đồng hồ ghi thời gian. Ưu điểm là đo thời gian vật đi qua một điểm rất chính xác. Hai cổng quang điện đặt cách nhau một khoảng, vật đi qua cổng một rồi cổng hai, thời gian giữa hai lần là thời gian vật đi qua khoảng đó, từ đó tính tốc độ bằng khoảng cách trên thời gian. Cách thực hành: đặt hai cổng cách nhau khoảng mười xăngtimét, cho xe trượt qua, đọc thời gian trên đồng hồ, tính tốc độ. Lặp lại ba lần, lấy trung bình. Hãy kiểm tra dụng cụ trước khi đo, đảm bảo xe đi thẳng, không chạm cổng.",
    example:
      "Ví dụ: Hai cổng cách nhau mười xăngtimét, thời gian xe đi qua là không phẩy không năm giây. Tốc độ bằng không phẩy một trên không phẩy không năm bằng hai mét trên giây.",
    tip: "Mẹo: đo ba lần, lấy trung bình để giảm sai số. Đảm bảo xe đi thẳng qua cổng.",
    points: "Phần I (Biết/Hiểu)",
    level: "Hiểu",
    durationSec: 50,
    bullets: ["Đồng hồ hiện số: chính xác đến 0,001s", "Cổng quang: ngắt tia khi vật qua", "2 cổng: v = khoảng cách / thời gian", "Đo 3 lần, lấy trung bình"],
    animationCue: "Xe trượt qua hai cổng quang, thời gian nhảy số",
  },
  {
    id: "ly-14-do-thi",
    subject: "Vật Lý",
    title: "Vật Lý • 1.4 — Đồ thị độ dịch chuyển–thời gian (Biết/Hiểu/Vận dụng)",
    question:
      "Đơn vị 1.4: Mô tả chuyển động dựa vào đồ thị độ dịch chuyển–thời gian. Tính tốc độ từ độ dốc, xác định vị trí và vận tốc tại thời điểm, vẽ đồ thị, xác định quãng đường và độ dịch chuyển. Cách đọc đồ thị?",
    explanation:
      "Đồ thị độ dịch chuyển thời gian có trục ngang là thời gian, trục dọc là độ dịch chuyển. Đường thẳng nằm ngang là vật đứng yên. Đường thẳng dốc lên là vật chuyển động thẳng đều theo chiều dương. Đường thẳng dốc xuống là vật chuyển động ngược chiều dương. Độ dốc của đồ thị bằng vận tốc. Độ dốc dương là vận tốc dương, độ dốc âm là vận tốc âm. Độ dốc bằng không là vật đứng yên. Cách đọc: tại thời điểm t, đọc độ dịch chuyển trên đồ thị để biết vị trí. Tính vận tốc bằng độ dốc: lấy hai điểm trên đường thẳng, tính hiệu độ dịch chuyển trên hiệu thời gian. Ví dụ: đồ thị đi từ không không đến mười giây mười mét, vận tốc bằng một mét trên giây. Nếu đồ thị gãy khúc, mỗi đoạn thẳng là một giai đoạn chuyển động. Hãy vẽ đồ thị khi biết vận tốc và vị trí đầu: vẽ đường thẳng có độ dốc bằng vận tốc, đi qua vị trí đầu.",
    example:
      "Ví dụ: Đồ thị từ không không đến năm giây mười mét, rồi nằm ngang đến mười giây. Giai đoạn một vận tốc bằng hai mét trên giây. Giai đoạn hai vật đứng yên. Quãng đường bằng mười mét, độ dịch chuyển bằng mười mét.",
    tip: "Mẹo: độ dốc bằng vận tốc. Đường nằm ngang là đứng yên. Đọc vị trí bằng cách kẻ đường dọc từ thời điểm lên đồ thị.",
    points: "Phần I + Phần III",
    level: "Vận dụng",
    durationSec: 55,
    bullets: ["Trục ngang: t • Trục dọc: độ dịch chuyển", "Độ dốc = vận tốc • Nằm ngang = đứng yên", "Đọc vị trí: kẻ dọc từ t lên đồ thị", "Gãy khúc = nhiều giai đoạn"],
    animationCue: "Đồ thị vẽ dần, độ dốc nhảy số vận tốc",
  },
  {
    id: "ly-15-gia-toc",
    subject: "Vật Lý",
    title: "Vật Lý • 1.5 — Chuyển động biến đổi & gia tốc (Biết/Hiểu)",
    question:
      "Đơn vị 1.5: Thế nào là chuyển động biến đổi, khái niệm gia tốc, công thức và đơn vị gia tốc. Tính độ biến thiên vận tốc, gia tốc, phân biệt nhanh dần và chậm dần. Cách tính?",
    explanation:
      "Chuyển động biến đổi là chuyển động có vận tốc thay đổi theo thời gian. Gia tốc là đại lượng đo sự thay đổi vận tốc, bằng độ biến thiên vận tốc trên thời gian, đơn vị mét trên giây bình phương. Công thức: a bằng v trừ v không trên t. Nếu vận tốc tăng, gia tốc cùng chiều vận tốc, chuyển động nhanh dần. Nếu vận tốc giảm, gia tốc ngược chiều vận tốc, chuyển động chậm dần. Ví dụ: xe tăng tốc từ không đến mười mét trên giây trong năm giây, gia tốc bằng hai mét trên giây bình phương, nhanh dần. Xe phanh từ mười mét trên giây về không trong năm giây, gia tốc bằng trừ hai mét trên giây bình phương, chậm dần. Cách tính: lấy vận tốc cuối trừ vận tốc đầu, chia cho thời gian. Hãy chú ý dấu của gia tốc: cùng chiều dương là dương, ngược chiều dương là âm.",
    example:
      "Ví dụ: Vật có vận tốc đầu hai mét trên giây, vận tốc cuối mười mét trên giây, thời gian bốn giây. Gia tốc bằng mười trừ hai trên bốn bằng hai mét trên giây bình phương.",
    tip: "Mẹo: gia tốc cùng chiều vận tốc là nhanh dần, ngược chiều là chậm dần. Nhớ đơn vị mét trên giây bình phương.",
    points: "Phần I (Biết/Hiểu)",
    level: "Hiểu",
    durationSec: 50,
    bullets: ["Biến đổi: vận tốc thay đổi theo t", "a = (v − v0)/t • Đơn vị m/s²", "Cùng chiều v → nhanh dần • Ngược chiều → chậm dần", "Chú ý dấu của gia tốc"],
    animationCue: "Vận tốc tăng dần, gia tốc hiện như mũi tên",
  },
  {
    id: "ly-16-thang-bien-doi-deu",
    subject: "Vật Lý",
    title: "Vật Lý • 1.6 — Chuyển động thẳng biến đổi đều (Biết/Hiểu/Vận dụng)",
    question:
      "Đơn vị 1.6: Định nghĩa chuyển động thẳng biến đổi đều, nhanh dần đều, chậm dần đều, các công thức. Sử dụng công thức tính vận tốc, gia tốc, độ dịch chuyển. Giải bài toán nâng cao. Cách nhớ công thức?",
    explanation:
      "Chuyển động thẳng biến đổi đều là chuyển động thẳng có gia tốc không đổi. Nhanh dần đều là vận tốc tăng đều, gia tốc cùng chiều vận tốc. Chậm dần đều là vận tốc giảm đều, gia tốc ngược chiều vận tốc. Các công thức: vận tốc bằng vận tốc đầu cộng gia tốc nhân thời gian. Độ dịch chuyển bằng vận tốc đầu nhân thời gian cộng một phần hai gia tốc nhân thời gian bình phương. Công thức liên hệ: vận tốc bình phương trừ vận tốc đầu bình phương bằng hai gia tốc nhân độ dịch chuyển. Cách nhớ: v bằng v không cộng at. s bằng v không t cộng một phần hai a t bình phương. v bình phương trừ v không bình phương bằng hai a s. Ví dụ: vật có vận tốc đầu không, gia tốc hai mét trên giây bình phương, sau năm giây vận tốc bằng mười mét trên giây, độ dịch chuyển bằng hai mươi lăm mét. Bài toán nâng cao thường cho độ dịch chuyển và thời gian, yêu cầu tìm gia tốc và vận tốc cuối, hãy dùng hai công thức đầu để giải hệ.",
    example:
      "Ví dụ: Xe phanh từ hai mươi mét trên giây, dừng lại sau năm mươi mét. Gia tốc bằng trừ bốn mét trên giây bình phương. Thời gian phanh bằng năm giây.",
    tip: "Mẹo: chọn chiều dương trước khi tính. Nhớ ba công thức: v, s, và v bình phương.",
    points: "Phần I + Phần III",
    level: "Vận dụng",
    durationSec: 60,
    bullets: ["Biến đổi đều: a không đổi", "v=v0+at • s=v0t+½at² • v²−v0²=2as", "Nhanh dần: a cùng chiều v • Chậm dần: ngược chiều", "Chọn chiều dương trước khi tính"],
    animationCue: "Xe tăng tốc, công thức hiện từng dòng",
  },
  {
    id: "ly-17-roi-tu-do",
    subject: "Vật Lý",
    title: "Vật Lý • 1.7 — Sự rơi tự do (Biết/Hiểu/Vận dụng)",
    question:
      "Đơn vị 1.7: Sự rơi tự do là gì, tính chất, công thức vận tốc và quãng đường, đặc điểm gia tốc rơi tự do. Xác định vận tốc, gia tốc, quãng đường. Giải bài toán nâng cao. Cách nhớ?",
    explanation:
      "Sự rơi tự do là chuyển động của vật chỉ chịu tác dụng của trọng lực, không có lực cản. Tính chất: chuyển động thẳng nhanh dần đều, gia tốc bằng gia tốc rơi tự do g, khoảng chín phẩy tám mét trên giây bình phương, hướng xuống đất. Công thức: vận tốc bằng g nhân thời gian. Quãng đường bằng một phần hai g nhân thời gian bình phương. Vận tốc bình phương bằng hai g nhân quãng đường. Ví dụ: vật rơi từ độ cao hai mươi mét, thời gian rơi bằng căn của hai h trên g, khoảng hai giây, vận tốc chạm đất khoảng hai mươi mét trên giây. Đặc điểm: mọi vật rơi tự do đều có cùng gia tốc g, không phụ thuộc khối lượng, trong chân không. Trong không khí, vật nhẹ rơi chậm hơn vì lực cản. Cách làm: chọn chiều dương xuống, dùng công thức rơi tự do, đừng dùng công thức chuyển động thẳng biến đổi đều với gia tốc khác g.",
    example:
      "Ví dụ: Vật rơi tự do sau ba giây, vận tốc bằng hai mươi chín phẩy bốn mét trên giây, quãng đường bằng bốn mươi bốn phẩy một mét.",
    tip: "Mẹo: g bằng chín phẩy tám, hướng xuống. Mọi vật rơi tự do cùng gia tốc, không phụ thuộc khối lượng.",
    points: "Phần I + Phần III",
    level: "Vận dụng",
    durationSec: 55,
    bullets: ["Rơi tự do: chỉ chịu trọng lực, không lực cản", "v=gt • h=½gt² • v²=2gh", "g≈9,8 m/s², hướng xuống, mọi vật như nhau", "Chọn chiều dương xuống"],
    animationCue: "Vật rơi nhanh dần, thời gian và vận tốc nhảy số",
  },
  {
    id: "ly-19-chuyen-dong-nem",
    subject: "Vật Lý",
    title: "Vật Lý • 1.9 — Chuyển động ném (Biết/Vận dụng)",
    question:
      "Đơn vị 1.9: Phân tích chuyển động ném (ném ngang, ném xiên) thành hai chuyển động thành phần vuông góc. Viết phương trình chuyển động thành phần. Vận dụng vào tình huống đơn giản và bài toán ném xiên, ném ngang. Cách phân tích?",
    explanation:
      "Chuyển động ném được phân tích thành hai chuyển động thành phần vuông góc: chuyển động theo phương ngang là chuyển động thẳng đều, chuyển động theo phương dọc là rơi tự do. Ném ngang: vận tốc ngang không đổi, vận tốc dọc tăng dần do trọng lực. Phương trình: x bằng v không nhân t, y bằng một phần hai g t bình phương. Ném xiên: vận tốc đầu có cả thành phần ngang và dọc. Thành phần ngang là chuyển động thẳng đều, thành phần dọc là chuyển động thẳng biến đổi đều với gia tốc g. Phương trình: x bằng v không x nhân t, y bằng v không y nhân t cộng một phần hai g t bình phương, với g âm nếu chiều dương lên. Ví dụ: ném ngang với vận tốc mười mét trên giây từ độ cao hai mươi mét, thời gian chạm đất bằng hai giây, tầm xa bằng hai mươi mét. Ném xiên với góc bốn mươi lăm độ, tầm xa lớn nhất. Cách làm: phân tích vận tốc đầu thành hai thành phần, viết phương trình từng thành phần, giải hệ để tìm thời gian và tầm xa.",
    example:
      "Ví dụ: Ném ngang từ độ cao năm mét, g bằng mười, thời gian chạm đất bằng một giây. Nếu vận tốc ngang là năm mét trên giây, tầm xa bằng năm mét.",
    tip: "Mẹo: ngang là thẳng đều, dọc là rơi tự do. Viết phương trình từng thành phần rồi giải hệ.",
    points: "Phần I + Phần III",
    level: "Vận dụng",
    durationSec: 60,
    bullets: ["Ném = ngang (thẳng đều) + dọc (rơi tự do)", "Ném ngang: x=v0t, y=½gt²", "Ném xiên: phân tích v0 thành vx, vy", "Viết phương trình từng thành phần"],
    animationCue: "Quỹ đạo ném vẽ thành parabola, hai thành phần tách ra",
  },
  {
    id: "ly-21-tong-hop-luc",
    subject: "Vật Lý",
    title: "Vật Lý • 2.1 — Tổng hợp & phân tích lực, cân bằng lực (Biết/Hiểu/Vận dụng)",
    question:
      "Đơn vị 2.1: Quy tắc hình bình hành, vẽ hình, khái niệm lực cân bằng, không cân bằng. Tổng hợp các lực cùng đường thẳng, phân tích lực thành thành phần vuông góc. Giải bài tập liên quan. Cách vẽ?",
    explanation:
      "Quy tắc hình bình hành: tổng hai lực kề nhau bằng đường chéo của hình bình hành. Vẽ hai lực kề nhau, vẽ hình bình hành, đường chéo là hợp lực. Lực cân bằng là các lực có hợp lực bằng không, vật đứng yên hoặc chuyển động thẳng đều. Lực không cân bằng là hợp lực khác không, vật có gia tốc. Tổng hợp các lực cùng đường thẳng: cùng chiều thì cộng độ lớn, ngược chiều thì trừ độ lớn, giữ hướng của lực lớn hơn. Phân tích lực thành thành phần vuông góc: dùng sin và cos của góc, thành phần ngang bằng F cos alpha, thành phần dọc bằng F sin alpha. Ví dụ: lực mười niutơn hợp với ngang ba mươi độ, thành phần ngang bằng mười nhân cos ba mươi bằng tám phẩy bảy, thành phần dọc bằng mười nhân sin ba mươi bằng năm. Cách làm: vẽ hình trước, ghi góc, dùng sin cos để tính thành phần, đừng tính nhẩm.",
    example:
      "Ví dụ: Hai lực cùng chiều mười và sáu niutơn, hợp lực bằng mười sáu niutơn. Hai lực ngược chiều mười và sáu, hợp lực bằng bốn niutơn theo chiều lực mười.",
    tip: "Mẹo: vẽ hình bình hành trước khi tính. Cùng chiều cộng, ngược chiều trừ. Thành phần: ngang cos, dọc sin.",
    points: "Phần I + Phần III",
    level: "Vận dụng",
    durationSec: 55,
    bullets: ["Hình bình hành: đường chéo = hợp lực", "Cân bằng: hợp lực = 0 • Không cân bằng: ≠ 0", "Cùng đường: cùng chiều +, ngược chiều −", "Phân tích: Fx=F·cosα, Fy=F·sinα"],
    animationCue: "Hình bình hành hiện, hợp lực nhảy ra",
  },
  {
    id: "ly-22-24-dinh-luat-newton",
    subject: "Vật Lý",
    title: "Vật Lý • 2.2–2.4 — Ba định luật Newton (Biết/Hiểu/Vận dụng)",
    question:
      "Đơn vị 2.2-2.4: Định luật 1 Newton, quán tính, định luật 2 Newton và mối quan hệ khối lượng-quán tính, định luật 3 Newton và lực-phản lực. Giải thích hiện tượng và giải bài toán đơn giản. Cách nhớ?",
    explanation:
      "Định luật một Newton: vật đứng yên sẽ đứng yên, vật chuyển động thẳng đều sẽ chuyển động thẳng đều, trừ khi có hợp lực tác dụng. Lực không phải là yếu tố cần thiết để duy trì chuyển động. Quán tính là tính chất giữ nguyên trạng thái chuyển động, khối lượng càng lớn quán tính càng lớn. Định luật hai Newton: gia tốc tỉ lệ thuận với hợp lực, tỉ lệ nghịch với khối lượng, công thức F bằng m a. Khối lượng càng lớn, gia tốc càng nhỏ với cùng lực. Định luật ba Newton: lực và phản lực xuất hiện theo cặp, bằng nhau, ngược chiều, cùng bản chất, tác dụng lên hai vật khác nhau. Ví dụ: người đẩy tường, tường đẩy lại người. Cách giải thích hiện tượng: khi xe phanh gấp, người ngã về trước vì quán tính. Khi xe tăng tốc, người ngả về sau vì quán tính. Bài toán đơn giản: vật khối lượng hai kilôgam chịu hợp lực mười niutơn, gia tốc bằng năm mét trên giây bình phương. Hãy vẽ hình, ghi lực, dùng F bằng m a để tính.",
    example:
      "Ví dụ: Vật khối lượng năm kilôgam, gia tốc hai mét trên giây bình phương, hợp lực bằng mười niutơn. Lực và phản lực bằng nhau, ngược chiều, tác dụng lên hai vật.",
    tip: "Mẹo: F bằng m a. Quán tính tỉ lệ với khối lượng. Lực-phản lực tác dụng lên hai vật khác nhau.",
    points: "Phần I + Phần II",
    level: "Hiểu",
    durationSec: 60,
    bullets: ["ĐL1: giữ nguyên trạng thái, quán tính ∝ m", "ĐL2: F=m·a, a ∝ F, a ∝ 1/m", "ĐL3: lực-phản lực bằng nhau, ngược chiều, 2 vật", "Vẽ hình, ghi lực, dùng F=m·a"],
    animationCue: "Ba định luật hiện như ba thẻ, xe và người minh họa quán tính",
  },
  {
    id: "ly-25-27-trong-luc-ma-sat",
    subject: "Vật Lý",
    title: "Vật Lý • 2.5–2.7 — Trọng lực, lực căng, ma sát, lực cản (Biết/Hiểu)",
    question:
      "Đơn vị 2.5-2.7: Trọng lực, trọng lượng, đặc điểm trọng lực và lực căng, tính trọng lực. Lực ma sát nghỉ và ma sát trượt, đặc điểm, công thức ma sát trượt, hệ số ma sát, tác dụng có lợi và có hại. Lực cản và lực nâng. Cách tính?",
    explanation:
      "Trọng lực là lực hút của Trái Đất, hướng xuống, độ lớn bằng m g. Trọng lượng là độ lớn của trọng lực, đơn vị niutơn. Lực căng xuất hiện khi dây bị kéo, hướng dọc theo dây, bằng trọng lực khi vật cân bằng. Lực ma sát nghỉ xuất hiện khi vật có xu hướng trượt nhưng chưa trượt, độ lớn bằng lực kéo nhưng không vượt quá ma sát trượt tối đa. Lực ma sát trượt xuất hiện khi vật trượt, công thức F bằng mu nhân N, trong đó mu là hệ số ma sát trượt, N là phản lực vuông góc. Hệ số ma sát phụ thuộc vào vật liệu và bề mặt, không phụ thuộc diện tích tiếp xúc. Tác dụng có lợi: giúp đi bộ, cầm nắm, phanh xe. Tác dụng có hại: cản chuyển động, gây mòn, tốn năng lượng. Lực cản của không khí và nước cản chuyển động, tăng theo vận tốc. Lực nâng của chất lỏng đẩy vật lên, bằng trọng lượng chất lỏng bị chiếm chỗ. Ví dụ: vật khối lượng hai kilôgam, g bằng mười, trọng lực bằng hai mươi niutơn. Vật trên mặt ngang, hệ số ma sát không phẩy hai, lực ma sát trượt bằng không phẩy hai nhân hai mươi bằng bốn niutơn.",
    example:
      "Ví dụ: Vật khối lượng năm kilôgam, trọng lực bằng năm mươi niutơn. Hệ số ma sát không phẩy một, lực ma sát trượt bằng năm niutơn. Lực kéo phải lớn hơn năm niutơn thì vật mới trượt.",
    tip: "Mẹo: trọng lực bằng m g. Ma sát trượt bằng mu nhân N. Hệ số ma sát phụ thuộc vật liệu, không phụ thuộc diện tích.",
    points: "Phần I (Biết/Hiểu)",
    level: "Hiểu",
    durationSec: 60,
    bullets: ["Trọng lực: P=m·g, hướng xuống", "Lực căng: dọc dây, cân bằng thì = P", "Ma sát trượt: F=μ·N, μ phụ thuộc vật liệu", "Có lợi: đi bộ, cầm nắm • Có hại: cản, mòn"],
    animationCue: "Vật trượt, ma sát hiện như lực cản ngược chiều",
  },
  {
    id: "ly-28-bai-toan-dong-luc-hoc",
    subject: "Vật Lý",
    title: "Vật Lý • 2.8 — Bài toán động lực học (Vận dụng)",
    question:
      "Đơn vị 2.8: Bài toán thuộc phần Động lực học, vận dụng kiến thức tổng hợp lực, định luật Newton, trọng lực, ma sát để giải bài toán phức hợp. Cách giải từng bước?",
    explanation:
      "Bài toán động lực học là bài toán tổng hợp, yêu cầu dùng nhiều kiến thức cùng lúc. Cách giải từng bước: một, vẽ hình, chọn chiều dương, ghi các lực tác dụng. Hai, phân tích lực thành thành phần nếu cần. Ba, viết phương trình định luật hai Newton theo từng trục: hợp lực bằng m a. Bốn, giải hệ để tìm gia tốc, lực, vận tốc, quãng đường. Ví dụ: vật khối lượng hai kilôgam trên mặt ngang, chịu lực kéo mười niutơn, hệ số ma sát không phẩy một, g bằng mười. Phản lực bằng trọng lực bằng hai mươi. Ma sát bằng không phẩy một nhân hai mươi bằng hai. Hợp lực bằng mười trừ hai bằng tám. Gia tốc bằng tám trên hai bằng bốn. Nếu vật bắt đầu từ đứng yên, sau hai giây vận tốc bằng tám, quãng đường bằng tám. Bài toán khác: vật trên mặt nghiêng, phân tích trọng lực thành hai thành phần, thành phần dọc mặt nghiêng gây gia tốc, thành phần vuông góc cân bằng phản lực. Hãy làm từng bước, đừng bỏ bước vẽ hình và chọn chiều dương.",
    example:
      "Ví dụ: Vật khối lượng năm kilôgam, lực kéo hai mươi niutơn, ma sát năm niutơn. Hợp lực bằng mười lăm, gia tốc bằng ba mét trên giây bình phương. Sau ba giây, vận tốc bằng chín, quãng đường bằng mười ba phẩy năm.",
    tip: "Mẹo: vẽ hình, chọn chiều dương, viết F bằng m a theo từng trục. Đừng quên ma sát và trọng lực.",
    points: "Phần III (Vận dụng)",
    level: "Vận dụng",
    durationSec: 65,
    bullets: ["Bước 1: vẽ hình, chọn chiều dương", "Bước 2: phân tích lực thành thành phần", "Bước 3: F=m·a theo từng trục", "Bước 4: giải hệ tìm a, F, v, s"],
    animationCue: "Vật trên mặt nghiêng, các lực tách thành thành phần",
  },
];

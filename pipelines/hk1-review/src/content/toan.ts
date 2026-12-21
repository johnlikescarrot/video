import type { Segment } from "./types";

/**
 * TOÁN 10 KNTT — MA TRẬN CUỐI HK1 2026-2027 (90 phút, kiểm tra tập trung, tiết 32-33)
 * Nguồn: "MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx"
 * Tổng 34 câu: 12 TNKQ (4 lựa chọn) + 16 Đúng-Sai + 6 Trả lời ngắn.
 * Đối chiếu dạng đề trên vietjack.com/de-kiem-tra-lop-10 và loigiaihay.com/lop-10.
 */
export const TOAN_SEGMENTS: Segment[] = [
  {
    id: "toan-tongquan",
    subject: "Toán",
    title: "Toán • Tổng quan 34 câu — 90 phút",
    question:
      "Đề Toán 10 cuối HK1 gồm 12 trắc nghiệm 4 lựa chọn, 16 câu đúng-sai, 6 câu trả lời ngắn. Năm chương: Mệnh đề-Tập hợp, BPT bậc nhất 2 ẩn, GTLG 0-180 & Hệ thức lượng, Vectơ, Số gần đúng & Số đặc trưng. Chiến lược làm bài thế nào?",
    explanation:
      "Chào các bạn! Đề Toán mười cuối học kỳ một năm học hai ngàn hai mươi sáu hai ngàn hai mươi bảy, thời gian chín mươi phút, gồm ba mươi bốn câu. Dạng một là trắc nghiệm bốn lựa chọn, mười hai câu. Dạng hai là đúng sai, mười sáu câu, chia thành bốn câu lớn mỗi câu bốn ý. Dạng ba là trả lời ngắn, sáu câu. Năm chương: Chương một Mệnh đề và Tập hợp, bốn tiết mỗi chủ đề. Chương hai Bất phương trình bậc nhất hai ẩn và hệ bất phương trình, hai cộng bốn tiết. Chương ba Giá trị lượng giác của góc từ không đến một trăm tám mươi độ và Hệ thức lượng trong tam giác, hai cộng bốn tiết. Chương bốn Vectơ, mười hai tiết, chiếm tỉ trọng lớn nhất. Chương năm Số gần đúng, sai số và Các số đặc trưng của mẫu số liệu, bảy tiết. Chiến lược: làm trắc nghiệm trước, mỗi câu tối đa một phút, câu nào khó bỏ qua. Làm đúng sai bằng cách kiểm tra từng ý, đừng đoán mò. Làm trả lời ngắn cuối cùng, vì cần tính toán. Luôn nháp cẩn thận, vì sai một phép tính là mất điểm. Hãy mang máy tính cầm tay, kiểm tra pin trước khi thi.",
    example:
      "Ví dụ nhịp làm bài: mười hai câu trắc nghiệm trong mười lăm phút. Mười sáu ý đúng sai trong hai mươi lăm phút. Sáu câu trả lời ngắn trong bốn mươi phút. Còn mười phút soát lại. Nếu bạn làm đúng nhịp này, bạn sẽ đủ thời gian cho các câu vận dụng thực tiễn.",
    tip: "Mẹo đạt điểm cao: đọc đề hai lần, gạch chân từ khóa cần, đủ, tương đương, phủ định, đảo. Với đúng sai, hãy thử thay số cụ thể để kiểm tra.",
    points: "10,0đ (34 câu)",
    level: "Tổng hợp",
    durationSec: 90,
    bullets: ["12 TNKQ + 16 Đ-S + 6 TLN = 34 câu", "5 chương: Mệnh đề-Tập hợp • BPT 2 ẩn • GTLG-Hệ thức lượng • Vectơ • Số đặc trưng", "Nhịp: 15p TNKQ + 25p Đ-S + 40p TLN + 10p soát", "Mang máy tính, nháp cẩn thận"],
    animationCue: "Bản đồ 5 chương hiện dần, Vectơ nổi bật nhất",
  },
  {
    id: "toan-c01-menh-de",
    subject: "Toán",
    title: "Toán • Câu 1 — Mệnh đề (TNKQ, Biết)",
    question:
      "Câu 1 TNKQ: Phát biểu mệnh đề phủ định, mệnh đề đảo, mệnh đề tương đương, mệnh đề chứa kí hiệu ∀, ∃, điều kiện cần, đủ, cần và đủ. Xác định đúng/sai của một mệnh đề trong trường hợp đơn giản. Cách làm nhanh?",
    explanation:
      "Mệnh đề là khẳng định có tính đúng hoặc sai, không thể vừa đúng vừa sai. Phủ định là đổi đúng thành sai, sai thành đúng, giữ nguyên phần còn lại. Ví dụ: Mệnh đề Mọi số tự nhiên đều là số nguyên là đúng, phủ định là Tồn tại số tự nhiên không phải là số nguyên là đúng. Đảo là đổi điều kiện và kết luận: Nếu P thì Q đảo thành Nếu Q thì P. Tương đương là cả hai chiều đều đúng: P khi và chỉ khi Q. Mệnh đề chứa kí hiệu với mọi và tồn tại: phủ định của Mọi x thuộc P(x) là Tồn tại x không thuộc P(x), và ngược lại. Điều kiện cần là Q cần cho P, nghĩa là P kéo theo Q. Điều kiện đủ là P đủ cho Q, nghĩa là P kéo theo Q. Cần và đủ là tương đương. Cách làm nhanh: đọc kỹ từ khóa mọi, tồn tại, cần, đủ. Với phủ định, đổi mọi thành tồn tại, đổi tồn tại thành mọi, và phủ định phần sau. Với đảo, đổi vị trí điều kiện và kết luận. Với cần đủ, nhớ mẹo: P đủ cho Q thì P ở trước, Q ở sau, P kéo theo Q. Hãy luyện ba ví dụ mỗi loại, bạn sẽ không bao giờ nhầm.",
    example:
      "Ví dụ: Mệnh đề: Nếu một số chia hết cho sáu thì nó chia hết cho hai. Phủ định: Tồn tại số chia hết cho sáu nhưng không chia hết cho hai. Đảo: Nếu một số chia hết cho hai thì nó chia hết cho sáu, mệnh đề đảo này sai. Tương đương: Một số chia hết cho sáu khi và chỉ khi nó chia hết cho hai và chia hết cho ba.",
    tip: "Bẫy: phủ định của mọi là tồn tại, đừng viết không mọi. Điều kiện cần và đủ là hai chiều, đừng chỉ viết một chiều.",
    points: "0,25đ",
    level: "Biết",
    durationSec: 55,
    bullets: ["Phủ định: đổi đúng↔sai, mọi↔tồn tại", "Đảo: đổi điều kiện ↔ kết luận", "Cần / Đủ / Cần và đủ: P ⇒ Q", "Đọc kỹ từ khóa: mọi, tồn tại, cần, đủ"],
    animationCue: "Hai chiều mũi tên P ⇒ Q hiện và đảo",
  },
  {
    id: "toan-c01-tap-hop",
    subject: "Toán",
    title: "Toán • Câu 1 — Phép toán trên tập hợp (TNKQ + TLN thực tiễn)",
    question:
      "Câu 1 TNKQ + Câu 1 TLN: Nhận biết tập con, hai tập hợp bằng nhau, tập rỗng, kí hiệu. Thực hiện hợp, giao, hiệu, phần bù, dùng biểu đồ Ven. Giải bài toán thực tiễn đếm số phần tử của hợp các tập hợp. Cách giải?",
    explanation:
      "Tập con là mọi phần tử của A đều thuộc B, kí hiệu A là tập con của B. Hai tập hợp bằng nhau khi chúng là tập con của nhau. Tập rỗng không có phần tử. Hợp là các phần tử thuộc ít nhất một tập. Giao là các phần tử thuộc cả hai. Hiệu là các phần tử thuộc tập này nhưng không thuộc tập kia. Phần bù là các phần tử thuộc tập vũ trụ nhưng không thuộc tập con. Biểu đồ Ven là hai vòng tròn chồng nhau, phần chồng là giao, phần ngoài là hợp. Bài toán thực tiễn thường hỏi: lớp có bao nhiêu bạn thích Toán, bao nhiêu thích Văn, bao nhiêu thích cả hai, bao nhiêu thích ít nhất một môn. Công thức: số thích ít nhất một môn bằng số thích Toán cộng số thích Văn trừ số thích cả hai. Ví dụ: lớp bốn mươi bạn, hai mươi lăm thích Toán, hai mươi thích Văn, mười lăm thích cả hai, thì số thích ít nhất một môn là hai mươi lăm cộng hai mươi trừ mười lăm bằng ba mươi. Số không thích môn nào là bốn mươi trừ ba mươi bằng mười. Hãy vẽ Ven trước khi tính, đừng tính nhẩm.",
    example:
      "Ví dụ: Đoàn có một trăm bạn, sáu mươi đăng ký bóng đá, năm mươi đăng ký bóng chuyền, ba mươi đăng ký cả hai. Số đăng ký ít nhất một môn là sáu mươi cộng năm mươi trừ ba mươi bằng tám mươi. Số không đăng ký là hai mươi.",
    tip: "Mẹo: luôn vẽ biểu đồ Ven, điền số vào các vùng, đừng cộng trừ lung tung. Nhớ công thức hợp bằng tổng trừ giao.",
    points: "0,5đ",
    level: "Hiểu",
    durationSec: 55,
    bullets: ["Hợp = ít nhất một • Giao = cả hai • Hiệu = trừ đi", "Ven: chồng = giao, ngoài = hợp", "Công thức: |A∪B| = |A| + |B| − |A∩B|", "Vẽ Ven trước khi tính"],
    animationCue: "Biểu đồ Ven hiện, các vùng số nhảy lên",
  },
  {
    id: "toan-c1-bpt-2-an",
    subject: "Toán",
    title: "Toán • Câu 1a-d — BPT bậc nhất 2 ẩn & hệ BPT (Đ-S)",
    question:
      "Câu 1a-d Đ-S: Thiết lập BPT bậc nhất hai ẩn từ dữ kiện thực tế. Kiểm tra cặp (x0,y0) có phải nghiệm của hệ BPT không. Biểu diễn miền nghiệm trên Oxy, xác định hình dạng đa giác và tọa độ đỉnh. Tìm GTLN/GTNN của F=ax+by. Cách làm từng ý?",
    explanation:
      "Bất phương trình bậc nhất hai ẩn có dạng ax cộng by nhỏ hơn hoặc bằng c, với a, b không đồng thời bằng không. Hệ bất phương trình là nhiều bất phương trình cùng ẩn. Ý a: thiết lập bất phương trình từ dữ kiện, ví dụ mỗi chiếc bánh giá mười nghìn, mỗi chai nước giá năm nghìn, tổng tiền không quá một trăm nghìn, ta viết mười x cộng năm y nhỏ hơn hoặc bằng một trăm nghìn, với x, y là số nguyên không âm. Ý b: kiểm tra cặp số có phải nghiệm không, thay tọa độ vào từng bất phương trình, nếu thỏa tất cả thì là nghiệm, nếu một cái không thỏa thì không phải nghiệm. Ý c: biểu diễn miền nghiệm, vẽ từng đường thẳng, tô nửa mặt phẳng thỏa, phần giao nhau của các nửa mặt phẳng là miền nghiệm, xác định hình dạng đa giác và tọa độ các đỉnh bằng cách giải hệ hai đường thẳng. Ý d: tìm giá trị lớn nhất hoặc nhỏ nhất của biểu thức lợi nhuận F bằng ax cộng by trên miền nghiệm. Nguyên lý: cực trị của hàm tuyến tính trên miền đa giác lồi đạt tại đỉnh, nên chỉ cần tính F tại các đỉnh và so sánh. Ví dụ: F bằng ba x cộng hai y, tính tại ba đỉnh, đỉnh nào lớn nhất thì đó là giá trị lớn nhất.",
    example:
      "Ví dụ: Hệ x cộng y nhỏ hơn hoặc bằng mười, x trừ y nhỏ hơn hoặc bằng bốn, x, y không âm. Miền nghiệm là tứ giác với các đỉnh không, bốn, bảy, ba, ba, không. Tính F bằng hai x cộng y tại các đỉnh, giá trị lớn nhất tại đỉnh bảy, ba bằng mười bảy.",
    tip: "Bẫy: quên điều kiện x, y không âm. Kiểm tra nghiệm phải thay vào tất cả bất phương trình, không chỉ một cái.",
    points: "1,5đ (Câu 1 + Câu 2 TLN)",
    level: "Hiểu",
    durationSec: 70,
    bullets: ["a) Lập BPT từ dữ kiện, nhớ x,y ≥ 0", "b) Thay (x0,y0) vào TẤT CẢ BPT", "c) Vẽ đường thẳng, tô nửa mặt phẳng, giao = miền nghiệm", "d) Cực trị F=ax+by đạt tại ĐỈNH"],
    animationCue: "Mặt phẳng Oxy hiện, các đường thẳng cắt nhau tạo đa giác",
  },
  {
    id: "toan-c02-gtlg",
    subject: "Toán",
    title: "Toán • Câu 2 — GTLG góc 0°–180° (TNKQ, Biết)",
    question:
      "Câu 2 TNKQ: Nhận biết và tính giá trị lượng giác của góc từ 0° đến 180°, tính bằng máy tính cầm tay, nhận biết hệ thức liên hệ giữa hai góc bù nhau, phụ nhau. Cách nhớ nhanh?",
    explanation:
      "Giá trị lượng giác của góc từ không đến một trăm tám mươi độ gồm sin, cos, tan, cot. Sin luôn không âm trong khoảng này, cos âm khi góc lớn hơn chín mươi độ, dương khi nhỏ hơn chín mươi độ. Hệ thức bù nhau: sin của một trăm tám mươi trừ alpha bằng sin alpha, cos của một trăm tám mươi trừ alpha bằng trừ cos alpha. Hệ thức phụ nhau: sin của chín mươi trừ alpha bằng cos alpha, cos của chín mươi trừ alpha bằng sin alpha. Ví dụ: sin một trăm hai mươi độ bằng sin sáu mươi độ bằng căn ba trên hai. Cos một trăm hai mươi độ bằng trừ cos sáu mươi độ bằng trừ một phần hai. Cách làm nhanh: nếu góc lớn hơn chín mươi, đổi sang góc bù, nhớ đổi dấu cos. Nếu góc phụ nhau, đổi sin thành cos và ngược lại. Hãy dùng máy tính để kiểm tra, nhưng nhớ lý thuyết để không bấm nhầm độ và radian. Chế độ máy tính phải là độ, không phải radian.",
    example:
      "Ví dụ: Tính sin một trăm năm mươi độ. Một trăm năm mươi bằng một trăm tám mươi trừ ba mươi, nên sin một trăm năm mươi bằng sin ba mươi bằng một phần hai. Cos một trăm năm mươi bằng trừ cos ba mươi bằng trừ căn ba trên hai.",
    tip: "Mẹo: kiểm tra chế độ máy tính là DEG trước khi bấm. Nhớ sin bù bằng nhau, cos bù đổi dấu.",
    points: "0,25đ",
    level: "Biết",
    durationSec: 50,
    bullets: ["Sin(180°−α)=Sin α • Cos(180°−α)=−Cos α", "Sin(90°−α)=Cos α • Cos(90°−α)=Sin α", "Sin ≥ 0 trên [0°,180°], Cos đổi dấu tại 90°", "Máy tính: chế độ DEG"],
    animationCue: "Vòng tròn đơn vị xoay, góc bù và phụ hiện",
  },
  {
    id: "toan-c03-he-thuc-luong",
    subject: "Toán",
    title: "Toán • Câu 3 — Hệ thức lượng trong tam giác (TNKQ + TLN)",
    question:
      "Câu 3 TNKQ + Câu 3 TLN: Biết định lí cosin, định lí sin, công thức trung tuyến, diện tích tam giác. Giải tam giác và giải bài toán thực tiễn: khoảng cách khi gặp vật cản, chiều cao khi không đo trực tiếp. Cách giải?",
    explanation:
      "Định lí cosin: a bình phương bằng b bình phương cộng c bình phương trừ hai bc cos A. Định lí sin: a trên sin A bằng b trên sin B bằng c trên sin C bằng hai R. Diện tích tam giác bằng một phần hai bc sin A, bằng một phần hai ab sin C, bằng một phần hai ca sin B. Công thức trung tuyến: m bình phương bằng hai b bình phương cộng hai c bình phương trừ a bình phương, tất cả trên bốn. Giải tam giác là tìm các cạnh và góc chưa biết khi biết một số yếu tố. Bài toán thực tiễn: đo khoảng cách giữa hai địa điểm khi gặp vật cản, ta chọn điểm phụ tạo tam giác, đo các cạnh và góc, dùng cosin hoặc sin để tính. Đo chiều cao khi không thể đo trực tiếp, ta đo khoảng cách và góc nâng, dùng tan để tính chiều cao. Ví dụ: muốn đo chiều cao tháp, đứng cách tháp hai mươi mét, đo góc nâng ba mươi độ, chiều cao bằng hai mươi nhân tan ba mươi bằng mười một phẩy năm mét. Hãy vẽ hình trước khi tính, ghi rõ cạnh nào, góc nào.",
    example:
      "Ví dụ: Tam giác ABC có AB bằng năm, AC bằng bảy, góc A bằng sáu mươi độ. BC bình phương bằng hai mươi lăm cộng bốn mươi chín trừ hai nhân năm nhân bảy nhân cos sáu mươi bằng bảy mươi bốn trừ ba mươi lăm bằng ba mươi chín, nên BC bằng sáu phẩy hai. Diện tích bằng một phần hai nhân năm nhân bảy nhân sin sáu mươi bằng mười lăm phẩy một.",
    tip: "Bẫy: nhầm định lí cosin và sin. Biết hai cạnh và góc xen giữa thì dùng cosin. Biết cạnh và góc đối thì dùng sin.",
    points: "0,5đ",
    level: "Hiểu",
    durationSec: 60,
    bullets: ["Cosin: a²=b²+c²−2bc·cosA", "Sin: a/sinA = 2R • S=½bc·sinA", "Vật cản: tạo tam giác phụ, đo cạnh+góc", "Chiều cao: h = d·tan(góc nâng)"],
    animationCue: "Tam giác hiện, các cạnh và góc nhảy số",
  },
  {
    id: "toan-c34-vecto-co-ban",
    subject: "Toán",
    title: "Toán • Câu 3–5 — Khái niệm vectơ, tổng-hiệu, tích với số (TNKQ + Đ-S)",
    question:
      "Câu 3,4,5 TNKQ + Câu 2a-c Đ-S: Hai vectơ cùng phương, cùng hướng, ngược hướng, bằng nhau. Tổng và hiệu hai vectơ, tích một số với một vectơ. Quy tắc ba điểm, hình bình hành, trung điểm, trọng tâm. Cách làm?",
    explanation:
      "Vectơ là đoạn thẳng có hướng, gồm điểm đầu và điểm cuối. Hai vectơ cùng phương khi giá của chúng song song hoặc trùng nhau. Cùng hướng khi cùng chiều, ngược hướng khi ngược chiều. Bằng nhau khi cùng hướng và cùng độ dài. Vectơ không có điểm đầu trùng điểm cuối, độ dài bằng không, cùng phương và cùng hướng với mọi vectơ. Quy tắc ba điểm: vectơ AB bằng vectơ AC cộng vectơ CB, hay vectơ AB cộng vectơ BC bằng vectơ AC. Quy tắc hình bình hành: tổng hai vectơ kề nhau bằng đường chéo. Quy tắc hiệu: vectơ AB trừ vectơ AC bằng vectơ CB. Tích một số với một vectơ: nhân độ dài với số, giữ nguyên hướng nếu số dương, đổi hướng nếu số âm. Tính chất trung điểm: M là trung điểm AB khi vectơ MA cộng vectơ MB bằng vectơ không. Trọng tâm G của tam giác ABC thỏa vectơ GA cộng vectơ GB cộng vectơ GC bằng vectơ không. Câu Đ-S thường cho đẳng thức vectơ và hỏi đúng sai, hãy dùng quy tắc ba điểm và hình bình hành để kiểm tra. Ví dụ: vectơ AB cộng vectơ BA bằng vectơ không là đúng. Vectơ AB bằng vectơ BA là sai vì ngược hướng.",
    example:
      "Ví dụ: Cho hình bình hành ABCD, vectơ AB cộng vectơ AD bằng vectơ AC là đúng theo quy tắc hình bình hành. Vectơ AB trừ vectơ AC bằng vectơ CB là đúng theo quy tắc hiệu.",
    tip: "Mẹo: vẽ hình trước khi tính vectơ. Nhớ vectơ không bằng không, nhưng vectơ không cùng phương với mọi vectơ.",
    points: "0,75đ",
    level: "Hiểu",
    durationSec: 60,
    bullets: ["Cùng phương / cùng hướng / bằng nhau", "Ba điểm: AB+BC=AC • Hình bình hành: AB+AD=AC", "Tích số: k·a, k>0 giữ hướng, k<0 đổi hướng", "Trung điểm & trọng tâm: tổng = 0"],
    animationCue: "Các mũi tên vectơ trượt và cộng nhau",
  },
  {
    id: "toan-c678-toa-do-tich-vo-huong",
    subject: "Toán",
    title: "Toán • Câu 6–8 — Tọa độ vectơ & tích vô hướng (TNKQ + Đ-S)",
    question:
      "Câu 6,7,8 TNKQ + Câu 3a-d Đ-S: Tọa độ vectơ, độ dài vectơ, tích vô hướng bằng tọa độ. Tính AB·AC, độ dài AB, AC, số đo góc hoặc cos A, tìm D để ABCD là hình bình hành, kiểm tra tam giác vuông. Cách tính?",
    explanation:
      "Vectơ AB với A xA yA, B xB yB có tọa độ xB trừ xA, yB trừ yA. Độ dài AB bằng căn của bình phương hiệu x cộng bình phương hiệu y. Tích vô hướng AB nhân AC bằng xAB nhân xAC cộng yAB nhân yAC. Cos góc A bằng tích vô hướng AB nhân AC trên tích độ dài AB nhân AC. Tam giác vuông tại A khi AB nhân AC bằng không. Tứ giác ABCD là hình bình hành khi vectơ AB bằng vectơ DC, hay trung điểm hai đường chéo trùng nhau. Trung điểm M của AB có tọa độ trung bình cộng. Trọng tâm G có tọa độ trung bình cộng của ba đỉnh. Câu Đ-S thường cho tọa độ ba điểm và hỏi tọa độ trung điểm, trọng tâm, tích vô hướng, góc, điểm D. Cách làm: tính vectơ AB, AC trước, rồi tính tích vô hướng, độ dài, cos. Ví dụ: A một hai, B bốn sáu, C bảy ba. Vectơ AB bằng ba bốn, vectơ AC bằng sáu một. Tích vô hướng bằng mười tám cộng bốn bằng hai mươi hai. Độ dài AB bằng năm, AC bằng căn ba mươi bảy. Cos A bằng hai mươi hai trên năm nhân căn ba mươi bảy. Tam giác không vuông vì tích vô hướng khác không. Tìm D để ABCD là hình bình hành: vectơ AB bằng vectơ DC, nên xD bằng xC trừ xAB, yD bằng yC trừ yAB.",
    example:
      "Ví dụ: A không không, B ba bốn, C sáu không. Vectơ AB bằng ba bốn, vectơ AC bằng sáu không. Tích vô hướng bằng mười tám, độ dài AB bằng năm, AC bằng sáu, cos A bằng mười tám trên ba mươi bằng không phẩy sáu, góc A khoảng năm mươi ba độ.",
    tip: "Bẫy: tính vectơ ngược chiều, AB khác BA. Nhớ AB bằng B trừ A, không phải A trừ B.",
    points: "1,25đ + 1,5đ",
    level: "Vận dụng",
    durationSec: 70,
    bullets: ["AB = (xB−xA, yB−yA) • |AB| = √(Δx²+Δy²)", "AB·AC = x1x2+y1y2 • cosA = tích / (|AB||AC|)", "Vuông tại A ⇔ AB·AC=0", "Hình bình hành: AB=DC, trung điểm trùng"],
    animationCue: "Hệ trục Oxy hiện, các điểm và vectơ nhảy tọa độ",
  },
  {
    id: "toan-c910-so-gan-dung",
    subject: "Toán",
    title: "Toán • Câu 9–10 — Số gần đúng & sai số (TNKQ, Biết)",
    question:
      "Câu 9,10 TNKQ: Khái niệm số gần đúng, sai số tuyệt đối, sai số tương đối, số quy tròn với độ chính xác cho trước. Cách làm tròn và đánh giá sai số?",
    explanation:
      "Số gần đúng là số xấp xỉ giá trị thực, sai số tuyệt đối là hiệu giữa số gần đúng và giá trị thực, sai số tương đối là sai số tuyệt đối trên giá trị thực. Độ chính xác cho trước là giới hạn của sai số tuyệt đối. Làm tròn số với độ chính xác d: giữ các chữ số chắc chắn, chữ số tiếp theo quyết định làm tròn lên hay xuống. Ví dụ: số hai phẩy ba bốn năm với độ chính xác không phẩy không một, làm tròn thành hai phẩy ba bốn. Sai số tuyệt đối của số gần đúng a là không vượt quá d. Sai số tương đối là d trên a. Cách làm: đọc kỹ độ chính xác cho trước là bao nhiêu, đếm số chữ số thập phân cần giữ. Ví dụ: đo chiều dài được năm phẩy hai mét với độ chính xác không phẩy một, nghĩa là giá trị thực nằm trong khoảng năm phẩy một đến năm phẩy ba. Hãy dùng máy tính để tính sai số tương đối, nhưng nhớ lý thuyết để không nhầm tuyệt đối và tương đối.",
    example:
      "Ví dụ: Số gần đúng ba phẩy một bốn với độ chính xác không phẩy không một. Sai số tuyệt đối không vượt quá không phẩy không một. Sai số tương đối không vượt quá không phẩy không một trên ba phẩy một bốn, khoảng không phẩy không ba phần trăm.",
    tip: "Mẹo: độ chính xác d bằng không phẩy không một thì giữ một chữ số thập phân. Đừng nhầm số chữ số có nghĩa và số chữ số thập phân.",
    points: "0,5đ",
    level: "Biết",
    durationSec: 50,
    bullets: ["Sai số tuyệt đối ≤ d • Sai số tương đối = d/a", "Làm tròn: giữ chữ số chắc chắn, chữ số sau quyết định", "d=0,01 → giữ 1 chữ số thập phân", "Giá trị thực nằm trong [a−d, a+d]"],
    animationCue: "Trục số hiện, khoảng sai số mở rộng hai phía",
  },
  {
    id: "toan-c11-12-so-dac-trung",
    subject: "Toán",
    title: "Toán • Câu 11–12 — Số đặc trưng xu thế trung tâm & phân tán (TNKQ + Đ-S + TLN)",
    question:
      "Câu 11,12 TNKQ + Câu 4a-d Đ-S + Câu 6 TLN: Số trung bình, trung vị, tứ phân vị, mốt, khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn. Phát hiện giá trị bất thường bằng biểu đồ hộp. Cách tính?",
    explanation:
      "Số trung bình cộng là tổng các số liệu trên số lượng. Trung vị là số ở giữa khi sắp xếp, nếu số lượng chẵn thì là trung bình của hai số giữa. Mốt là số xuất hiện nhiều nhất. Tứ phân vị Q1, Q2, Q3 là các số chia mẫu thành bốn phần bằng nhau, Q2 chính là trung vị. Khoảng biến thiên R bằng max trừ min. Khoảng tứ phân vị IQR bằng Q3 trừ Q1. Phương sai là trung bình của bình phương độ lệch so với trung bình. Độ lệch chuẩn là căn của phương sai. Giá trị bất thường là giá trị nằm ngoài Q1 trừ một phẩy năm IQR và Q3 cộng một phẩy năm IQR. Biểu đồ hộp vẽ hộp từ Q1 đến Q3, đường giữa là trung vị, râu là min và max không bất thường. Câu Đ-S thường cho mẫu số liệu và hỏi khoảng biến thiên, mốt, trung bình, trung vị, tứ phân vị, phương sai, độ lệch chuẩn, giá trị bất thường. Cách làm: sắp xếp mẫu trước, rồi tính từng số. Ví dụ: mẫu hai, bốn, bốn, sáu, tám, mười. Trung bình bằng bốn. Trung vị bằng năm. Mốt bằng bốn. Q1 bằng bốn, Q3 bằng tám, IQR bằng bốn. Khoảng bất thường là bốn trừ sáu bằng trừ hai đến tám cộng sáu bằng mười bốn, nên không có giá trị bất thường. Câu TLN yêu cầu tính Q1, Q2, Q3 hoặc phương sai, độ lệch chuẩn, hãy tính cẩn thận, kiểm tra lại bằng máy tính.",
    example:
      "Ví dụ: Mẫu điểm: năm, sáu, bảy, bảy, tám, chín. Trung bình bằng bảy. Trung vị bằng bảy. Mốt bằng bảy. Phương sai bằng một phẩy năm, độ lệch chuẩn khoảng một phẩy hai. Mẫu này đồng đều, độ lệch chuẩn nhỏ.",
    tip: "Bẫy: quên sắp xếp mẫu trước khi tính trung vị và tứ phân vị. Nhớ công thức IQR và khoảng bất thường.",
    points: "0,75đ + 1,25đ",
    level: "Vận dụng",
    durationSec: 65,
    bullets: ["Trung bình • Trung vị • Mốt • Q1,Q2,Q3", "R=max−min • IQR=Q3−Q1", "Phương sai = TB bình phương độ lệch • s=√phương sai", "Bất thường: ngoài [Q1−1,5IQR, Q3+1,5IQR]"],
    animationCue: "Biểu đồ hộp vẽ dần, giá trị bất thường nhảy ra",
  },
];

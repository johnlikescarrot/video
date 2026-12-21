export interface Topic {
  title: string;
  idea: string;
  example: string;
  answer: string;
  pitfall: string;
}

export interface Course {
  id: string;
  name: string;
  shortName: string;
  color: string;
  matrix: string;
  topics: Topic[];
}

// Lessons and practice items below are original, illustrative study material based on
// the supplied assessment matrices. They are not copied from third-party exam sites.
export const courses: Course[] = [
  {
    id: "literature", name: "Ngữ văn 10", shortName: "VĂN", color: "#ffb86b",
    matrix: "Ma trận cuối HKI Ngữ văn 10 · 2026–2027",
    topics: [
      { title: "Đọc thơ: nhìn tổng thể", idea: "Đọc nhan đề, mạch cảm xúc, bố cục và bước chuyển giọng trước khi phân tích chi tiết. Tóm lược mỗi khổ bằng một cụm từ.", example: "Bài thơ đi từ cảnh chiều yên tĩnh đến nỗi nhớ nhà. Hãy thử chia văn bản thành hai chặng cảm xúc.", answer: "Chặng 1: cảnh chiều; chặng 2: cảnh vật khơi dậy nỗi nhớ. Luôn chứng minh ranh giới bằng từ ngữ trong văn bản.", pitfall: "Không chia bố cục chỉ theo số dòng; phải dựa vào sự vận động của ý và cảm xúc." },
      { title: "Thể thơ, vần và nhịp", idea: "Đếm tiếng mỗi dòng để nhận diện thể thơ; quan sát tiếng cuối để tìm vần; đọc thành tiếng để kiểm tra nhịp.", example: "Dòng 7 tiếng ngắt 3/4 tạo nhịp chậm. Tác dụng có thể là gợi bước đi thong thả, nhưng cần đối chiếu ngữ cảnh.", answer: "Nêu dấu hiệu trước, gọi tên sau, rồi giải thích tác dụng trong mạch cảm xúc cụ thể.", pitfall: "Không khẳng định một nhịp điệu chỉ từ một dòng thơ; hãy kiểm tra mô hình lặp lại." },
      { title: "Hình ảnh và từ ngữ", idea: "Chọn một hình ảnh trung tâm; phân tích sắc thái từ, giác quan được gợi ra và liên tưởng phù hợp.", example: "Một chiếc đèn nhỏ còn sáng trong căn nhà vắng có thể vừa tả thực vừa gợi sự chờ đợi.", answer: "Từ hình ảnh cụ thể, giải thích tầng nghĩa biểu tượng bằng các chi tiết lân cận; không gán nghĩa tùy tiện.", pitfall: "Trích dẫn ngắn, chính xác; tránh kể lại toàn bài thay cho phân tích." },
      { title: "Biện pháp tu từ", idea: "Nhận diện phép tu từ, chỉ đúng từ ngữ tạo phép, phân tích hiệu quả về hình ảnh, nhịp điệu và cảm xúc.", example: "So sánh tiếng mưa với lời thì thầm: tìm hai vế so sánh rồi xem âm thanh ấy làm cảnh vật gần gũi ra sao.", answer: "Cấu trúc trả lời: gọi tên → dẫn chứng → tác dụng trong câu thơ → đóng góp cho chủ đề.", pitfall: "Không dùng câu chung chung 'làm câu thơ sinh động'; phải chỉ ra sinh động như thế nào." },
      { title: "Chủ thể trữ tình và cảm xúc", idea: "Phân biệt người viết với chủ thể đang cất tiếng trong bài; tìm đối tượng hướng tới và tín hiệu cảm xúc trực tiếp.", example: "Đại từ 'ta' có thể là cá nhân hoặc tiếng nói cộng đồng; xem ngữ cảnh và giọng điệu để xác định.", answer: "Dẫn từ xưng hô, động từ cảm xúc, hình ảnh và dấu câu; diễn đạt mức độ cảm xúc có căn cứ.", pitfall: "Không đồng nhất máy móc nhân vật trữ tình với tác giả ngoài đời." },
      { title: "Thông điệp và câu trả lời vận dụng", idea: "Khái quát chủ đề bằng một câu; rút ra bài học cụ thể, liên hệ trải nghiệm thật và nêu hành động khả thi.", example: "Nếu bài thơ gợi lòng biết ơn, hãy nêu một việc nhỏ em sẽ làm thay vì chỉ nói 'em sẽ cố gắng'.", answer: "Một thông điệp có sức thuyết phục gồm ý kiến, căn cứ từ bài thơ và liên hệ cá nhân vừa đủ.", pitfall: "Không biến câu trả lời thành khẩu hiệu hoặc liên hệ xa rời văn bản." },
      { title: "Viết bài thuyết phục: luận đề", idea: "Chọn một thói quen hoặc quan niệm cần điều chỉnh; xác định người đọc và mục tiêu thay đổi.", example: "Đề luyện tập: thuyết phục bạn giảm trì hoãn bài tập. Mở bài đồng cảm, nêu vấn đề và lợi ích của thay đổi.", answer: "Luận đề rõ, không công kích người có thói quen; chỉ phê bình hành vi và tác động của nó.", pitfall: "Đừng chọn đề tài quá rộng như 'sống tốt hơn'; thu hẹp thành hành vi quan sát được." },
      { title: "Thân bài: lí lẽ và bằng chứng", idea: "Triển khai theo biểu hiện → nguyên nhân → hậu quả → lí do nên thay đổi. Mỗi luận điểm có lí lẽ và ví dụ đáng tin.", example: "Trì hoãn làm bài sát hạn khiến thời gian rà soát giảm; đề xuất chia nhiệm vụ lớn thành các phiên 20 phút.", answer: "Dùng tình huống học tập gần gũi, giải thích quan hệ nhân quả và thừa nhận trở ngại thực tế.", pitfall: "Không bịa số liệu hoặc dùng một ví dụ cá biệt để kết luận cho tất cả mọi người." },
      { title: "Kết bài và tiêu chí 4 điểm", idea: "Kết lại lợi ích, đưa ra lời mời hành động nhỏ và giữ giọng tôn trọng. Rà cấu trúc, liên kết, chính tả.", example: "Hãy thử bắt đầu tối nay bằng 15 phút tập trung; sau một tuần, tự đánh giá điều gì đã thay đổi.", answer: "Bài theo ma trận: nhận diện đúng vấn đề (1đ), luận điểm và lí lẽ/bằng chứng (1đ), vận dụng thuyết phục và sáng tạo (2đ). Đây là gợi ý ôn, không thay hướng dẫn chấm chính thức.", pitfall: "Không hứa chắc điểm tuyệt đối; dành thời gian đọc lại và sửa lỗi diễn đạt." }
    ]
  },
  {
    id: "math", name: "Toán 10", shortName: "TOÁN", color: "#72e4d0",
    matrix: "Ma trận Toán 10 KNTT · cuối HKI 2026–2027",
    topics: [
      { title: "Mệnh đề và phủ định", idea: "Mệnh đề là câu khẳng định có giá trị đúng hoặc sai. Phủ định đổi giá trị chân lí; với ∀ và ∃, đổi lượng từ khi phủ định.", example: "P: 'Mọi số nguyên đều dương'. Viết phủ định của P.", answer: "'Có ít nhất một số nguyên không dương.' Phủ định của 'mọi' là 'tồn tại ít nhất một'.", pitfall: "Phủ định lượng từ nhưng giữ nguyên phần vị từ đã làm sai bản chất câu." },
      { title: "Tập hợp và đếm", idea: "Dùng kí hiệu ∈, ⊂, hợp, giao và phần bù đúng đối tượng. Với hai tập hữu hạn: |A∪B|=|A|+|B|−|A∩B|.", example: "Một lớp có 18 bạn thích Toán, 15 thích Văn, 7 thích cả hai. Có bao nhiêu bạn thích ít nhất một môn?", answer: "18+15−7=26 bạn. Trừ giao vì nhóm này đã bị đếm hai lần.", pitfall: "Đọc kĩ 'ít nhất một', 'cả hai' và quy ước tập nền khi lấy phần bù." },
      { title: "Bất phương trình hai ẩn", idea: "Đường biên ax+by=c chia mặt phẳng; thử một điểm để xác định nửa mặt phẳng nghiệm. Hệ là phần giao các miền.", example: "Miền x≥0, y≥0, x+y≤6. Hãy nêu các đỉnh của miền nghiệm.", answer: "Các đỉnh: (0,0), (6,0), (0,6). Thay từng đỉnh vào điều kiện để kiểm tra.", pitfall: "Dùng nét liền khi có dấu ≤ hoặc ≥; nét đứt khi bất đẳng thức nghiêm." },
      { title: "Tối ưu trên miền đa giác", idea: "Với F=ax+by trên miền đa giác lồi, tính F tại mọi đỉnh; so sánh để tìm giá trị lớn nhất/nhỏ nhất.", example: "Trên tam giác đỉnh (0,0), (6,0), (0,6), tìm max F=2x+y.", answer: "F tại các đỉnh là 0, 12, 6; giá trị lớn nhất 12 tại (6,0).", pitfall: "Không kết luận từ một điểm bất kì bên trong; kiểm tra tất cả đỉnh khả thi." },
      { title: "Số liệu và độ phân tán", idea: "Phân biệt số trung bình, trung vị, mốt; đọc tứ phân vị và khoảng biến thiên để mô tả độ phân tán, phát hiện điểm bất thường.", example: "Dữ liệu 2, 3, 3, 4, 18. So sánh trung bình và trung vị để nhận ra ảnh hưởng ngoại lệ.", answer: "Trung vị 3; trung bình 6. Điểm 18 kéo trung bình lên rõ rệt. Kiểm tra thêm biểu đồ hộp trước khi gọi là ngoại lệ.", pitfall: "Một giá trị lớn chưa tự động là dữ liệu sai; nêu tiêu chí và bối cảnh." },
      { title: "Độ chính xác và sai số", idea: "Sai số tuyệt đối Δ=|a−x|; sai số tương đối xấp xỉ Δ/|x|. Làm tròn theo độ chính xác đề bài yêu cầu.", example: "Giá trị gần đúng 19,8 thay cho 20,0. Tính sai số tuyệt đối và tương đối theo giá trị đúng.", answer: "Δ=0,2; sai số tương đối =0,2/20=0,01=1%.", pitfall: "Không nhầm số chữ số thập phân với độ chính xác; ghi đơn vị khi có." },
      { title: "Giá trị lượng giác", idea: "Dùng máy tính đúng chế độ độ (DEG). Ghi nhớ sin(180°−α)=sinα và cos(180°−α)=−cosα.", example: "Tính sin 30°, cos 150° và giải thích quan hệ góc bù.", answer: "sin30°=1/2; cos150°=−cos30°=−√3/2.", pitfall: "Kiểm tra DEG/RAD trước khi bấm máy; làm tròn theo yêu cầu." },
      { title: "Hệ thức lượng tam giác", idea: "Định lí cos: c²=a²+b²−2ab cos C. Diện tích S=½ab sin C; định lí sin liên hệ cạnh với sin góc đối.", example: "Hai cạnh 5 và 7 tạo góc 60°. Tính cạnh đối diện góc đó.", answer: "c²=25+49−70·cos60°=39, nên c=√39.", pitfall: "Gắn đúng cặp cạnh–góc đối; kiểm tra góc dùng trong công thức diện tích." },
      { title: "Vectơ và tọa độ", idea: "Nếu A(x₁,y₁), B(x₂,y₂) thì AB=(x₂−x₁,y₂−y₁); độ dài √(u₁²+u₂²). Cộng vectơ theo từng tọa độ.", example: "A(1,−2), B(4,2). Tìm AB và độ dài AB.", answer: "AB=(3,4), |AB|=5. Trung điểm có tọa độ trung bình hai đầu mút.", pitfall: "Đảo thứ tự điểm sẽ đổi dấu vectơ; phân biệt điểm A với vectơ tọa độ." }
    ]
  },
  {
    id: "physics", name: "Vật lí 10", shortName: "LÝ", color: "#a995ff",
    matrix: "Ma trận Vật lí 10 · PDF Ma_tran_cuoi_HK1_L10",
    topics: [
      { title: "Quãng đường và độ dịch chuyển", idea: "Quãng đường là độ dài toàn lộ trình; độ dịch chuyển là vectơ từ vị trí đầu đến cuối. Hai đại lượng chỉ bằng nhau trong trường hợp đặc biệt.", example: "Đi 3 m về đông rồi 4 m về tây. Tính quãng đường và độ dịch chuyển.", answer: "Quãng đường 7 m; độ dịch chuyển 1 m về tây. Chọn chiều đông dương thì Δx=−1 m.", pitfall: "Không cộng quãng đường có hướng; không bỏ dấu khi tính độ dịch chuyển." },
      { title: "Tốc độ, vận tốc và đồ thị", idea: "Tốc độ trung bình = tổng quãng đường/tổng thời gian. Độ dốc đồ thị độ dịch chuyển–thời gian cho vận tốc.", example: "Đi 120 m trong 20 s; trên đồ thị d–t, vị trí đổi 30 m trong 5 s. Tính hai đại lượng tương ứng.", answer: "Tốc độ trung bình 6 m/s; vận tốc trên đoạn đồ thị có độ dốc 6 m/s (nếu độ dịch chuyển tăng).", pitfall: "Khoảng dừng vẫn tính vào tổng thời gian của cả hành trình." },
      { title: "Gia tốc và chuyển động thẳng đều biến đổi", idea: "a=Δv/Δt. Dùng v=v₀+at và s=v₀t+½at² khi gia tốc không đổi; chọn chiều dương nhất quán.", example: "Xe từ nghỉ, a=2 m/s² trong 5 s. Tìm vận tốc cuối và độ dịch chuyển.", answer: "v=10 m/s; s=25 m. Đơn vị lần lượt m/s và m.", pitfall: "Chậm dần không có nghĩa gia tốc luôn âm; dấu phụ thuộc chiều dương chọn." },
      { title: "Rơi tự do và chuyển động ném", idea: "Bỏ qua cản không khí, vật rơi có gia tốc g hướng xuống. Ném ngang: chuyển động ngang đều, thẳng đứng rơi tự do độc lập.", example: "Vật ném ngang từ độ cao h. Viết thời gian rơi và tầm xa theo v₀, g, h.", answer: "t=√(2h/g), tầm xa L=v₀√(2h/g), nếu bỏ qua cản không khí.", pitfall: "Không dùng vận tốc ngang để tính thời gian rơi; tách hai phương vuông góc." },
      { title: "Tổng hợp lực và Newton", idea: "Tổng hợp lực theo vectơ. Định luật II: ΣF=ma; định luật I mô tả trạng thái khi hợp lực bằng không.", example: "Vật khối lượng 2 kg chịu hợp lực 6 N theo phương ngang. Tính gia tốc.", answer: "a=F/m=3 m/s² cùng hướng hợp lực.", pitfall: "Vẽ sơ đồ mọi lực trước khi viết phương trình; không cộng lực cân bằng sai hướng." },
      { title: "Lực – ma sát – ứng dụng", idea: "Trọng lực P=mg; lực ma sát trượt thường có độ lớn μN. Cặp lực–phản lực tác dụng lên hai vật khác nhau.", example: "Vật 2 kg trên mặt ngang, lấy g=9,8 m/s². Tính trọng lượng; nếu μ=0,2 và N=mg, tính ma sát trượt.", answer: "P=19,6 N; Fms=0,2×19,6=3,92 N. Chiều ma sát ngược chiều trượt tương đối.", pitfall: "Lực và phản lực không triệt tiêu trên cùng một vật; phân biệt ma sát nghỉ với ma sát trượt." }
    ]
  },
  {
    id: "english", name: "Tiếng Anh 10", shortName: "ENGLISH", color: "#ff86ad",
    matrix: "_K10_MA TRẬN CK1 · Nghe, ngôn ngữ, đọc, viết, nói",
    topics: [
      { title: "Listening: bắt ý chính", idea: "Đọc lựa chọn trước, dự đoán từ khóa, nghe lần một để nắm chủ đề và người nói; lần hai ghi chi tiết và kiểm tra phủ định.", example: "Practice context: a family plans a weekend activity. Listen for who, when, reason, and final decision.", answer: "Mark true/false only after checking the complete statement. A correct detail can still be paired with a wrong reason.", pitfall: "Do not choose an answer just because you hear one matching word; listen for paraphrase and contrast." },
      { title: "Listening: chi tiết và suy luận", idea: "Ghi số, thời gian, địa điểm và ý định. Với hội thoại khoảng 200–230 từ, phân biệt thông tin nói trực tiếp với suy luận.", example: "A student says, 'I used to waste paper, but now I bring a reusable notebook.' What changed?", answer: "The student changed a habit to reduce waste. The answer paraphrases the message rather than repeats every word.", pitfall: "Beware of distractors repeating a speaker's first idea before they correct it." },
      { title: "Vocabulary in context", idea: "Dùng từ đứng cạnh, tiền tố/hậu tố và sắc thái câu để chọn nghĩa. Ôn chủ đề family life, environment, music, community, inventions.", example: "The volunteers collected litter to keep the river ___. Choose a word that fits meaning and grammar.", answer: "'Clean' fits: keep + object + adjective. The sentence means the volunteers wanted the river free of rubbish.", pitfall: "Check collocation and part of speech, not just a dictionary meaning." },
      { title: "Grammar: tenses and passive", idea: "Xác định mốc thời gian và quan hệ trước–sau. Bị động: be + past participle, giữ thì của be và tân ngữ phù hợp.", example: "Rewrite: People recycle these bottles every week. Then complete: She ___ (finish) before we arrived.", answer: "These bottles are recycled every week. She had finished before we arrived.", pitfall: "Keep subject–verb agreement and tense; the passive agent is optional when unimportant." },
      { title: "Grammar: clauses, infinitive and gerund", idea: "Dùng liên từ đúng quan hệ ý; học động từ đi với to-infinitive hoặc gerund theo cụm, không đoán theo tiếng Việt.", example: "Join: 'It was raining. We walked to school.' Complete: They enjoy ___ (volunteer).", answer: "It was raining, but we walked to school. They enjoy volunteering.", pitfall: "A comma alone cannot join two independent clauses; memorize common verb patterns." },
      { title: "Reading: cloze và comprehension", idea: "Đọc câu trước/sau chỗ trống, xác định loại từ và liên kết. Với bài 250–280 từ, đọc câu hỏi rồi định vị bằng từ đồng nghĩa.", example: "A passage says a community garden gives neighbors fresh food and a place to meet. What are its two benefits?", answer: "Fresh food and social connection. Support each answer with the relevant passage sentence.", pitfall: "Do not import outside knowledge; answer from the passage and distinguish main idea from one detail." },
      { title: "Writing: sắp xếp và đoạn 150–180 từ", idea: "Sắp xếp theo mở–triển khai–kết; theo dõi đại từ, từ nối, trình tự thời gian. Đoạn văn cần chủ đề, ví dụ và kết luận.", example: "Write about one practical way students can help their community. Plan topic sentence, two actions, result, closing.", answer: "Aim for 150–180 words as specified by the matrix. Check paragraph unity, linking words, verb tense and spelling.", pitfall: "Do not write a list of disconnected ideas or exceed the target without a reason." },
      { title: "Speaking: trả lời và trình bày", idea: "Trả lời cá nhân bằng câu đầy đủ; mở rộng bằng reason/example. Với chủ đề, nêu quan điểm, hai ý hỗ trợ, ví dụ và kết luận.", example: "Prompt: How can inventions make daily life better? Give one benefit and one limitation.", answer: "Use a clear structure: 'I think… because… For example… However… Overall…' Speak slowly and stay on topic.", pitfall: "Avoid memorized answers that do not address the exact question; pronunciation clarity matters more than speed." }
    ]
  }
];

export const lessonsPerTopic = 4;
export const totalLessonCards = courses.reduce((sum, course) => sum + course.topics.length * lessonsPerTopic, 0);

export type Subject = 'VĂN HỌC' | 'TOÁN' | 'VẬT LÝ' | 'TIẾNG ANH';

export type StudyCard = {
  subject: Subject;
  chapter: string;
  title: string;
  prompt: string;
  explanation: string;
  takeaway: string;
  seconds: number;
};

// Original review prompts written from the attached assessment matrices.
// These are practice material, not copied or claimed to be official exam questions.
const groups: Array<{subject: Subject; cards: Omit<StudyCard, 'subject' | 'seconds'>[]}> = [
  {
    subject: 'VĂN HỌC',
    cards: [
      {chapter:'ĐỌC HIỂU THƠ', title:'Nhận diện thể thơ và bố cục', prompt:'Khi đọc một bài thơ mới, đâu là hai dấu hiệu đầu tiên giúp em nhận diện thể thơ?', explanation:'Quan sát số tiếng mỗi dòng, cách tổ chức dòng/khổ và nhịp điệu; sau đó xác định mạch cảm xúc để chia bố cục.', takeaway:'Nêu dấu hiệu cụ thể trong văn bản, đừng chỉ gọi tên thể thơ.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Từ ngữ và hình ảnh', prompt:'Một hình ảnh thơ được lặp lại nhiều lần thường có thể gợi điều gì?', explanation:'Sự lặp lại có thể tạo liên kết, nhấn mạnh cảm xúc hoặc biến hình ảnh thành biểu tượng. Cần đọc nó trong toàn mạch thơ.', takeaway:'Nêu hình ảnh → sắc thái gợi ra → vai trò trong chủ đề.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Vần, nhịp và âm hưởng', prompt:'Nhịp thơ nhanh, ngắt ngắn có thể tạo hiệu quả gì?', explanation:'Có thể gợi sự gấp gáp, dồn dập hoặc vui tươi; hiệu quả phụ thuộc từ ngữ, dấu câu và ngữ cảnh.', takeaway:'Dẫn một nhịp ngắt thực tế rồi giải thích tác dụng.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Biện pháp tu từ', prompt:'Khi gặp phép so sánh trong thơ, em cần phân tích những thành phần nào?', explanation:'Xác định hai đối tượng được đặt cạnh nhau, nét tương đồng và cảm xúc/ý nghĩa mà cách so sánh làm nổi bật.', takeaway:'Không dừng ở việc gọi tên biện pháp.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Chủ thể trữ tình', prompt:'Chủ thể trữ tình có luôn đồng nhất với tác giả ngoài đời không?', explanation:'Không nhất thiết. Đó là tiếng nói/cái tôi được thể hiện trong văn bản; cần căn cứ vào đại từ, điểm nhìn và cảm xúc.', takeaway:'Phân biệt người nói trong thơ với tiểu sử tác giả.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Đối tượng trữ tình', prompt:'Ai hoặc điều gì đang được hướng tới trong lời thơ?', explanation:'Đối tượng có thể là con người, cảnh vật, kí ức, quê hương hay một ý niệm; tìm qua lời gọi, hình ảnh và mạch cảm xúc.', takeaway:'Trả lời bằng chứng cứ trong văn bản.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Giọng điệu và cảm xúc', prompt:'Nêu một cách phân biệt giọng điệu với cảm xúc trong thơ.', explanation:'Cảm xúc là trạng thái tình cảm; giọng điệu là sắc thái lời thơ truyền đến người đọc, như tha thiết, trầm lắng hay mỉa mai.', takeaway:'Giải thích sự biến chuyển cảm xúc qua các khổ.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Giá trị thẩm mĩ', prompt:'Một từ ngữ giàu sức gợi có thể đóng góp gì cho câu thơ?', explanation:'Nó có thể tạo hình, tạo âm, khơi liên tưởng và hàm chứa thái độ. Hãy thay từ đó bằng từ trung tính để thử nhận ra khác biệt.', takeaway:'Giải thích tác dụng trong đúng ngữ cảnh.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Cảm hứng chủ đạo', prompt:'Cảm hứng chủ đạo khác một cảm xúc thoáng qua như thế nào?', explanation:'Cảm hứng chủ đạo chi phối toàn bài, kết nối hình ảnh, giọng điệu và suy tưởng; nó không chỉ là một từ cảm xúc rời rạc.', takeaway:'Tổng hợp nhiều dấu hiệu, không suy đoán từ một câu.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Chủ đề và thông điệp', prompt:'Viết một câu nêu thông điệp mà không biến nó thành lời khuyên chung chung.', explanation:'Gắn thông điệp với hình ảnh hoặc tình huống trung tâm của bài, nêu điều tác phẩm khơi gợi về con người/cuộc sống.', takeaway:'Thông điệp cần có căn cứ văn bản.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Liên hệ tác phẩm', prompt:'Khi so sánh hai bài thơ, em nên chọn điểm chung nào?', explanation:'Chọn một trục rõ như tình yêu thiên nhiên, kí ức hoặc cách tạo nhạc điệu; sau đó chỉ ra cả tương đồng lẫn khác biệt.', takeaway:'So sánh có tiêu chí, không kể lại hai bài.'},
      {chapter:'ĐỌC HIỂU THƠ', title:'Câu hỏi vận dụng', prompt:'Làm sao để rút ra bài học cá nhân mà không xa rời bài thơ?', explanation:'Nêu chi tiết khơi gợi suy nghĩ, diễn giải ý nghĩa của chi tiết rồi liên hệ bằng một hành động hoặc lựa chọn cụ thể.', takeaway:'Liên hệ chân thực, có giới hạn và có dẫn cứ.'},
      {chapter:'VIẾT THUYẾT PHỤC', title:'Chọn vấn đề và đối tượng', prompt:'Trước khi viết bài thuyết phục bỏ một thói quen, em cần xác định gì?', explanation:'Chọn thói quen/quan niệm đủ cụ thể, xác định người đọc và mục đích; tránh quy chụp mọi người trẻ.', takeaway:'Đúng kiểu bài, rõ đối tượng và mục tiêu.'},
      {chapter:'VIẾT THUYẾT PHỤC', title:'Mở bài và luận điểm', prompt:'Một mở bài thuyết phục nên làm được những việc gì?', explanation:'Gợi vấn đề, gọi tên thói quen/quan niệm và nêu hướng trao đổi với thái độ tôn trọng.', takeaway:'Luận điểm rõ, trình tự hợp lí.'},
      {chapter:'VIẾT THUYẾT PHỤC', title:'Lí lẽ, bằng chứng, giải pháp', prompt:'Làm thế nào để bài viết không biến thành lời trách móc?', explanation:'Giải thích nguyên nhân, dùng ví dụ đáng tin, thừa nhận khó khăn khi thay đổi rồi đề xuất bước nhỏ khả thi.', takeaway:'Cảm thông + lí lẽ + bằng chứng + giải pháp.'},
    ],
  },
  {
    subject: 'TOÁN',
    cards: [
      {chapter:'MỆNH ĐỀ & TẬP HỢP', title:'Phủ định mệnh đề', prompt:'Phủ định của “mọi số thực x đều có x² ≥ 0” là gì?', explanation:'Đổi “mọi” thành “tồn tại” và phủ định tính chất: tồn tại x thực sao cho x² < 0. Mệnh đề phủ định này sai.', takeaway:'Khi phủ định lượng từ, đổi ∀ ↔ ∃.'},
      {chapter:'MỆNH ĐỀ & TẬP HỢP', title:'Điều kiện cần và đủ', prompt:'Nếu P kéo theo Q, P là điều kiện gì của Q?', explanation:'P là điều kiện đủ để có Q; Q là điều kiện cần của P. Chiều mũi tên là chìa khóa.', takeaway:'Viết lại mệnh đề bằng ký hiệu trước khi kết luận.'},
      {chapter:'MỆNH ĐỀ & TẬP HỢP', title:'Phép toán tập hợp', prompt:'Nêu cách hiểu A ∩ B và A ∪ B.', explanation:'Giao gồm phần tử thuộc cả hai tập; hợp gồm phần tử thuộc ít nhất một tập.', takeaway:'Vẽ sơ đồ Ven trước khi xử lí bài đếm.'},
      {chapter:'BẤT PHƯƠNG TRÌNH', title:'Miền nghiệm nửa mặt phẳng', prompt:'Với 2x + y ≤ 6, đường biên cần vẽ là đường nào?', explanation:'Vẽ 2x + y = 6, thử điểm (0,0): thỏa bất đẳng thức nên tô phía chứa gốc tọa độ; đường biên liền.', takeaway:'Thử điểm và phân biệt < với ≤.'},
      {chapter:'BẤT PHƯƠNG TRÌNH', title:'Hệ bất phương trình', prompt:'Miền nghiệm của hệ được xác định như thế nào?', explanation:'Vẽ từng nửa mặt phẳng, lấy phần giao của tất cả các miền; kiểm tra các đỉnh bằng cách thế vào điều kiện.', takeaway:'Giao miền, không phải hợp miền.'},
      {chapter:'BẤT PHƯƠNG TRÌNH', title:'Tối ưu tuyến tính', prompt:'Muốn tìm max F = ax + by trên miền đa giác, cần kiểm tra đâu?', explanation:'Nếu miền nghiệm bị chặn, giá trị cực trị đạt tại một đỉnh; tính F tại từng đỉnh rồi so sánh.', takeaway:'Liệt kê mọi đỉnh khả thi, kể cả giao với trục.'},
      {chapter:'TAM GIÁC', title:'Giá trị lượng giác', prompt:'Em sẽ kiểm tra dấu của sin và cos trên góc từ 0° đến 180° bằng cách nào?', explanation:'Dùng vị trí trên nửa đường tròn lượng giác: sin không âm; cos dương ở góc nhọn, bằng 0 tại 90°, âm ở góc tù.', takeaway:'Đặt máy tính đúng chế độ độ (DEG).'},
      {chapter:'TAM GIÁC', title:'Định lí côsin', prompt:'Khi biết hai cạnh và góc xen giữa, công thức nào tìm cạnh còn lại?', explanation:'Dùng c² = a² + b² − 2ab cos C. Kiểm tra góc C là góc đối diện cạnh c.', takeaway:'Vẽ hình, gắn đúng cạnh đối diện góc.'},
      {chapter:'TAM GIÁC', title:'Định lí sin & diện tích', prompt:'Nếu biết một cạnh và góc đối diện, hệ thức nào hữu ích?', explanation:'Định lí sin: a/sin A = b/sin B = c/sin C. Diện tích có thể tính bằng S = 1/2 ab sin C.', takeaway:'Chọn công thức theo dữ kiện đã biết.'},
      {chapter:'VECTƠ', title:'Quy tắc cộng và trừ', prompt:'Quy tắc ba điểm biểu diễn vectơ AB + BC là gì?', explanation:'AB + BC = AC. Với hiệu, đổi thành cộng với vectơ đối: AB − AC = CB.', takeaway:'Đồng nhất điểm đầu/cuối trước khi rút gọn.'},
      {chapter:'VECTƠ', title:'Tọa độ vectơ', prompt:'A(−1, 2), B(3, 5). Tọa độ vectơ AB?', explanation:'Lấy tọa độ B trừ tọa độ A: (3−(−1), 5−2) = (4,3); độ dài là 5.', takeaway:'Luôn lấy cuối trừ đầu.'},
      {chapter:'VECTƠ', title:'Tích vô hướng', prompt:'Điều kiện tọa độ để hai vectơ (a,b) và (c,d) vuông góc?', explanation:'Tích vô hướng bằng 0: ac + bd = 0. Nếu cần góc, kết hợp với công thức cosθ = u·v/(|u||v|).', takeaway:'Kiểm tra độ dài khác 0 khi dùng công thức cos.'},
      {chapter:'THỐNG KÊ', title:'Số gần đúng và sai số', prompt:'Một số đo được làm tròn đến hàng phần mười thì độ chính xác thường được hiểu thế nào?', explanation:'Sai số làm tròn tuyệt đối không vượt quá nửa đơn vị của hàng làm tròn: 0,05 trong trường hợp này.', takeaway:'Đọc đúng yêu cầu độ chính xác trước khi làm tròn.'},
      {chapter:'THỐNG KÊ', title:'Trung bình, trung vị, mốt', prompt:'Khi dữ liệu có một giá trị ngoại lệ rất lớn, số đo trung tâm nào thường ít bị kéo lệch?', explanation:'Trung vị thường bền vững hơn số trung bình; mốt cho biết giá trị xuất hiện nhiều nhất.', takeaway:'Chọn số đặc trưng phù hợp câu hỏi và phân bố.'},
      {chapter:'THỐNG KÊ', title:'Độ phân tán & ngoại lệ', prompt:'Khoảng tứ phân vị được tính ra sao và giúp ích gì?', explanation:'IQR = Q3 − Q1; quy tắc 1,5 IQR thường dùng để rà soát giá trị ngoại lệ.', takeaway:'Sắp xếp dữ liệu trước khi xác định tứ phân vị.'},
    ],
  },
  {
    subject: 'VẬT LÝ',
    cards: [
      {chapter:'ĐỘNG HỌC', title:'Quãng đường và độ dịch chuyển', prompt:'Đi một vòng tròn rồi trở về điểm xuất phát: quãng đường và độ dịch chuyển có bằng nhau không?', explanation:'Quãng đường là tổng độ dài đường đi; độ dịch chuyển là vectơ từ vị trí đầu đến cuối. Ở đây độ dịch chuyển bằng 0.', takeaway:'Phân biệt đại lượng vô hướng với vectơ.'},
      {chapter:'ĐỘNG HỌC', title:'Tốc độ và vận tốc', prompt:'Trong 10 giây, vật đi được 30 m. Tốc độ trung bình?', explanation:'v_tb = s/t = 30/10 = 3 m/s. Vận tốc còn mang hướng và liên hệ với độ dịch chuyển.', takeaway:'Đơn vị SI: m/s; chú ý đổi đơn vị.'},
      {chapter:'ĐỘNG HỌC', title:'Đồ thị độ dịch chuyển–thời gian', prompt:'Trên đồ thị d–t, đại lượng nào được biểu diễn bởi độ dốc?', explanation:'Độ dốc bằng Δd/Δt, tức vận tốc trên đoạn thẳng đó. Độ dốc âm biểu thị chiều vận tốc âm.', takeaway:'Đọc trục và đơn vị trước khi lấy độ dốc.'},
      {chapter:'ĐỘNG HỌC', title:'Gia tốc', prompt:'Vận tốc đổi từ 4 m/s lên 10 m/s trong 3 s. Gia tốc trung bình?', explanation:'a = Δv/Δt = (10−4)/3 = 2 m/s².', takeaway:'Dấu của gia tốc phụ thuộc chiều quy ước.'},
      {chapter:'ĐỘNG HỌC', title:'Chuyển động biến đổi đều', prompt:'Khi biết v₀, a và t, công thức nào tìm vận tốc?', explanation:'v = v₀ + at. Độ dịch chuyển có thể dùng d = v₀t + 1/2at² nếu gia tốc không đổi.', takeaway:'Ghi đại lượng đã biết và dấu trước khi thế số.'},
      {chapter:'ĐỘNG HỌC', title:'Rơi tự do', prompt:'Bỏ qua sức cản không khí, các vật rơi gần mặt đất có gia tốc như thế nào?', explanation:'Cùng gia tốc rơi tự do g hướng xuống, xấp xỉ 9,8 m/s²; chọn trục và dấu thống nhất.', takeaway:'Tách điều kiện lí tưởng khỏi tình huống có lực cản.'},
      {chapter:'ĐỘNG HỌC', title:'Chuyển động ném', prompt:'Trong mô hình ném ngang không cản không khí, hai chuyển động thành phần là gì?', explanation:'Ngang: chuyển động đều; thẳng đứng: rơi tự do. Hai phương độc lập nhưng dùng chung thời gian.', takeaway:'Phân tích theo trục x, y rồi ghép kết quả.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Tổng hợp lực', prompt:'Hai lực vuông góc 3 N và 4 N có hợp lực độ lớn bao nhiêu?', explanation:'R = √(3² + 4²) = 5 N, hướng theo đường chéo hình bình hành.', takeaway:'Chỉ dùng định lí Pitago khi hai lực vuông góc.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Định luật I Newton', prompt:'Khi hợp lực bằng 0, vật đang chuyển động sẽ ra sao?', explanation:'Vật giữ nguyên vận tốc: đứng yên hoặc chuyển động thẳng đều. Lực không cần thiết để duy trì chuyển động đều.', takeaway:'Hợp lực bằng 0 không đồng nghĩa vật đứng yên.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Định luật II Newton', prompt:'Với khối lượng 2 kg chịu hợp lực 6 N, gia tốc là bao nhiêu?', explanation:'a = F_net/m = 6/2 = 3 m/s², cùng hướng với hợp lực.', takeaway:'Dùng hợp lực, không dùng riêng một lực bất kì.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Định luật III Newton', prompt:'Lực và phản lực có triệt tiêu nhau trên một vật không?', explanation:'Không: chúng tác dụng lên hai vật khác nhau, bằng độ lớn và ngược hướng, xuất hiện đồng thời.', takeaway:'Vẽ riêng sơ đồ lực cho từng vật.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Trọng lực và lực căng', prompt:'Một vật 2 kg gần mặt đất có trọng lượng xấp xỉ bao nhiêu?', explanation:'P = mg ≈ 2 × 9,8 = 19,6 N, hướng thẳng đứng xuống.', takeaway:'Khối lượng đo bằng kg; trọng lượng là lực đo bằng N.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Ma sát', prompt:'Lực ma sát trượt thường hướng như thế nào?', explanation:'Nó song song mặt tiếp xúc và ngược chiều chuyển động trượt tương đối; độ lớn mô hình đơn giản f = μN.', takeaway:'Đừng nhầm ma sát nghỉ với ma sát trượt.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Lực cản và lực nâng', prompt:'Một vật chuyển động trong chất lưu, lực cản thường phụ thuộc yếu tố nào?', explanation:'Tốc độ tương đối, hình dạng, diện tích đặc trưng và tính chất chất lưu; hướng ngược chuyển động tương đối.', takeaway:'Nêu điều kiện mô hình trước khi dùng công thức.'},
      {chapter:'ĐỘNG LỰC HỌC', title:'Sơ đồ lực & mặt phẳng nghiêng', prompt:'Bước đầu tiên khi giải bài vật trên mặt phẳng nghiêng?', explanation:'Cô lập vật, vẽ đầy đủ lực rồi chọn trục song song/vuông góc mặt phẳng; phân tích trọng lực theo hai trục.', takeaway:'Kiểm tra dấu, đơn vị và chiều gia tốc.'},
    ],
  },
  {
    subject: 'TIẾNG ANH',
    cards: [
      {chapter:'LISTENING', title:'Nghe ý chính', prompt:'What should you do before listening to a 200-word dialogue?', explanation:'Read the task, predict the topic and identify what information each question asks for. Do not try to translate every word.', takeaway:'Listen once for gist; listen again for evidence.'},
      {chapter:'LISTENING', title:'True / False evidence', prompt:'A statement sounds plausible but is not mentioned. Should you mark it True?', explanation:'No. Base the answer on what the recording says, not what seems likely. Watch for changed names, numbers and negatives.', takeaway:'Keep a short evidence note for each choice.'},
      {chapter:'LISTENING', title:'Multiple-choice listening', prompt:'How can you handle four answer options efficiently?', explanation:'Underline the key difference among options, listen for paraphrases, then eliminate distractors unsupported by the audio.', takeaway:'The correct option may use a synonym, not the same words.'},
      {chapter:'VOCABULARY', title:'Meaning in context', prompt:'How do context clues help with an unfamiliar word?', explanation:'Use nearby examples, contrast markers, cause-and-effect clues and the sentence role; test the candidate meaning in the whole passage.', takeaway:'Do not choose a word only because it shares a familiar root.'},
      {chapter:'VOCABULARY', title:'Collocations', prompt:'Why learn “make a contribution” as a phrase?', explanation:'English word partnerships are conventional; learning chunks supports accurate choices in the themes of community and family life.', takeaway:'Record the full phrase and one original example.'},
      {chapter:'GRAMMAR', title:'Tense and time markers', prompt:'Which clues help select a tense in a sentence?', explanation:'Look for time expressions, sequence of events, duration and whether the action is complete or ongoing.', takeaway:'Choose meaning first, then check verb form.'},
      {chapter:'GRAMMAR', title:'Passive voice', prompt:'Change “People designed the device in 2020” to the passive.', explanation:'“The device was designed in 2020.” Move the object to subject position and use be + past participle.', takeaway:'Keep the original tense in the auxiliary verb.'},
      {chapter:'GRAMMAR', title:'Compound sentences', prompt:'What does a coordinating conjunction connect?', explanation:'It joins grammatical units of equal status, such as two independent clauses: “We planned the event, and volunteers arrived early.”', takeaway:'Use a comma before the conjunction when joining full clauses.'},
      {chapter:'GRAMMAR', title:'Infinitive or gerund', prompt:'Why is “to help” correct in “They decided ___”?', explanation:'The verb decide is commonly followed by a to-infinitive: decided to help. Other verbs take gerunds; learn patterns in context.', takeaway:'Build a verb-pattern list from class examples.'},
      {chapter:'READING', title:'Cloze: word choice', prompt:'What should you check before choosing a missing word?', explanation:'Grammar fit, collocation, meaning, reference words and the logical connection to neighboring sentences.', takeaway:'Read the entire paragraph, not just the blank.'},
      {chapter:'READING', title:'Scanning for details', prompt:'Which reading strategy finds a date or a name quickly?', explanation:'Scanning: move through the text looking for a distinctive keyword, number or synonym rather than reading every line closely.', takeaway:'Return to the sentence and verify the meaning.'},
      {chapter:'READING', title:'Inference and paraphrase', prompt:'A question paraphrases a sentence. What should you compare?', explanation:'Compare the claim with the whole relevant sentence and surrounding context; watch for scope words such as all, some, only and most.', takeaway:'Reject answers that overstate the passage.'},
      {chapter:'WRITING', title:'Logical ordering', prompt:'What clues help order sentences in a short email?', explanation:'Greetings and pronouns, time sequence, cause and result, topic sentences and closing phrases.', takeaway:'Check every transition after arranging.'},
      {chapter:'WRITING', title:'A 150–180 word paragraph', prompt:'How can you keep a short essay focused?', explanation:'Use a clear opening, two or three developed points with examples, and a concise conclusion; track word count and tense consistency.', takeaway:'Plan topic sentence → support → link.'},
      {chapter:'SPEAKING', title:'Personal response and topic talk', prompt:'What can you say if you need a moment to think?', explanation:'Use a natural starter such as “Let me think for a moment,” then answer directly, add one reason and one concrete example.', takeaway:'Speak clearly; a structured answer beats memorized filler.'},
    ],
  },
];

export const cards: StudyCard[] = groups.flatMap(({subject, cards: subjectCards}) =>
  subjectCards.map((card) => ({...card, subject, seconds: 96})),
);

export const TARGET_SECONDS = cards.reduce((total, card) => total + card.seconds, 0);
export const FPS = 12;
export const WIDTH = 1280;
export const HEIGHT = 720;

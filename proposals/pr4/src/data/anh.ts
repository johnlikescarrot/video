import type {SceneItem} from './types';

/** TIẾNG ANH 10 cuối CK1 — bám ma trận _K10: Nghe 20% · Ngôn ngữ 20% · Đọc 20% · Viết 20% · Nói 20%. Chủ đề: Family life, Humans & Environment, Music, For a better community, Inventions. */
export const ANH: SceneItem[] = [
  {
    id: 'E01', subject: 'tienganh', chapter: 'Nghe hiểu 1 · Family life', title: 'Listening: true/false dialogue',
    level: 'Biết', kind: 'Nghe hiểu', seconds: 130, lang: 'en',
    prompt: 'Listen to the conversation between Lan and her mother about weekend chores, then decide: True or False? a) Lan hates cooking. b) Her brother washes the dishes. c) They plan to go shopping on Sunday morning. d) Lan wants to sleep late on Sunday. e) Mother will cook dinner on Saturday.',
    answer: 'a) False — b) True — c) False — d) False — e) True',
    steps: [
      'Listen for details: who does what, and when — jot down names and times while listening.',
      'a) Lan actually enjoys cooking with her mother — False.',
      'b) Her younger brother is in charge of washing the dishes — True.',
      'c) They go shopping on Saturday morning, not Sunday — False.',
      'd) Lan agrees to get up early to help — False. e) Mother cooks Saturday dinner — True.',
    ],
    narration:
      'Listening one. Listen to the conversation and decide true or false. Lan: Mum, can I help you cook today? I really enjoy making dinner with you. Mother: Of course, dear. You can wash the vegetables. Your brother will wash the dishes after dinner. Lan: Okay. And are we going shopping tomorrow morning? Mother: No, we will go shopping on Saturday morning. On Sunday, we will visit your grandparents. Lan: Can I sleep late on Sunday then? Mother: Not really. We need to leave home at eight. But I will cook a special dinner on Saturday evening for the whole family. Now check your answers. a, False. b, True. c, False. d, False. e, True.',
  },
  {
    id: 'E02', subject: 'tienganh', chapter: 'Nghe hiểu 2 · Music', title: 'Listening: multiple choice',
    level: 'Hiểu', kind: 'Nghe hiểu', seconds: 130, lang: 'en',
    prompt: 'Listen to Minh talking about his favourite music, then choose the best answer. 1) What kind of music does Minh love most? A. Pop B. Traditional songs C. Rock D. Rap. 2) When does he practise the piano? 3) Who taught him? 4) Why does he feel relaxed? 5) What is his dream?',
    answer: '1) B — 2) every evening after homework — 3) his grandmother — 4) music helps him forget stress — 5) to become a music teacher',
    steps: [
      'Main idea first: the whole talk is about traditional Vietnamese songs.',
      'Details: piano practice every evening after homework, taught by his grandmother.',
      'Feeling + dream: relaxed after playing; dreams of being a music teacher.',
    ],
    narration:
      'Listening two. Listen to Minh talking about music, then choose the best answer. Minh: Hello everyone. My name is Minh. I love music very much, especially traditional Vietnamese songs. They are beautiful and meaningful. Every evening after I finish my homework, I practise the piano for thirty minutes. My grandmother taught me to play when I was seven years old. When I play the piano, I feel relaxed and forget all the stress from school. In the future, I want to become a music teacher and share my love of traditional music with younger students. Now check the answers. One, B. Two, every evening after homework. Three, his grandmother. Four, he feels relaxed. Five, becoming a music teacher.',
  },
  {
    id: 'E03', subject: 'tienganh', chapter: 'Từ vựng · Family life', title: 'Vocabulary MCQ (Biết)',
    level: 'Biết', kind: 'Trắc nghiệm', seconds: 50,
    prompt: 'My mother is very ____ . She always takes care of our family carefully. A. generous B. tidy C. hard-working D. careful',
    options: ['generous', 'tidy', 'hard-working', 'careful'],
    answer: 'D — careful (cẩn thận, chu đáo)',
    steps: [
      'Cụm “takes care of carefully” → tính từ phù hợp: careful.',
      'Loại trừ: generous = hào phóng (cho tiền/quà) — không khớp ngữ cảnh chăm sóc.',
    ],
  },
  {
    id: 'E04', subject: 'tienganh', chapter: 'Từ vựng · Environment', title: 'Vocabulary in context (Hiểu)',
    level: 'Hiểu', kind: 'Trắc nghiệm', seconds: 55,
    prompt: 'Planting trees helps ____ the air and provides homes for birds. A. pollute B. protect C. destroy D. waste',
    options: ['pollute', 'protect', 'destroy', 'waste'],
    answer: 'B — protect (bảo vệ)',
    steps: [
      'Ngữ cảnh tích cực (giúp không khí, nơi ở cho chim) → protect.',
      'Ba động từ còn lại đều tiêu cực: pollute/destroy/waste.',
    ],
  },
  {
    id: 'E05', subject: 'tienganh', chapter: 'Từ vựng · Inventions', title: 'Word choice: inventions',
    level: 'Biết', kind: 'Trắc nghiệm', seconds: 50,
    prompt: 'The smartphone is a useful ____ that can help us learn, work and communicate. A. invent B. invention C. inventor D. inventive',
    options: ['invent', 'invention', 'inventor', 'inventive'],
    answer: 'B — invention (danh từ: phát minh)',
    steps: [
      'Sau tính từ “useful” cần danh từ → invention.',
      'invent = động từ; inventor = nhà phát minh (người); inventive = tính từ (sáng tạo).',
    ],
    tip: 'Dạng word-form: xác định vị trí cần từ loại gì (noun/verb/adj) trước khi chọn nghĩa.',
  },
  {
    id: 'E06', subject: 'tienganh', chapter: 'Ngữ pháp · Tenses', title: 'Grammar: present perfect vs past simple',
    level: 'Hiểu', kind: 'Trắc nghiệm', seconds: 60,
    prompt: 'I ____ this book twice. I finished it yesterday. Wait — which is correct? A. have read B. read (read… yesterday) — choose the form matching “yesterday”.',
    options: ['have read', 'read', 'am reading', 'had read'],
    answer: 'B — read (quá khứ đơn vì có “yesterday” mốc thời gian xác định)',
    steps: [
      'Có mốc thời gian xác định (yesterday) → quá khứ đơn.',
      'Present perfect dùng khi CHƯA biết/ không nêu mốc quá khứ: “I have read this book twice.”',
      'Có “since/for/already/just” → hiện tại hoàn thành.',
    ],
    formula: 'yesterday/last night → V2 ; since/for/already → have done',
  },
  {
    id: 'E07', subject: 'tienganh', chapter: 'Ngữ pháp · Passive voice', title: 'Grammar: passive voice',
    level: 'Hiểu', kind: 'Trắc nghiệm', seconds: 60,
    prompt: 'Electric cars ____ in many countries these days to protect the environment. A. are being used B. used C. use D. are using',
    options: ['are being used', 'used', 'use', 'are using'],
    answer: 'A — are being used (bị động hiện tại tiếp diễn)',
    steps: [
      'Xe điện là đối tượng bị động (không tự dùng chính nó).',
      '“these days” + đang diễn ra → bị động hiện tại tiếp diễn: am/is/are + being + V3.',
      'Quy tắc chung: be + V3; thêm being khi có tiếp diễn.',
    ],
    formula: 'is/are + being + V3',
  },
  {
    id: 'E08', subject: 'tienganh', chapter: 'Ngữ pháp · Kết cấu', title: 'Compound sentences & to-infinitive',
    level: 'Hiểu', kind: 'Trắc nghiệm', seconds: 60,
    prompt: 'She wants ____ a doctor because she loves helping sick people. A. become B. to become C. becoming D. became',
    options: ['become', 'to become', 'becoming', 'became'],
    answer: 'B — to become (sau “want” dùng to V)',
    steps: [
      'want/hope/plan/decide + to V.',
      'Câu ghép: hai mệnh đề độc lập nối bằng and/but/or/so: “She loves helping people, so she wants to become a doctor.”',
    ],
  },
  {
    id: 'E09', subject: 'tienganh', chapter: 'Đọc hiểu 1 · Điền từ', title: 'Cloze test: Humans and Environment',
    level: 'Hiểu', kind: 'Đọc hiểu', seconds: 120,
    passage: 'Air pollution is a serious problem in many big cities. Factories (1)____ a lot of smoke into the air every day. Cars and motorbikes also (2)____ harmful gases. As a result, people may suffer (3)____ breathing problems. To protect our environment, we should plant more trees, (4)____ public transport and save energy at home. Everyone can (5)____ a small part to make the air cleaner.',
    prompt: 'Điền 5 từ: (1) release (2) produce (3) from (4) use (5) play — giải thích từng chỗ.',
    answer: '1) release 2) produce 3) from 4) use 5) play',
    steps: [
      '(1) release smoke = thải khói; (2) produce harmful gases = tạo khí hại — collocation cố định.',
      '(3) suffer from + bệnh: “suffer from breathing problems”.',
      '(4) use public transport — động từ + tân ngữ; (5) play a part = góp một phần.',
    ],
    tip: 'Cloze test ăn điểm ở cụm cố định (collocation) — học theo cụm, không học từng từ rời.',
  },
  {
    id: 'E10', subject: 'tienganh', chapter: 'Đọc hiểu 2 · Music', title: 'Reading comprehension MCQ',
    level: 'Hiểu', kind: 'Đọc hiểu', seconds: 140,
    passage: 'Music plays an important role in people’s lives. It helps us relax after a hard day of work or study. Listening to music can also improve our mood and reduce stress. Young people often listen to pop music because it is lively and full of energy. Older people may prefer traditional songs because they are peaceful and remind them of their hometown. Music is also a good way to learn a language: by singing English songs, students can improve their pronunciation naturally. In short, music brings joy, peace and connection to everyone, whatever their age.',
    prompt: 'Answer: 1) What does music help us do? 2) Why do young people like pop music? 3) What do older people prefer? 4) How can music help learn a language? 5) What is the main idea?',
    answer: '1) relax 2) lively/energetic 3) traditional songs 4) improve pronunciation by singing 5) music brings joy, peace and connection',
    steps: [
      'Câu 1–4: tìm thông tin chi tiết trong bài — mỗi câu ứng một đoạn, đừng đọc lại cả bài dài.',
      'Câu 5 (ý chính): câu cuối đoạn chứa thông điệp tổng — “joy, peace and connection”.',
      'Từ đồng nghĩa (synonym): lively ≈ energetic; peaceful ≈ calm — ma trận yêu cầu dạng này ở mức Hiểu.',
    ],
  },
  {
    id: 'E11', subject: 'tienganh', chapter: 'Viết 1 · Sắp xếp', title: 'Arrange the dialogue (5 câu)',
    level: 'Hiểu', kind: 'Viết', seconds: 85,
    prompt: 'Sắp xếp đoạn hội thoại theo thứ tự logic: a) “Sounds great! Let’s meet at 5 p.m.” b) “Hi, Nam! Would you like to play badminton this afternoon?” c) “Yes, I’d love to. Where shall we play?” d) “At the school yard. Bring your racket.” e) “OK. See you then!”',
    answer: 'b → c → d → a → e',
    steps: [
      'Câu mở đầu có lời chào + câu hỏi mời → b trước.',
      'Đồng ý + hỏi địa điểm → c; trả lời địa điểm + dặn dò → d.',
      'Chốt thời gian → a; kết thúc chào tạm biệt → e.',
    ],
    tip: 'Mẹo làm bài sắp xếp: tìm cặp câu hỏi–trả lời và lời chào mở/đóng trước, phần giữa tự vào vị trí.',
  },
  {
    id: 'E12', subject: 'tienganh', chapter: 'Viết 2 · Đoạn văn', title: 'Writing model: For a better community',
    level: 'Vận dụng', kind: 'Viết', seconds: 150,
    prompt: 'Viết đoạn văn 150–180 từ về chủ đề “For a better community” (mở đầu – thân bài – kết luận, có linking words).',
    answer: 'Bài mẫu 5 câu then chốt: câu chủ đề → 3 ý hành động (trồng cây, giúp người già, giữ vệ sinh) → kết luận + lời kêu gọi.',
    steps: [
      'Mở đầu: “A better community starts with small actions by each of us.”',
      'Thân bài: First, planting trees… Second, helping the elderly… Finally, keeping public places clean… (linking words rõ ràng).',
      'Hỗ trợ câu: “If everyone does a small thing every day, our neighbourhood will become cleaner and friendlier.”',
      'Kết luận: kêu gọi hành động + nhìn nhận tương lai tươi sáng.',
    ],
    tip: 'Thang điểm Viết Anh chấm ở: đủ 3 phần, ý rõ, dùng linking words (first/second/finally/because/so) và ngữ pháp đã học.',
  },
  {
    id: 'E13', subject: 'tienganh', chapter: 'Nói 1 · Trả lời cá nhân', title: 'Speaking: personal questions',
    level: 'Vận dụng', kind: 'Viết', seconds: 75, lang: 'en',
    prompt: 'Answer in English: 1) What do you usually do with your family at weekends? 2) Which subject do you like best? Why? 3) What will you do to protect the environment?',
    answer: 'Sample answers: “At weekends, my family often cooks together and goes to the park…”',
    steps: [
      'Mỗi câu trả lời: câu mở đầu trực tiếp + một lí do + một ví dụ ngắn.',
      'Dùng cấu trúc đã học: usually/often (hiện tại đơn), because, will (kế hoạch tương lai).',
      'Nói 3–4 câu/câu hỏi là đủ — rõ, đúng ngữ pháp quan trọng hơn dài.',
    ],
    narration:
      'Speaking part one. Answer the questions in English. Question one: What do you usually do with your family at weekends? Sample answer: At weekends, my family often cooks a big meal together and goes to the park in the afternoon. We talk happily and enjoy being together. Question two: Which subject do you like best? Why? Sample answer: I like English best because it helps me communicate with people from other countries and opens many opportunities for my future. Question three: What will you do to protect the environment? Sample answer: I will plant more trees, save water and not throw rubbish on the ground. Small actions can make a big difference.',
  },
  {
    id: 'E14', subject: 'tienganh', chapter: 'Nói 2 · Trình bày chủ đề', title: 'Speaking: Inventions presentation',
    level: 'Vận dụng', kind: 'Viết', seconds: 110, lang: 'en',
    prompt: 'Give a short presentation (about 1 minute) about an invention you like: name, inventor/time, uses, your opinion.',
    answer: 'Sample: The smartphone — invented in 2007 (iPhone), helps learn, work, communicate; opinion: useful but we should use it wisely.',
    steps: [
      'Khung 4 phần: name → origin → uses (liệt kê 2–3) → opinion.',
      'Từ nối trình bày: First, Second, In addition, In conclusion.',
      'Kết bằng ý kiến cá nhân có chừng mực: useful invention, use wisely.',
    ],
    narration:
      'Speaking part two. Present an invention you like. Sample presentation: Hello everyone. Today I will talk about the smartphone, one of the greatest inventions of the twenty-first century. The first modern smartphone was introduced by Apple in two thousand and seven. This invention is very useful. First, it helps us communicate with family and friends anywhere in the world. Second, we can learn English, search for information and study online. In addition, it helps us work and take beautiful photos. In my opinion, the smartphone has changed our lives in a positive way, but we should use it wisely and not spend too much time on it. Thank you for listening.',
  },
  {
    id: 'E15', subject: 'tienganh', chapter: 'Tổng kết · Chiến thuật', title: 'Exam strategy: 40 points map',
    level: 'Vận dụng', kind: 'Tự luận', seconds: 110,
    prompt: 'Đề Anh cuối kì theo ma trận: Nghe 10% + 10% · Từ vựng/Ngữ pháp 10% + 10% · Đọc 10% + 10% · Viết 10% + 10% · Nói 10% + 10%. Thứ tự làm bài hiệu quả?',
    answer: 'Làm Ngôn ngữ + Đọc trước (điểm chắc), chừa Nghe đúng lượt phát, Viết theo khung 3 phần; Nói chuẩn bị khung 4 phần cho mọi chủ đề.',
    steps: [
      'Nghe: đọc trước câu hỏi trong lúc chờ phát — khoanh từ khoá (tên, số, thời gian).',
      'Ngôn ngữ: kiểm tra collocation và mốc thời gian (since/yesterday) trước khi chọn.',
      'Đọc: câu chi tiết tìm theo đoạn; câu ý chính đọc câu đầu/cuối bài.',
      'Viết: luôn đủ mở–thân–kết và linking words; Nói: khung name–uses–opinion dùng cho mọi chủ đề.',
    ],
  },
];

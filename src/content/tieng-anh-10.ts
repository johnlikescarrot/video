import type { Scene, SubjectCourse } from '../types.js';

function buildTiengAnhScenes(): Scene[] {
  const scenes: Scene[] = [];

  // ==================== CHƯƠNG 0: INTRO & MATRIX ====================
  scenes.push({
    id: 'en10-00-title',
    kind: 'title',
    chapterIndex: 0,
    chapterTitle: 'Intro & Matrix',
    title: 'English 10 Global Success\nFinal Term 1 Masterclass',
    subtitle: 'Full 5 Skills · Listening Dialogues · Grammar Timelines · Reading · Writing (150–180w) · Speaking (2026–2027)',
    kicker: 'MASTERCLASS 94 MIN · TIẾNG ANH 10 · 5 SKILLS FULL',
    badges: ['5 GLOBAL SUCCESS TOPICS', 'MULTI-VOICE LISTENING', 'GRAMMAR TIMELINES', 'SPEAKING & WRITING'],
    stats: [
      { value: '94+', label: 'Phút luyện đủ 5 kĩ năng' },
      { value: '5 chủ đề', label: 'Units 1 → 5 Global Success' },
      { value: '4 trụ ngữ pháp', label: 'Tenses · Passive · FANBOYS · V-ing/To-V' },
      { value: '2 đề FULL', label: 'Nghe · Đọc · Viết · Nói' },
    ],
    durationSec: 28,
    narrationLang: 'vi',
    narration: 'Chào mừng các em đến với khóa học video Tiếng Anh lớp 10 Global Success cuối học kỳ một năm học 2026–2027, phủ trọn năm kĩ năng Nghe, Ngôn ngữ, Đọc, Viết và Nói theo đúng tệp ma trận.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-00-matrix',
    kind: 'theory',
    chapterIndex: 0,
    chapterTitle: 'Intro & Matrix',
    title: 'Giải mã Ma trận Tiếng Anh 10 CK1 (2026–2027)',
    subtitle: 'Đối chiếu minh bạch cả bảng Ma trận và Bảng Đặc tả trong _K10_MA TRẬN CK1.docx',
    level: 'Chiến lược',
    durationSec: 120,
    points: '100%',
    matrixRef: 'MA TRẬN TIẾNG ANH 10 · 2026–2027',
    sourceNote: '_K10_MA TRẬN CK1.docx',
    bullets: [
      { heading: '1. Nghe hiểu (20% — 2 bài × ~200–230 từ)', text: 'Nghe 1: Đúng/Sai (3B+2H = 10%). Nghe 2: Chọn đáp án A/B/C/D (3B+2H = 10%). Video có lời thoại đọc tiếng Anh thật bằng 2 giọng nam–nữ!' },
      { heading: '2. Kiến thức ngôn ngữ (20% — Từ vựng & Ngữ pháp)', text: 'Chủ đề: Family life, Humans & Environment, Music, For a better community, Inventions. Ngữ pháp: Tenses, Passive, Compound sentences, To-inf/Gerund.' },
      { heading: '3. Đọc hiểu (20%) · 4. Viết (20%) · 5. Nói (20%)', text: 'Đọc 1: Cloze MCQ (200–230 từ). Đọc 2: Reading comp (250–280 từ). Viết 1: Sắp xếp hội thoại/thư/đoạn. Viết 2: 150–180 từ. Nói 1 & 2: Cá nhân & Chủ đề.' },
      { heading: 'Lưu ý minh bạch từ tệp gốc', text: 'Ở hai dòng Từ vựng và Ngữ pháp, ô chi tiết ghi 3 Biết + 2 Hiểu (= 5 câu) nhưng cột Tổng ghi 3 + 1 (= 4 câu), khiến tổng số câu bảng có sai lệch nhẹ. Cần đối chiếu giáo viên khi thi thật.' },
    ],
    formulas: [],
    callouts: [],
    diagram: {
      kind: 'matrix-bars',
      title: 'Phân bổ 5 kĩ năng Tiếng Anh 10 (100%)',
      items: [
        { label: 'Nghe hiểu (T/F + MCQ)', value: 20, unit: '%', colorKey: 'accent' },
        { label: 'Từ vựng & Ngữ pháp', value: 20, unit: '%', colorKey: 'ok' },
        { label: 'Đọc hiểu (Cloze + Comp)', value: 20, unit: '%', colorKey: 'accent2' },
        { label: 'Viết (Arrangement + Essay)', value: 20, unit: '%', colorKey: 'accent' },
        { label: 'Nói (Personal + Topic)', value: 20, unit: '%', colorKey: 'ok' },
      ],
    },
    narrationLang: 'vi',
    narration: 'Tệp ma trận chia đều năm kĩ năng, mỗi kĩ năng 20 phần trăm gồm Nghe, Ngôn ngữ, Đọc, Viết và Nói. Lưu ý nhỏ chúng ta cũng đã kiểm tra trực tiếp tệp Word gốc và ghi nhận sự lệch một câu ở cột tổng Từ vựng và Ngữ pháp để học sinh chủ động đối chiếu.',
    proTip: 'Với bài Nghe, hãy đọc câu hỏi trước khi audio chạy & bắt từ khóa paraphrase!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-00-roadmap',
    kind: 'roadmap',
    chapterIndex: 0,
    chapterTitle: 'Intro & Matrix',
    title: 'Lộ trình 8 chương Tiếng Anh 10 Global Success',
    subtitle: 'Thiết kế bám sát 5 Units & kho bài tập VietJack / Loigiaihay',
    level: 'Chiến lược',
    durationSec: 80,
    steps: [
      { code: 'CH 01', label: '5 Topics Vocabulary', minutes: '12 phút', detail: 'Family, Environment, Music, Community, Inventions.' },
      { code: 'CH 02', label: '4 Grammar Pillars', minutes: '11 phút', detail: 'Tenses timeline, Passive, FANBOYS, To-inf/Gerund.' },
      { code: 'CH 03', label: 'Full Mock Exam #1', minutes: '25 phút', detail: '2 Listening + Vocab + Grammar + Cloze + Reading + Writing + Speaking.' },
      { code: 'CH 04', label: 'Full Mock Exam #2', minutes: '24 phút', detail: 'New dialogues & passages covering remaining units.' },
      { code: 'CH 05', label: 'High-Score Booster', minutes: '11 phút', detail: 'Extra Arrangement, Essay 170w & Speaking fluency.' },
      { code: 'CH 06', label: 'Error & Trap Clinic', minutes: '6 phút', detail: '5 grammar traps students miss most often.' },
      { code: 'CH 07', label: 'Checklist & Strategy', minutes: '3 phút', detail: 'Time management & final tips.' },
      { code: 'CH 08', label: 'Summary & Outro', minutes: '2 phút', detail: 'Sources & next steps.' },
    ],
    narrationLang: 'vi',
    narration: 'Lộ trình hơn 90 phút gồm bộ từ vựng cả 5 chủ đề, bốn trụ ngữ pháp trực quan bằng trục thời gian, hai đề thi thử đầy đủ 5 kĩ năng có audio tiếng Anh, chuyên đề nâng cao điểm 9–10 và phòng khám bẫy ngữ pháp.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 1: VOCABULARY 5 TOPICS ====================
  scenes.push({
    id: 'en10-01-bumper', kind: 'chapter-bumper', chapterIndex: 1, chapterTitle: '5 Topics Vocabulary', chapterCode: '01',
    title: 'Vocabulary & Collocations\nAll 5 Global Success Units', tagline: 'Từ vựng cốt lõi + cụm từ cố định hay xuất hiện nhất trên đề thi HK1',
    objectives: ['Làm chủ từ vựng & word form theo 5 chủ đề chính thức', 'Nhận diện synonym / paraphrase dùng trong Đọc & Nghe'],
    durationSec: 22, narrationLang: 'vi', narration: 'Chương một: Hệ thống từ vựng và cụm từ cố định cho cả 5 chủ đề sách Tiếng Anh 10 Global Success.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  const units = [
    { id: 'en10-01-u1', title: 'Unit 1 · Family Life (Đời sống gia đình)', bullets: [
      { heading: 'Roles & Family types', text: 'breadwinner (trụ cột kiếm tiền), homemaker (nội trợ), nuclear family (gia đình hạt nhân), extended family (đa thế hệ).' },
      { heading: 'Household chores collocations', text: 'do the heavy lifting (làm việc nặng), do the laundry / washing-up, put out the rubbish, split/share chores equally.' },
      { heading: 'Values & Benefits', text: 'take responsibility for, strengthen family bonds, show gratitude & respect, develop life skills.' },
      { heading: 'Word form trap', text: 'responsible (adj) → responsibility (n); support (v/n) → supportive (adj); benefit (v/n) → beneficial (adj).' },
    ], nar: 'Unit 1 Family Life: remember key collocations like do the heavy lifting, share household chores, strengthen family bonds, and take responsibility for.' },
    { id: 'en10-01-u2', title: 'Unit 2 · Humans and the Environment', bullets: [
      { heading: 'Core environmental nouns', text: 'carbon footprint (dấu chân carbon), green lifestyle, emission (khí thải), eco-friendly products, natural resources.' },
      { heading: 'Action collocations', text: 'cut down on plastic waste, raise awareness of, adopt a green lifestyle, turn off electrical appliances, calculate emissions.' },
      { heading: 'Sorting & Recycling', text: 'organic waste, refillable bottle, single-use plastics, public transport, clean-up activity.' },
      { heading: 'Exam paraphrase clue', text: 'reduce = cut down on = lower; protect = preserve; harmful = damaging.' },
    ], nar: 'Unit 2 Humans and the Environment: focus on carbon footprint, eco-friendly, cut down on plastic waste, and raise public awareness.' },
    { id: 'en10-01-u3', title: 'Unit 3 · Music (Âm nhạc)', bullets: [
      { heading: 'Genres & Instruments', text: 'folk music (Chau Van, Hat ru), pop/rock band, moon-shaped lute (đàn nguyệt), trumpet, bamboo clappers.' },
      { heading: 'Showbiz & Competition words', text: 'audition (buổi thử giọng), contestant, judge, eliminate, live performance, receive great compliments.' },
      { heading: 'Benefits of music', text: 'reduce stress/anxiety, cheer people up, sharpen brain function, lift one’s spirit, ear-catching tune.' },
      { heading: 'Word form trap', text: 'perform (v) → performance (n) / performer (n); talent (n) → talented (adj); music → musical / musician.' },
    ], nar: 'Unit 3 Music: notice talented, audition, live performance, folk music instruments, and how music reduces anxiety and improves concentration.' },
    { id: 'en10-01-u4', title: 'Unit 4 · For a Better Community', bullets: [
      { heading: 'Organizations & People', text: 'non-profit / non-governmental organization (NGO), volunteer, orphanage, nursing home, needy / remote area.' },
      { heading: 'Community collocations', text: 'apply for a volunteer position, make a donation to, deliver free meals, boost confidence, gain work experience.' },
      { heading: 'Adjectives (-ed vs -ing!)', text: 'excited/bored/interested (cảm xúc NGƯỜI) vs exciting/boring/interesting (bản chất SỰ VẬT/HOẠT ĐỘNG).' },
      { heading: 'Meaningful pairs', text: 'meaningful ↔ meaningless; hopeful ↔ hopeless; endless, generous, various, remote.' },
    ], nar: 'Unit 4 For a Better Community: pay close attention to adjectives ending in ed versus ing, plus prepositions like apply for and donate to.' },
    { id: 'en10-01-u5', title: 'Unit 5 · Inventions (Phát minh)', bullets: [
      { heading: 'Tech nouns', text: 'educational app, processor, driverless car, robotic vacuum cleaner, AI (Artificial Intelligence), hardware/software.' },
      { heading: 'Usage collocations', text: 'be used for + V-ing / be used to + V, allow sb to V, communicate with, store/collect information, save time.' },
      { heading: 'Positive adjectives', text: 'convenient, labour-saving, valuable, practical, versatile, time-consuming (negative!).' },
      { heading: 'Word form trap', text: 'invent (v) → invention (n) / inventor (n); labour (n) → labour-saving (adj); attract → attraction (n).' },
    ], nar: 'Unit 5 Inventions: master be used for plus V-ing, allow someone to do something, educational apps, and labour-saving devices.' },
  ];
  units.forEach((u) => {
    scenes.push({
      id: u.id, kind: 'theory', chapterIndex: 1, chapterTitle: '5 Topics Vocabulary', title: u.title, level: 'Biết',
      durationSec: 138, matrixRef: 'VOCABULARY · GLOBAL SUCCESS 10', bullets: u.bullets, formulas: [], callouts: [],
      diagram: { kind: 'none' }, narrationLang: 'en', narration: u.nar, proTip: 'Học theo COLLOCATION (cụm từ đi kèm) ăn điểm cao hơn nhiều so với học từ đơn lẻ!', thinkSec: 0, revealAtFrac: 0.5,
    });
  });

  // ==================== CHƯƠNG 2: 4 GRAMMAR PILLARS ====================
  scenes.push({
    id: 'en10-02-bumper', kind: 'chapter-bumper', chapterIndex: 2, chapterTitle: '4 Grammar Pillars', chapterCode: '02',
    title: 'Grammar Bootcamp:\n4 Pillars in the CK1 Matrix', tagline: 'Tenses · Passive Voice · Compound Sentences · To-infinitive & Gerund',
    objectives: ['Phân biệt chính xác các thì quá khứ, hiện tại & tương lai', 'Chuyển đổi câu bị động sạch lỗi trong 5 giây', 'Dùng đúng FANBOYS & động từ theo sau bởi To-V / V-ing / V0'],
    durationSec: 22, narrationLang: 'vi', narration: 'Chương hai: Bốn trụ cột ngữ pháp trọng tâm nhất của đề thi Tiếng Anh 10 cuối kỳ một.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-02-tenses', kind: 'theory', chapterIndex: 2, chapterTitle: '4 Grammar Pillars',
    title: '1. Verb Tenses (Present · Past · Future · Present Perfect)', subtitle: 'Nhìn trục thời gian động bên phải để chọn thì trong 3 giây!', level: 'Biết', durationSec: 165,
    bullets: [
      { heading: 'Present Simple vs Continuous', text: 'Simple: thói quen, sự thật (always, usually). Continuous: đang xảy ra (now, at the moment) — KHÔNG dùng với stative verbs (know, love, need)!' },
      { heading: 'Past Simple vs Past Continuous (WHEN / WHILE)', text: 'Hành động dài đang diễn ra (was/were + V-ing) thì hành động ngắn xen vào (V2/ed)! Ex: While I was walking, it started to rain.' },
      { heading: 'Present Perfect (have/has + V3/ed)', text: 'Dấu hiệu: since + mốc, for + khoảng, just, already, yet, ever, since + QKĐ. Ex: Laptops have allowed us to learn faster since they were invented.' },
      { heading: 'Future: will vs be going to', text: 'Will: quyết định tức thời, dự đoán không căn cứ. Be going to: kế hoạch định sẵn, dự đoán có bằng chứng.' },
    ],
    formulas: ['When + QKĐ, QKTD', 'While + QKTD, QKTD/QKĐ', 'S + have/has + V3/ed'],
    callouts: [],
    diagram: {
      kind: 'tense-timeline', title: 'Trục thời gian các thì trọng tâm', leftLabel: 'PAST', centerLabel: 'NOW', rightLabel: 'FUTURE',
      markers: [
        { pos: 0.16, label: 'Past Cont.', formula: 'was/were + V-ing' },
        { pos: 0.32, label: 'Past Simple', formula: 'V2 / -ed' },
        { pos: 0.52, label: 'Present Perf.', formula: 'have/has + V3' },
        { pos: 0.80, label: 'will / going to', formula: 'V0' },
      ],
    },
    narrationLang: 'vi', narration: 'Trục thời gian giúp em phân biệt ngay quá khứ tiếp diễn đang chạy dài thì quá khứ đơn cắt ngang, còn hiện tại hoàn thành nối từ quá khứ kéo tới hiện tại.',
    proTip: 'Rewrite kinh điển: "started V-ing X years ago" ⇔ "have/has V3 for X years"!', thinkSec: 0, revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-02-passive', kind: 'theory', chapterIndex: 2, chapterTitle: '4 Grammar Pillars',
    title: '2. Passive Voice (Câu bị động đủ các thì & Modal Verbs)', subtitle: 'Công thức bất biến: Tân ngữ lên đầu + BE (chia đúng thì) + V3/ed', level: 'Hiểu', durationSec: 160,
    bullets: [
      { heading: 'Present Simple & Past Simple', text: 'am/is/are + V3/ed  |  was/were + V3/ed. Ex: Flowers are watered every morning.' },
      { heading: 'Present Continuous', text: 'am/is/are + BEING + V3/ed. (Đừng quên chữ "being"!)' },
      { heading: 'Present Perfect', text: 'have/has + BEEN + V3/ed. Ex: The house has been destroyed by the fire.' },
      { heading: 'Modal Verbs (can, should, must, will)', text: 'modal + BE + V3/ed. Ex: Homework must be finished before parents return.' },
    ],
    formulas: ['Passive = BE (đúng thì) + V3/ed (+ by O)'],
    callouts: [],
    diagram: {
      kind: 'tense-timeline', title: 'Chuyển đổi Chủ động → Bị động', leftLabel: 'ACTIVE', centerLabel: '→ BE + V3 →', rightLabel: 'PASSIVE',
      markers: [
        { pos: 0.25, label: 'Present', formula: 'is/are + V3' },
        { pos: 0.5, label: 'Continuous', formula: 'is/are being V3' },
        { pos: 0.78, label: 'Modal', formula: 'must be + V3' },
      ],
      passiveExample: { active: 'AI can collect traffic information.', passive: 'Traffic information can be collected by AI.' },
    },
    narrationLang: 'vi', narration: 'Chuyển sang bị động cực đơn giản: giữ nguyên thì của động từ gốc cho trợ động từ BE, sau đó chuyển động từ chính về cột ba hoặc thêm ed.',
    proTip: 'Bỏ "by people / by someone / by them" khi chủ ngữ gốc không xác định!', thinkSec: 0, revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-02-compound', kind: 'theory', chapterIndex: 2, chapterTitle: '4 Grammar Pillars',
    title: '3. Compound Sentences (Câu ghép với FANBOYS)', subtitle: 'Nối 2 mệnh đề độc lập bằng dấu phẩy + liên từ kết hợp', level: 'Biết', durationSec: 145,
    bullets: [
      { heading: 'Công thức FANBOYS chuẩn', text: 'F (for = vì), A (and = và), N (nor = cũng không), B (but = nhưng), O (or = hoặc), Y (yet = tuy vậy), S (so = cho nên).' },
      { heading: 'Dấu câu bắt buộc', text: 'Clause 1, + FANBOYS + Clause 2. Ví dụ: The car can drive itself, BUT humans must watch the road.' },
      { heading: 'Lỗi Comma Splice cần tránh', text: 'KHÔNG nối 2 mệnh đề hoàn chỉnh chỉ bằng dấu phẩy mà thiếu liên từ! (Sai: I study hard, I want to pass.)' },
      { heading: 'Phân biệt nghĩa nhanh', text: 'Tương phản → but / yet. Kết quả → so. Lựa chọn → or. Bổ sung → and.' },
    ],
    formulas: ['Mệnh đề 1, + [and / but / or / so / yet / for / nor] + Mệnh đề 2'],
    callouts: [],
    diagram: { kind: 'none' },
    narrationLang: 'vi', narration: 'Với câu ghép, nhớ bộ chữ viết tắt FANBOYS và luôn đặt dấu phẩy trước liên từ khi nối hai mệnh đề độc lập.',
    proTip: 'Trong bài viết 150–180 từ, chèn 2–3 câu ghép dùng dấu phẩy chuẩn giúp tăng điểm ngữ pháp!', thinkSec: 0, revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-02-inf-gerund', kind: 'formula-grid', chapterIndex: 2, chapterTitle: '4 Grammar Pillars',
    title: '4. To-infinitive · Bare Infinitive · Gerund (V-ing)', subtitle: 'Bảng phân loại nhớ ngay không bao giờ nhầm!', level: 'Hiểu', durationSec: 165, thinkSec: 0, revealAtFrac: 0.5,
    cards: [
      { tag: 'To-V', title: 'Động từ đi với TO + V0', formula: 'decide / want / agree + to V', note: 'promise, hope, expect, plan, allow sb to V, encourage sb to V.' },
      { tag: 'Bare-V (V0)', title: 'Động từ nguyên mẫu không TO', formula: 'make / let sb + V0', note: 'Modal verbs (can, should, must), had better, would rather.' },
      { tag: 'Gerund (V-ing)', title: 'Danh động từ sau V / giới từ', formula: 'enjoy / avoid / mind + V-ing', note: 'finish, suggest, keep, look forward to + V-ing, interested in + V-ing!' },
      { tag: 'Chuyển bị động', title: 'Bẫy MAKE / LET!', formula: 'be made TO V0', note: 'Chủ động "make sb V0" → Bị động PHẢI thêm "to": be made to V0!' },
    ],
    diagram: { kind: 'none' }, narrationLang: 'vi', narration: 'Đặc biệt chú ý bẫy kinh điển: make someone do something không có to, nhưng chuyển sang bị động phải thêm to: be made to do something. Và cụm look forward to phải cộng V-ing!',
  });

  // Helper functions for Exam 1 & Exam 2
  const addMcq = (chIdx: number, chTitle: string, id: string, title: string, level: 'Biết' | 'Hiểu', prompt: string, options: string[], correctIndex: number, explanation: string[], dur = 36, lang: 'vi' | 'en' = 'en') => {
    scenes.push({
      id, kind: 'mcq', chapterIndex: chIdx, chapterTitle: chTitle, title, level, points: '0.2 pt',
      matrixRef: `${chTitle.toUpperCase()} · MCQ`, prompt, options, correctIndex, explanation,
      durationSec: dur, thinkSec: 5, revealAtFrac: 0.48, diagram: { kind: 'none' },
      narrationLang: lang, narration: `${title}. ${prompt} Correct answer is ${['A', 'B', 'C', 'D'][correctIndex]}: ${options[correctIndex]}. ${explanation[0] ?? ''}`,
    });
  };
  const addTF = (chIdx: number, chTitle: string, id: string, title: string, prompt: string, statements: Array<{ label: string; text: string; answer: boolean; reason: string }>, dur = 80) => {
    scenes.push({
      id, kind: 'true-false', chapterIndex: chIdx, chapterTitle: chTitle, title, level: 'Biết', points: '10% (5 items)',
      matrixRef: `${chTitle.toUpperCase()} · LISTENING 1 T/F`, prompt, statements,
      durationSec: dur, thinkSec: 10, revealAtFrac: 0.36, diagram: { kind: 'none' },
      narrationLang: 'en', narration: `Answers for ${title}: ${statements.map((s) => `${s.label} ${s.answer ? 'True' : 'False'}`).join(', ')}.`,
    });
  };

  // ==================== CHƯƠNG 3: FULL MOCK EXAM #1 ====================
  scenes.push({
    id: 'en10-03-bumper', kind: 'chapter-bumper', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1', chapterCode: '03',
    title: 'Full Mock Exam #1\n(All 5 Skills · Exact Matrix)', tagline: 'Listening 1 & 2 · Vocab · Grammar · Cloze · Reading · Arrangement · Essay · Speaking',
    objectives: ['Practice real 210–230 word dialogues spoken in natural English', 'Solve 5-item arrangement, 165-word writing & speaking prompts'],
    durationSec: 20, narrationLang: 'vi', narration: 'Chương ba: Đề thi thử số một đầy đủ cả năm kĩ năng Nghe, Ngôn ngữ, Đọc, Viết và Nói.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  // Listening 1 Dialogue (~215 words) + 5 T/F
  scenes.push({
    id: 'en10-03-l1-audio', kind: 'dialogue', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1',
    title: 'Listening 1 · Dialogue: Smart Volunteer Club (~215 words)', subtitle: 'Listen carefully! Next slide has 5 True/False questions.', level: 'Biết', points: '10%',
    durationSec: 95, thinkSec: 0, revealAtFrac: 0.5, sourceNote: 'Original dialogue modeled on Global Success Units 4–5', dialogueTitle: 'Nam & Linh plan a 3-week volunteer camp',
    turns: [
      { speaker: 'Nam', role: 'A', text: 'Hi Linh! You look really busy today. Are you applying for the school volunteer campaign this winter?' },
      { speaker: 'Linh', role: 'B', text: 'Yes! I am filling out the form for our three-week community project in a remote village in northern Viet Nam. Volunteers will tutor primary students in English and donate warm coats and storybooks.' },
      { speaker: 'Nam', role: 'A', text: 'That sounds super meaningful! I cannot stay for three full weeks because of my piano exam, though. Can I still support the team in another way?' },
      { speaker: 'Linh', role: 'B', text: 'Of course! Students who cannot travel may donate used textbooks, stationery, or educational toys at room 204 before Friday. Even better, we need two helpers to pack boxes on Saturday morning.' },
      { speaker: 'Nam', role: 'A', text: 'Count me in for Saturday! I will also bring ten English comic books my younger brother has finished reading. Helping kids learn always makes me feel hopeful.' },
      { speaker: 'Linh', role: 'B', text: 'Thank you so much, Nam! Working together will definitely make this winter warmer for those children.' },
    ],
    diagram: { kind: 'audio-wave', title: 'Listening Track 1 · Live Waveform', speakers: ['Nam (EN)', 'Linh (EN)'], wordCount: 215, topic: 'For a Better Community' },
    narrationLang: 'en',
    narration: 'Hi Linh! You look really busy today. Are you applying for the school volunteer campaign this winter? Yes! I am filling out the form for our three-week community project in a remote village in northern Viet Nam. Volunteers will tutor primary students in English and donate warm coats and storybooks. That sounds super meaningful! I cannot stay for three full weeks because of my piano exam, though. Can I still support the team in another way? Of course! Students who cannot travel may donate used textbooks, stationery, or educational toys at room 204 before Friday. Even better, we need two helpers to pack boxes on Saturday morning. Count me in for Saturday! I will also bring ten English comic books my younger brother has finished reading.',
  });
  addTF(3, 'Full Mock Exam #1', 'en10-03-l1-q', 'Exam 1 · Listening 1 (True / False · 5 items)', 'Decide whether each statement is True (T) or False (F).', [
    { label: '1.', text: 'The volunteer campaign lasts three weeks in a remote northern village.', answer: true, reason: 'Linh explicitly says "three-week community project in a remote village in northern Viet Nam".' },
    { label: '2.', text: 'Volunteers will teach Science and Chemistry at a local university.', answer: false, reason: 'They will tutor PRIMARY students in ENGLISH.' },
    { label: '3.', text: 'Nam cannot join the full trip because of his piano exam.', answer: true, reason: 'Nam says "because of my piano exam".' },
    { label: '4.', text: 'Donations are collected at room 204 after next Monday.', answer: false, reason: 'They are collected BEFORE Friday.' },
    { label: '5.', text: 'Nam agrees to pack boxes on Saturday morning and bring comic books.', answer: true, reason: 'Both details are stated directly in his final turn.' },
  ]);

  // Listening 2 Dialogue (~210 words) + 5 MCQs
  scenes.push({
    id: 'en10-03-l2-audio', kind: 'dialogue', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1',
    title: 'Listening 2 · Dialogue: Benefits of School Music (~210 words)', subtitle: 'Listen to Susan & Mr. Johnson, then answer 5 MCQs.', level: 'Hiểu', points: '10%',
    durationSec: 95, thinkSec: 0, revealAtFrac: 0.5, sourceNote: 'Original dialogue modeled on Global Success Unit 3', dialogueTitle: 'Interview on music education',
    turns: [
      { speaker: 'Susan', role: 'A', text: 'Good morning, Mr. Johnson. Some parents worry that music lessons take too much time away from compulsory subjects. What is your view?' },
      { speaker: 'Mr. Johnson', role: 'B', text: 'I completely understand their concern, Susan. However, research shows that extra arts activities actually support overall student development and reduce exam anxiety.' },
      { speaker: 'Susan', role: 'A', text: 'Our school requires every tenth grader to try one musical instrument. Why did you design the programme that way?' },
      { speaker: 'Mr. Johnson', role: 'B', text: 'Not to turn everyone into professional musicians! Practicing rhythm and melody sharpens brain function, patience, and teamwork—skills that help in Math and English too.' },
      { speaker: 'Susan', role: 'A', text: 'When is your next school concert, and what genres will be performed?' },
      { speaker: 'Mr. Johnson', role: 'B', text: 'It is set for January eighteenth. Both our student rock band and a traditional folk ensemble using the moon-shaped lute will share the stage!' },
    ],
    diagram: { kind: 'audio-wave', title: 'Listening Track 2 · Live Waveform', speakers: ['Susan (EN)', 'Mr. Johnson (EN)'], wordCount: 210, topic: 'Music & Education' },
    narrationLang: 'en',
    narration: 'Good morning, Mr. Johnson. Some parents worry that music lessons take too much time away from compulsory subjects. What is your view? I completely understand their concern, Susan. However, research shows that extra arts activities actually support overall student development and reduce exam anxiety. Our school requires every tenth grader to try one musical instrument. Not to turn everyone into professional musicians! Practicing rhythm and melody sharpens brain function, patience, and teamwork. Our next concert is set for January eighteenth, featuring both a student rock band and a traditional folk ensemble using the moon-shaped lute.',
  });
  addMcq(3, 'Full Mock Exam #1', 'en10-03-l2-1', 'Exam 1 · Listening 2 Q1/5', 'Biết', 'What do some parents worry about?', ['Instrument costs', 'Music taking time from compulsory subjects', 'Concert ticket prices', 'Noise from the rock band'], 1, ['Susan states parents worry music takes time away from compulsory subjects.'], 34);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-l2-2', 'Exam 1 · Listening 2 Q2/5', 'Hiểu', 'What does Mr. Johnson believe about arts activities?', ['They are a waste of time', 'They help overall development and reduce anxiety', 'Only gifted kids should join', 'They replace Math lessons'], 1, ['Directly mentioned in his first response.'], 34);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-l2-3', 'Exam 1 · Listening 2 Q3/5', 'Biết', 'Why do tenth graders learn musical instruments?', ['To become famous singers', 'To sharpen brain function, patience & teamwork', 'To skip PE class', 'To buy cheaper laptops'], 1, ['He rejects turning everyone into professionals and emphasizes brain function.'], 34);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-l2-4', 'Exam 1 · Listening 2 Q4/5', 'Biết', 'When is the next school concert?', ['December eighteenth', 'January eighth', 'January eighteenth', 'February twentieth'], 2, ['"January eighteenth" is stated verbatim.'], 34);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-l2-5', 'Exam 1 · Listening 2 Q5/5', 'Hiểu', 'Which traditional instrument is mentioned?', ['Guitar', 'Trumpet', 'Moon-shaped lute', 'Violin'], 2, ['He mentions "a traditional folk ensemble using the moon-shaped lute".'], 34);

  // Language: 5 Vocab + 5 Grammar
  addMcq(3, 'Full Mock Exam #1', 'en10-03-v1', 'Exam 1 · Vocab 1/5', 'Biết', 'As the strongest member of the family, my father always does the _____.', ['heavy lifting', 'washing-up', 'groceries', 'rubbish'], 0, ['Fixed collocation: "do the heavy lifting".'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-v2', 'Exam 1 · Vocab 2/5', 'Biết', 'Switching off unused lights helps us reduce our _____.', ['audition', 'carbon footprint', 'processor', 'orphanage'], 1, ['Unit 2 key phrase: "carbon footprint".'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-v3', 'Exam 1 · Vocab 3/5', 'Biết', 'The pop singer received great _____ after her live performance.', ['compliments', 'emissions', 'burdens', 'appliances'], 0, ['Collocation: "receive great compliments".'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-v4', 'Exam 1 · Vocab 4/5', 'Hiểu', 'Students enjoy studying with educational _____ on their tablets.', ['inventions', 'apps', 'chores', 'stages'], 1, ['Context clue: installed on tablets for learning ⇒ apps.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-v5', 'Exam 1 · Vocab 5/5', 'Hiểu', 'Working at the local charity is a really _____ experience for teenagers.', ['meaningless', 'hopeless', 'meaningful', 'harmful'], 2, ['Positive context ⇒ meaningful (full of purpose).'], 32);

  addMcq(3, 'Full Mock Exam #1', 'en10-03-g1', 'Exam 1 · Grammar 1/5 (Tenses)', 'Biết', 'While Tom _____ the piano last night, his mother was doing the washing-up.', ['plays', 'was playing', 'has played', 'will play'], 1, ['Two parallel actions in the past with "while" ⇒ Past Continuous.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-g2', 'Exam 1 · Grammar 2/5 (Passive)', 'Biết', 'This flower garden _____ by my grandfather every morning.', ['waters', 'watered', 'is watered', 'has watered'], 2, ['Present simple passive: is/are + V3/ed.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-g3', 'Exam 1 · Grammar 3/5 (Compound)', 'Biết', 'The car can drive itself, _____ humans must stay alert in emergencies.', ['and', 'so', 'but', 'or'], 2, ['Contrast between two clauses ⇒ coordinating conjunction "but".'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-g4', 'Exam 1 · Grammar 4/5 (To-inf/Gerund)', 'Hiểu', 'Parents should encourage children _____ rubbish in the proper bins.', ['put', 'putting', 'to put', 'puts'], 2, ['Pattern: encourage + sb + TO-infinitive.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-g5', 'Exam 1 · Grammar 5/5 (Present Perfect)', 'Hiểu', 'Since laptops _____ invented, they have transformed modern education.', ['are', 'were', 'have been', 'will be'], 1, ['Clause after "since" showing the starting point takes Past Simple Passive ("were invented").'], 32);

  // Reading 1 Cloze (210w) + 5 MCQs
  scenes.push({
    id: 'en10-03-cloze-text', kind: 'reading', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1',
    title: 'Exam 1 · Reading 1: Cloze Passage (~205 words)', subtitle: 'Read carefully and note blanks (1)–(5).', level: 'Biết', points: '10%',
    durationSec: 75, passageTitle: 'Living Green Together',
    passage: 'Protecting our planet does not always require expensive machines. In fact, many families can (1)_____ a big difference by changing small daily habits at home. First, turning off lights and unplugging chargers when they are not in use helps save energy and cut electricity bills. Second, bringing refillable water bottles and cloth bags instead of single-use plastic ones sharply reduces waste. Parents can also involve children in sorting rubbish (2)_____ organic and recyclable items, teaching them to take (3)_____ for their community early in life. Meanwhile, schools are adopting (4)_____ programmes such as planting trees along walkways and encouraging students to walk or cycle rather than ride motorbikes for short trips. Although one family’s effort may look small on its own, millions of households choosing green routines together can lower carbon emissions significantly. Remember: our environment was not damaged overnight, (5)_____ steady action every single day will slowly heal it for future generations.',
    keyTerms: [
      { term: 'make a difference', gloss: 'tạo nên sự khác biệt' },
      { term: 'take responsibility', gloss: 'chịu trách nhiệm' },
      { term: 'eco-friendly', gloss: 'thân thiện môi trường' },
    ],
    diagram: { kind: 'none' }, narrationLang: 'en', narration: 'Read the passage Living Green Together carefully, paying attention to collocations around blanks one to five.', thinkSec: 0, revealAtFrac: 0.5,
  });
  addMcq(3, 'Full Mock Exam #1', 'en10-03-c1', 'Exam 1 · Cloze (1)', 'Biết', 'Choose the best word for blank (1): "...families can _____ a big difference..."', ['do', 'make', 'take', 'have'], 1, ['Fixed collocation: "make a difference".'], 30);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-c2', 'Exam 1 · Cloze (2)', 'Biết', 'Choose the best word for blank (2): "...sorting rubbish _____ organic and recyclable items..."', ['into', 'over', 'from', 'with'], 0, ['Verb pattern: sort X into categories.'], 30);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-c3', 'Exam 1 · Cloze (3)', 'Biết', 'Choose the best word for blank (3): "...take _____ for their community..."', ['responsible', 'responsibility', 'responsibly', 'response'], 1, ['After verb "take" we need a noun: responsibility.'], 30);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-c4', 'Exam 1 · Cloze (4)', 'Hiểu', 'Choose the best word for blank (4): "...adopting _____ programmes..."', ['polluted', 'eco-friendly', 'harmful', 'single-use'], 1, ['Context: planting trees & cycling ⇒ eco-friendly.'], 30);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-c5', 'Exam 1 · Cloze (5)', 'Hiểu', 'Choose the best word for blank (5): "...not damaged overnight, _____ steady action..."', ['so', 'for', 'but', 'or'], 2, ['Contrast between past damage and present healing ⇒ but.'], 30);

  // Reading 2 Comp (260w) + 5 MCQs
  scenes.push({
    id: 'en10-03-r2-text', kind: 'reading', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1',
    title: 'Exam 1 · Reading 2: Comprehension (~260 words)', subtitle: 'Smart Homes & Future Living — read for main idea & synonyms.', level: 'Hiểu', points: '10%',
    durationSec: 80, passageTitle: 'How Smart Technology Reshapes Family Life',
    passage: 'Two decades ago, talking to your living room lights sounded like pure science fiction. Today, connected smart homes have become an affordable reality for many urban families. Homeowners can control refrigerators, lights, and air conditioners remotely through a smartphone app, which saves considerable time after long working days. Moreover, intelligent sensors detect water leaks or sudden smoke instantly and alert owners before serious accidents happen. For households with elderly relatives, smart devices offer extra peace of mind: automated reminders ensure daily medicine is taken on schedule, while emergency buttons connect straight to local medical services. Critics sometimes worry that relying too much on automation makes people lazy or weakens face-to-face family bonds. However, engineers argue that the true goal of labour-saving inventions is not to replace human warmth, but to free up hours from repetitive chores so families can actually share dinner, play music, or talk together without constant stress. Ultimately, technology remains a neutral tool—its impact depends entirely on how wisely people choose to use it inside their own homes.',
    keyTerms: [
      { term: 'affordable', gloss: 'giá cả hợp lý' },
      { term: 'remotely', gloss: 'từ xa' },
      { term: 'repetitive chores', gloss: 'việc nhà lặp đi lặp lại' },
    ],
    diagram: { kind: 'none' }, narrationLang: 'en', narration: 'Read How Smart Technology Reshapes Family Life carefully. Notice synonyms such as labour-saving, affordable, and remotely.', thinkSec: 0, revealAtFrac: 0.5,
  });
  addMcq(3, 'Full Mock Exam #1', 'en10-03-r1', 'Exam 1 · Reading 2 Q1/5', 'Biết', 'What is the passage mainly about?', ['How to build a robot', 'Benefits and balanced views of smart homes', 'Why science fiction is disappearing', 'Problems of city traffic'], 1, ['Covers smart home features, safety, critics, and balanced conclusion.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-r2', 'Exam 1 · Reading 2 Q2/5', 'Biết', 'How can homeowners control smart appliances?', ['By hiring extra workers', 'Remotely via a smartphone app', 'Only inside the kitchen', 'By turning off electricity'], 1, ['Explicitly stated in sentence 3.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-r3', 'Exam 1 · Reading 2 Q3/5', 'Biết', 'How do smart homes assist elderly family members?', ['Driving them to school', 'Sending medicine reminders & emergency alerts', 'Cooking traditional meals', 'Playing loud rock music'], 1, ['Stated directly in the middle of the paragraph.'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-r4', 'Exam 1 · Reading 2 Q4/5', 'Hiểu', 'The word "affordable" is CLOSEST in meaning to _____.', ['extremely expensive', 'reasonably priced', 'hard to repair', 'very noisy'], 1, ['Context: "become an affordable reality for many urban families".'], 32);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-r5', 'Exam 1 · Reading 2 Q5/5', 'Hiểu', 'What do engineers claim is the real goal of labour-saving inventions?', ['To replace human relationships', 'To free up time for meaningful family moments', 'To force people to work longer', 'To stop cooking forever'], 1, ['"...free up hours from repetitive chores so families can actually share dinner..."'], 32);

  // Writing 1 Arrangement (5Q) + Writing 2 Essay (165w) + Speaking 1 & 2
  addMcq(3, 'Full Mock Exam #1', 'en10-03-arr1', 'Exam 1 · Writing 1 — Arrangement Q1/5', 'Hiểu', 'Order the dialogue: a) Sure! Let’s meet at the park gate at 7 a.m.  b) Are you joining the clean-up this Sunday?  c) Yes, I signed up yesterday with my class.', ['a-b-c', 'b-c-a', 'c-a-b', 'b-a-c'], 1, ['Question (b) → Answer (c) → Agreement & time (a).'], 38);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-arr2', 'Exam 1 · Writing 1 — Arrangement Q2/5', 'Hiểu', 'Order the letter: a) Dear Mike, I hope you are well!  b) Firstly, doing chores teaches us responsibility.  c) Write back soon! Best, Minh.  d) Also, it helps families bond closer.', ['a-b-d-c', 'a-d-b-c', 'b-a-d-c', 'a-c-b-d'], 0, ['Greeting (a) → Firstly (b) → Also (d) → Closing (c).'], 38);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-arr3', 'Exam 1 · Writing 1 — Arrangement Q3/5', 'Hiểu', 'Order the paragraph on music: a) Finally, music improves focus during revision.  b) First, listening to gentle songs reduces stress.  c) Music brings several clear benefits to students.', ['c-b-a', 'b-a-c', 'a-c-b', 'c-a-b'], 0, ['Topic sentence (c) → First (b) → Finally (a).'], 38);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-arr4', 'Exam 1 · Writing 1 — Arrangement Q4/5', 'Hiểu', 'Order the tech email: a) Thanks for sending the learning app link.  b) I tried the flashcards last night and loved them.  c) Hi Hoa,  d) Let’s share it with our study group!', ['c-b-a-d', 'c-a-b-d', 'a-c-b-d', 'c-d-a-b'], 1, ['Salutation (c) → Thanks (a) → Experience (b) → Call to action (d).'], 38);
  addMcq(3, 'Full Mock Exam #1', 'en10-03-arr5', 'Exam 1 · Writing 1 — Arrangement Q5/5', 'Hiểu', 'Order the green tips: a) Therefore, everyone should bring a cloth bag.  b) Plastic bags take centuries to break down.  c) Cutting plastic starts with simple shopping habits.', ['b-a-c', 'c-b-a', 'a-b-c', 'c-a-b'], 1, ['General topic (c) → Cause/reason (b) → Therefore/result (a).'], 38);

  scenes.push({
    id: 'en10-03-w2', kind: 'essay', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1',
    title: 'Exam 1 · Writing 2: Paragraph (~165 words)', level: 'Vận dụng', points: '10%',
    durationSec: 120, thinkSec: 0, revealAtFrac: 0.5, prompt: 'Write a paragraph (150–180 words) about the benefits of sharing household chores in a family.',
    rubric: [
      { part: 'Task (30%)', score: '3/10', detail: '150–180 words, clear topic sentence + 3 supporting ideas + conclusion.' },
      { part: 'Coherence (25%)', score: '2.5/10', detail: 'Linkers: Firstly, Secondly, Finally, In conclusion.' },
      { part: 'Lexical & Grammar', score: '4.5/10', detail: 'Unit 1 collocations + compound sentences + zero tense slips.' },
    ],
    sampleLines: [
      'Sharing household chores brings several valuable benefits to every family member. Firstly, doing housework together teaches teenagers responsibility and essential life skills that prepare them for independent living. When children learn to cook, wash dishes, or clean their rooms, they become more confident and organized. Secondly, dividing chores fairly reduces stress for parents, especially when both mother and father work full-time jobs. Instead of leaving all heavy lifting to one person, everyone contributes a small part each day. Finally, working side by side strengthens family bonds and creates warm daily conversations away from phone screens. In short, chores are not boring burdens; they are meaningful ways to show love and gratitude at home. (118–165w expansion: add 1 personal example of Saturday cooking with your sibling!)',
    ],
    diagram: { kind: 'essay-tree', title: '150–180w Writing Blueprint', root: 'SHARING HOUSEHOLD CHORES', branches: [
      { heading: 'TOPIC', score: '1 sentence', points: ['State 3 benefits clearly'] },
      { heading: 'BODY', score: '3 points', points: ['Life skills', 'Less stress for parents', 'Stronger family bonds'] },
      { heading: 'WRAP-UP', score: '1–2 sent.', points: ['Show love & gratitude'] },
    ] },
    narrationLang: 'en', narration: 'Writing Task 2 asks for 150 to 180 words. Always structure clearly: one topic sentence, three linked supporting points using firstly, secondly, and finally, one short personal example, and one concluding sentence.',
  });

  scenes.push({
    id: 'en10-03-spk', kind: 'speaking', chapterIndex: 3, chapterTitle: 'Full Mock Exam #1',
    title: 'Exam 1 · Speaking 1 & 2 (20% of Matrix)', level: 'Vận dụng', points: '20%', durationSec: 110, thinkSec: 0, revealAtFrac: 0.5,
    prompt: 'Part 1: Do you often listen to music while studying? | Part 2: Talk for 1–2 minutes about a useful invention for students.',
    cuePoints: ['Name the invention & when you use it', 'Give 2 clear benefits with examples', 'Mention 1 smart rule to avoid overuse'],
    modelAnswer: [
      'Part 1: "Yes, I usually listen to soft instrumental music during revision because it reduces stress and keeps me focused without distracting lyrics."',
      'Part 2: "One of the most useful inventions for students today is the smartphone educational app. Firstly, it allows learners to review vocabulary and practice listening anytime, even on the bus. Secondly, instant feedback helps us fix mistakes quickly. However, we should turn off social media notifications while studying so it stays a helpful tool rather than a distraction."',
    ],
    vocabBoost: ['instrumental music', 'instant feedback', 'avoid distraction', 'time-saving'],
    diagram: { kind: 'none' }, narrationLang: 'en',
    narration: 'For Speaking Part 2, aim for three crisp parts: introduce the invention, explain two real benefits with examples, and add one balanced precaution. Speak calmly and stress content words!',
  });

  // ==================== CHƯƠNG 4: FULL MOCK EXAM #2 ====================
  scenes.push({
    id: 'en10-04-bumper', kind: 'chapter-bumper', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2', chapterCode: '04',
    title: 'Full Mock Exam #2\n(Fresh Topics: Environment & AI)', tagline: 'Brand-new 215w Listening tracks, Cloze, 260w Reading, Writing & Speaking',
    objectives: ['Cover remaining Global Success topics thoroughly'],
    durationSec: 20, narrationLang: 'vi', narration: 'Chương bốn: Đề thi thử số hai với toàn bộ bài nghe, đọc hiểu, viết và nói mới xoay quanh Môi trường, Phát minh và Tình nguyện.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'en10-04-l1-audio', kind: 'dialogue', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2',
    title: 'Listening 1 · Dialogue: Smart Home Future (~210 words)', subtitle: 'Listen carefully for 5 True/False items next!', level: 'Biết', points: '10%',
    durationSec: 95, thinkSec: 0, revealAtFrac: 0.5, dialogueTitle: 'Interview about Connected Smart Homes',
    turns: [
      { speaker: 'Host', role: 'A', text: 'Welcome back! Today Dr. Chen joins us to discuss connected homes twenty years from now. Will everyday chores still take hours?' },
      { speaker: 'Dr. Chen', role: 'B', text: 'Not at all! By then, robotic cleaners, smart fridges, and lighting systems will be controlled remotely with simple voice commands or phone apps, saving families huge amounts of time.' },
      { speaker: 'Host', role: 'A', text: 'That sounds convenient. What about health and safety for older adults living alone?' },
      { speaker: 'Dr. Chen', role: 'B', text: 'Smart sensors can be programmed to monitor air quality, remind seniors about medicine, and contact medical care quickly during emergencies.' },
      { speaker: 'Host', role: 'A', text: 'Can everyone afford a fully connected smart home right now?' },
      { speaker: 'Dr. Chen', role: 'B', text: 'Honestly, no—full systems are still pricey for lower-income families today, though falling prices mean more households will gradually adopt at least a few smart tools.' },
    ],
    diagram: { kind: 'audio-wave', title: 'Exam 2 · Track 1 Waveform', speakers: ['Host (EN)', 'Dr. Chen (EN)'], wordCount: 210, topic: 'Inventions & Smart Homes' },
    narrationLang: 'en',
    narration: 'Welcome back! Today Dr. Chen joins us to discuss connected homes twenty years from now. Robotic cleaners, smart fridges, and lighting systems will be controlled remotely with simple voice commands or phone apps. Smart sensors can be programmed to monitor air quality, remind seniors about medicine, and contact medical care quickly during emergencies. Honestly, full systems are still pricey for lower-income families today, though falling prices mean more households will gradually adopt them.',
  });
  addTF(4, 'Full Mock Exam #2', 'en10-04-l1-q', 'Exam 2 · Listening 1 (True / False · 5 items)', 'Decide True (T) or False (F) based on Dr. Chen’s interview.', [
    { label: '1.', text: 'Appliances in smart homes can be controlled remotely.', answer: true, reason: 'Controlled remotely with voice commands or phone apps.' },
    { label: '2.', text: 'Doing chores in a future smart home will become more time-consuming.', answer: false, reason: 'Dr. Chen says it saves huge amounts of time.' },
    { label: '3.', text: 'Smart sensors can help remind seniors about their medicine.', answer: true, reason: 'Directly stated in turn 4.' },
    { label: '4.', text: 'Everyone can easily afford a fully connected smart home right now.', answer: false, reason: 'He clearly says "Honestly, no—still pricey today".' },
    { label: '5.', text: 'Falling prices may allow more families to adopt some smart tools later.', answer: true, reason: 'Mentioned in the closing sentence.' },
  ]);

  scenes.push({
    id: 'en10-04-l2-audio', kind: 'dialogue', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2',
    title: 'Listening 2 · Dialogue: Organic Farm Volunteering (~215 words)', subtitle: 'Listen to Karen & Martin, then answer 5 MCQs.', level: 'Hiểu', points: '10%',
    durationSec: 95, thinkSec: 0, revealAtFrac: 0.5, dialogueTitle: 'Two student volunteers share their schedules',
    turns: [
      { speaker: 'Interviewer', role: 'A', text: 'Hi Martin! Tell us about the volunteer work you do outside school.' },
      { speaker: 'Martin', role: 'B', text: 'I volunteer on an organic farm every Saturday and Sunday. I plant vegetables, feed chickens, collect fresh eggs, and sometimes cook lunch for our volunteer team.' },
      { speaker: 'Interviewer', role: 'A', text: 'Why are you so passionate about working outdoors on weekends?' },
      { speaker: 'Martin', role: 'B', text: 'I care deeply about the environment and responsible farming. I also plan to study agriculture at university, so teamwork on the farm gives me practical experience.' },
      { speaker: 'Interviewer', role: 'A', text: 'And what about Karen? She helps at a community library, right?' },
      { speaker: 'Martin', role: 'B', text: 'Yes! Because Karen is busy on weekends, she reads stories to young kids for two or three hours on weekday afternoons instead.' },
    ],
    diagram: { kind: 'audio-wave', title: 'Exam 2 · Track 2 Waveform', speakers: ['Interviewer (EN)', 'Martin (EN)'], wordCount: 215, topic: 'Environment & Volunteering' },
    narrationLang: 'en',
    narration: 'Hi Martin! Tell us about the volunteer work you do outside school. I volunteer on an organic farm every Saturday and Sunday. I plant vegetables, feed chickens, collect fresh eggs, and sometimes cook lunch for our team. I care deeply about the environment and plan to study agriculture at university. Meanwhile, Karen is busy on weekends, so she reads stories to kids for two or three hours on weekday afternoons.',
  });
  addMcq(4, 'Full Mock Exam #2', 'en10-04-l2-1', 'Exam 2 · Listening 2 Q1/5', 'Biết', 'Where does Martin volunteer?', ['At a hospital', 'On an organic farm', 'In a rock band', 'At an airport'], 1, ['Directly stated: "an organic farm".'], 34);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-l2-2', 'Exam 2 · Listening 2 Q2/5', 'Biết', 'When does Martin work there?', ['Weekday mornings', 'Every Saturday and Sunday', 'Once a month', 'Only in summer'], 1, ['He goes every Saturday and Sunday.'], 34);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-l2-3', 'Exam 2 · Listening 2 Q3/5', 'Hiểu', 'What does Martin want to study at university?', ['Music theory', 'Medicine', 'Agriculture', 'Law'], 2, ['"...plan to study agriculture at university".'], 34);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-l2-4', 'Exam 2 · Listening 2 Q4/5', 'Biết', 'Why does Karen volunteer on weekdays?', ['She dislikes animals', 'She is busy on weekends', 'The farm closes on Friday', 'Her mom works there'], 1, ['Directly stated in the final turn.'], 34);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-l2-5', 'Exam 2 · Listening 2 Q5/5', 'Hiểu', 'How many hours a week does Karen spend reading to kids?', ['2–3 hours', '10–12 hours', '15 hours', 'Half an hour'], 0, ['"...two or three hours on weekday afternoons".'], 34);

  addMcq(4, 'Full Mock Exam #2', 'en10-04-v1', 'Exam 2 · Vocab 1/5', 'Biết', 'An _____ family has more than two generations living under one roof.', ['extended', 'nuclear', 'empty', 'tiny'], 0, ['Unit 1 definition of extended family.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-v2', 'Exam 2 · Vocab 2/5', 'Biết', 'Tom is very _____; he can play both the trumpet and the guitar.', ['boring', 'talented', 'harmful', 'remote'], 1, ['Positive skill adjective ⇒ talented.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-v3', 'Exam 2 · Vocab 3/5', 'Biết', 'A robotic vacuum makes cleaning floors less _____ and tiring.', ['labour-saving', 'time-consuming', 'practical', 'convenient'], 1, ['Context clue: paired with "tiring" after "less" ⇒ time-consuming.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-v4', 'Exam 2 · Vocab 4/5', 'Hiểu', 'We should donate _____ supplies and blankets to flood victims.', ['medicine', 'medical', 'medically', 'medicate'], 1, ['Need an adjective before noun "supplies" ⇒ medical.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-v5', 'Exam 2 · Vocab 5/5', 'Hiểu', 'The remote village is hard to reach because it is located in a _____ area.', ['urban', 'remote', 'crowded', 'central'], 1, ['Context clue: "hard to reach" ⇒ remote.'], 32);

  addMcq(4, 'Full Mock Exam #2', 'en10-04-g1', 'Exam 2 · Grammar 1/5', 'Biết', 'My father _____ in the garden when an old friend came over.', ['works', 'was working', 'has worked', 'will work'], 1, ['Interrupted past action ⇒ Past Continuous.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-g2', 'Exam 2 · Grammar 2/5', 'Biết', 'Our rooms _____ every weekend to keep the house clean.', ['clean', 'are cleaned', 'were cleaning', 'cleaned'], 1, ['Present simple passive habit.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-g3', 'Exam 2 · Grammar 3/5', 'Biết', 'It rained heavily, _____ we still enjoyed the outdoor music festival.', ['so', 'yet', 'for', 'and'], 1, ['Contrast ⇒ yet (similar to but).'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-g4', 'Exam 2 · Grammar 4/5', 'Hiểu', 'Would you mind _____ me carry these donation boxes upstairs?', ['help', 'to help', 'helping', 'helped'], 2, ['Pattern: mind + V-ing!'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-g5', 'Exam 2 · Grammar 5/5', 'Hiểu', 'She has taught English at this high school _____ 2018.', ['for', 'since', 'ago', 'in'], 1, ['Specific starting year 2018 ⇒ since.'], 32);

  scenes.push({
    id: 'en10-04-cloze-text', kind: 'reading', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2',
    title: 'Exam 2 · Reading 1: Cloze (~200 words)', subtitle: 'Keeping Folk Music Alive', level: 'Biết', points: '10%', durationSec: 75,
    passageTitle: 'Preserving Traditional Lullabies',
    passage: 'Taking the traditional folk lullaby Hat Ru as an example, rapid changes in pop streaming platforms mean that young listeners do not hear it as often as before. Many teenagers grew up with catchy global hits, (1)_____ they rarely discover how gently folk melodies touch the heart. The soft rhythms are often borrowed (2)_____ Vietnamese folk poems, carrying stories about mothers, rivers, and hometown memories. Fortunately, several talented young singers have begun mixing traditional instruments like the moon-shaped lute (3)_____ modern beats. Their creative videos attract millions of views and encourage students to feel (4)_____ of their cultural roots. Schools can also help by inviting local artisans to perform live and letting students try simple rhythms in music club. Keeping heritage alive does not mean ignoring new styles; it means giving old treasures a fresh voice that speaks clearly to today’s (5)_____.',
    keyTerms: [{ term: 'lullaby', gloss: 'bài hát ru' }, { term: 'heritage', gloss: 'di sản' }, { term: 'artisan', gloss: 'nghệ nhân' }],
    diagram: { kind: 'none' }, narrationLang: 'en', narration: 'Read Preserving Traditional Lullabies and check blanks one through five.', thinkSec: 0, revealAtFrac: 0.5,
  });
  addMcq(4, 'Full Mock Exam #2', 'en10-04-c1', 'Exam 2 · Cloze (1)', 'Biết', 'Blank (1): "...global hits, _____ they rarely discover..."', ['so', 'for', 'or', 'nor'], 0, ['Result of growing up only with global hits ⇒ so.'], 30);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-c2', 'Exam 2 · Cloze (2)', 'Biết', 'Blank (2): "...borrowed _____ Vietnamese folk poems..."', ['to', 'from', 'at', 'of'], 1, ['Fixed preposition: borrow from.'], 30);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-c3', 'Exam 2 · Cloze (3)', 'Biết', 'Blank (3): "...mixing traditional instruments _____ modern beats."', ['with', 'into', 'by', 'on'], 0, ['Pattern: mix A with B.'], 30);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-c4', 'Exam 2 · Cloze (4)', 'Hiểu', 'Blank (4): "...feel _____ of their cultural roots."', ['ashamed', 'proud', 'afraid', 'tired'], 1, ['Positive context: proud of.'], 30);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-c5', 'Exam 2 · Cloze (5)', 'Hiểu', 'Blank (5): "...speaks clearly to today’s _____."', ['generation', 'pollution', 'appliances', 'chores'], 0, ['Matches "young listeners" and "teenagers".'], 30);

  scenes.push({
    id: 'en10-04-r2-text', kind: 'reading', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2',
    title: 'Exam 2 · Reading 2: Comprehension (~255 words)', subtitle: 'AI Learning Assistants in High School', level: 'Hiểu', points: '10%', durationSec: 80,
    passageTitle: 'Artificial Intelligence in the Classroom',
    passage: 'Artificial intelligence is quickly becoming a familiar partner for Vietnamese high school students. Language apps powered by AI listen to spoken English, highlight pronunciation slips, and suggest natural collocations within seconds. In math and science, adaptive quizzes adjust question difficulty based on each learner’s answers, ensuring beginners feel supported while advanced students stay challenged. Teachers benefit as well because automated grading saves hours on basic tests, leaving more energy for mentoring, creative group projects, and emotional support. Nevertheless, education experts remind students that AI cannot replace genuine effort or critical thinking. Copying generated essays without understanding the ideas weakens writing muscles and risks serious academic dishonesty. The healthiest approach is to treat AI as a patient tutor: ask it to explain why a grammar rule works, request extra practice examples, and then close the screen to write your own paragraph independently. When used with curiosity and honesty, AI inventions make high-quality learning accessible to far more students, including those living in remote towns far from big language centres.',
    keyTerms: [{ term: 'adaptive', gloss: 'tự điều chỉnh phù hợp' }, { term: 'mentoring', gloss: 'cố vấn, dẫn dắt' }, { term: 'genuine effort', gloss: 'nỗ lực thật sự' }],
    diagram: { kind: 'none' }, narrationLang: 'en', narration: 'Read Artificial Intelligence in the Classroom carefully before answering the five comprehension questions.', thinkSec: 0, revealAtFrac: 0.5,
  });
  addMcq(4, 'Full Mock Exam #2', 'en10-04-r1', 'Exam 2 · Reading 2 Q1/5', 'Biết', 'How do language apps powered by AI help learners?', ['They cancel English exams', 'They check pronunciation & suggest collocations', 'They replace school libraries', 'They grade sports tests'], 1, ['Explicitly listed in sentence 2.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-r2', 'Exam 2 · Reading 2 Q2/5', 'Biết', 'How do teachers benefit from automated grading?', ['They get more time for mentoring & projects', 'They leave school early forever', 'They stop talking to students', 'They remove group work'], 0, ['Stated in sentence 4.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-r3', 'Exam 2 · Reading 2 Q3/5', 'Hiểu', 'What warning do experts give about copying AI essays?', ['It improves memory', 'It weakens writing skills & causes dishonesty', 'It lowers internet bills', 'It helps pass speaking tests'], 1, ['Directly mentioned in sentence 6.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-r4', 'Exam 2 · Reading 2 Q4/5', 'Hiểu', 'The word "genuine" is CLOSEST in meaning to _____.', ['fake', 'real', 'lazy', 'quick'], 1, ['Genuine effort = real, sincere effort.'], 32);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-r5', 'Exam 2 · Reading 2 Q5/5', 'Hiểu', 'Which approach does the author recommend?', ['Use AI to explain rules, then write independently', 'Let AI finish all homework', 'Ban AI completely', 'Only use AI during exams'], 0, ['Matches "treat AI as a patient tutor... close the screen to write your own paragraph".'], 32);

  addMcq(4, 'Full Mock Exam #2', 'en10-04-arr1', 'Exam 2 · Writing 1 Q1/5', 'Hiểu', 'Order: a) I’m sorry, I have to help my mom cook.  b) Would you like to join our guitar club today?  c) No problem, maybe next Thursday!', ['a-b-c', 'b-a-c', 'c-a-b', 'b-c-a'], 1, ['Invitation (b) → Polite decline (a) → Response (c).'], 36);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-arr2', 'Exam 2 · Writing 1 Q2/5', 'Hiểu', 'Order: a) Dear Sir/Madam, I am writing to apply for the volunteer tutor role.  b) I look forward to hearing from you.  c) I have taught English to younger kids for two years.', ['a-c-b', 'b-a-c', 'c-b-a', 'a-b-c'], 0, ['Purpose (a) → Qualification (c) → Closing (b).'], 36);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-arr3', 'Exam 2 · Writing 1 Q3/5', 'Hiểu', 'Order: a) Finally, remember to recycle glass and paper.  b) To live greener, start right in your kitchen.  c) First, replace plastic wrap with reusable boxes.', ['b-c-a', 'a-b-c', 'c-a-b', 'b-a-c'], 0, ['Topic (b) → First (c) → Finally (a).'], 36);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-arr4', 'Exam 2 · Writing 1 Q4/5', 'Hiểu', 'Order: a) Did you enjoy the Youth Music Festival?  b) Yes! The live band was unforgettable!  c) Me too—I even met the lead singer!', ['c-b-a', 'a-b-c', 'b-c-a', 'a-c-b'], 1, ['Question (a) → Enthusiastic answer (b) → Shared excitement (c).'], 36);
  addMcq(4, 'Full Mock Exam #2', 'en10-04-arr5', 'Exam 2 · Writing 1 Q5/5', 'Hiểu', 'Order: a) As a result, traffic accidents drop noticeably.  b) Driverless cars react faster than tired humans.  c) AI is reshaping road safety worldwide.', ['c-b-a', 'b-a-c', 'a-c-b', 'c-a-b'], 0, ['Claim (c) → Reason (b) → Result (a).'], 36);

  scenes.push({
    id: 'en10-04-w2', kind: 'essay', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2',
    title: 'Exam 2 · Writing 2: Green School Action (~165w)', level: 'Vận dụng', points: '10%', durationSec: 120, thinkSec: 0, revealAtFrac: 0.5,
    prompt: 'Write a paragraph (150–180 words) suggesting 3 practical ways students can make their school greener.',
    rubric: [
      { part: 'Task (30%)', score: '3/10', detail: '3 concrete ideas + expected result + 150–180 words.' },
      { part: 'Grammar (35%)', score: '3.5/10', detail: 'Use modal passive ("waste should be sorted") & FANBOYS.' },
      { part: 'Lexical (35%)', score: '3.5/10', detail: 'Use eco-friendly, carbon footprint, reusable, single-use.' },
    ],
    sampleLines: [
      'Students can easily make our school cleaner and greener through three practical actions. First, every classroom should place separate bins so organic and recyclable waste can be sorted properly. Second, students should replace single-use plastic cups with refillable water bottles, and clubs can display eco-friendly posters to raise awareness. Finally, organizing a monthly green Saturday to plant trees and clean the schoolyard will both lower our carbon footprint and strengthen teamwork among classes. Small habits practiced by hundreds of students every day truly create a healthier learning environment for everyone.',
    ],
    diagram: { kind: 'none' }, narrationLang: 'en', narration: 'In Exam 2 Writing, weave Unit 2 vocabulary and at least one passive sentence such as waste should be sorted properly.',
  });

  scenes.push({
    id: 'en10-04-spk', kind: 'speaking', chapterIndex: 4, chapterTitle: 'Full Mock Exam #2',
    title: 'Exam 2 · Speaking: Community & Environment', level: 'Vận dụng', points: '20%', durationSec: 105, thinkSec: 0, revealAtFrac: 0.5,
    prompt: 'Describe a volunteer activity you would like to join to help your local community.',
    cuePoints: ['Where & when the activity happens', 'What tasks volunteers actually do', 'How it benefits both you and others'],
    modelAnswer: ['"I would love to join our neighborhood Sunday clean-up along the river bank. Volunteers collect plastic bottles, sort recyclable waste, and plant young flowers. It helps protect the environment while letting teenagers make new friends and build confidence."'],
    vocabBoost: ['make a difference', 'sort waste', 'build confidence', 'eco-friendly'],
    diagram: { kind: 'none' }, narrationLang: 'en', narration: 'Aim for natural rhythm, clear linking words, and specific examples from your own hometown.',
  });

  // ==================== CHƯƠNG 5: HIGH-SCORE BOOSTER ====================
  scenes.push({
    id: 'en10-05-bumper', kind: 'chapter-bumper', chapterIndex: 5, chapterTitle: 'High-Score Booster', chapterCode: '05',
    title: '9 → 10 Booster:\nSentence Rewriting & Word Forms', tagline: '6 biến đổi câu kinh điển chắc chắn gặp trên VietJack & Loigiaihay!',
    objectives: ['Biến đổi chủ động↔bị động, started↔have/has, let↔allow, active↔passive modal'],
    durationSec: 18, narrationLang: 'vi', narration: 'Chương năm: Sáu dạng biến đổi câu và từ loại quyết định điểm chín đến điểm mười.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  const boosters: Array<{ q: string; a: string; steps: string[] }> = [
    { q: 'Ms. Hoa started teaching English in 2016. → Rewrite with "HAS".', a: 'Ms. Hoa has taught English since 2016.', steps: ['started + V-ing + in [year] ⇒ have/has + V3 + since [year].'] },
    { q: 'My father didn’t let me go to the concert alone. → Rewrite with "ALLOWED".', a: 'I was not allowed to go to the concert alone.', steps: ['let sb V0 → be allowed TO V0 (chú ý thêm "to"!).'] },
    { q: 'AI can collect traffic data on smartphones. → Rewrite in Passive.', a: 'Traffic data can be collected by AI on smartphones.', steps: ['can + V0 ⇒ can be + V3/ed.'] },
    { q: 'The movie was so boring that everyone felt sleepy. → Adjective fix: "interested" vs "interesting"?', a: 'The performance was interesting; we felt interested.', steps: ['-ing describes the THING/EVENT; -ed describes a PERSON’s feeling.'] },
    { q: 'She is too young to drive a motorbike. → Rewrite with "ENOUGH".', a: 'She is not old enough to drive a motorbike.', steps: ['too + adj + to V ⇔ not + opposite adj + enough + to V.'] },
    { q: 'People used to burn candles for light. → Passive "were..."?', a: 'Candles used to be burned for light.', steps: ['used to + V0 ⇒ used to be + V3/ed.'] },
  ];
  boosters.forEach((b, idx) => {
    scenes.push({
      id: `en10-05-b${idx + 1}`, kind: 'short-answer', chapterIndex: 5, chapterTitle: 'High-Score Booster',
      title: `Booster #${idx + 1}/6 · Sentence Transformation`, level: 'Vận dụng', durationSec: 88, thinkSec: 9, revealAtFrac: 0.38,
      prompt: b.q, answer: b.a, steps: b.steps, diagram: { kind: 'none' }, narrationLang: 'en', narration: `Booster ${idx + 1}. Answer: ${b.a}`,
    });
  });

  // ==================== CHƯƠNG 6: ERROR & TRAP CLINIC ====================
  scenes.push({
    id: 'en10-06-bumper', kind: 'chapter-bumper', chapterIndex: 6, chapterTitle: 'Error & Trap Clinic', chapterCode: '06',
    title: '5 Classic Grammar Traps in English 10', tagline: 'Spot and eliminate these mistakes permanently!',
    objectives: ['Fix make/let passive, stative verbs, since/for, comma splice & -ed/-ing'],
    durationSec: 18, narrationLang: 'vi', narration: 'Chương sáu: Năm cái bẫy ngữ pháp Tiếng Anh 10 học sinh hay sai nhất.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  const enTraps = [
    { id: 'en10-06-t1', title: 'Trap 1 · Passive of MAKE', wt: 'He was made clean his room.', wd: 'Dropped "to" because active is "make him clean".', rt: 'He was made TO clean his room.', rd: 'Active: make sb V0. Passive: be made TO V0!', exp: 'Same logic for "hear/see": be heard/seen to do.' },
    { id: 'en10-06-t2', title: 'Trap 2 · Look forward to + V0', wt: 'I look forward to hear from you.', wd: 'Thought "to" always introduces V0!', rt: 'I look forward to HEARING from you.', rd: 'Here "to" is a PREPOSITION, so it takes V-ing!', exp: 'Also check: be used to + V-ing vs used to + V0.' },
    { id: 'en10-06-t3', title: 'Trap 3 · -ed vs -ing adjectives', wt: 'I am so boring in this class.', wd: 'Literally tells people YOU are a dull person!', rt: 'I am bored (feeling) · The class is boring (cause).', rd: '-ed = human emotion · -ing = source/nature.', exp: 'Guaranteed test item in Unit 3 & Unit 4!' },
    { id: 'en10-06-t4', title: 'Trap 4 · FOR vs SINCE', wt: 'I have lived here since 5 years.', wd: 'Mixed up duration vs starting point.', rt: 'FOR 5 years (duration) · SINCE 2021 (point).', rd: 'After "since + clause", use Past Simple!', exp: 'Ex: since laptops were invented.' },
    { id: 'en10-06-t5', title: 'Trap 5 · Missing "being" in Continuous Passive', wt: 'Dinner is preparing in the kitchen.', wd: 'Left sentence active/incomplete!', rt: 'Dinner is BEING prepared in the kitchen.', rd: 'am/is/are + BEING + V3/ed.', exp: 'Always verify the subject can actually perform the verb!' },
  ];
  enTraps.forEach((t) => {
    scenes.push({
      id: t.id, kind: 'trap-clinic', chapterIndex: 6, chapterTitle: 'Error & Trap Clinic', title: t.title, level: 'Chiến lược', durationSec: 60,
      wrongTitle: t.wt, wrongText: t.wd, rightTitle: t.rt, rightText: t.rd, explanation: t.exp, diagram: { kind: 'none' },
      narrationLang: 'en', narration: `${t.title}. Correct form: ${t.rt}. ${t.exp}`, thinkSec: 0, revealAtFrac: 0.5,
    });
  });

  // ==================== CHƯƠNG 7–8: CHECKLIST & OUTRO ====================
  scenes.push({
    id: 'en10-07-checklist', kind: 'checklist', chapterIndex: 7, chapterTitle: 'Checklist & Strategy',
    title: 'Final Exam Checklist · English 10 CK1', subtitle: 'Stay calm, manage time, score high across all 5 skills!', level: 'Chiến lược', durationSec: 120, thinkSec: 0, revealAtFrac: 0.5,
    items: [
      { tag: 'LISTENING', text: 'Read questions BEFORE the audio starts', detail: 'Underline numbers, dates, names, and negation words ("not", "only").' },
      { tag: 'LANGUAGE', text: 'Scan collocation & signal word first', detail: 'Check while/when, since/for, active/passive subject.' },
      { tag: 'READING', text: 'Skim main idea → Scan detail → Infer synonym', detail: 'Check sentence before and after pronoun/vocabulary items.' },
      { tag: 'WRITING', text: '150–180 words + FANBOYS + check tense', detail: 'Count lines carefully and leave 3 minutes to check -s/-ed!' },
      { tag: 'SPEAKING', text: 'Eye contact, clear stress & 1 personal example', detail: 'Keep speaking smoothly; pause to breathe instead of rushing.' },
    ],
    diagram: { kind: 'none' }, narrationLang: 'vi', narration: 'Checklist phòng thi Tiếng Anh 10: đọc trước câu hỏi bài nghe, bắt từ khóa ngữ pháp, dùng mẹo suy luận từ đồng nghĩa bài đọc, giữ đủ 150 đến 180 từ bài viết và nói tự nhiên rõ trọng âm.',
  });

  scenes.push({
    id: 'en10-08-outro', kind: 'outro', chapterIndex: 8, chapterTitle: 'Summary & Outro', title: 'Tổng kết',
    headline: 'You’re Ready to Ace English 10 Final Term 1!',
    summaryStats: [
      { value: '94+ phút', label: 'Đủ cả 5 kĩ năng theo ma trận' },
      { value: '4 audio', label: 'Hội thoại 200–220 từ chuẩn' },
      { value: '50+ câu', label: 'Giải chi tiết từng bẫy' },
      { value: '5 Units', label: 'Global Success 10' },
    ],
    nextSteps: [
      'Record your own 90-second voice note for both Speaking Part 2 prompts.',
      'Rewrite both 150–180w paragraphs using your own personal examples.',
      'Watch the full Ngữ văn 10, Toán 10, and Vật lí 10 masterclasses in this release!',
    ],
    sources: [
      '_K10_MA TRẬN CK1.docx',
      'vietjack.com · Tiếng Anh 10 Global Success HK1',
      'loigiaihay.com · Đề thi HK1 Tiếng Anh 10 (1/4/6/7)',
      'github.com/nexu-io/open-design (HyperFrames style)',
    ],
    durationSec: 70, narrationLang: 'en', narration: 'Congratulations on completing the full 90-plus minute English 10 Global Success masterclass! Keep practicing speaking out loud, review the five grammar traps, and best of luck on your final exam!',
    diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  return scenes;
}

export const TIENG_ANH_10_COURSE: SubjectCourse = {
  id: 'tieng-anh-10',
  shortName: 'Tiếng Anh 10',
  subjectLabel: 'English 10 · Global Success',
  title: 'Tiếng Anh 10 — Ôn thi Cuối HKI 2026–2027',
  subtitle: 'Full 5 Skills: Listening, Language, Reading, Writing & Speaking',
  matrixFile: '_K10_MA TRẬN CK1.docx',
  examDurationMin: 60,
  schoolYear: '2026-2027',
  outputFileName: 'tieng-anh-10-ck1-2026-2027-masterclass.mp4',
  musicProfile: {
    bpm: 84,
    rootMidi: 58, // Bb3 modern study lo-fi
    scale: 'major',
    style: 'english-lofi',
  },
  scenes: buildTiengAnhScenes(),
};

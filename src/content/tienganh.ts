/**
 * TIẾNG ANH 10 – GLOBAL SUCCESS – CUỐI HKI 2026–2027
 * Bám ma trận _K10_MA TRẬN CK1: Nghe hiểu 1 (Đ/S) · Nghe hiểu 2 (MCQ) · Từ vựng · Ngữ pháp ·
 * Đọc hiểu 1 (điền từ) · Đọc hiểu 2 (nội dung) · Viết 1 (sắp xếp) · Viết 2 (đoạn văn 150–180 từ) ·
 * Nói 1 (trả lời câu hỏi cá nhân) · Nói 2 (trình bày theo chủ đề).
 * Chủ đề: Family life · Humans and Environment · Music · For a better community · Inventions.
 * Ngữ pháp: tenses · passive voice · compound sentences · to-infinitive / gerund.
 * 100% câu hỏi & đoạn hội thoại tự biên soạn cho video.
 */
import type {Scene} from '../engine/types.js';
import {mcq, reading, shortQ, theory} from './helpers.js';

const S = (id: string, topic: string, level: 'NB' | 'TH' | 'VD' | 'VDC' = 'NB') => ({id, subject: 'tienganh' as const, topic, level, lang: 'en' as const});

const E: Scene[] = [
  theory(S('E00', 'Tổng quan Tiếng Anh 10 HKI', 'NB'), 'Lý thuyết', 'TIẾNG ANH 10 HKI: 5 KỸ NĂNG – 5 CHỦ ĐỀ – 4 ĐIỂM NGỮ PHÁP',
    [
      '**5 chủ đề (Unit 1–5):** Family life · Humans and Environment · Music · For a better community · Inventions.',
      '**4 điểm ngữ pháp trọng tâm:** Tenses (present simple vs present continuous, past simple vs past continuous with when/while, present perfect, will vs be going to) · Passive voice (be + V3/ed) · Compound sentences (and, but, so, or, yet, for) · To-infinitive / gerund (V-ing).',
      '**Cấu trúc 10 dạng bài:** Nghe 1 (Đ/S) · Nghe 2 (MCQ) · Từ vựng · Ngữ pháp · Đọc điền từ · Đọc hiểu · Sắp xếp đoạn hội thoại/lá thư · Viết đoạn văn 150–180 từ · Nói 1 (cá nhân) · Nói 2 (chủ đề).',
      '**Chiến lược:** Nghe – ghi chú từ khóa; đọc lướt tìm ý chính; làm chủ các thì và câu bị động; viết đủ 3 phần (mở – thân – kết).',
    ], {formula: '5 skills × 5 topics; grammar: tenses, passive, compound, V-ing/to-V', tip: 'Mỗi Unit học thuộc 10 từ khóa + 2 cấu trúc ngữ pháp.'}),

  // ============ NGHE HIỂU 1 (Đ/S) — Family life ============
  reading(S('E01', 'Nghe hiểu 1 · Family life', 'NB'), 'Listening 1 · True/False (script + key)',
    '**Lan:** Mum, can I help you cook today? I really enjoy making dinner with you.\n**Mother:** Of course, dear. You can wash the vegetables. Your brother will wash the dishes after dinner.\n**Lan:** Okay. And are we going shopping tomorrow morning?\n**Mother:** No, we are going shopping on Saturday morning. On Sunday, we are visiting your grandparents.\n**Lan:** Can I sleep late on Sunday then?\n**Mother:** Not really. We need to leave home at eight. But I am cooking a special dinner on Saturday evening for the whole family.',
    '**Listening 1 (True or False):** Listen to the conversation between Lan and her mother and decide whether each statement is True or False.\na) Lan hates cooking with her mother.\nb) Her brother washes the dishes.\nc) They go shopping on Sunday morning.\nd) Lan can sleep late on Sunday.\ne) Mother cooks a special dinner on Saturday evening.',
    'a) False · b) True · c) False · d) False · e) True',
    [
      'Key word to listen: “I really enjoy making dinner with you” → Lan LIKES cooking → a) False.',
      '“Your brother will wash the dishes” → b) True.',
      '“We are going shopping on Saturday morning… visiting your grandparents on Sunday” → c) False.',
      '“Not really. We need to leave home at eight” → Lan cannot sleep late → d) False.',
      '“I am cooking a special dinner on Saturday evening for the whole family” → e) True.',
    ], {formula: 'Listen for: who – what – when; jotted notes (names + times)', tip: 'Underline negative words (not, no, never) while listening — they flip True/False.', kind: 'listening'}),

  // ============ NGHE HIỂU 2 (MCQ) — Music ============
  reading(S('E02', 'Nghe hiểu 2 · Music', 'TH'), 'Listening 2 · Choose the best answer (script + key)',
    '**Minh:** Hello everyone. My name is Minh. I love music very much, especially traditional Vietnamese songs. They are beautiful and meaningful. Every evening after I finish my homework, I practise the piano for thirty minutes. My grandmother taught me to play when I was seven years old. When I play the piano, I feel relaxed and forget all the stress from school. In the future, I want to become a music teacher and share my love of traditional music with younger students.',
    '**Listening 2 (Multiple choice):** Listen to Minh talking about his favourite music and choose the best answer.\n1. What kind of music does Minh love most? A. pop  B. traditional Vietnamese songs  C. rock  D. rap\n2. When does he practise the piano? A. every morning  B. every evening after homework  C. at weekends  D. before school\n3. Who taught him to play the piano? A. his mother  B. his teacher  C. his grandmother  D. his father\n4. How does he feel when he plays? A. stressed  B. bored  C. relaxed  D. tired\n5. What does he want to become in the future? A. a singer  B. a music teacher  C. a pianist  D. a composer',
    '1) B — traditional Vietnamese songs · 2) B — every evening after homework · 3) C — his grandmother · 4) C — relaxed · 5) B — a music teacher',
    [
      'Q1: “I love music very much, especially traditional Vietnamese songs” → B.',
      'Q2: “Every evening after I finish my homework, I practise the piano” → B.',
      'Q3: “My grandmother taught me to play when I was seven” → C.',
      'Q4: “I feel relaxed and forget all the stress” → C. Q5: “I want to become a music teacher” → B.',
    ], {formula: 'Main idea first → details (time, person, feeling, dream)', tip: 'Read the questions BEFORE listening: predict the type of answer (person? time? feeling?).', kind: 'listening'}),

  // ============ TỪ VỰNG — 5 chủ đề ============
  mcq(S('E03', 'Từ vựng · Family life', 'NB'), 'Vocabulary 1 · Word choice (Biết)',
    'My mother is very ____. She always takes care of our family carefully.',
    ['generous', 'tidy', 'hard-working', 'careful'],
    'D', [
      '“Takes care of … carefully” → the adjective needs to match “chu đáo, cẩn thận”.',
      'generous = hào phóng; tidy = gọn gàng; hard-working = chăm chỉ; careful = cẩn thận, chu đáo.',
      'Answer **D — careful**.',
    ], {formula: 'take care of = chăm sóc; careful = cẩn thận, chu đáo', tip: 'Collocation “take care of … carefully” → careful.'}),

  mcq(S('E04', 'Từ vựng · Family life', 'NB'), 'Vocabulary 2 · Household chores (Biết)',
    'In many families, children share the ____ such as doing the laundry, washing the dishes and cleaning the floor.',
    ['homework', 'housework', 'teamwork', 'network'],
    'B', [
      '“Doing the laundry, washing the dishes, cleaning the floor” are household chores → housework (việc nhà).',
      'homework = bài tập về nhà; teamwork = làm việc nhóm; network = mạng lưới.',
      'Answer **B — housework**.',
    ], {formula: 'housework (uncountable) = việc nhà; household chores', tip: 'Learn chores in pairs: do the laundry / wash the dishes / make the bed / take out the rubbish.'}),

  mcq(S('E05', 'Từ vựng · Humans and Environment', 'TH'), 'Vocabulary 3 · Word in context (Hiểu)',
    'Planting more trees helps to ____ the air and provides homes for birds and small animals.',
    ['pollute', 'protect', 'destroy', 'waste'],
    'B', [
      'The context is positive (“helps … provides homes for birds”) → a positive verb is needed.',
      'pollute = gây ô nhiễm; protect = bảo vệ; destroy = phá hủy; waste = lãng phí.',
      'Answer **B — protect**.',
    ], {formula: 'protect the environment / protect the air', tip: 'Use positive/negative context clues to eliminate options.'}),

  mcq(S('E06', 'Từ vựng · Humans and Environment', 'TH'), 'Vocabulary 4 · Environment (Hiểu)',
    'The ____ footprint measures the amount of carbon dioxide that a person or a company produces.',
    ['carbon', 'oxygen', 'water', 'noise'],
    'A', [
      'The fixed phrase is “carbon footprint” (dấu chân carbon) — the amount of CO₂ produced.',
      'oxygen = khí ô-xy; water = nước; noise = tiếng ồn.',
      'Answer **A — carbon**.',
    ], {formula: 'carbon footprint · greenhouse effect · global warming', tip: 'Learn environment collocations as fixed chunks.'}),

  mcq(S('E07', 'Từ vựng · Music', 'NB'), 'Vocabulary 5 · Music (Biết)',
    'A ____ is a person who writes music, while a ____ is a person who plays a musical instrument.',
    ['singer / dancer', 'composer / musician', 'painter / actor', 'writer / reader'],
    'B', [
      'composer = người soạn nhạc (writes music).',
      'musician = nhạc sĩ, người chơi nhạc cụ (plays an instrument).',
      'Answer **B — composer / musician**.',
    ], {formula: 'compose → composer; music → musician; perform → performer', tip: 'Word formation: V + -er/-or/-ian → person.'}),

  mcq(S('E08', 'Từ vựng · For a better community', 'NB'), 'Vocabulary 6 · Community (Biết)',
    'Many students join the “Green Sunday” ____ to clean the streets and help poor families in the neighbourhood.',
    ['activity', 'advertisement', 'argument', 'agreement'],
    'A', [
      '“Join the ‘Green Sunday’ activity” — an organised event that students take part in.',
      'advertisement = quảng cáo; argument = tranh luận; agreement = thỏa thuận.',
      'Answer **A — activity**.',
    ], {formula: 'community service · volunteer work · charity activity', tip: 'Join / take part in / participate in + activity.'}),

  mcq(S('E09', 'Từ vựng · Inventions', 'NB'), 'Vocabulary 7 · Inventions (Biết)',
    'The smartphone is a useful ____ that can help us learn, work and communicate.',
    ['invent', 'invention', 'inventor', 'inventive'],
    'B', [
      'After “a useful” we need a NOUN → invention (phát minh).',
      'invent (v); inventor (n — person); inventive (adj).',
      'Answer **B — invention**.',
    ], {formula: 'invent (v) → invention (n) → inventor (n) → inventive (adj)', tip: 'Check the word class needed: after a/an + adj → noun.'}),

  mcq(S('E10', 'Từ vựng · Inventions', 'TH'), 'Vocabulary 8 · Word in context (Hiểu)',
    'Thomas Edison was a famous American ____. He created the first practical light bulb.',
    ['invention', 'inventive', 'inventor', 'inventing'],
    'C', [
      'A person who invents things is an inventor (nhà phát minh).',
      'invention = phát minh (thing); inventive = sáng tạo (adj).',
      'Answer **C — inventor**.',
    ], {formula: 'inventor = person; invention = thing', tip: 'Edison/Graham Bell/Bà Triệu → inventor.'}),

  // ============ NGỮ PHÁP ============
  mcq(S('E11', 'Ngữ pháp · Tenses', 'NB'), 'Grammar 1 · Present simple vs continuous',
    'My sister usually ____ the laundry on Sundays, but today she ____ clothes in the garden.',
    ['does / is washing', 'is doing / washes', 'does / washes', 'is doing / is washing'],
    'A', [
      '“usually” → present simple: she does (the laundry).',
      '“today” (temporary action happening now) → present continuous: is washing.',
      'Answer **A — does / is washing**.',
    ], {formula: 'usually → S + V(s/es); now/today → S + am/is/are + V-ing', tip: 'Frequency adverbs (always, usually, every day) → present simple.'}),

  mcq(S('E12', 'Ngữ pháp · Tenses', 'NB'), 'Grammar 2 · will vs be going to',
    'Look at those dark clouds! It ____ rain.',
    ['will', 'is going to', 'goes to', 'was going to'],
    'B', [
      'Evidence now (dark clouds) → a prediction based on evidence → be going to.',
      'will is used for spontaneous decisions / opinions; be going to for plans and evidence-based predictions.',
      'Answer **B — is going to**.',
    ], {formula: 'be going to: evidence now / plan already made; will: decision at the moment of speaking', tip: '“Look at…!”, “I see…” → be going to.'}),

  mcq(S('E13', 'Ngữ pháp · Tenses', 'TH'), 'Grammar 3 · Past simple vs past continuous',
    'While I ____ television, the phone ____.',
    ['watched / was ringing', 'was watching / rang', 'was watching / was ringing', 'watched / rang'],
    'B', [
      'While + past continuous → longer background action: was watching.',
      'A short action interrupting it → past simple: rang.',
      'Answer **B — was watching / rang**.',
    ], {formula: 'While + S + was/were + V-ing, S + V2/ed (short action).', tip: 'when/while: “long action” (V-ing) + “short action” (past simple).'}),

  mcq(S('E14', 'Ngữ pháp · Tenses', 'TH'), 'Grammar 4 · Present perfect',
    'She ____ in this neighbourhood since she was a child.',
    ['lives', 'lived', 'has lived', 'is living'],
    'C', [
      'since + a point in time (since she was a child) → present perfect: has lived.',
      'Present perfect describes an action starting in the past and continuing up to now.',
      'Answer **C — has lived**.',
    ], {formula: 'S + have/has + V3/ed (+ since + mốc / for + khoảng)', tip: 'since/for + action still continuing → present perfect.'}),

  mcq(S('E15', 'Ngữ pháp · Passive voice', 'NB'), 'Grammar 5 · Passive voice (Biết)',
    'English ____ in many countries around the world.',
    ['speaks', 'is spoken', 'speaking', 'was spoke'],
    'B', [
      'The subject “English” cannot speak → it receives the action → passive voice: be + V3.',
      'Present simple passive: is/are + past participle → is spoken.',
      'Answer **B — is spoken**.',
    ], {formula: 'Passive: S + be + V3/ed (+ by O)', tip: 'Ask “does the subject do the action or receive it?” → receives → passive.'}),

  mcq(S('E16', 'Ngữ pháp · Passive voice', 'TH'), 'Grammar 6 · Passive voice (Hiểu)',
    'The first practical light bulb ____ by Thomas Edison in 1879.',
    ['invented', 'was invented', 'is invented', 'has invented'],
    'B', [
      'The light bulb is the thing receiving the action; “by Thomas Edison” marks the doer.',
      'Past simple passive: was + V3 → was invented (in 1879 → past).',
      'Answer **B — was invented**.',
    ], {formula: 'Past simple passive: was/were + V3/ed', tip: '“by + person” is a strong signal of passive voice.'}),

  mcq(S('E17', 'Ngữ pháp · Compound sentences', 'NB'), 'Grammar 7 · Compound sentences (Biết)',
    'I wanted to go to the concert, ____ I couldn’t get a ticket.',
    ['and', 'so', 'but', 'or'],
    'C', [
      'The two clauses contrast: wanted to go ↔ couldn’t get a ticket → but.',
      'and = thêm; so = nên/kết quả; or = hoặc.',
      'Answer **C — but**.',
    ], {formula: 'Compound sentence: S + V, and/but/so/or + S + V', tip: 'Choose the connector by meaning: contrast → but, result → so, addition → and.'}),

  mcq(S('E18', 'Ngữ pháp · To-infinitive / gerund', 'NB'), 'Grammar 8 · to-V vs V-ing (Biết)',
    'My father enjoys ____ the gardening after work.',
    ['do', 'to do', 'doing', 'done'],
    'C', [
      'enjoy + V-ing (gerund) → doing.',
      'Verbs followed by V-ing: enjoy, mind, finish, suggest, avoid, practise…',
      'Answer **C — doing**.',
    ], {formula: 'enjoy / mind / finish / avoid / suggest + V-ing', tip: 'Remember the list: “enjoy mind finish suggest avoid practise” → V-ing.'}),

  mcq(S('E19', 'Ngữ pháp · To-infinitive / gerund', 'TH'), 'Grammar 9 · to-V vs V-ing (Hiểu)',
    'The teacher asked us ____ more trees around the school yard to make it greener.',
    ['planting', 'to plant', 'plant', 'planted'],
    'B', [
      'ask somebody TO DO something → to plant.',
      'Some verbs take a to-infinitive with an object: ask/tell/want/encourage + O + to-V.',
      'Answer **B — to plant**.',
    ], {formula: 'ask/tell/want/encourage + sb + to-V', tip: 'If there is “sb” between the verb and the action → to-V.'}),

  mcq(S('E20', 'Ngữ pháp · Compound sentences', 'TH'), 'Grammar 10 · Connector (Hiểu)',
    'Turn off the lights before leaving, ____ we will waste a lot of electricity.',
    ['or', 'and', 'but', 'so'],
    'A', [
      'The sentence warns about a bad consequence: “Turn off …, OR we will waste …” → or (nếu không thì).',
      'or is used to express a warning/choice in compound sentences.',
      'Answer **A — or**.',
    ], {formula: 'Imperative, or + clause → warning/result if not obeyed', tip: '“Do … or …” = hãy làm, nếu không sẽ….'}),

  // ============ ĐỌC HIỂU 1: ĐIỀN TỪ (Cloze) ============
  reading(S('E21', 'Đọc hiểu 1 · Cloze · Environment', 'NB'), 'Reading 1 · Cloze (1–3)',
    'Every day, people (1) ____ a lot of rubbish: plastic bags, bottles, cans and paper. Much of this rubbish ends up in rivers, lakes and the sea. Plastic is especially (2) ____ because it takes hundreds of years to break down. To protect the environment, we should reduce, reuse and recycle. For example, we can bring our own (3) ____ to the supermarket instead of using plastic bags.',
    '**Reading 1 (Choose the best word for each blank):**\n(1) A. produce  B. protect  C. recycle  D. save\n(2) A. useful  B. harmless  C. dangerous  D. helpful\n(3) A. bottle  B. bag  C. box  D. book',
    '(1) A — produce · (2) C — dangerous · (3) B — bag',
    [
      'Blank (1): “people … a lot of rubbish” → produce (create/produce rubbish). protect/recycle/save don’t collocate with “a lot of rubbish”.',
      'Blank (2): “it takes hundreds of years to break down” → plastic is harmful → dangerous.',
      'Blank (3): “bring our own … instead of using plastic bags” → a (reusable) bag.',
    ], {formula: 'Collocation + context: produce rubbish · dangerous plastic · reusable bag', tip: 'Read the whole sentence; the missing word’s meaning is usually signalled right after.'}),

  reading(S('E22', 'Đọc hiểu 1 · Cloze · Inventions', 'TH'), 'Reading 1 · Cloze (4–5)',
    'The invention of the Internet has changed our lives in many ways. Today, people can (4) ____ information from all over the world in just a few seconds. Students can attend online lessons and scientists can work together even when they are far (5) ____. However, spending too much time online can be harmful to our health, so we need to use the Internet wisely.',
    '**Reading 1 (continued):**\n(4) A. look  B. see  C. find  D. watch\n(5) A. away  B. apart  C. out  D. off',
    '(4) C — find · (5) B — apart',
    [
      '(4) “can … information from all over the world” → find/access information → find.',
      '(5) “even when they are far apart” — a fixed phrase: far apart (ở xa nhau).',
      'far away also exists but “far apart” is the fixed collocation for two or more people/things separated from each other.',
    ], {formula: 'find information · far apart (cách xa nhau)', tip: 'Fixed phrases (far apart, look for, take part in) are frequent in cloze tests.'}),

  // ============ ĐỌC HIỂU 2: NỘI DUNG ============
  reading(S('E23', 'Đọc hiểu 2 · Music', 'TH'), 'Reading 2 · Musical talents in the community',
    'Maria is sixteen years old and she lives in a small town. She has played the guitar since she was eight. Every Saturday morning, she teaches children at the community centre to sing and play simple songs. “Music makes children happy and confident,” she says. Last month, Maria and her students performed at the town festival. More than three hundred people came to listen, and all the money from the show was given to a local children’s hospital.',
    '**Reading 2:** Read the passage and choose the correct answer.\n1. How long has Maria played the guitar?\n2. What does Maria do every Saturday morning?\n3. What happened at the town festival last month?\n4. What did Maria and her students do with the money from the show?',
    '1) She has played the guitar since she was eight / for eight years. · 2) She teaches children at the community centre to sing and play simple songs. · 3) Maria and her students performed and more than 300 people came to listen. · 4) They gave all the money to a local children’s hospital.',
    [
      'Q1: “She has played the guitar since she was eight” → since she was eight (present perfect).',
      'Q2: “Every Saturday morning, she teaches children at the community centre to sing and play simple songs.”',
      'Q3: “Last month, Maria and her students performed at the town festival… More than three hundred people came to listen.”',
      'Q4: “all the money from the show was given to a local children’s hospital” → given to a hospital.',
    ], {formula: 'Question words: How long (since/for) · What (activity) · Why (reason)', tip: 'Answers usually come in the same order as the questions — scan, don’t read word by word.'}),

  reading(S('E24', 'Đọc hiểu 2 · Humans and Environment', 'TH'), 'Reading 2 · A green school project',
    'Last year, students at Ly Tu Trong High School started a project called “Green School”. First, they planted more than five hundred trees around the school. Then they set up recycling bins in every classroom. They also asked their teachers and classmates to walk or cycle to school instead of going by motorbike. After one year, the amount of rubbish dropped by thirty per cent, and the school yard became much cooler and greener. The project won a national prize for environment protection.',
    '**Reading 2:** Read the passage and answer the questions.\n1. When did the students start the “Green School” project?\n2. What did they do FIRST in the project?\n3. What happened after one year?\n4. Why did the project win a prize?',
    '1) Last year. · 2) They planted more than five hundred trees around the school. · 3) The amount of rubbish dropped by 30% and the school yard became cooler and greener. · 4) Because it protected the environment / it was a successful environment protection project.',
    [
      'Q1: first sentence — “Last year”.',
      'Q2: “First, they planted more than five hundred trees around the school.”',
      'Q3: “After one year, the amount of rubbish dropped by thirty per cent, and the school yard became much cooler and greener.”',
      'Q4: “The project won a national prize for environment protection” → for environment protection.',
    ], {formula: 'Sequencing words: First, Then, After one year → follow the order', tip: 'Underline the time markers (Last year, First, Then, After one year).'}),

  // ============ VIẾT 1: SẮP XẾP HỘI THOẠI / LÁ THƯ ============
  mcq(S('E25', 'Viết 1 · Sắp xếp hội thoại', 'TH'), 'Writing 1 · Ordering a conversation',
    'Arrange the following sentences to make a complete conversation:\na) “Sure. I’ll bring some old clothes and books for the children.”\nb) “Hi Nam. I’m joining a charity trip this weekend. Do you want to come?”\nc) “Great! Let’s meet at the school gate at 7 a.m. on Saturday.”\nd) “That sounds meaningful. What should I bring?”\ne) “Hi Mai. What are you doing this weekend?”',
    ['b – e – a – d – c', 'e – b – d – a – c', 'e – b – a – d – c', 'b – d – e – c – a'],
        'B', [
      'A conversation opens with a greeting and a question: e) “Hi Mai. What are you doing this weekend?” (Nam).',
      'Mai answers and invites: b) “Hi Nam. I’m joining a charity trip this weekend. Do you want to come?”',
      'Nam replies and asks for details: d) “That sounds meaningful. What should I bring?” → Mai answers: a) “Sure. I’ll bring some old clothes and books for the children.” → Nam makes the appointment: c) “Great! Let’s meet at the school gate at 7 a.m. on Saturday.”',
      'Correct order: **e – b – d – a – c** (answer B).',
    ], {formula: 'Letter: Dear… → purpose → details → invitation/closing remark → Love,/Best, + name', tip: 'Salutation first, sign-off last — then order the middle by content.'}),
];

export const TIENG_ANH: Scene[] = E;

// TIẾNG ANH 10 – dựa trên *K10*MA TRẬN CK1.docx
// 5 phần: Nghe hiểu · Kiến thức ngôn ngữ · Đọc hiểu · Viết · Nói
// Nguồn tham khảo: vietjack.com, loigiaihay.com (đề HK1 Tiếng Anh 10 2026-2027:
// Global Success, Bright), VUS, irukaedu.vn
import type { Subject } from './types';

export const ANH: Subject = {
  id: 'anh',
  name: 'Tiếng Anh 10',
  short: ' Tiếng Anh',
  color: '#58cc02',
  meta: { time: '60 phút', form: 'Nghe 20% · NN 20% · Đọc 20% · Viết 20% · Nói 20%' },
  intro:
    'Tiếng Anh 10 – 5 kỹ năng theo ma trận: Nghe hiểu, Từ vựng & Ngữ pháp, Đọc hiểu, ' +
    'Viết, Nói. Video bám chủ đề Unit 1–5 (Family life → Inventions), kèm đáp án chi tiết.',
  matrix: {
    title: 'MA TRẬN ĐỀ KIỂM TRA CUỐI HKI – TIẾNG ANH 10',
    rows: [
      { topic: 'Nghe hiểu 1 (Đúng/Sai) + Nghe hiểu 2 (MC)', know: '3 + 3 câu', understand: '2 + 2 câu', apply: '–', pct: '20%' },
      { topic: 'Từ vựng + Ngữ pháp (Tenses, Passive, Compound, Inf/Gerund)', know: '3 + 3 câu', understand: '2 + 2 câu', apply: '–', pct: '20%' },
      { topic: 'Đọc hiểu 1 (điền từ) + Đọc hiểu 2 (trả lời câu hỏi)', know: '3 + 3 câu', understand: '2 + 2 câu', apply: '–', pct: '20%' },
      { topic: 'Viết 1 (sắp xếp) + Viết 2 (đoạn văn 150–180 từ)', know: '–', understand: '5 câu', apply: '1 bài', pct: '20%' },
      { topic: 'Nói 1 (câu hỏi cá nhân) + Nói 2 (trình bày chủ đề)', know: '–', understand: '1 câu', apply: '1 câu', pct: '20%' },
    ],
    desc: [
      'Chủ đề: Family life · Humans and the Environment · Music · For a better community · Inventions. ' +
      'Ngữ pháp trọng tâm: Tenses, Passive Voice, Compound sentences, To-infinitive/Gerund.',
    ],
  },
  sections: [
    {
      title: 'PHẦN 1. NGHE HIỂU (20%)',
      note: 'Vì video không kèm file âm thanh, mỗi bài hiển thị TRANSCRIPT mẫu + câu hỏi',
      items: [
        {
          t: 'pass',
          title: 'LISTENING TASK 1 – Transcript (T/F)',
          lines: [
            '[School announcement – Principal speaking]',
            'Good morning, students! This is our Third Community Day, which will take place',
            'next Saturday, October 18th. Last year only two classes joined, but this year',
            'every class in the school will take part. We will meet at the school gate at',
            '7:30 a.m. and walk to the community centre together. Please do not bring any',
            'food or drinks; lunch will be provided free of charge at the centre. Finally,',
            'remember to wear your class T-shirt so that we can find each other easily.',
            '[You will hear the announcement TWICE.]',
          ],
        },
        { t: 'tf', code: 'Câu 1–5', topic: 'Decide T / F',
          stem: 'Nghe đoạn thông báo, quyết định các khẳng định Đúng (T) hay Sai (F):',
          items: [
            { s: 'This is the Third Community Day of the school.', ok: true, exp: '“our Third Community Day” → T.' },
            { s: 'Last year every class joined the event.', ok: false, exp: '“Last year only two classes joined” → F.' },
            { s: 'Students will meet at the school gate at 7:30 a.m.', ok: true, exp: '“meet at the school gate at 7:30 a.m.” → T.' },
            { s: 'Students should bring snacks for lunch.', ok: false, exp: '“do not bring any food… lunch will be provided” → F.' },
            { s: 'Students need to wear their class T-shirt.', ok: true, exp: '“remember to wear your class T-shirt” → T.' },
          ],
        },
        {
          t: 'pass',
          title: 'LISTENING TASK 2 – Transcript (MC)',
          lines: [
            '[A conversation between Anna and Mr Johnson about volunteering]',
            'Mr Johnson: Anna, I heard you joined a volunteer group last month. Where did you go?',
            'Anna: We went to an animal shelter near my house. There were about twenty students.',
            'Mr Johnson: What did you do there?',
            'Anna: We cleaned the cages, fed the dogs and cats, and taught children how to',
            'take care of pets. The children were so excited!',
            'Mr Johnson: That sounds wonderful. Will you join again?',
            'Anna: Of course! Next month we are going to collect old books for a rural school.',
          ],
        },
        { t: 'mc', code: 'Câu 6', topic: 'Listening MC', stem: 'Where did Anna volunteer last month?', opts: ['At a hospital', 'At a community centre', 'At an animal shelter'], ans: 2, exp: [
          '“We went to an animal shelter near my house” → C.',
        ] },
        { t: 'mc', code: 'Câu 7', topic: 'Listening MC', stem: 'What did Anna and her friends do at the volunteer place?', opts: ['They cleaned cages and fed animals', 'They taught children English', 'They cooked meals for patients'], ans: 0, exp: [
          '“cleaned the cages, fed the dogs and cats” → A.',
        ] },
        { t: 'mc', code: 'Câu 8', topic: 'Listening MC', stem: 'What will the volunteer group do next month?', opts: ['Plant trees in the park', 'Collect old books for a rural school', 'Build a new playground'], ans: 1, exp: [
          '“Next month we are going to collect old books for a rural school” → B.',
        ] },
      ],
    },
    {
      title: 'PHẦN 2. KIẾN THỨC NGÔN NGỮ (20%)',
      note: 'Từ vựng Unit 1–5 · Ngữ pháp: Tenses – Passive – Compound – Inf/Gerund',
      items: [
        { t: 'mc', code: 'Câu Vocab 1', topic: 'Unit 1 Family life', stem: 'The person who earns money to support the whole family is called a/an:', opts: ['breadwinner', 'homemaker', 'laundry', 'chore'], ans: 0, exp: [
          'breadwinner = người “cần mẫn kiếm bánh mì”, người gánh kinh tế gia đình (Unit 1).',
        ] },
        { t: 'mc', code: 'Câu Vocab 2', topic: 'Unit 2 Environment', stem: 'The amount of carbon dioxide produced by our daily activities is known as our:', opts: ['carbon footprint', 'habitat', 'energy saving', 'waste'], ans: 0, exp: [
          'carbon footprint = “dấu chân carbon”, lượng CO₂ phát thải (Unit 2).',
        ] },
        { t: 'mc', code: 'Câu Vocab 3', topic: 'Unit 3 Music', stem: 'The judges were really impressed by the contestant’s ______ – she sang beautifully.', opts: ['talent', 'audience', 'instrument', 'release'], ans: 0, exp: [
          'talent = năng khiếu, tài năng – phù hợp “sang beautifully” (Unit 3).',
        ] },
        { t: 'mc', code: 'Câu Vocab 4', topic: 'Unit 4 Community', stem: 'We should ______ old clothes to charity instead of throwing them away.', opts: ['donate', 'produce', 'increase', 'throw'], ans: 0, exp: [
          'donate = quyên góp, cho đi (Unit 4: For a better community).',
        ] },
        { t: 'mc', code: 'Câu Vocab 5', topic: 'Unit 5 Inventions', stem: 'Thomas Edison was a famous ______ who invented the light bulb.', opts: ['inventor', 'invention', 'device', 'patent'], ans: 0, exp: [
          'inventor (danh từ người) ≠ invention (sự việc) (Unit 5).',
        ] },
        { t: 'mc', code: 'Câu Grammar 1', topic: 'Tenses', stem: 'My father usually ______ the laundry, but today he ______ the dishes.', opts: ['does / is washing', 'is doing / washes', 'do / wash', 'does / washes'], ans: 0, exp: [
          'Usually → hiện tại đơn (he does); but today → hiện tại tiếp diễn (is washing) → A.',
        ] },
        { t: 'mc', code: 'Câu Grammar 2', topic: 'Future', stem: '– Look at those dark clouds! It ______ rain. – Let’s take an umbrella.', opts: ['will', 'is going to', 'rains', 'is raining'], ans: 1, exp: [
          'Dấu hiệu hiện tại (dark clouds) → dự đoán có bằng chứng: be going to → B.',
        ] },
        { t: 'mc', code: 'Câu Grammar 3', topic: 'Passive Voice', stem: 'The telephone ______ by Alexander Graham Bell in 1876.', opts: ['invents', 'was invented', 'is invented', 'invented'], ans: 1, exp: [
          'Quá khứ đơn bị động: was/were + V3 → “was invented” (B).',
        ] },
        { t: 'mc', code: 'Câu Grammar 4', topic: 'Infinitive / Gerund', stem: 'It’s important ______ enough water every day.', opts: ['drinking', 'to drink', 'drank', 'drink'], ans: 1, exp: [
          'Cấu trúc “It’s + adj + to V” → to drink (B).',
        ] },
        { t: 'mc', code: 'Câu Grammar 5', topic: 'Compound sentences', stem: 'He was very tired, ______ he finished all his homework before going to bed.', opts: ['so', 'but', 'because', 'although'], ans: 1, exp: [
          'Mâu thuẫn: mệt nhưng vẫn làm bài → “but” (câu ghép tương phản) → B.',
        ] },
      ],
    },
    {
      title: 'PHẦN 3. ĐỌC HIỂU (20%)',
      note: 'Đọc hiểu 1: điền từ (MCQs) · Đọc hiểu 2: trả lời câu hỏi',
      items: [
        {
          t: 'pass',
          title: 'READING TASK 1 – Fill in the gaps',
          lines: [
            'OUR SCHOOL ENVIRONMENT CLUB',
            'Last weekend our school environment club (1) ______ a big clean-up day. First,',
            'we collected rubbish around the school yard. Then we planted twenty trees near',
            'the playground. The activity was highly (2) ______ because every member worked',
            'hard. We also (3) ______ up posters in the neighbourhood to raise awareness',
            'about saving energy. Our teachers were really impressed (4) ______ our work,',
            'and we believe small actions can make a big (5) ______ to the planet.',
            '[Choose: (1) organize/organized/organizing/organizes  (2) success/successful/successfully/succeed',
            ' (3) hung/hang/hanging/hangs  (4) at/of/by/with→by  (5) difference/differences/different/differently]',
          ],
        },
        { t: 'sl', code: 'Cloze 1–5', topic: 'Word choice', stem: 'Điền từ đúng vào 5 chỗ trống trong bài đọc “OUR SCHOOL ENVIRONMENT CLUB” ở trên.',
          ans: '(1) organized  (2) successful  (3) hung  (4) by  (5) difference',
          exp: [
            '(1) organized – “Last weekend” → quá khứ đơn của organize.',
            '(2) successful – “was + tính từ” (was highly successful).',
            '(3) hung – quá khứ của hang (hang → hung): “hung up posters”.',
            '(4) by – “be impressed by” (bị động: ai gây ấn tượng).',
            '(5) difference – “make a big difference” (cụm cố định: tạo ra khác biệt).',
          ],
        },
        {
          t: 'pass',
          title: 'READING TASK 2 – Technology & learning',
          lines: [
            'Technology has changed the way students learn. Many classrooms now use tablets',
            'instead of textbooks. A recent study shows that tablets can help students find',
            'information quickly and stay motivated. However, experts warn that without proper',
            'guidance, students may waste time on games or social media instead of studying.',
            'Teachers believe that technology is a useful tool, but it cannot replace the role',
            'of a good teacher who understands learners’ needs. In short, devices work best',
            'when they are used with a clear purpose and a balanced plan.',
          ],
        },
        { t: 'mc', code: 'Đọc 6', topic: 'Main idea', stem: 'What is the main idea of the passage?', opts: [
          'Tablets should be banned in classrooms', 'Technology helps learning but needs guidance',
          'Teachers do not like technology', 'Textbooks are always better than tablets'], ans: 1, exp: [
          'Cả bài: lợi ích (find information quickly) + cảnh báo (waste time) + công nghệ không thay thế thầy → B.',
        ] },
        { t: 'mc', code: 'Đọc 7', topic: 'Detail', stem: 'According to the study, tablets can help students to ______.', opts: [
          'play games all day', 'find information quickly', 'sleep better at night', 'avoid going to class'], ans: 1, exp: [
          '“tablets can help students find information quickly and stay motivated” → B.',
        ] },
        { t: 'mc', code: 'Đọc 8', topic: 'Reference', stem: 'The word “they” in the last sentence refers to ______.', opts: [
          'experts', 'teachers', 'devices', 'learners’ needs'], ans: 2, exp: [
          '“devices work best when they are used…” → they = devices → C.',
        ] },
        { t: 'mc', code: 'Đọc 9', topic: 'Inference', stem: 'What do experts worry about?', opts: [
          'Students have too much guidance', 'Students may waste time on games or social media',
          'Tablets are too expensive for schools', 'Paper books will disappear soon'], ans: 1, exp: [
          '“experts warn that… students may waste time on games or social media” → B.',
        ] },
        { t: 'mc', code: 'Đọc 10', topic: 'Conclusion', stem: 'Which statement best expresses the author’s conclusion?', opts: [
          'Technology has completely replaced teachers', 'Students should study without any devices',
          'Technology is a useful tool but cannot replace a good teacher', 'Games are the main cause of low scores'], ans: 2, exp: [
          '“technology is a useful tool, but it cannot replace the role of a good teacher” → C.',
        ] },
      ],
    },
    {
      title: 'PHẦN 4. VIẾT (20%)',
      note: 'Viết 1: sắp xếp & chuyển đổi câu · Viết 2: đoạn văn 150–180 từ',
      items: [
        {
          t: 'sl', code: 'Viết 1a', topic: 'Sắp xếp',
          stem: 'Sắp xếp các từ để tạo thành câu có nghĩa: “at / saw / I / the local charity centre / teach / for / last week / an advertisement / finding volunteers / to / homeless children”.',
          ans: 'Last week I saw an advertisement at the local charity centre for finding volunteers to teach homeless children.',
          exp: [
            'Khung: Time (Last week) + Subject (I) + Verb (saw) + Object + Place + Purpose.',
            'Mắc lỗi thường: quên “for + V-ing” (purpose) và thứ tự địa điểm – mục đích.',
          ],
        },
        {
          t: 'sl', code: 'Viết 1b', topic: 'Sentence transformation',
          stem: 'Write the second sentence so that it has a similar meaning (1) “It’s 8:30 a.m. now, and he’s still not here.” (YET)  (2) “The charity started delivering equipment in 2021.” (SINCE)  (3) “Minh is too tired. He can’t do his homework.” (COULD).',
          ans: '(1) He hasn’t been here yet. (2) The charity has delivered equipment since 2021. (3) If Minh weren’t too tired, he could do his homework.',
          exp: [
            '(1) Hiện tại hoàn thành với “yet” → hasn’t + V3 (câu phủ định).',
            '(2) “since 2021” → hiện tại hoàn thành: has delivered.',
            '(3) Câu điều kiện loại 2: If + past simple, would/could + V.',
          ],
        },
        {
          t: 'es', code: 'Viết 2 (1 bài)', level: 'PARAGRAPH 150–180 WORDS',
          prompt: 'Write a paragraph of 150–180 words about what students can do to protect the environment (chủ đề Unit 2 – Humans and the Environment).',
          outline: [
            { h: '1. Opening (2–3 sentences)', pts: [
              'State the topic: “The environment is facing serious problems, and students can make a real difference.”',
            ] },
            { h: '2. Body – main ideas + examples', pts: [
              'Reduce waste: say no to single-use plastic bags; bring a reusable bottle.',
              'Save energy: turn off lights and fans when leaving the classroom.',
              'Go green: walk or cycle to school; plant and care for trees.',
              'Spread the word: join an environment club; make posters about recycling.',
            ] },
            { h: '3. Closing', pts: [
              'Restate the opinion: “If every student acts, our school and our planet will be greener.”',
              'Useful linkers: First(ly), Second(ly), In addition, However, In short.',
            ] },
          ],
        },
        {
          t: 'pass',
          title: 'MODEL PARAGRAPH (sample)',
          lines: [
            'The environment is facing serious problems, and students can make a real',
            'difference. First, we should reduce waste by saying no to single-use plastic',
            'bags and bringing a reusable bottle to school. Second, we can save energy by',
            'turning off lights and fans whenever we leave the classroom. In addition, going',
            'green matters: we can walk or cycle to school instead of asking our parents to',
            'drive. Finally, students should join an environment club and make posters to',
            'spread the message about recycling. In short, if every student acts, our school',
            'and our planet will be much greener. (152 words)',
          ],
        },
      ],
    },
    {
      title: 'PHẦN 5. NÓI (20%)',
      note: 'Nói 1: câu hỏi cá nhân · Nói 2: trình bày theo chủ đề',
      items: [
        { t: 'sl', code: 'Nói 1', topic: 'Personal questions', stem: 'Answer the questions: (a) Do you often do household chores at home? (b) What do you usually do to help your community? (c) Which invention do you use the most every day?',
          ans: '(a) Yes, I do. / (b) I often… / (c) I think my smartphone is…',
          exp: [
            '(a) “Yes, I do. I usually do the dishes and take out the rubbish after dinner.”',
            '(b) “I often join clean-up days in my neighbourhood and help my friends with homework.”',
            '(c) “I think my smartphone is the most useful because I use it to study, listen to music and contact my family.”',
            'Mẹo: trả lời theo quy tắc Answer – Reason – Example (trả lời – lí do – ví dụ).',
          ],
        },
        { t: 'sl', code: 'Nói 2', topic: 'Topic talk', stem: 'Talk about “An invention that changed your life” (khoảng 1–2 phút).',
          ans: 'Opening → Description → Impact → Opinion',
          exp: [
            'Opening: “I’d like to talk about the internet, an invention that changed my life.”',
            'Description: what it is, when it appeared in my life.',
            'Impact: helps me study online, read news, talk with relatives far away.',
            'Opinion: it is useful but we should use it wisely and avoid spending too much time online.',
            'Kết: “That’s all about my talk. Thank you for listening.”',
          ],
        },
      ],
    },
  ],
  tips: [
    'Listening: bình tĩnh – đọc TRƯỚC câu hỏi & câu trả lời dự đoán; T/F chú ý chữ “only”, “not”, số đếm.',
    'Tenses: canh mốc thời gian – yesterday/last week → quá khứ; every day → hiện tại đơn; now/look → tiếp diễn.',
    'Passive: S + be + V3 (by + O). Dấu hiệu: “by Alexander Graham Bell”, “in 1876”.',
    'Gerund vs Infinitive: enjoy/finish/mind + V-ing; want/decide/It’s adj + to V.',
    'Viết: dùng linkers (First, In addition, However, In short) – mỗi ý1 ví dụ cụ thể, kiểm tra 150–180 từ.',
    'Nói: Answer – Reason – Example; phát âm rõ từ cuối câu, đừng nói nhanh quá 90 giây mỗi câu.',
  ],
};

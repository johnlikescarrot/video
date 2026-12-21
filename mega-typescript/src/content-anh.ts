import { Item } from './model';

// Tiếng Anh 10 cuối HKI theo file _K10_MA TRẬN CK1.docx: 5 chủ đề
// Family life, Humans and Environment, Music, For a better community, Inventions;
// ngữ pháp: tenses, passive voice, compound sentences, to-infinitive/gerund.
// Đoạn đọc và hội thoại dưới đây là văn bản tự soạn phục vụ luyện tập.


export const ANH_ITEMS: Item[] = [
  {
    id: 'A1', subject: 'Anh', part: 'Knowledge - Vocabulary: Family life', level: 'Biết',
    title: 'Collocation with family',
    prompt: [
      'Choose the best phrase to complete the sentence:',
      'My parents always try to ............ with us after dinner.',
    ],
    options: ['A. spend time', 'B. spend money', 'C. take time', 'D. make time up'],
    steps: [
      '"Spend time with someone" là cụm từ cố định chỉ việc dành thời gian cho ai.',
      '"Spend money" đi với tiền, không hợp ngữ cảnh gia đình.',
      'Đáp án A: spend time.',
    ],
    answer: 'A. spend time',
    duration: 60,
    tip: 'Học từ theo cụm (collocation), không học từ đơn lẻ rồi ghép tùy ý.',
  },
  {
    id: 'A2', subject: 'Anh', part: 'Knowledge - Vocabulary: Environment', level: 'Biết',
    title: 'Vocabulary in context: reduce plastic waste',
    prompt: [
      'Read the sentence and choose the closest meaning of the underlined phrase (reduce plastic waste):',
      '"Students are encouraged to reduce plastic waste by bringing reusable bottles to school."',
    ],
    options: ['A. Use less plastic', 'B. Throw away more plastic', 'C. Buy plastic bottles', 'D. Make plastic bottles'],
    steps: [
      '"Reduce" = làm giảm, cắt giảm.',
      '"Reduce plastic waste" = dùng ít nhựa hơn, giảm rác nhựa.',
      'Đáp án A.',
    ],
    answer: 'A. Use less plastic',
    duration: 60,
  },
  {
    id: 'A3', subject: 'Anh', part: 'Knowledge - Vocabulary: Music', level: 'Hiểu',
    title: 'Music genres vocabulary',
    prompt: [
      'Choose the correct word: "A song passed down through generations, telling stories of folk life with traditional instruments, is a ............ song."',
    ],
    options: [
      'A. rock',
      'B. rap',
      'C. folk',
      'D. disco',
    ],
    steps: [
      '"Folk song" (dân ca) là bài hát truyền thống, truyền miệng qua nhiều thế hệ, kể chuyện đời sống dân gian.',
      '"Rock, rap, disco" là các thể loại nhạc hiện đại phương Tây, không khớp định nghĩa trong câu.',
      'Đáp án C: folk.',
    ],
    answer: 'C. folk',
    duration: 70,
    tip: 'Khi làm bài từ vựng, đọc cả câu và kiểm tra cụm từ tự nhiên, không chỉ dịch từng từ.',
  },
  {
    id: 'A4', subject: 'Anh', part: 'Knowledge - Vocabulary: Community', level: 'Hiểu',
    title: 'Volunteering vocabulary',
    prompt: [
      'Choose the correct word: "Young people can ............ to help the elderly in our neighbourhood clean their houses."',
    ],
    options: ['A. volunteer', 'B. donate', 'C. disappear', 'D. ignore'],
    steps: [
      '"Volunteer to do something" = tình nguyện làm gì đó.',
      '"Donate" thường đi với vật (donate books/money), không đi trực tiếp với "to help..." theo nghĩa này.',
      'Đáp án A.',
    ],
    answer: 'A. volunteer',
    duration: 60,
  },
  {
    id: 'A5', subject: 'Anh', part: 'Knowledge - Vocabulary: Inventions', level: 'Hiểu',
    title: 'Invent vs discover',
    prompt: ['Choose the sentence that uses "invent" correctly:'],
    options: [
      'A. Alexander Fleming invented penicillin by accident in a laboratory.',
      'B. Thomas Edison invented the light bulb after many experiments.',
      'C. Scientists invented a new planet last year with a telescope.',
      'D. Columbus invented America in 1492 on his voyage.',
    ],
    steps: [
      '"Invent" = phát minh ra thứ chưa từng tồn tại (máy móc, thiết bị).',
      '"Discover" = khám phá ra thứ đã tồn tại trong tự nhiên.',
      'Penicillin được Fleming "discover"; hành tinh "discover"; Châu Mỹ "discover".',
      'Edison với bóng đèn là "invent" - đáp án B.',
    ],
    answer: 'B',
    duration: 75, tip: 'Invent thứ nhân tạo chưa có; discover thứ đã có sẵn trong tự nhiên.',
  },
  {
    id: 'A6', subject: 'Anh', part: 'Knowledge - Grammar: Tenses', level: 'Hiểu',
    title: 'Present perfect with "since"',
    prompt: ['Choose the correct verb form: "I ............ in this town since 2020."'],
    options: ['A. live', 'B. lived', 'C. have lived', 'D. am living yesterday'],
    steps: [
      '"Since + mốc thời gian" đi với thì hiện tại hoàn thành (kéo dài tới hiện tại).',
      'Cấu trúc: have/has + V3.',
      '"I have lived in this town since 2020" - đáp án C.',
    ],
    answer: 'C. have lived',
    duration: 65,
    tip: 'Gặp "since/for" trong câu thường nghĩ ngay đến hiện tại hoàn thành.',
  },
  {
    id: 'A7', subject: 'Anh', part: 'Knowledge - Grammar: Passive voice', level: 'Hiểu',
    title: 'Passive voice in present simple',
    prompt: ['Choose the passive sentence with the same meaning: "Workers clean the room every day."'],
    options: [
      'A. The room is cleaned by workers every day.',
      'B. The room cleans workers every day.',
      'C. The room was cleaned by workers every day.',
      'D. The room has cleaned by workers every day.',
    ],
    steps: [
      'Bị động hiện tại đơn: be + V3, chủ ngữ là vật chịu tác động (the room).',
      'Động từ chính "clean" ở hiện tại đơn nên dùng "is cleaned".',
      'Đáp án A.',
    ],
    answer: 'A',
    duration: 65,
    tip: 'Chuyển bị động phải đổi cả chủ ngữ và dạng be theo thì gốc.',
  },
  {
    id: 'A8', subject: 'Anh', part: 'Knowledge - Grammar: Compound sentences', level: 'Hiểu',
    title: 'Linking ideas with "so" and "because"',
    prompt: [
      'Choose the best connector: "It rained heavily, ............ we decided to stay at home and read books."',
    ],
    options: ['A. because', 'B. so', 'C. but', 'D. although'],
    steps: [
      '"Because" đi trước nguyên nhân, thường đứng đầu mệnh đề phụ.',
      'Câu trên: mệnh đề đầu là nguyên nhân, mệnh đề sau là kết quả - dùng "so" (vậy nên).',
      'Đáp án B.',
    ],
    answer: 'B. so',
    duration: 60,
    tip: 'Nhìn quan hệ ý: nguyên nhân - kết quả (so), đối lập (but), điều kiện trái ngược (although).',
  },
  {
    id: 'A9', subject: 'Anh', part: 'Knowledge - Grammar: To-infinitive / Gerund', level: 'Vận dụng',
    title: 'Gerund after "enjoy" and infinitive after "decide"',
    prompt: ['Choose the correct pair: "She enjoys ............ music and decided ............ a guitar course."'],
    options: [
      'A. listening to / to join',
      'B. to listen to / joining',
      'C. listen to / join',
      'D. listened to / joined',
    ],
    steps: [
      'Sau "enjoy" dùng V-ing: enjoys listening to music.',
      'Sau "decide" dùng to-infinitive: decided to join a guitar course.',
      'Đáp án A.',
    ],
    answer: 'A. listening to / to join',
    duration: 75,
    tip: 'Học thuộc nhóm động từ đi với V-ing (enjoy, like, avoid...) và nhóm đi với to-V (decide, want, hope...).',
  },
  {
    id: 'A10', subject: 'Anh', part: 'Reading 1 - Cloze passage: Environment', level: 'Hiểu',
    title: 'Reading cloze: protect the environment',
    prompt: [
      'Read the passage and choose the best word for each gap (1): "Our school started a green project last month. Students collect plastic bottles and ............ them into useful things."',
    ],
    options: ['A. turn', 'B. turns', 'C. turning', 'D. throw'],
    steps: [
      'Chủ ngữ "Students" số nhiều, động từ ở mệnh đề song song với "collect" - dùng nguyên mẫu "turn".',
      '"Turn something into something" = biến thứ gì thành thứ gì.',
      'Đáp án A.',
    ],
    answer: 'A. turn',
    duration: 70,
  },
  {
    id: 'A11', subject: 'Anh', part: 'Reading 2 - Comprehension: Environment', level: 'Hiểu',
    title: 'Reading comprehension: a clean-up day',
    prompt: [
      'Passage: "Last Saturday, volunteers from our school cleaned the river bank. They picked up rubbish, planted trees, and talked to local people about protecting the river. By noon, the area looked much cleaner."',
      'Question: What did the volunteers do?',
    ],
    options: [
      'A. They went fishing in the river.',
      'B. They cleaned the river bank and planted trees.',
      'C. They built a new school by the river.',
      'D. They sold rubbish to local people.',
    ],
    steps: [
      'Tìm thông tin trong đoạn: "cleaned the river bank", "planted trees".',
      'Loại các phương án không có trong đoạn (fishing, built school, sold rubbish).',
      'Đáp án B khớp trực tiếp thông tin trong bài.',
    ],
    answer: 'B',
    duration: 75, tip: 'Câu hỏi thông tin chi tiết: quay lại đoạn văn tìm câu chứa đáp án, không suy đoán ngoài bài.',
  },
  {
    id: 'A12', subject: 'Anh', part: 'Listening (mô phỏng bằng hội thoại)', level: 'Hiểu',
    title: 'Dạng đúng/sai: đọc hội thoại về âm nhạc',
    prompt: [
      'Dialogue: Mai: "Do you play any instrument?" Nam: "Yes, I play the guitar. I have played it for three years." Mai: "I prefer the piano, but I am learning the violin now."',
      'Statement: "Nam has played the guitar for three years." True or False?',
    ],
    options: ['A. True', 'B. False'],
    steps: [
      'Đối chiếu từng thông tin trong hội thoại với phát biểu.',
      'Nam nói "I have played it for three years" - phát biểu đúng.',
      'Đáp án A (True). Khi thi thật, phần này nghe audio; luyện tập bằng cách đọc to hội thoại.',
    ],
    answer: 'A. True',
    duration: 75,
    tip: 'Phần nghe thi thật dùng audio - hãy luyện nghe qua giáo viên/bạn học đọc, tránh chỉ đọc thầm.',
  },
  {
    id: 'A13', subject: 'Anh', part: 'Writing 1 - Sắp xếp hội thoại', level: 'Hiểu',
    title: 'Rearrange a short dialogue',
    prompt: [
      'Sắp xếp các câu sau thành một đoạn hội thoại/logic hợp lí:',
      '(1) Yes, I love it. I play football every Sunday. (2) Hi, Lan. Do you like sports? (3) That sounds great. Let us join the school team together.',
    ],
    steps: [
      'Câu chào hỏi và câu hỏi mở đầu luôn đứng trước: (2).',
      'Câu trả lời cho câu hỏi "Do you like sports?" đứng tiếp theo: (1).',
      'Câu đề xuất kết thúc hội thoại: (3).',
      'Thứ tự đúng: 2 - 1 - 3.',
    ],
    answer: '2 - 1 - 3',
    duration: 70,
    tip: 'Tìm cặp câu hỏi - trả lời trước, rồi sắp xếp phần còn lại theo mạch logic.',
  },
  {
    id: 'A14', subject: 'Anh', part: 'Writing 2 - Đoạn văn chủ đề', level: 'Vận dụng',
    title: 'Write a paragraph about your family life (150-180 words)',
    prompt: [
      'Yêu cầu: Viết đoạn văn khoảng 150-180 từ về cuộc sống gia đình, có mở đầu, thân bài, kết luận.',
    ],
    steps: [
      'Mở đầu (2-3 câu): giới thiệu gia đình - số thành viên, sống ở đâu.',
      'Thân bài câu chủ đề 1: thói quen cuối tuần cùng gia đình (ăn tối, đi chơi, giúp việc nhà).',
      'Thân bài câu chủ đề 2: điều em yêu quý nhất ở gia đình và một kỉ niệm.',
      'Kết luận: khẳng định tình cảm và mong muốn giữ gìn hạnh phúc gia đình.',
      'Câu mẫu mở đoạn: "My family is not big, but we always spend time together at weekends."',
    ],
    answer: 'Đoạn văn đủ 3 phần, dùng từ vựng Family life và thì hiện tại đơn/hiện tại hoàn thành đúng',
    duration: 85,
  },
  {
    id: 'A15', subject: 'Anh', part: 'Speaking', level: 'Vận dụng',
    title: 'Speaking frame: introduce yourself and your hobbies',
    prompt: [
      'Yêu cầu nói: Giới thiệu bản thân và sở thích (khoảng 1 phút). Hãy chuẩn bị khung câu trả lời.',
    ],
    steps: [
      'Câu 1-2: "Hello, my name is ..., I am ... years old and I live in ..."',
      'Câu 3-4: sở thích và tần suất: "In my free time, I like playing football because it keeps me healthy."',
      'Câu 5-6: lý do và cảm xúc: "I have played it for two years and it helps me make friends."',
      'Câu kết: "That is all about me. Thank you for listening."',
    ],
    answer: 'Khung 6 câu: tên tuổi - nơi ở - sở thích - tần suất - lý do - kết thúc',
    duration: 75, tip: 'Tập nói thành tiếng và bấm giờ, phần Nói cần trôi chảy hơn là câu chữ phức tạp.',
  },
  {
    id: 'A16', subject: 'Anh', part: 'Tổng kết', level: 'Biết',
    title: 'Checklist ôn tập Tiếng Anh theo 5 chủ đề',
    prompt: [
      'Trước kỳ thi, hãy kiểm tra nhanh những gì?',
    ],
    steps: [
      'Từ vựng theo 5 chủ đề: Family life, Humans and Environment, Music, For a better community, Inventions - mỗi chủ đề tối thiểu 15 từ kèm cụm từ.',
      'Ngữ pháp: các thì cơ bản, bị động, câu ghép với because/so/but, V-ing và to-V sau động từ quen thuộc.',
      'Đọc hiểu: tập tìm thông tin chi tiết và từ đồng nghĩa trong đoạn 200-280 từ.',
      'Viết: đoạn 150-180 từ đủ ba phần; Nói: khung giới thiệu bản thân theo chủ đề trôi chảy.',
    ],
    answer: 'Từ vựng 5 chủ đề + 4 nhóm ngữ pháp + đọc - viết - nói đủ khung',
    duration: 70,
  },
];

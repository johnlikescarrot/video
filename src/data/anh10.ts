/** Tiếng Anh 10 - Ma trận đề kiểm tra cuối HKI 2026-2027 (*K10*MA TRẬN CK1.docx)
 * 5 chủ đề: Family life, Humans and Environment, Music, For a better community, Inventions.
 * Ngữ pháp trọng tâm: Tenses, Passive Voice, Compound sentences, To-infinitive / Gerund.
 * Nguồn tham khảo: vietjack.com, loigiaihay.com.
 */
import type { Question } from '../types';

const L1 = 'NGHE HIỂU 1 - Nghe & Đúng/Sai (5 câu)';
const L2 = 'NGHE HIỂU 2 - Nghe & Chọn đáp án (5 câu)';
const V1 = 'TỪ VỰNG (5 câu)';
const V2 = 'NGỮ PHÁP (5 câu)';
const R1 = 'ĐỌC HIỂU 1 - Điền từ (5 câu)';
const R2 = 'ĐỌC HIỂU 2 - Trả lời câu hỏi (5 câu)';
const W1 = 'VIẾT 1 - Sắp xếp (5 câu)';
const W2 = 'VIẾT 2 - Đoạn văn';
const S1 = 'NÓI 1 - Câu hỏi cá nhân';
const S2 = 'NÓI 2 - Trình bày theo chủ đề';

export const ANH10: Question[] = [
  /* ---- NGHE HIỂU ---- */
  {
    id: 'anh-l1-1', subject: 'anh', kind: 'reading', part: L1,
    topic: 'Nghe hiểu 1: Family life (T/F)', level: 'Nhận biết', points: '3 câu Biết',
    prompt: [
      'TRANSCRIPT: "Every Sunday, my family has dinner together. My mother usually',
      'cooks noodle soup and my father sets the table. After dinner, we talk about',
      'our week and sometimes watch a film together. We really enjoy this time."',
      'Câu 1: The family has dinner together every Sunday. (T/F)',
    ],
    answer: 'TRUE',
    solution: [
      'Câu hỏi: "Every Sunday, my family has dinner together."',
      'Đối chiếu transcript: đúng nguyên văn → TRUE.',
      'Mẹo: keyword "every Sunday" trùng với thông tin nghe được.',
    ],
  },
  {
    id: 'anh-l1-2', subject: 'anh', kind: 'reading', part: L1,
    topic: 'Nghe hiểu 1: Family life (T/F)', level: 'Nhận biết', points: 'Biết',
    prompt: [
      'Câu 2: The father usually cooks the meal. (T/F)',
    ],
    answer: 'FALSE',
    solution: [
      'Transcript: "My mother usually cooks noodle soup..."',
      'Father = sets the table (trải bàn), không nấu ăn → FALSE.',
    ],
  },
  {
    id: 'anh-l1-3', subject: 'anh', kind: 'reading', part: L1,
    topic: 'Nghe hiểu 1: Family life (T/F)', level: 'Nhận biết', points: 'Biết',
    prompt: ['Câu 3: They sometimes watch a film after dinner. (T/F)'],
    answer: 'TRUE',
    solution: [
      'Transcript: "...After dinner, we ... sometimes watch a film together." → TRUE.',
      'Keyword "sometimes" trùng khớp.',
    ],
  },
  {
    id: 'anh-l1-4', subject: 'anh', kind: 'reading', part: L1,
    topic: 'Nghe hiểu 1: Humans and Environment (T/F)', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'TRANSCRIPT: "Many students in my school join a club to clean the park every',
      'month. They collect rubbish and plant trees. According to Ms Lan, the park is',
      'now much greener and cleaner than before."',
      'Câu 4: The club cleans the park every week. (T/F)',
    ],
    answer: 'FALSE',
    solution: [
      'Transcript nói "every month" (mỗi tháng), câu hỏi nói "every week" (mỗi tuần).',
      'Sai tần suất → FALSE. Đây là bẫy hay gặp: thay đổi từ chỉ tần suất.',
    ],
  },
  {
    id: 'anh-l1-5', subject: 'anh', kind: 'reading', part: L1,
    topic: 'Nghe hiểu 1: Humans and Environment (T/F)', level: 'Thông hiểu', points: 'Hiểu',
    prompt: ['Câu 5: The park is greener and cleaner now thanks to the club. (T/F)'],
    answer: 'TRUE',
    solution: [
      'Transcript: "...the park is now much greener and cleaner than before."',
      'Ý chính: nhờ CLB mà công viên sạch hơn, xanh hơn → TRUE.',
    ],
  },
  {
    id: 'anh-l2-1', subject: 'anh', kind: 'mcq', part: L2,
    topic: 'Nghe hiểu 2: Music (MCQ)', level: 'Nhận biết', points: '3 câu Biết',
    prompt: [
      'TRANSCRIPT: "I play the guitar in my school band. We practice twice a week',
      'in the music room. Our favorite song is "Imagine" by John Lennon."',
      'Câu 1: How often does the band practice?',
    ],
    choices: ['Twice a week', 'Every day', 'Once a month', 'Three times a week'],
    answer: 0,
    solution: [
      'Transcript: "We practice twice a week..." → Twice a week.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'anh-l2-2', subject: 'anh', kind: 'mcq', part: L2,
    topic: 'Nghe hiểu 2: Music (MCQ)', level: 'Nhận biết', points: 'Biết',
    prompt: ['Câu 2: Where do they practice?'],
    choices: ['In the music room', 'In the park', 'At home', 'In the stadium'],
    answer: 0,
    solution: ['Transcript: "...in the music room." → Đáp án: A.'],
  },
  {
    id: 'anh-l2-3', subject: 'anh', kind: 'mcq', part: L2,
    topic: 'Nghe hiểu 2: For a better community (MCQ)', level: 'Nhận biết', points: 'Biết',
    prompt: [
      'TRANSCRIPT: "Last weekend, our class visited an old people\'s home. We',
      'brought them food and flowers, and we chatted with them for hours."',
      'Câu 3: What did the class bring to the old people?',
    ],
    choices: ['Food and flowers', 'Books and clothes', 'Toys and cakes', 'Nothing'],
    answer: 0,
    solution: ['Transcript: "We brought them food and flowers..." → Đáp án: A.'],
  },
  {
    id: 'anh-l2-4', subject: 'anh', kind: 'mcq', part: L2,
    topic: 'Nghe hiểu 2: For a better community (MCQ)', level: 'Thông hiểu', points: 'Hiểu',
    prompt: ['Câu 4: What is the main idea of the talk?'],
    choices: [
      'Volunteering makes the community better',
      'Old people need more food',
      'Weekend trips are boring',
      'Schools should close earlier',
    ],
    answer: 0,
    solution: [
      'Thông tin: thăm nhà tế bỉ mang đồ, trò chuyện → tinh thần tình nguyện vì cộng đồng.',
      'Ý chính: Volunteering makes the community better. Đáp án: A.',
    ],
  },
  {
    id: 'anh-l2-5', subject: 'anh', kind: 'mcq', part: L2,
    topic: 'Nghe hiểu 2: Inventions (MCQ)', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'TRANSCRIPT: "The Internet was invented in the 20th century. Today it helps',
      'students study, people work and families keep in touch with each other."',
      'Câu 5: What does the speaker think about the Internet?',
    ],
    choices: [
      'It is very useful in daily life',
      'It is dangerous for children',
      'It was invented last year',
      'People should stop using it',
    ],
    answer: 0,
    solution: [
      'Transcript nêu 3 lợi ích: học tập, làm việc, liên lạc → hữu ích trong đời sống.',
      'Đáp án: A.',
    ],
  },

  /* ---- TỪ VỰNG ---- */
  {
    id: 'anh-v1-1', subject: 'anh', kind: 'mcq', part: V1,
    topic: 'Từ vựng: Family life', level: 'Nhận biết', points: '3 câu Biết',
    prompt: ['Choose the word that is CLOSEST in meaning to "chore".'],
    choices: ['A housework task', 'A school lesson', 'A birthday party', 'A sports match'],
    answer: 0,
    solution: [
      'Chore = việc vặt trong nhà (housework task): rửa bát, quét nhà...',
      'Đáp án: A.',
    ],
  },
  {
    id: 'anh-v1-2', subject: 'anh', kind: 'mcq', part: V1,
    topic: 'Từ vựng: Humans and Environment', level: 'Nhận biết', points: 'Biết',
    prompt: ['Choose the OPPOSITE in meaning to "pollute".'],
    choices: ['Protect', 'Destroy', 'Waste', 'Damage'],
    answer: 0,
    solution: [
      'Pollute = gây ô nhiễm → opposite: protect = bảo vệ.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'anh-v1-3', subject: 'anh', kind: 'mcq', part: V1,
    topic: 'Từ vựng: Music', level: 'Nhận biết', points: 'Biết',
    prompt: ['The person who writes the words of a song is a/an:'],
    choices: ['Lyricist', 'Painter', 'Chef', 'Farmer'],
    answer: 0,
    solution: ['Lyricist = người viết lời bài hát. Đáp án: A.'],
  },
  {
    id: 'anh-v1-4', subject: 'anh', kind: 'mcq', part: V1,
    topic: 'Từ vựng: For a better community', level: 'Thông hiểu', points: 'Hiểu',
    prompt: ['"Volunteer" people do things without expecting:'],
    choices: ['Money', 'Friends', 'Holidays', 'Badges'],
    answer: 0,
    solution: [
      'Volunteer = tình nguyện viên, làm việc tự nguyện KHÔNG vì tiền công.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'anh-v1-5', subject: 'anh', kind: 'mcq', part: V1,
    topic: 'Từ vựng: Inventions', level: 'Thông hiểu', points: 'Hiểu',
    prompt: ['A person who creates something new is called an:'],
    choices: ['Inventor', 'Actor', 'Editor', 'Tourist'],
    answer: 0,
    solution: ['Inventor = nhà phát minh (invent = phát minh). Đáp án: A.'],
  },

  /* ---- NGỮ PHÁP ---- */
  {
    id: 'anh-v2-1', subject: 'anh', kind: 'mcq', part: V2,
    topic: 'Ngữ pháp: Tenses', level: 'Nhận biết', points: '3 câu Biết',
    prompt: [
      'She ______ to school by bus every day.',
    ],
    choices: ['goes', 'go', 'is going', 'went'],
    answer: 0,
    solution: [
      'Dấu hiệu "every day" → thì hiện tại đơn.',
      'Chủ ngữ she (số ít) → goes. Đáp án: A.',
    ],
  },
  {
    id: 'anh-v2-2', subject: 'anh', kind: 'mcq', part: V2,
    topic: 'Ngữ pháp: Tenses', level: 'Nhận biết', points: 'Biết',
    prompt: [
      'Last summer, my family ______ to Da Nang for a holiday.',
    ],
    choices: ['went', 'goes', 'will go', 'has gone'],
    answer: 0,
    solution: [
      '"Last summer" → quá khứ đơn → went. Đáp án: A.',
    ],
  },
  {
    id: 'anh-v2-3', subject: 'anh', kind: 'mcq', part: V2,
    topic: 'Ngữ pháp: Passive Voice', level: 'Nhận biết', points: 'Biết',
    prompt: [
      'The telephone ______ by Alexander Graham Bell in 1876.',
    ],
    choices: ['was invented', 'invented', 'has invented', 'is inventing'],
    answer: 0,
    solution: [
      'Vật bị phát minh → bị động; "in 1876" → quá khứ đơn bị động: was + V3.',
      'was invented. Đáp án: A.',
    ],
  },
  {
    id: 'anh-v2-4', subject: 'anh', kind: 'mcq', part: V2,
    topic: 'Ngữ pháp: Compound sentences', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'Choose the correct sentence:',
    ],
    choices: [
      'I like reading, and my sister likes painting.',
      'I like reading, and my sister likes painting',
      'I like reading and my sister, she likes painting.',
      'Reading I like, and painting my sister likes.',
    ],
    answer: 0,
    solution: [
      'Câu ghép (compound) = independent clause + coordinating conjunction (and) + independent clause.',
      'Câu A đúng cấu trúc: mệnh đề + , + and + mệnh đề. Đáp án: A.',
    ],
  },
  {
    id: 'anh-v2-5', subject: 'anh', kind: 'mcq', part: V2,
    topic: 'Ngữ pháp: To-infinitive / Gerund', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'My hobby is ______ stamps.',
    ],
    choices: ['collecting', 'collect', 'to collected', 'collected'],
    answer: 0,
    solution: [
      'Sau "is" (mệnh đề chính, chủ ngữ = sở thích) dùng V-ing (gerund) làm bổ ngữ.',
      'collecting. Đáp án: A. So sánh: "I enjoy collecting" cũng dùng gerund sau enjoy.',
    ],
  },

  /* ---- ĐỌC HIỂU 1 - ĐIỀN TỪ ---- */
  {
    id: 'anh-r1-1', subject: 'anh', kind: 'mcq', part: R1,
    topic: 'Đọc hiểu 1: Family life (cloze)', level: 'Nhận biết', points: '3 câu Biết',
    prompt: [
      'READ: "In my family, everyone has a (1) ______. My father drives me to',
      'school, my mother cooks, and I (2) ______ the dishes after meals."',
      'Câu 1: Điền từ đúng vào chỗ (1):',
    ],
    choices: ['role', 'rule', 'risk', 'race'],
    answer: 0,
    solution: [
      '"Everyone has a role" = mỗi người có một vai trò (trong gia đình).',
      'role (vai trò) phù hợp ngữ cảnh; rule = quy tắc. Đáp án: A.',
    ],
  },
  {
    id: 'anh-r1-2', subject: 'anh', kind: 'mcq', part: R1,
    topic: 'Đọc hiểu 1: Family life (cloze)', level: 'Nhận biết', points: 'Biết',
    prompt: ['Câu 2: Điền vào chỗ (2): I ______ the dishes after meals.'],
    choices: ['wash', 'washes', 'washing', 'washed'],
    answer: 0,
    solution: [
      'Chủ ngữ I, hiện tại đơn → wash (không thêm s). Đáp án: A.',
    ],
  },
  {
    id: 'anh-r1-3', subject: 'anh', kind: 'mcq', part: R1,
    topic: 'Đọc hiểu 1: Humans and Environment (cloze)', level: 'Nhận biết', points: 'Biết',
    prompt: [
      'READ: "We should (3) ______ energy by turning off lights when we leave a room."',
      'Câu 3: Điền từ đúng:',
    ],
    choices: ['save', 'spend', 'waste', 'lose'],
    answer: 0,
    solution: [
      'save energy = tiết kiệm năng lượng (phù hợp ý bảo vệ môi trường).',
      'spend = tiêu dùng, waste = lãng phí → sai ngữ cảnh. Đáp án: A.',
    ],
  },
  {
    id: 'anh-r1-4', subject: 'anh', kind: 'mcq', part: R1,
    topic: 'Đọc hiểu 1: Music (cloze)', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'READ: "When I feel sad, music (4) ______ me feel better."',
      'Câu 4: Điền từ đúng:',
    ],
    choices: ['makes', 'lets', 'helps', 'takes'],
    answer: 0,
    solution: [
      'make + O + V (nguyên mẫu): music makes me feel better = âm nhạc làm tôi thấy khá hơn.',
      'Đáp án: A. (helps me feel cũng đúng về ngữ pháp nhưng make được dùng trong câu gốc.)',
    ],
  },
  {
    id: 'anh-r1-5', subject: 'anh', kind: 'mcq', part: R1,
    topic: 'Đọc hiểu 1: Inventions (cloze)', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'READ: "The light bulb (5) ______ by Thomas Edison in 1879."',
      'Câu 5: Điền từ đúng (chủ động hay bị động?):',
    ],
    choices: ['was invented', 'invented', 'invents', 'is invent'],
    answer: 0,
    solution: [
      'Edison phát minh bóng đèn (chủ động) → bóng bị phát minh (bị động).',
      'Quá khứ đơn bị động: was invented. Đáp án: A.',
    ],
  },

  /* ---- ĐỌC HIỂU 2 - TRẢ LỜI CÂU HỎI ---- */
  {
    id: 'anh-r2-1', subject: 'anh', kind: 'mcq', part: R2,
    topic: 'Đọc hiểu 2: For a better community', level: 'Nhận biết', points: '3 câu Biết',
    prompt: [
      'READ (250 words): "Last month, our class started a project called "Green',
      'School". We planted trees around the schoolyard, recycled paper and saved',
      'water. The teachers were impressed and the school became more beautiful."',
      'Câu 1: What was the project\'s name?',
    ],
    choices: ['Green School', 'Blue School', 'Clean School', 'Happy School'],
    answer: 0,
    solution: ['Transcript: a project called "Green School" → Đáp án: A.'],
  },
  {
    id: 'anh-r2-2', subject: 'anh', kind: 'mcq', part: R2,
    topic: 'Đọc hiểu 2: For a better community', level: 'Nhận biết', points: 'Biết',
    prompt: ['Câu 2: What did the students do with paper?'],
    choices: ['Recycled it', 'Burned it', 'Buried it', 'Sold it'],
    answer: 0,
    solution: ['"...recycled paper..." → Đáp án: A.'],
  },
  {
    id: 'anh-r2-3', subject: 'anh', kind: 'mcq', part: R2,
    topic: 'Đọc hiểu 2: For a better community', level: 'Nhận biết', points: 'Biết',
    prompt: ['Câu 3: Who was impressed by the project?'],
    choices: ['The teachers', 'The parents', 'The cooks', 'The drivers'],
    answer: 0,
    solution: ['"The teachers were impressed..." → Đáp án: A.'],
  },
  {
    id: 'anh-r2-4', subject: 'anh', kind: 'mcq', part: R2,
    topic: 'Đọc hiểu 2: Inventions', level: 'Thông hiểu', points: 'Hiểu',
    prompt: [
      'READ: "Instead of printing books, many people now read e-books on tablets.',
      'E-books are light, cheap and easy to carry."',
      'Câu 4: Which word is CLOSEST in meaning to "Instead of"?',
    ],
    choices: ['Rather than', 'Because of', 'Together with', 'According to'],
    answer: 0,
    solution: [
      'Instead of = thay vì → synonym: rather than.',
      'Đáp án: A. (từ đồng nghĩa - dạng hay gặp trong đề).',
    ],
  },
  {
    id: 'anh-r2-5', subject: 'anh', kind: 'mcq', part: R2,
    topic: 'Đọc hiểu 2: Inventions', level: 'Thông hiểu', points: 'Hiểu',
    prompt: ['Câu 5: What is the main advantage of e-books mentioned?'],
    choices: [
      'They are light, cheap and easy to carry',
      'They have pictures only',
      'They are free for everyone',
      'They replace all teachers',
    ],
    answer: 0,
    solution: [
      'Câu gốc: "E-books are light, cheap and easy to carry." → Đáp án: A.',
    ],
  },

  /* ---- VIẾT 1 - SẮP XẾP ---- */
  {
    id: 'anh-w1-1', subject: 'anh', kind: 'short', part: W1,
    topic: 'Viết 1: Sắp xếp hội thoại', level: 'Thông hiểu', points: '1 ý',
    prompt: [
      'Sắp xếp thành hội thoại logic:',
      '① "Would you like to join our music club?"',
      '② "Sure, I\'d love to. When does it meet?"',
      '③ "Hi, Lan! What are you interested in?"',
      '④ "On Friday afternoons. See you then!"',
    ],
    answer: '③ → ① → ② → ④',
    solution: [
      '③ Là câu hỏi mở đầu (chào hỏi + hỏi sở thích).',
      '① Mời tham gia CLB (phù hợp với sở thích).',
      '② Đồng ý + hỏi thời gian (đáp lại lời mời).',
      '④ Trả lời thời gian + chào tạm biệt → kết thúc hội thoại.',
      'Thứ tự: ③ – ① – ② – ④.',
    ],
  },
  {
    id: 'anh-w1-2', subject: 'anh', kind: 'short', part: W1,
    topic: 'Viết 1: Sắp xếp thư', level: 'Thông hiểu', points: '1 ý',
    prompt: [
      'Sắp xếp các câu thành đoạn thư ngắn:',
      '① "I hope you can come."',
      '② "Dear Nam, I am having a birthday party this Saturday."',
      '③ "Please write back soon."',
      '④ "We will play games and eat pizza."',
    ],
    answer: '② → ④ → ① → ③',
    solution: [
      '② Lời chào + nêu sự kiện (mở thư).',
      '④ Chi tiết bữa tiệc (thân thư).',
      '① Lời mời (kết nối sự kiện với người nhận).',
      '③ Khuyến khích hồi đáp (kết thư).',
      'Thứ tự: ② – ④ – ① – ③.',
    ],
  },
  {
    id: 'anh-w1-3', subject: 'anh', kind: 'short', part: W1,
    topic: 'Viết 1: Sắp xếp đoạn văn', level: 'Thông hiểu', points: '1 ý',
    prompt: [
      'Sắp xếp:',
      '① "First, we collect used bottles and paper."',
      '② "Our class has a recycling programme."',
      '③ "Finally, we sell them and buy new books for the library."',
      '④ "Then, we sort the rubbish into different bins."',
    ],
    answer: '② → ① → ④ → ③',
    solution: [
      '② Câu chủ đề (mở đoạn).',
      '① First → bước 1. ④ Then → bước 2. ③ Finally → bước 3.',
      'Dấu hiệu nối (first, then, finally) là chìa khóa của dạng bài này.',
      'Thứ tự: ② – ① – ④ – ③.',
    ],
  },
  {
    id: 'anh-w1-4', subject: 'anh', kind: 'short', part: W1,
    topic: 'Viết 1: Sắp xếp hội thoại', level: 'Thông hiểu', points: '1 ý',
    prompt: [
      '① "I\'m fine, thanks. Let\'s play football after school."',
      '② "Hi, Tung! How are you today?"',
      '③ "Great idea! See you at the gate."',
      '④ "I\'m good. Do you have a ball?"',
    ],
    answer: '② → ① → ④ → ③',
    solution: [
      '② Chào + hỏi thăm. ②→① trả lời thăm hỏi + lời mời.',
      '④ Trả lời "I\'m good" + câu hỏi tiếp nối. ③ Chào nhận + chốt địa điểm.',
      'Thứ tự: ② – ① – ④ – ③.',
    ],
  },
  {
    id: 'anh-w1-5', subject: 'anh', kind: 'short', part: W1,
    topic: 'Viết 1: Sắp xếp đoạn văn', level: 'Thông hiểu', points: '1 ý',
    prompt: [
      '① "As a result, many species of animals are in danger."',
      '② "People cut down too many trees in the forest."',
      '③ "We should plant more trees and protect wild animals."',
      '④ "This destroys their natural homes."',
    ],
    answer: '② → ④ → ① → ③',
    solution: [
      '② Nguyên nhân (cut down trees). ④ Hệ quả trực tiếp (hủy hoại môi trường sống).',
      '① Hệ quả tổng hợp (as a result). ③ Đề xuất (should) → kết đoạn.',
      'Thứ tự: ② – ④ – ① – ③.',
    ],
  },

  /* ---- VIẾT 2 - ĐOẠN VĂN ---- */
  {
    id: 'anh-w2-1', subject: 'anh', kind: 'essay', part: W2,
    topic: 'Viết 2: Human and Environment', level: 'Vận dụng', points: '1 câu (30%)',
    prompt: [
      'Write a paragraph (150–180 words) about ONE way to protect the environment.',
      'Use: topic sentence → details/examples → closing sentence.',
      'Gợi ý từ vựng: reduce, reuse, recycle, save energy, plastic bags.',
    ],
    answer: 'Mẫu 150-180 từ (xem lời giải)',
    solution: [
      'MỞ ĐOẠN (topic sentence): "There are many ways to protect our environment,',
      'and the most useful one is reducing, reusing and recycling waste."',
      'THÂN ĐOẠN (details): "First, we should refuse single-use plastic bags and',
      'bottles. Instead, we can bring cloth bags when shopping. Second, we can',
      'save energy by turning off lights and tapping water when they are not used.',
      'Third, used paper and bottles should be recycled to make new things."',
      'KẾT ĐOẠN (closing): "If everyone does these small things every day, our',
      'planet will become a cleaner and greener place to live."',
      'Bài đạt điểm cao: đủ 150–180 từ, có câu chủ đề, chi tiết, kết; dùng thì',
      'hiện tại đơn, liên từ first/second/third, chính tả chuẩn.',
    ],
  },

  /* ---- NÓI ---- */
  {
    id: 'anh-s1-1', subject: 'anh', kind: 'speaking', part: S1,
    topic: 'Nói 1: Trả lời câu hỏi cá nhân', level: 'Vận dụng', points: '1 câu (10%)',
    prompt: [
      'Answer the questions (30–45 seconds each):',
      '1. How often do you help your parents with housework?',
      '2. What music do you usually listen to and why?',
      '3. Do you use the Internet for studying? How?',
    ],
    answer: 'Mẫu trả lời (xem lời giải)',
    solution: [
      'Câu 1: "I usually help my parents every weekend. I wash the dishes and',
      'sweep the floor because I want to share the housework with them."',
      'Câu 2: "I often listen to pop music after studying. It helps me relax and',
      'feel more energetic. My favorite singer is Son Tung M-TP."',
      'Câu 3: "Yes, I do. I use the Internet to look up new words and watch',
      'English videos. It makes my learning more interesting."',
      'Mẹo nói: trả lời theo cấu trúc Answer + Reason + Example (trả lời + lí do + ví dụ).',
    ],
  },
  {
    id: 'anh-s2-1', subject: 'anh', kind: 'speaking', part: S2,
    topic: 'Nói 2: Trình bày theo chủ đề - Inventions', level: 'Vận dụng', points: '1 câu (10%)',
    prompt: [
      'Talk about ONE invention that you cannot live without (1–2 minutes).',
      'Gợi ý: what it is → how you use it → why it is important.',
    ],
    answer: 'Bài nói mẫu (xem lời giải)',
    solution: [
      'MỞ: "The invention I cannot live without is the smartphone."',
      'THÂN: "I use it to study English applications, listen to music and keep in',
      'touch with my friends. My parents also use it to work from home."',
      'KẾT: "Without smartphones, our life would be much more inconvenient, so I',
      'think it is the most important invention of modern life."',
      'Mẹo: nói rõ 3 phần, dùng liên từ (firstly, besides, in short), giữ nhịp vừa phải.',
    ],
  },
];

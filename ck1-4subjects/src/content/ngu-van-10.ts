import type { Scene, SubjectCourse } from '../types.js';

function buildNguVanScenes(): Scene[] {
  const scenes: Scene[] = [];

  // ==================== CHƯƠNG 0: MỞ ĐẦU & MA TRẬN ====================
  scenes.push({
    id: 'nv-00-title',
    kind: 'title',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Chinh phục Ngữ văn 10\nCuối Học kỳ I (2026–2027)',
    subtitle: 'Trọn bộ Đọc hiểu Thơ trữ tình hiện đại (6,0đ) & Nghị luận Thuyết phục (4,0đ) theo đúng Ma trận 2026–2027',
    kicker: 'MASTERCLASS 94 PHÚT · NGỮ VĂN 10 · 100% TỰ LUẬN',
    badges: ['MA TRẬN 2026–2027', '3 ĐỀ THI THỬ FULL', 'THƠ TRỮ TÌNH HIỆN ĐẠI', 'NGHỊ LUẬN 4,0Đ'],
    stats: [
      { value: '94+', label: 'Phút bài giảng chuyên sâu' },
      { value: '30', label: 'Câu Đọc hiểu giải chi tiết' },
      { value: '3', label: 'Bài văn mẫu 4,0 điểm' },
      { value: '40/30/30', label: 'Tỉ lệ Biết / Hiểu / VD' },
    ],
    durationSec: 28,
    narrationLang: 'vi',
    narration: 'Chào mừng các em đến với khóa học video Ngữ văn lớp 10 cuối học kỳ một năm học 2026–2027. Khóa học bám sát ma trận đề kiểm tra tự luận 90 phút gồm phần Đọc hiểu thơ trữ tình hiện đại sáu điểm và phần Viết bài văn nghị luận thuyết phục bốn điểm.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'nv-00-matrix',
    kind: 'theory',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Giải mã Ma trận Đề kiểm tra Ngữ văn 10 HKI',
    subtitle: '100% Tự luận · Thời gian làm bài 90 phút · Phân bổ 40% Biết – 30% Hiểu – 30% Vận dụng',
    durationSec: 65,
    level: 'Chiến lược',
    points: '10,0 điểm',
    matrixRef: 'MA TRẬN NGỮ VĂN 10 · 2026–2027',
    sourceNote: 'MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx',
    bullets: [
      { heading: 'Phần I · Đọc hiểu (6,0 điểm — 60%)', text: 'Ngữ liệu: Văn bản thơ trữ tình hiện đại (thường ngoài SGK). Gồm 6 câu Biết (3,0đ), 3 câu Hiểu (2,0đ: 0,5 + 0,5 + 1,0đ) và 1 câu Vận dụng (1,0đ).' },
      { heading: 'Phần II · Viết (4,0 điểm — 40%)', text: 'Kiểu bài nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm. Kí hiệu 1* tích hợp 3 mức: Biết (1,0đ), Hiểu (1,0đ), Vận dụng (2,0đ).' },
      { heading: 'Lưu ý minh bạch từ tệp gốc', text: 'Ghi chú cuối tệp giải thích rõ kí hiệu 1* là một câu tự luận duy nhất được chấm theo tiêu chí tích hợp để đảm bảo đúng tỉ lệ chuẩn 40% – 30% – 30%.' },
      { heading: 'Chiến lược thời gian vàng (90 phút)', text: 'Đọc đề 5 phút → Đọc hiểu 30 phút (trả lời đúng trọng tâm, gạch đầu dòng rõ ý) → Viết bài văn 50 phút → Soát lỗi chính tả & liên kết 5 phút.' },
    ],
    formulas: [],
    callouts: [],
    diagram: {
      kind: 'matrix-bars',
      title: 'Cấu trúc điểm số Ngữ văn 10 (10,0đ)',
      items: [
        { label: 'Đọc hiểu · Biết (6 câu)', value: 3.0, unit: 'đ', colorKey: 'ok' },
        { label: 'Đọc hiểu · Hiểu (3 câu)', value: 2.0, unit: 'đ', colorKey: 'accent' },
        { label: 'Đọc hiểu · Vận dụng (1 câu)', value: 1.0, unit: 'đ', colorKey: 'accent2' },
        { label: 'Viết · Biết (xác định vấn đề)', value: 1.0, unit: 'đ', colorKey: 'ok' },
        { label: 'Viết · Hiểu (luận điểm, dẫn chứng)', value: 1.0, unit: 'đ', colorKey: 'accent' },
        { label: 'Viết · Vận dụng (giọng điệu, sáng tạo)', value: 2.0, unit: 'đ', colorKey: 'accent2' },
      ],
    },
    narrationLang: 'vi',
    narration: 'Hãy nhìn vào biểu đồ ma trận. Sáu điểm nằm ở phần Đọc hiểu thơ trữ tình hiện đại với mười câu hỏi, trong đó sáu câu nhận biết đã chiếm ba điểm. Bốn điểm còn lại là một bài văn thuyết phục từ bỏ thói quen hoặc quan niệm, được chấm tích hợp theo thang một điểm biết, một điểm hiểu và hai điểm vận dụng.',
    proTip: '6 câu Biết = 3,0đ + 1,0đ Biết phần Viết = 4,0đ nền tảng cực dễ lấy trọn!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'nv-00-roadmap',
    kind: 'roadmap',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Bản đồ 9 chương — Từ nền tảng đến điểm tối đa',
    subtitle: 'Nghiên cứu cấu trúc VietJack, Loigiaihay & Bài 2 "Vẻ đẹp của thơ ca"',
    durationSec: 55,
    level: 'Chiến lược',
    steps: [
      { code: 'CH 01', label: 'Đọc hiểu Thơ trữ tình', minutes: '10 phút', detail: 'Thể thơ, vần, nhịp, đối, chủ thể, BPTT, cảm hứng chủ đạo.' },
      { code: 'CH 02', label: 'Kĩ thuật Viết Thuyết phục', minutes: '9 phút', detail: 'Cấu trúc 3 phần, đồng cảm, phản biện, dẫn chứng tuổi trẻ.' },
      { code: 'CH 03', label: 'Đề 1: Chiều xuân (Nguyễn Bính)', minutes: '19 phút', detail: '10 câu Đọc hiểu + Nghị luận từ bỏ thói quen trì hoãn.' },
      { code: 'CH 04', label: 'Đề 2: Thơ tự do hiện đại', minutes: '19 phút', detail: 'Ngữ liệu mới ngoài SGK + Lạm dụng điện thoại/MXH.' },
      { code: 'CH 05', label: 'Đề 3: Đây thôn Vỹ Dạ', minutes: '18 phút', detail: '10 câu sâu + Quan niệm "Điểm số là tất cả".' },
      { code: 'CH 06', label: 'Phòng khám Bẫy mất điểm', minutes: '6 phút', detail: '6 lỗi học sinh lớp 10 hay mắc nhất khi chấm tự luận.' },
      { code: 'CH 07', label: 'Flashcard & Kho dẫn chứng', minutes: '6 phút', detail: 'Luyện phản xạ nhanh nhận diện BPTT & bằng chứng thực tế.' },
      { code: 'CH 08', label: 'Checklist phòng thi', minutes: '3 phút', detail: 'Phân bổ 90 phút, trình bày sạch đẹp, kiểm tra cuối giờ.' },
    ],
    narrationLang: 'vi',
    narration: 'Lộ trình video dài hơn 90 phút gồm tám chặng rõ ràng: hai chương lý thuyết nền tảng, ba đề thi thử bám sát ma trận với đầy đủ 30 câu đọc hiểu và ba bài văn nghị luận mẫu, một chương phòng khám bẫy sai lầm, kho dẫn chứng tuổi trẻ và checklist phòng thi.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 1: LÝ THUYẾT ĐỌC HIỂU THƠ TRỮ TÌNH ====================
  scenes.push({
    id: 'nv-01-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 1,
    chapterTitle: 'Lý thuyết Đọc hiểu Thơ',
    chapterCode: '01',
    title: 'Giải mã Văn bản Thơ trữ tình hiện đại',
    tagline: 'Nắm chắc 4 nhóm câu Biết · 3 kĩ thuật câu Hiểu · 3 hướng trả lời câu Vận dụng',
    objectives: [
      'Nhận diện chính xác thể thơ, bố cục, gieo vần, ngắt nhịp, thanh điệu và phép đối',
      'Phân biệt đúng nhân vật trữ tình (chủ thể trữ tình) và đối tượng trữ tình',
      'Viết câu phân tích tác dụng biện pháp tu từ đúng công thức 3 lớp ăn trọn điểm',
      'Liên hệ sâu sắc với các tác phẩm trong Bài 2: Vẻ đẹp của thơ ca (Mùa xuân chín, Thu hứng, Haiku)',
    ],
    durationSec: 26,
    narrationLang: 'vi',
    narration: 'Chương một: Giải mã văn bản thơ trữ tình hiện đại. Chúng ta sẽ xây dựng bộ công cụ tư duy giúp các em nhìn một bài thơ mới bất kỳ cũng có thể đọc vị ngay thể thơ, vần nhịp, chủ thể trữ tình, biện pháp tu từ và thông điệp.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const poemTheoryScenes: Array<{
    id: string;
    title: string;
    subtitle: string;
    level: 'Biết' | 'Hiểu' | 'Vận dụng';
    bullets: Array<{ heading: string; text: string }>;
    formulas?: string[];
    diag?: Scene['diagram'];
    narration: string;
    dur: number;
    tip: string;
  }> = [
    {
      id: 'nv-01-the-tho',
      title: '1. Nhận diện Thể thơ & Bố cục trong 10 giây',
      subtitle: 'Câu hỏi Biết thường chiếm 0,5 điểm ngay câu số 1 của đề thi',
      level: 'Biết',
      dur: 68,
      bullets: [
        { heading: 'Đếm số tiếng mỗi dòng', text: 'Bằng nhau: 5 chữ (ngũ ngôn), 7 chữ (thất ngôn), 8 chữ (tám chữ). Xen kẽ 6–8: Lục bát. Xen kẽ 7–7–6–8: Song thất lục bát. Không đều: Thơ tự do.' },
        { heading: 'Dấu hiệu nhận biết chuẩn', text: 'Khi đề hỏi "Chỉ ra dấu hiệu nhận biết thể thơ", phải nêu cả SỐ TIẾNG/DÒNG, SỐ DÒNG/KHỔ và đặc điểm gieo vần/luật bằng trắc (nếu là Đường luật hoặc lục bát).' },
        { heading: 'Cách chia bố cục mạch cảm xúc', text: 'Thơ Đường luật: Đề – Thực – Luận – Kết hoặc 2/2. Thơ hiện đại nhiều khổ: gom các khổ theo chuyển biến KHÔNG GIAN, THỜI GIAN hoặc TÂM TRẠNG nhân vật trữ tình.' },
        { heading: 'Các thể thơ hay gặp ở VietJack / Loigiaihay', text: 'Thơ tự do, thơ bảy chữ (Mùa xuân chín, Chiều xuân, Đây thôn Vỹ Dạ), thơ tám chữ và thơ lục bát cách tân.' },
      ],
      diag: {
        kind: 'poem-map',
        title: 'Sơ đồ nhận diện hình thức thơ',
        form: 'Tự do · 5/7/8 chữ · Lục bát · Song thất',
        rhyme: 'Vần chân (cuối dòng) · Vần lưng · Liên/ôm/chéo',
        rhythm: 'Chẵn (2/2, 4/3) tạo cân đối · Lẻ (3/2, 3/4) nhấn cảm xúc',
        devices: [
          { name: 'Bố cục theo mạch cảm xúc', effect: 'Cảnh → Tình, Quá khứ → Hiện tại, Ngoài → Trong nội tâm.' },
          { name: 'Lỗi cần tránh', effect: 'Không ghi "Thơ mới" làm thể thơ! Phải ghi đúng tên: thất ngôn, tám chữ hay tự do.' },
        ],
      },
      narration: 'Mẹo làm câu một cực nhanh: luôn đếm số tiếng ở cả bài trước khi trả lời. Lưu ý phân biệt phong trào Thơ mới với thể thơ; câu trả lời chính xác phải nêu thể thơ như bảy chữ, tám chữ, lục bát hay tự do, kèm dấu hiệu số tiếng và vần nhịp.',
      tip: 'Tuyệt đối không viết "Thơ hiện đại" hay "Thơ mới" khi đề hỏi thể thơ!',
    },
    {
      id: 'nv-01-van-nhip',
      title: '2. Vần, Nhịp, Thanh điệu & Phép đối',
      subtitle: 'Tạo nhạc tính đặc trưng cho thơ trữ tình (như "Bản hòa âm ngôn từ")',
      level: 'Biết',
      dur: 65,
      bullets: [
        { heading: 'Gieo vần (tìm tiếng giống âm cuối)', text: 'Vần chân (cuối dòng), vần lưng (giữa dòng). Kiểu gieo: vần liền (AA–BB), vần cách (A–B–A–B), vần ôm (A–B–B–A). Vần bằng tạo sự ngân vang; vần trắc tạo nhịp gấp gáp.' },
        { heading: 'Cách ngắt nhịp', text: 'Ghi dấu gạch chéo trực tiếp lên câu thơ mẫu, ví dụ: "Đò biếng lười / nằm mặc / nước sông trôi" (3/2/3 hoặc 3/5). Nhịp chậm gợi nỗi buồn sâu lắng; nhịp nhanh gợi sự náo nức.' },
        { heading: 'Phép đối (cân xứng cú pháp – từ loại)', text: 'Ví dụ đối ý/đối từ: "Lưng trời" ↔ "mặt đất", "gió theo lối gió" ↔ "mây đường mây". Tác dụng: làm nổi bật vẻ đẹp cân xứng, tô đậm mâu thuẫn hoặc chia lìa.' },
        { heading: 'Tác dụng chung của nhạc tính', text: 'Tạo âm hưởng du dương, dễ nhớ, khắc sâu ấn tượng thẩm mĩ và đồng điệu với cung bậc tâm trạng của chủ thể trữ tình.' },
      ],
      narration: 'Về vần và nhịp, hãy chỉ ra cụ thể cặp tiếng bắt vần như trôi với bời, và vạch dấu gạch chéo để thể hiện nhịp thơ. Phép đối trong thơ hiện đại thường linh hoạt hơn thơ Đường nhưng vẫn mang lại hiệu ứng nhấn mạnh rất mạnh mẽ.',
      tip: 'Khi phân tích nhịp thơ, luôn nối liền nhịp điệu với cảm xúc (êm ái, bâng khuâng hay dồn dập).',
    },
    {
      id: 'nv-01-chu-the',
      title: '3. Nhân vật trữ tình vs Đối tượng trữ tình',
      subtitle: 'Sai câu này thường mất trọn 0,5đ – 1,0đ rất đáng tiếc!',
      level: 'Biết',
      dur: 64,
      bullets: [
        { heading: 'Nhân vật (chủ thể) trữ tình là ai?', text: 'Là người trực tiếp bộc lộ cảm xúc, suy tư trong bài thơ. Dạng 1: xuất hiện trực tiếp qua đại từ ("tôi", "anh", "em", "ta", "con"). Dạng 2: ẩn danh (không xưng "tôi" nhưng cảm xúc vẫn xuyên suốt).' },
        { heading: 'Đối tượng trữ tình là ai/cái gì?', text: 'Là hình tượng thiên nhiên, con người, kỉ niệm, quê hương hay lí tưởng khơi nguồn cảm xúc cho nhân vật trữ tình (ví dụ: người mẹ, tiếng Việt, chiều quê, thôn Vỹ).' },
        { heading: 'Biểu hiện trực tiếp của tình cảm', text: 'Tìm từ chỉ cảm xúc (buồn thiu, nghẹn ngào, thương mến, bâng khuâng), câu hỏi tu từ, câu cảm thán, tiếng gọi trực tiếp ("Ôi!", "Sao anh không...").' },
        { heading: 'Giọng điệu trữ tình', text: 'Các sắc thái chuẩn: tha thiết, sâu lắng, bâng khuâng, trầm buồn, hào sảng, thiết tha tự hào, da diết nhớ thương, trào lộng mỉa mai...' },
      ],
      narration: 'Đừng nhầm chủ thể trữ tình với tác giả ngoài đời! Nếu bài thơ không xưng tôi hay em, hãy trả lời là chủ thể trữ tình ẩn mình, thể hiện cái nhìn và cảm xúc của người quan sát bức tranh thiên nhiên hoặc cuộc sống trong bài thơ.',
      tip: 'Ghi rõ hai dạng: "Chủ thể trữ tình trực tiếp xưng ..." hoặc "Chủ thể trữ tình ẩn danh".',
    },
    {
      id: 'nv-01-bptt',
      title: '4. Công thức 3 lớp phân tích Biện pháp tu từ',
      subtitle: 'Bảo đảm lấy trọn 1,0 điểm tuyệt đối ở câu hỏi Hiểu!',
      level: 'Hiểu',
      dur: 72,
      bullets: [
        { heading: 'Lớp 1 · Gọi tên & Chỉ rõ ngữ liệu (0,25đ)', text: 'Nêu chính xác tên BPTT (so sánh, ẩn dụ, nhân hóa, hoán dụ, điệp ngữ, câu hỏi tu từ, liệt kê, tương phản, nói quá) VÀ trích dẫn nguyên văn từ/cụm từ trong bài.' },
        { heading: 'Lớp 2 · Tác dụng nghệ thuật / hình thức (0,25đ)', text: 'Giúp câu thơ giàu hình ảnh, sinh động, gợi cảm, tạo nhịp điệu nhịp nhàng/dồn dập, tăng sức biểu đạt và tính nhạc cho lời thơ.' },
        { heading: 'Lớp 3 · Tác dụng nội dung & cảm xúc (0,5đ)', text: 'Gợi tả cụ thể điều gì (vẻ đẹp, sự vắng lặng, sức sống...)? Qua đó bộc lộ tình cảm, thái độ gì của tác giả (trân trọng, xót xa, tự hào, lo âu...)?' },
        { heading: 'Các cặp BPTT rất dễ nhầm', text: 'So sánh có từ so sánh (như, tựa, là); ẩn dụ lược bỏ từ so sánh dựa trên tương đồng; hoán dụ dựa trên quan hệ gần gũi/bộ phận–toàn thể.' },
      ],
      formulas: ['ĐIỂM = Gọi tên + Trích ngữ liệu + Tác dụng hình thức + Tác dụng nội dung/cảm xúc'],
      narration: 'Công thức ba lớp cho mọi câu phân tích biện pháp tu từ: thứ nhất, gọi đúng tên và trích dẫn đúng từ ngữ. Thứ hai, nêu tác dụng hình thức giúp câu thơ sinh động, giàu sức gợi. Thứ ba, phân tích sâu nội dung gợi tả và tình cảm tác giả gửi gắm.',
      tip: 'Ghi chung chung "làm câu thơ hay hơn, sinh động hơn" chỉ được tối đa 0,25 điểm!',
    },
    {
      id: 'nv-01-chu-de',
      title: '5. Cảm hứng chủ đạo, Chủ đề & Thông điệp',
      subtitle: 'Phân biệt rạch ròi 3 khái niệm hay hỏi trong đề cuối kỳ 2026–2027',
      level: 'Hiểu',
      dur: 64,
      bullets: [
        { heading: 'Đề tài', text: 'Phạm vi hiện thực bài thơ viết về (rộng, khái quát): quê hương, mùa xuân, tình mẫu tử, người lính, thiên nhiên, tuổi trẻ...' },
        { heading: 'Chủ đề', text: 'Vấn đề chính, tư tưởng trọng tâm mà bài thơ đặt ra từ đề tài (cụ thể hơn đề tài): "Vẻ đẹp bình dị của làng quê và nỗi nhớ tha thiết về tuổi thơ".' },
        { heading: 'Cảm hứng chủ đạo', text: 'Trạng thái tình cảm, cảm xúc xuyên suốt bao trùm cả bài: "niềm tự hào, trân quý đối với vẻ đẹp tâm hồn dân tộc" hay "nỗi bâng khuâng tiếc nuối...".' },
        { heading: 'Thông điệp', text: 'Lời nhắn nhủ, bài học sâu sắc tác giả gửi tới người đọc (nên mở đầu bằng động từ: Hãy biết trân trọng..., Đừng thờ ơ với...).' },
      ],
      narration: 'Hãy nhớ trục từ rộng đến hẹp: đề tài là phạm vi đời sống, chủ đề là vấn đề trung tâm, cảm hứng chủ đạo là dòng cảm xúc xuyên suốt, còn thông điệp là lời nhắn nhủ mang giá trị nhân sinh gửi tới người đọc hôm nay.',
      tip: 'Khi nêu thông điệp, luôn dùng cấu trúc "Mỗi người cần/hãy..." để câu văn rõ ràng.',
    },
    {
      id: 'nv-01-tu-hinh-anh',
      title: '6. Phân tích từ ngữ, hình ảnh tượng trưng & giàu sức gợi',
      subtitle: 'Bí quyết nâng câu trả lời từ 0,5đ lên 1,0đ trọn vẹn',
      level: 'Hiểu',
      dur: 60,
      bullets: [
        { heading: 'Chú ý động từ & tính từ đặc sắc', text: 'Từ láy gợi hình/gợi thanh (lập lòe, êm êm, xôn xao, rì rầm), động từ mạnh (tràn về, phá cũi, vắt vẻo) mang lớp nghĩa biểu cảm tinh tế.' },
        { heading: 'Nghĩa gốc → Nghĩa chuyển / biểu tượng', text: 'Ví dụ "dòng sông" vừa là cảnh thực quê hương vừa tượng trưng cho mạch chảy truyền thống, ký ức bất diệt. "Ánh sáng" tượng trưng cho tri thức, niềm tin.' },
        { heading: 'Thủ pháp "lấy động tả tĩnh" / "lấy cảnh ngụ tình"', text: 'Một chiếc lá rơi, tiếng chim hót hay con đò nằm yên làm bật lên sự tĩnh lặng của không gian và nỗi trống vắng sâu kín trong lòng người.' },
        { heading: 'Cách diễn đạt ăn điểm', text: 'Trích ngắn từ khóa trong ngoặc kép → Giải thích sắc thái nghĩa → Khái quát bức tranh đời sống & chiều sâu tâm hồn nhân vật trữ tình.' },
      ],
      narration: 'Trong thơ trữ tình, mỗi từ ngữ đều được cô đọng tối đa. Hãy đặt từ khóa trong ngoặc kép, giải mã lớp nghĩa tả thực trước rồi mới mở rộng sang lớp nghĩa ẩn dụ hoặc biểu tượng tinh thần.',
      tip: 'Chú ý kỹ các từ láy và động từ chỉ trạng thái vì đề thi rất thích hỏi vào đó!',
    },
    {
      id: 'nv-01-van-dung',
      title: '7. Cách làm câu Vận dụng (1,0đ) — Liên hệ & So sánh',
      subtitle: 'Kết nối trực tiếp với Bài 2: Vẻ đẹp của thơ ca (SGK Ngữ văn 10)',
      level: 'Vận dụng',
      dur: 68,
      bullets: [
        { heading: 'Dạng 1 · Rút ra bài học / Thông điệp cá nhân', text: 'Viết đoạn 5–7 dòng theo 3 bước: (1) Nêu thông điệp cốt lõi; (2) Lí giải vì sao có ý nghĩa trong đời sống hôm nay; (3) Liên hệ hành động cụ thể của bản thân.' },
        { heading: 'Dạng 2 · So sánh điểm gần gũi với thơ đã học', text: 'Kho tác phẩm Bài 2 (KNTT): Chùm thơ hai-cư (tính hàm súc, khoảnh khắc thiên nhiên), Thu hứng (nỗi nhớ quê, cảnh thu), Mùa xuân chín (xuân tình quê, nhịp sống rạo rực).' },
        { heading: 'Cấu trúc so sánh chuẩn mực', text: 'Chỉ rõ điểm TƯƠNG ĐỒNG (đề tài, cảm xúc, bút pháp tả cảnh ngụ tình...) + điểm KHÁC BIỆT nhỏ (thể thơ, giọng điệu, không gian) → Kết luận giá trị.' },
        { heading: 'Dạng 3 · Bày tỏ rung động cá nhân', text: 'Chân thành, không sáo rỗng, trích lại ít nhất 1 hình ảnh hoặc câu thơ cụ thể trong đề để neo giữ cảm xúc.' },
      ],
      narration: 'Câu vận dụng chiếm một điểm quyết định phân hóa điểm chín và điểm mười. Nếu đề yêu cầu liên hệ với một bài thơ đã học trong Bài hai Vẻ đẹp của thơ ca, hãy nắm sẵn Thu hứng, Mùa xuân chín và chùm thơ hai-cư Nhật Bản để so sánh chính xác cả điểm giống lẫn điểm khác.',
      tip: 'Trình bày 5–7 dòng súc tích, có dẫn chứng cụ thể từ đề bài là công thức chắc ăn 1,0đ!',
    },
    {
      id: 'nv-01-luyen-nhan-dien',
      title: '8. Tự luyện nhanh: Nhận diện 4 khái niệm thơ cốt lõi',
      subtitle: 'Kiểm tra ngay trước khi sang Chương 2',
      level: 'Biết',
      dur: 58,
      bullets: [
        { heading: 'Thơ hai-cư Nhật Bản', text: 'Rất ngắn (3 dòng, thường 5–7–5 âm tiết), giàu tính hàm súc, luôn gắn với quý ngữ (hình ảnh thiên nhiên báo mùa) và mở ra dư ba lặng lẽ.' },
        { heading: 'Thơ thất ngôn bát cú Đường luật', text: '8 câu × 7 chữ, niêm luật chặt chẽ, vần bằng gieo ở câu 1–2–4–6–8, đối nhau ở hai cặp câu Thực (3–4) và Luận (5–6).' },
        { heading: 'Tính nhạc trong thơ hiện đại', text: 'Là kết quả tổng hòa của gieo vần, thanh điệu bằng–trắc, ngắt nhịp, điệp âm/điệp từ/điệp cấu trúc — biến lời thơ thành "bản hòa âm ngôn từ".' },
        { heading: 'Bút pháp tượng trưng', text: 'Dùng hình ảnh cảm giác đan xen (chuyển đổi cảm giác), âm thanh – màu sắc – ánh sáng để gợi lên những miền tâm linh sâu kín và giàu tính triết lí.' },
      ],
      narration: 'Chỉ cần nắm chắc tám đơn vị kiến thức của chương một, các em đã sẵn sàng chinh phục hoàn toàn sáu điểm đọc hiểu trong mọi đề kiểm tra cuối học kỳ một Ngữ văn mười.',
      tip: 'Đọc lại "Bản hòa âm ngôn từ trong Tiếng thu" để lấy từ khóa bình thơ cực hay!',
    },
  ];

  poemTheoryScenes.forEach((s) => {
    scenes.push({
      id: s.id,
      kind: 'theory',
      chapterIndex: 1,
      chapterTitle: 'Lý thuyết Đọc hiểu Thơ',
      title: s.title,
      subtitle: s.subtitle,
      level: s.level,
      durationSec: s.dur,
      matrixRef: 'ĐỌC HIỂU · THƠ TRỮ TÌNH HIỆN ĐẠI',
      bullets: s.bullets,
      formulas: s.formulas ?? [],
      callouts: [],
      diagram: s.diag ?? { kind: 'none' },
      narrationLang: 'vi',
      narration: s.narration,
      proTip: s.tip,
      thinkSec: 0,
      revealAtFrac: 0.5,
    });
  });

  // ==================== CHƯƠNG 2: KĨ THUẬT VIẾT NGHỊ LUẬN THUYẾT PHỤC ====================
  scenes.push({
    id: 'nv-02-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 2,
    chapterTitle: 'Kĩ thuật Viết Thuyết phục',
    chapterCode: '02',
    title: 'Viết bài văn Thuyết phục từ bỏ\nthói quen hay quan niệm',
    tagline: 'Chinh phục trọn vẹn 4,0 điểm: Đúng kiểu bài · Chặt chẽ lí lẽ · Giọng điệu tôn trọng',
    objectives: [
      'Phân biệt rõ đề tài "thói quen" (hành vi lặp lại) và "quan niệm" (suy nghĩ, định kiến)',
      'Dựng dàn ý 3 phần chuẩn hóa 4,0đ (Biết 1,0đ + Hiểu 1,0đ + Vận dụng 2,0đ)',
      'Áp dụng nghệ thuật thuyết phục: đồng cảm → lí lẽ → bằng chứng → hóa giải phản bác',
      'Thay thế câu văn hô hào áp đặt bằng giọng điệu gần gũi, truyền cảm hứng',
    ],
    durationSec: 26,
    narrationLang: 'vi',
    narration: 'Chương hai: Nghệ thuật viết bài văn thuyết phục người khác từ bỏ một thói quen hay một quan niệm. Đây là phần chiếm bốn điểm và có đến hai điểm dành riêng cho kỹ năng vận dụng, giọng điệu thuyết phục và tư duy sáng tạo.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const essayTheoryScenes: Array<{
    id: string;
    title: string;
    subtitle: string;
    level: 'Biết' | 'Hiểu' | 'Vận dụng';
    bullets: Array<{ heading: string; text: string }>;
    diag?: Scene['diagram'];
    narration: string;
    dur: number;
    tip: string;
  }> = [
    {
      id: 'nv-02-cau-truc',
      title: '1. Kiến trúc bài văn 3 phần chuẩn Ma trận 2026–2027',
      subtitle: 'Tích hợp 1,0đ Biết + 1,0đ Hiểu + 2,0đ Vận dụng trong khoảng 600–750 chữ',
      level: 'Biết',
      dur: 74,
      bullets: [
        { heading: 'Mở bài (4–6 dòng · Xác lập vị thế)', text: 'Dẫn dắt từ đời sống tuổi trẻ → Nêu rõ thói quen/quan niệm cần từ bỏ → Xác định đối tượng thuyết phục & mục đích chân thành.' },
        { heading: 'Thân bài (4 đoạn rõ ràng · Mỗi đoạn 1 luận điểm)', text: 'Đoạn 1: Biểu hiện & nguyên nhân (kèm sự cảm thông) → Đoạn 2: Tác hại/hệ lụy (lí lẽ + dẫn chứng) → Đoạn 3: Lợi ích khi từ bỏ & hóa giải tâm lí e ngại → Đoạn 4: Giải pháp khả thi theo bước nhỏ.' },
        { heading: 'Kết bài (3–5 dòng · Lời mời hành động)', text: 'Khẳng định lại thông điệp tích cực, khích lệ người nghe bắt đầu từ thay đổi nhỏ hôm nay, tránh ra lệnh.' },
        { heading: 'Tỉ lệ vàng số từ', text: 'Mở bài ~80 chữ, Thân bài ~480–550 chữ, Kết bài ~70 chữ → Tổng ~650 chữ vừa sức 50 phút thi!' },
      ],
      diag: {
        kind: 'essay-tree',
        title: 'Sơ đồ cấu trúc & thang điểm 4,0đ',
        root: 'THUYẾT PHỤC TỪ BỎ THÓI QUEN / QUAN NIỆM',
        branches: [
          { heading: 'MỞ BÀI', score: 'Biết · 1,0đ', points: ['Gọi tên đúng vấn đề tuổi trẻ', 'Rõ đối tượng hướng tới', 'Nêu mục đích thuyết phục'] },
          { heading: 'THÂN BÀI', score: 'Hiểu · 1,0đ', points: ['Biểu hiện & lí do cần bỏ', 'Lí lẽ sắc + bằng chứng thật', 'Giải pháp từng bước nhỏ'] },
          { heading: 'GIỌNG ĐIỆU', score: 'VD · 2,0đ', points: ['Đồng cảm, không áp đặt', 'Hóa giải phản bác', 'Sáng tạo, truyền cảm hứng'] },
        ],
      },
      narration: 'Nhìn vào sơ đồ cây bốn điểm: Mở bài phải gọi đúng tên thói quen hoặc quan niệm và đối tượng thuyết phục. Thân bài triển khai mạch lạc bốn đoạn: biểu hiện kèm nguyên nhân, tác hại với dẫn chứng thật, lợi ích và hóa giải e ngại, cuối cùng là lộ trình từ bỏ khả thi.',
      tip: 'Mỗi luận điểm phải tách riêng một đoạn văn có câu chủ đề ở đầu đoạn!',
    },
    {
      id: 'nv-02-li-le-bang-chung',
      title: '2. Kết hợp Lí lẽ sắc bén & Bằng chứng xác thực',
      subtitle: 'Sự khác biệt giữa bài văn 2,5đ và bài văn 3,75–4,0đ',
      level: 'Hiểu',
      dur: 70,
      bullets: [
        { heading: 'Lí lẽ theo quan hệ Nhân – Quả', text: 'Thói quen xấu tạo ra chi phí cơ hội gì? Ảnh hưởng ra sao đến sức khỏe, kết quả học tập, mối quan hệ gia đình và tương lai nghề nghiệp?' },
        { heading: 'Bằng chứng phải GẦN GŨI với tuổi trẻ', text: 'Ưu tiên dẫn chứng kiểm chứng được: tình huống học đường, thói quen sinh hoạt của thế hệ Gen Z, nghiên cứu tâm lí/khoa học thần kinh cơ bản, nhân vật vượt khó thực tế.' },
        { heading: 'Tránh dẫn chứng sáo rỗng & bịa số liệu', text: 'Không bịa "theo khảo sát 92,7% học sinh..." nếu không nhớ chính xác! Dùng cách nói trung thực: "nhiều nghiên cứu tâm lí chỉ ra...", "thực tế ngay trong lớp học..."' },
        { heading: 'Kĩ thuật neo dẫn chứng 2 câu', text: 'Câu 1 kể ngắn gọn tình huống/tấm gương → Câu 2 bình luận ngay: "Điều đó cho thấy..." để dẫn chứng thực sự phục vụ luận điểm.' },
      ],
      narration: 'Giám khảo chấm rất tinh với số liệu bịa đặt. Thay vì tự nghĩ ra một con số phần trăm không có căn cứ, hãy đưa những tình huống thật, gần gũi với học sinh lớp 10 và luôn kèm một câu bình luận kết nối trực tiếp về luận điểm.',
      tip: 'Dẫn chứng ngắn gọn 2–3 dòng + bình luận sắc = ăn điểm tối đa phần Hiểu!',
    },
    {
      id: 'nv-02-dong-cam-phan-bien',
      title: '3. Bí quyết lấy trọn 2,0đ Vận dụng: Đồng cảm & Hóa giải phản bác',
      subtitle: 'Nghệ thuật thuyết phục đỉnh cao giống TED-Ed & văn nghị luận hiện đại',
      level: 'Vận dụng',
      dur: 74,
      bullets: [
        { heading: 'Bước 1 · Cảm thông trước khi góp ý', text: 'Thừa nhận lí do hợp lí khiến người trẻ mắc phải: "Có lẽ chính tôi cũng từng viện lí do mai làm cho gọn, vì cảm giác mệt mỏi sau giờ học..."' },
        { heading: 'Bước 2 · Dự đoán & Hóa giải phản bác', text: 'Đặt câu hỏi giả định: "Bạn có thể nghĩ rằng bỏ điện thoại sẽ bỏ lỡ tin tức của lớp. Nhưng sự thật là chỉ 15 phút kiểm tra cố định đã đủ..."' },
        { heading: 'Bước 3 · Dùng câu hỏi tu từ & ẩn dụ nhẹ nhàng', text: 'Ví dụ: "Trì hoãn giống như chiếc thẻ tín dụng của thời gian — bạn vui lúc quẹt thẻ hôm nay, nhưng lãi suất âu lo sẽ đổ ập xuống trước đêm thi."' },
        { heading: 'Bước 4 · Đề xuất giải pháp siêu nhỏ (Atomic step)', text: 'Thay vì "từ mai hãy bỏ hẳn", hãy rủ bạn thử quy tắc 5 phút, khung giờ không màn hình 21h–22h, hay checklist 3 việc ưu tiên mỗi tối.' },
      ],
      narration: 'Tại sao nhiều bài văn nghị luận mất điểm vận dụng? Vì người viết chỉ biết lên giọng dạy đời: phải bỏ ngay, thật đáng chê trách! Bài văn thuyết phục xuất sắc luôn bắt đầu bằng sự lắng nghe, hiểu nguyên nhân tâm lí, đoán trước phản bác rồi mới gợi mở bước thay đổi nhỏ đầy khích lệ.',
      tip: 'Chỉ cần 1 đoạn hóa giải phản bác tinh tế đã làm bài văn nổi bật hẳn trước giám khảo!',
    },
    {
      id: 'nv-02-chu-de-hot',
      title: '4. Kho 8 đề tài "tủ" phổ biến trên VietJack & Loigiaihay',
      subtitle: 'Ôn 2 khung tư duy là làm chủ cả nhóm thói quen lẫn nhóm quan niệm',
      level: 'Biết',
      dur: 68,
      bullets: [
        { heading: 'Nhóm Thói quen thường ra thi', text: '(1) Trì hoãn công việc ("nước đến chân mới nhảy"); (2) Lạm dụng điện thoại/mạng xã hội; (3) Đi học muộn, ăn ngủ không điều độ; (4) Xả rác/gây ồn nơi công cộng.' },
        { heading: 'Nhóm Quan niệm thường ra thi', text: '(5) Điểm số là thước đo duy nhất của giá trị; (6) Chỉ không gian mạng mới mang lại tri thức; (7) Xem văn chương là phù phiếm; (8) Đề cao quá mức cái tôi cá nhân.' },
        { heading: 'Cảnh báo lệch dạng bài', text: 'Đề yêu cầu THUYẾT PHỤC NGƯỜI KHÁC từ bỏ → phải luôn có đối tượng nhận lời thuyết phục (bạn thân, các bạn trẻ, một người anh...) xuyên suốt bài.' },
        { heading: 'Mở rộng so sánh lợi ích hai chiều', text: 'Đừng chỉ nói mặt xấu; hãy vẽ ra viễn cảnh tươi đẹp khi từ bỏ được (nhiều thời gian ngủ sâu hơn, tâm trí nhẹ nhõm, tự tin bước vào phòng thi).' },
      ],
      narration: 'Tổng hợp từ VietJack và Loigiaihay, tám đề tài này phủ kín gần như toàn bộ xu hướng ra đề thuyết phục lớp 10: bốn thói quen hành vi như trì hoãn, nghiện màn hình, đi trễ, xả rác và bốn quan niệm lệch lạc về điểm số, mạng ảo, văn chương và cái tôi cá nhân.',
      tip: 'Luôn kiểm tra đại từ xưng hô ("bạn", "chúng ta", "các bạn trẻ") để giữ đúng giọng đối thoại!',
    },
    {
      id: 'nv-02-so-sanh-giong-dieu',
      title: '5. Thực hành chuyển giọng: Áp đặt vs Thuyết phục',
      subtitle: 'Xem sự thay đổi chỉ trong 1 câu văn mở đoạn',
      level: 'Vận dụng',
      dur: 64,
      bullets: [
        { heading: 'Câu áp đặt (mất thiện cảm)', text: '"Hiện nay học sinh lười biếng, nghiện điện thoại hết sức đáng buồn. Mọi người phải vứt bỏ điện thoại ngay lập tức nếu không muốn trượt đại học!"' },
        { heading: 'Câu thuyết phục (đạt điểm Vận dụng cao)', text: '"Tôi hiểu cảm giác nhẹ nhõm khi lướt video ngắn sau giờ học căng thẳng. Nhưng bạn có từng giật mình nhận ra cả buổi tối vừa trôi qua mà bài tập vẫn trắng tinh?"' },
        { heading: 'Sức mạnh của chi tiết đời thường', text: 'Tả âm thanh thông báo rung lên liên hồi, ánh sáng xanh trên gương mặt lúc nửa đêm, trang vở mở sẵn nhưng chưa viết được dòng nào.' },
        { heading: 'Vận dụng yếu tố biểu cảm & tự sự', text: 'Lồng một mẩu kỉ niệm 3 dòng về lần chính mình thay đổi thất bại rồi thử lại thành công — khiến người nghe thấy bạn là người đồng hành chân thành.' },
      ],
      narration: 'So sánh hai cách mở đoạn vừa rồi, câu thứ nhất ra lệnh và quy chụp khiến người đọc phòng thủ ngay lập tức. Câu thứ hai dùng câu hỏi gợi mở và sự đồng cảm khiến người nghe gật đầu nhận ra chính mình trong đó. Đó là linh hồn của điểm vận dụng hai điểm.',
      tip: 'Kết hợp nhẹ yếu tố tự sự + biểu cảm trong 3–4 câu giúp bài văn chạm cảm xúc hơn!',
    },
    {
      id: 'nv-02-lien-ket-chinh-ta',
      title: '6. Từ nối, Liên kết & Chuẩn mực Tiếng Việt',
      subtitle: 'Giữ chặt từng 0,25đ hình thức và diễn đạt mạch lạc',
      level: 'Hiểu',
      dur: 58,
      bullets: [
        { heading: 'Phép nối logic giữa các đoạn', text: 'Trước hết / Có thể thấy / Không dừng lại ở đó / Tuy nhiên, điều đáng suy ngẫm hơn là / Để hành trình ấy khả thi / Sau tất cả...' },
        { heading: 'Tránh lặp từ & câu què câu cụt', text: 'Thay vì lặp mãi "thói quen xấu", hãy xoay vòng: "nếp sinh hoạt ấy", "sức ì vô hình", "chiếc bẫy tiện lợi", "lựa chọn tưởng chừng vô hại".' },
        { heading: 'Kĩ thuật chốt câu văn cuối đoạn', text: 'Mỗi đoạn thân bài nên kết bằng một câu ngắn, giàu nhịp điệu, đóng đinh thông điệp để giám khảo đọc đến đâu cho điểm đến đó.' },
        { heading: 'Rà soát dấu câu & chính tả', text: 'Chú ý dấu hỏi/ngã (dẫn chứng, sữa/sửa, nghĩa/nghiã), viết hoa tên riêng, không viết tắt (ko, đt, mxh) trong bài văn nghị luận.' },
      ],
      narration: 'Một bài văn hay còn phải sạch sẽ về mặt ngôn ngữ. Tuyệt đối không viết tắt, hạn chế lặp từ và dùng các từ nối mạch lạc để dẫn dắt giám khảo trôi chảy qua từng luận điểm.',
      tip: 'Chừa 5 phút cuối chỉ để gạch chân sửa lỗi chính tả và dấu câu!',
    },
    {
      id: 'nv-02-rubric-check',
      title: '7. Bảng tự chấm nhanh trước khi nộp bài Viết',
      subtitle: '7 tiêu chí giúp tối đa hóa thang 4,0 điểm',
      level: 'Vận dụng',
      dur: 60,
      bullets: [
        { heading: 'Tiêu chí 1–2 (Cấu trúc & Đúng vấn đề)', text: 'Đủ 3 phần rõ ràng; gọi đúng thói quen/quan niệm và đối tượng thuyết phục ngay ở Mở bài.' },
        { heading: 'Tiêu chí 3–4 (Luận điểm & Bằng chứng)', text: 'Đủ 3 ý cốt lõi: lí do cần bỏ → lợi ích khi bỏ → giải pháp cụ thể. Có ít nhất 2 bằng chứng xác thực, gần gũi tuổi trẻ.' },
        { heading: 'Tiêu chí 5 (Hóa giải phản bác)', text: 'Nêu được 1 lí do khiến người nghe ngại thay đổi và trả lời hợp lí, tôn trọng.' },
        { heading: 'Tiêu chí 6–7 (Giọng điệu & Sáng tạo)', text: 'Ấm áp, thuyết phục, có 1–2 hình ảnh ẩn dụ giàu sức gợi và câu kết truyền cảm hứng.' },
      ],
      narration: 'Nếu bài viết của các em đánh dấu đủ bảy tiêu chí này, các em đã đi rất xa khỏi mặt bằng chung và hoàn toàn đủ sức chinh phục ngưỡng ba phẩy năm đến bốn phẩy không điểm.',
      tip: 'Tự kẻ nháp 7 gạch đầu dòng trước khi đặt bút viết chính thức (mất đúng 4 phút!).',
    },
  ];

  essayTheoryScenes.forEach((s) => {
    scenes.push({
      id: s.id,
      kind: 'theory',
      chapterIndex: 2,
      chapterTitle: 'Kĩ thuật Viết Thuyết phục',
      title: s.title,
      subtitle: s.subtitle,
      level: s.level,
      durationSec: s.dur,
      matrixRef: 'VIẾT · THUYẾT PHỤC TỪ BỎ THÓI QUEN / QUAN NIỆM',
      bullets: s.bullets,
      formulas: [],
      callouts: [],
      diagram: s.diag ?? { kind: 'none' },
      narrationLang: 'vi',
      narration: s.narration,
      proTip: s.tip,
      thinkSec: 0,
      revealAtFrac: 0.5,
    });
  });

  // Helper to build a complete 10-question poetry reading comprehension + 1 essay exam set
  const addExamSet = (cfg: {
    chIdx: number;
    chCode: string;
    chTitle: string;
    examLabel: string;
    poemTitle: string;
    author: string;
    lines: string[];
    poemMap: Scene['diagram'];
    poemNarration: string;
    sourceNote: string;
    readingQuestions: Array<{
      num: number;
      level: 'Biết' | 'Hiểu' | 'Vận dụng';
      pts: string;
      prompt: string;
      answer: string;
      steps: string[];
      thinkSec: number;
      dur: number;
    }>;
    essayPrompt: string;
    essaySample: string[];
    essayTree: Scene['diagram'];
    essayNarration: string;
  }) => {
    scenes.push({
      id: `nv-0${cfg.chIdx}-bumper`,
      kind: 'chapter-bumper',
      chapterIndex: cfg.chIdx,
      chapterTitle: cfg.chTitle,
      chapterCode: cfg.chCode,
      title: `${cfg.examLabel}\n${cfg.poemTitle}`,
      tagline: `Đủ 10 câu Đọc hiểu (6,0đ) + 1 bài Nghị luận thuyết phục (4,0đ) theo đúng Ma trận 2026–2027`,
      objectives: [
        'Tự suy nghĩ trong thời gian đếm ngược trước khi đáp án hiện ra',
        'Đối chiếu ý chấm chuẩn từng câu (Biết 3,0đ · Hiểu 2,0đ · VD 1,0đ)',
        'Phân tích chi tiết dàn ý và bài văn mẫu 4,0 điểm',
      ],
      durationSec: 22,
      narrationLang: 'vi',
      narration: `${cfg.examLabel}: Ngữ liệu thơ trữ tình ${cfg.poemTitle} của ${cfg.author}, kèm mười câu đọc hiểu và một đề văn nghị luận thuyết phục bốn điểm.`,
      diagram: { kind: 'none' },
      thinkSec: 0,
      revealAtFrac: 0.5,
    });

    scenes.push({
      id: `nv-0${cfg.chIdx}-poem`,
      kind: 'poem',
      chapterIndex: cfg.chIdx,
      chapterTitle: cfg.chTitle,
      title: `Ngữ liệu Đọc hiểu · ${cfg.poemTitle}`,
      subtitle: 'Đọc chậm và đánh dấu ngay: thể thơ, vần, nhịp, hình ảnh & chủ thể trữ tình',
      level: 'Chiến lược',
      points: '6,0 điểm',
      durationSec: 65,
      sourceNote: cfg.sourceNote,
      poemTitle: cfg.poemTitle,
      author: cfg.author,
      lines: cfg.lines,
      highlights: [],
      diagram: cfg.poemMap,
      narrationLang: 'vi',
      narration: cfg.poemNarration,
      thinkSec: 0,
      revealAtFrac: 0.5,
    });

    cfg.readingQuestions.forEach((q) => {
      scenes.push({
        id: `nv-0${cfg.chIdx}-q${q.num}`,
        kind: 'short-answer',
        chapterIndex: cfg.chIdx,
        chapterTitle: cfg.chTitle,
        title: `${cfg.examLabel} · Câu ${q.num} (Đọc hiểu)`,
        level: q.level,
        points: q.pts,
        matrixRef: `${cfg.examLabel.toUpperCase()} · ĐỌC HIỂU CÂU ${q.num}/10`,
        sourceNote: cfg.sourceNote,
        prompt: q.prompt,
        answer: q.answer,
        steps: q.steps,
        durationSec: q.dur,
        thinkSec: q.thinkSec,
        revealAtFrac: 0.36,
        diagram: { kind: 'none' },
        narrationLang: 'vi',
        narration: `Câu ${q.num}, mức độ ${q.level}, ${q.pts}. ${q.prompt} Các em hãy suy nghĩ trong ${q.thinkSec} giây trước khi đối chiếu đáp án chuẩn: ${q.answer}. ${q.steps[0] ?? ''}`,
      });
    });

    scenes.push({
      id: `nv-0${cfg.chIdx}-essay`,
      kind: 'essay',
      chapterIndex: cfg.chIdx,
      chapterTitle: cfg.chTitle,
      title: `${cfg.examLabel} · Phần II: Viết (4,0 điểm)`,
      level: 'Vận dụng',
      points: '4,0 điểm',
      matrixRef: `${cfg.examLabel.toUpperCase()} · VIẾT 1* (1+1+2 = 4,0Đ)`,
      sourceNote: cfg.sourceNote,
      prompt: cfg.essayPrompt,
      rubric: [
        { part: 'Biết (1,0đ)', score: '1,0đ', detail: 'Đúng vấn đề tuổi trẻ, rõ đối tượng, đảm bảo 3 phần.' },
        { part: 'Hiểu (1,0đ)', score: '1,0đ', detail: 'Luận điểm logic (biểu hiện – tác hại – giải pháp) + bằng chứng thật.' },
        { part: 'Vận dụng (2,0đ)', score: '2,0đ', detail: 'Giọng đồng cảm, hóa giải phản bác, diễn đạt sáng tạo truyền cảm hứng.' },
      ],
      sampleLines: cfg.essaySample,
      diagram: cfg.essayTree,
      durationSec: 150,
      thinkSec: 0,
      revealAtFrac: 0.25,
      narrationLang: 'vi',
      narration: cfg.essayNarration,
    });
  };

  // ==================== CHƯƠNG 3: ĐỀ THI THỬ SỐ 1 — CHIỀU XUÂN (Nguyễn Bính, PD) ====================
  addExamSet({
    chIdx: 3,
    chCode: '03',
    chTitle: 'Đề 1 · Chiều xuân',
    examLabel: 'Đề thi thử số 1',
    poemTitle: 'Chiều xuân (trích)',
    author: 'Nguyễn Bính (1918–1966 · phạm vi công cộng)',
    sourceNote: 'Tham khảo cấu trúc VietJack / Loigiaihay · Nguyễn Bính (PD)',
    lines: [
      'Mưa đổ bụi êm êm trên bến vắng,',
      'Đò biếng lười nằm mặc nước sông trôi;',
      'Quán tranh đứng im lìm trong vắng lặng',
      'Bên chòm xoan hoa tím rụng tơi bời.',
      '',
      'Ngoài đường đê cỏ non tràn biếc cỏ,',
      'Đàn sáo đen sà xuống mổ vu vơ;',
      'Mấy cánh bướm rập rờn trôi trước gió,',
      'Những trâu bò thong thả cúi ăn mưa.',
      '',
      'Trong đồng lúa xanh rờn và ướt lặng,',
      'Lũ cò con chốc chốc vụt bay ra;',
      'Làm giật mình một cô nàng yếm thắm',
      'Cúi cuốc cào cỏ ruộng sắp ra hoa.',
    ],
    poemMap: {
      kind: 'poem-map',
      title: 'Phân tích nhanh · Chiều xuân',
      form: 'Thơ 8 chữ (3 khổ × 4 dòng)',
      rhyme: 'Vần chéo chân (vắng–lặng, trôi–bời, cỏ–gió)',
      rhythm: '3/2/3 hoặc 3/5 êm ái, thong thả',
      devices: [
        { name: 'Nhân hóa', effect: '"Đò biếng lười", "quán tranh đứng im lìm" gợi hồn người cho cảnh vật quê.' },
        { name: 'Từ láy gợi hình', effect: '"êm êm", "tơi bời", "rập rờn", "thong thả" dệt nhịp sống bình yên.' },
        { name: 'Lấy động tả tĩnh', effect: 'Cánh cò "vụt bay ra" làm không gian càng thêm êm ả, trong trẻo.' },
      ],
    },
    poemNarration: 'Đề thi thử số một sử dụng ba khổ thơ tiêu biểu trích từ Chiều xuân của Nguyễn Bính, tác phẩm đã thuộc phạm vi công cộng. Hãy lắng nghe nhịp thơ tám chữ chậm rãi, bức tranh mưa bụi bến vắng và vẻ đẹp rất đỗi chân quê.',
    readingQuestions: [
      { num: 1, level: 'Biết', pts: '0,5đ', dur: 68, thinkSec: 8, prompt: 'Xác định thể thơ của đoạn trích "Chiều xuân" và nêu dấu hiệu nhận biết.', answer: 'Thơ tám chữ', steps: ['Mỗi dòng thơ đều có đúng 8 tiếng (mưa-đổ-bụi-êm-êm-trên-bến-vắng).', 'Đoạn trích gồm 3 khổ, mỗi khổ 4 dòng, vần nhịp linh hoạt của thơ hiện đại.', 'Tránh nhầm với "thất ngôn" (7 chữ) hoặc gọi chung là "Thơ mới".'] },
      { num: 2, level: 'Biết', pts: '0,5đ', dur: 68, thinkSec: 8, prompt: 'Chỉ ra cách gieo vần trong khổ thơ thứ nhất.', answer: 'Vần chân, gieo chéo', steps: ['Cặp vần 1: "vắng" (cuối dòng 1) – "lặng" (cuối dòng 3).', 'Cặp vần 2: "trôi" (cuối dòng 2) – "bời" (cuối dòng 4).', 'Hiệu quả: tạo âm điệu ngân vang, êm ái như hạt mưa bụi rải nhẹ.'] },
      { num: 3, level: 'Biết', pts: '0,5đ', dur: 68, thinkSec: 8, prompt: 'Liệt kê ít nhất 4 từ láy miêu tả cảnh vật và nhịp điệu trong hai khổ đầu.', answer: 'êm êm, im lìm, tơi bời, vu vơ, rập rờn', steps: ['Khổ 1: "êm êm" (mưa đổ), "im lìm" (quán tranh), "tơi bời" (hoa xoan rụng).', 'Khổ 2: "vu vơ" (đàn sáo mổ), "rập rờn" (cánh bướm trôi).', 'Đều là từ láy giàu giá trị tạo hình và gợi không khí thư thái.'] },
      { num: 4, level: 'Biết', pts: '0,5đ', dur: 68, thinkSec: 8, prompt: 'Xác định nhân vật (chủ thể) trữ tình và đối tượng trữ tình của đoạn trích.', answer: 'Chủ thể ẩn danh · Cảnh chiều xuân', steps: ['Chủ thể trữ tình: ẩn mình (không xưng "tôi/ta"), quan sát bằng cái nhìn yêu quê sâu sắc.', 'Đối tượng trữ tình: bức tranh chiều xuân miền Bắc (bến vắng, đê cỏ, đồng lúa, cô thôn nữ).', 'Lưu ý: ghi rõ "ẩn danh" chứ không chỉ ghi tên nhà thơ Nguyễn Bính.'] },
      { num: 5, level: 'Biết', pts: '0,5đ', dur: 68, thinkSec: 8, prompt: 'Chỉ ra 2 hình ảnh con người/sinh vật mang nét duyên quê ở khổ thơ thứ ba.', answer: 'Lũ cò con & cô nàng yếm thắm', steps: ['"Lũ cò con chốc chốc vụt bay ra" — chi tiết động làm tươi mới đồng lúa.', '"Cô nàng yếm thắm cúi cuốc cào cỏ ruộng" — vẻ đẹp lao động giản dị, duyên dáng.', 'Sự xuất hiện của con người sưởi ấm bức tranh thiên nhiên vắng lặng.'] },
      { num: 6, level: 'Biết', pts: '0,5đ', dur: 68, thinkSec: 8, prompt: 'Xác định giọng điệu chủ đạo của đoạn trích thơ trên.', answer: 'Nhẹ nhàng, êm ái, tha thiết', steps: ['Biểu hiện qua thanh điệu, nhịp thơ 3/2/3 thong thả và trường từ vựng tĩnh lặng.', 'Chứa chan tình yêu thương, gắn bó với cảnh sắc bình dị của làng quê Việt.', 'Không bi lụy mà lắng sâu chất thơ thanh bình.'] },
      { num: 7, level: 'Hiểu', pts: '0,5đ', dur: 82, thinkSec: 10, prompt: 'Nêu cách ngắt nhịp câu thơ "Đò biếng lười nằm mặc nước sông trôi" và giải thích giá trị biểu đạt.', answer: 'Nhịp 3/2/3 (hoặc 3/5)', steps: ['Nhịp 3/2/3: "Đò biếng lười / nằm mặc / nước sông trôi".', 'Nhấn vào hai chữ "biếng lười" và "nằm mặc", kéo dài sự chậm rãi của thời gian.', 'Gợi nhịp sống thôn quê thanh bình, không vội vã xô bồ.'] },
      { num: 8, level: 'Hiểu', pts: '0,5đ', dur: 88, thinkSec: 10, prompt: 'Phân tích tác dụng của biện pháp nhân hóa trong hai câu: "Đò biếng lười nằm mặc nước sông trôi / Quán tranh đứng im lìm trong vắng lặng".', answer: 'Gợi hồn cảnh vật, chất thơ êm ả', steps: ['Gọi tên & trích: Nhân hóa qua "biếng lười", "nằm mặc", "đứng im lìm".', 'Hình thức: Câu thơ sinh động, có hồn, giàu sức gợi cảm.', 'Nội dung: Biến bến đò và quán tranh vô tri thành sinh thể lặng lẽ nghỉ ngơi giữa mưa xuân, tô đậm vẻ bình yên của làng quê.'] },
      { num: 9, level: 'Hiểu', pts: '1,0đ', dur: 96, thinkSec: 12, prompt: 'Nêu cảm hứng chủ đạo và chủ đề của đoạn trích thơ.', answer: 'Tình yêu quê hương bình dị', steps: ['Chủ đề: Vẻ đẹp thanh bình, thơ mộng mà giản dị của thiên nhiên và con người làng quê vào một chiều mưa xuân.', 'Cảm hứng chủ đạo: Niềm nâng niu, say mê và gắn bó máu thịt với vẻ đẹp "chân quê" của thi sĩ.', 'Chuyển động nhẹ từ vắng lặng → sinh động → ấm áp tình người.'] },
      { num: 10, level: 'Vận dụng', pts: '1,0đ', dur: 100, thinkSec: 14, prompt: 'Liên hệ điểm gần gũi giữa "Chiều xuân" (Nguyễn Bính) với bài "Mùa xuân chín" (Hàn Mặc Tử) trong Bài 2: Vẻ đẹp của thơ ca.', answer: 'Cùng ca ngợi mùa xuân quê Việt', steps: ['Điểm giống: Cả hai đều vẽ bức tranh xuân thôn dã rạng rỡ mà bình dị, gắn thiên nhiên với con người lao động (cô thôn nữ hát / cô nàng yếm thắm) bằng bút pháp Thơ mới giàu nhạc tính.', 'Điểm khác: "Chiều xuân" êm ả, thư thái; "Mùa xuân chín" rạo rực hơn và phảng phất nỗi bâng khuâng tiếc nuối tuổi trẻ.', 'Bài học: Biết chậm lại giữa nhịp sống số để trân quý vẻ đẹp đời thường quanh mình.'] },
    ],
    essayPrompt: 'Hãy viết bài văn nghị luận (khoảng 600–700 chữ) thuyết phục người bạn thân của em từ bỏ thói quen TRÌ HOÃN ("để mai làm").',
    essaySample: [
      'Mở bài: "Tôi hiểu cảm giác nhẹ nhõm tức thì khi gập vở lại và tự nhủ: mai làm vẫn kịp! Nhưng bạn có từng giật mình khi đêm trước bài kiểm tra, đồng hồ đã điểm 1 giờ sáng mà bài học vẫn chồng chất?"',
      'Thân bài (1) Biểu hiện & đồng cảm: Chờ cảm hứng mới bắt đầu, mở sách nhưng lại lướt video 5 phút thành 2 tiếng. Nguyên nhân thật không hẳn do lười, mà thường vì sợ làm khó hoặc quá tải.',
      'Thân bài (2) Hệ lụy & bằng chứng: Khi ôn dồn sát giờ, não bộ rơi vào căng thẳng, ghi nhớ nông và dễ bỏ sót ý cơ bản. Trong lớp học, nhiều bạn rất thông minh nhưng vẫn mất điểm oan vì thiếu thời gian soát bài.',
      'Thân bài (3) Hóa giải phản bác & giải pháp: Bạn lo rằng bắt đầu ngay sẽ áp lực? Hãy thử "quy tắc 5 phút": chỉ ngồi vào bàn làm đúng 5 phút đầu tiên, tắt thông báo và chia bài lớn thành 3 mục nhỏ.',
      'Kết bài: "Từ bỏ trì hoãn không phải là biến mình thành cỗ máy, mà là tặng cho chính mình những giấc ngủ bình yên trước mỗi mùa thi."',
    ],
    essayTree: {
      kind: 'essay-tree',
      title: 'Dàn ý ăn điểm 4,0đ · Từ bỏ trì hoãn',
      root: 'THUYẾT PHỤC BẠN TỪ BỎ "ĐỂ MAI LÀM"',
      branches: [
        { heading: 'ĐỒNG CẢM', score: 'Mở + Đ1', points: ['Hiểu nỗi sợ khó/mệt', 'Gọi đúng thói quen', 'Ẩn dụ "thẻ tín dụng"'] },
        { heading: 'PHÂN TÍCH', score: 'Đ2 + Đ3', points: ['Căng thẳng, nhớ nông', 'Mất cơ hội sáng tạo', 'Bác bỏ "nước đến chân"'] },
        { heading: 'HÀNH ĐỘNG', score: 'Đ4 + Kết', points: ['Quy tắc 5 phút', 'Chia nhỏ 3 việc', 'Ngủ ngon trước ngày thi'] },
      ],
    },
    essayNarration: 'Đề văn số một thuyết phục bạn thân từ bỏ thói quen trì hoãn — đề tài xuất hiện cực kỳ nhiều trên Loigiaihay và VietJack. Điểm nhấn ăn trọn hai điểm vận dụng chính là giải thích nguyên nhân tâm lí do sợ quá tải chứ không quy chụp là lười, sau đó đưa quy tắc năm phút dễ áp dụng ngay tối nay.',
  });

  // ==================== CHƯƠNG 4: ĐỀ THI THỬ SỐ 2 — NGỮ LIỆU TỰ DO HIỆN ĐẠI ====================
  addExamSet({
    chIdx: 4,
    chCode: '04',
    chTitle: 'Đề 2 · Thơ tự do mới',
    examLabel: 'Đề thi thử số 2',
    poemTitle: 'Những chuyến tàu qua phố (ngữ liệu luyện tập mới)',
    author: 'Biên soạn luyện tập theo cấu trúc ngoài SGK',
    sourceNote: 'Ngữ liệu tự biên mô phỏng dạng đề ngoài SGK VietJack 2026–2027',
    lines: [
      'Đêm ở ga nhỏ, ánh đèn vàng gầy guộc',
      'Những chuyến tàu vẫn đi không đợi một ai',
      'Tôi ôm chiếc ba lô đầy dự định tuổi mười lăm',
      'Nghe tiếng còi kéo dài như một lời nhắc khẽ.',
      '',
      'Có những sân ga chỉ ghé qua vài phút',
      'Có những người thương ở lại sau khung cửa kính mờ',
      'Mẹ dặn tôi giữ nhịp thở chậm giữa đường xa',
      'Và đừng quên mùi khói bếp lúc chiều buông.',
      '',
      'Đừng sợ sân ga lạ, cũng đừng vội khép lòng',
      'Mỗi đường ray song song đều học cách đi xa cùng nhau',
      'Ngày mai khi thành phố thức dậy bằng tiếng rao sớm,',
      'Tôi sẽ viết tiếp ước mơ bằng chính đôi bàn tay mình.',
    ],
    poemMap: {
      kind: 'poem-map',
      title: 'Phân tích nhanh · Thơ tự do hiện đại',
      form: 'Thơ tự do (số tiếng biến thiên 8–12)',
      rhyme: 'Gieo vần thoáng, giàu nhịp nội tâm',
      rhythm: 'Linh hoạt theo dòng suy tư của tuổi trẻ',
      devices: [
        { name: 'Nhân hóa & Ẩn dụ', effect: '"Ánh đèn vàng gầy guộc", "sân ga" ẩn dụ cho chặng đường đời.' },
        { name: 'Điệp cấu trúc', effect: '"Có những... / Có những..." nhấn mạnh trân trọng từng khoảnh khắc.' },
        { name: 'So sánh', effect: '"Tiếng còi kéo dài như một lời nhắc khẽ" đánh thức ý thức trưởng thành.' },
      ],
    },
    poemNarration: 'Đề thi thử số hai mô phỏng dạng đề thơ tự do hiện đại ngoài sách giáo khoa, viết về hành trình trưởng thành của tuổi học trò. Các em chú ý cách thơ tự do không ràng buộc số chữ nhưng lại tạo nhạc tính nhờ điệp cấu trúc và nhịp tâm tình.',
    readingQuestions: [
      { num: 1, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Xác định thể thơ và dấu hiệu nhận biết của văn bản trên.', answer: 'Thơ tự do', steps: ['Số tiếng trong mỗi dòng không bằng nhau (từ 8 đến 12 tiếng).', 'Không bị ràng buộc bởi luật bằng trắc hay kiểu gieo vần cố định.', 'Nhịp thơ thay đổi linh hoạt theo mạch cảm xúc nhân vật trữ tình.'] },
      { num: 2, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Xác định nhân vật trữ tình trong văn bản.', answer: 'Nhân vật "tôi" (người trẻ tuổi 15)', steps: ['Xuất hiện trực tiếp qua đại từ "tôi" ("Tôi ôm chiếc ba lô đầy dự định tuổi mười lăm").', 'Thể hiện suy tư của học sinh lớp 10 bước vào chặng đường trưởng thành mới.', 'Đối tượng trữ tình: hành trình tuổi trẻ và lời dặn yêu thương của mẹ.'] },
      { num: 3, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Chỉ ra 3 hình ảnh gắn với hành trình và không gian nhà ga trong bài thơ.', answer: 'ánh đèn vàng, sân ga, đường ray', steps: ['Khổ 1: ánh đèn vàng gầy guộc, chuyến tàu, tiếng còi tàu.', 'Khổ 2: sân ga, khung cửa kính mờ.', 'Khổ 3: đường ray song song.'] },
      { num: 4, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Tìm 2 lời khuyên/lời dặn trực tiếp xuất hiện trong khổ 2 và khổ 3.', answer: 'Giữ nhịp thở chậm · Đừng sợ ga lạ', steps: ['Lời mẹ dặn: "giữ nhịp thở chậm giữa đường xa", "đừng quên mùi khói bếp".', 'Lời tự nhủ: "Đừng sợ sân ga lạ, cũng đừng vội khép lòng".', 'Gợi thái độ vừa bình tĩnh, gắn cội nguồn vừa dũng cảm bước tới.'] },
      { num: 5, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Chỉ ra câu thơ chứa biện pháp điệp cấu trúc ở khổ thơ thứ hai.', answer: 'Có những sân ga... / Có những người thương...', steps: ['Lặp cấu trúc mở đầu "Có những + danh từ + ...".', 'Tạo nhịp song hành, chậm rãi để người đọc lắng lại.', 'Nhấn mạnh những gặp gỡ và chia xa tất yếu trên đường đời.'] },
      { num: 6, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Nêu biểu hiện trực tiếp của thái độ chủ động hướng về tương lai ở dòng cuối.', answer: '"Tôi sẽ viết tiếp ước mơ..."', steps: ['Cụm động từ chủ động: "viết tiếp ước mơ bằng chính đôi bàn tay mình".', 'Thể hiện tinh thần tự lập, không ỷ lại, sẵn sàng nỗ lực hành động.', 'Chốt lại giọng điệu lạc quan, ấm áp của toàn bài.'] },
      { num: 7, level: 'Hiểu', pts: '0,5đ', dur: 82, thinkSec: 10, prompt: 'Giải thích ý nghĩa ẩn dụ của hình ảnh "sân ga" và "đường ray song song".', answer: 'Cột mốc cuộc đời & sự đồng hành', steps: ['"Sân ga" ẩn dụ cho những chặng dừng, cơ hội, trường học hay bước ngoặt tuổi trẻ.', '"Đường ray song song đều học cách đi xa cùng nhau" gợi sự đồng hành, tôn trọng khác biệt nhưng cùng chung hướng đích.', 'Làm chiều sâu tư tưởng bài thơ vượt khỏi miêu tả ga tàu thông thường.'] },
      { num: 8, level: 'Hiểu', pts: '0,5đ', dur: 86, thinkSec: 10, prompt: 'Phân tích hiệu quả biểu đạt của biện pháp so sánh: "Nghe tiếng còi kéo dài như một lời nhắc khẽ".', answer: 'Biến âm thanh thành tiếng gọi nội tâm', steps: ['Gọi tên & trích: So sánh "tiếng còi kéo dài" với "một lời nhắc khẽ".', 'Hình thức: Giàu hình ảnh và nhạc điệu, gợi cảm giác ngân nga sâu lắng.', 'Nội dung: Âm thanh tàu chạy trở thành lời nhắc tuổi trẻ trân trọng thời gian, không bỏ lỡ cơ hội trưởng thành.'] },
      { num: 9, level: 'Hiểu', pts: '1,0đ', dur: 94, thinkSec: 12, prompt: 'Vì sao người mẹ lại dặn con "đừng quên mùi khói bếp lúc chiều buông"?', answer: 'Giữ cội nguồn & điểm tựa tinh thần', steps: ['"Mùi khói bếp" là biểu tượng ấm áp của gia đình, quê hương, bữa cơm sum vầy.', 'Giữa phố thị ồn ào và những chuyến đi xa, giữ kí ức gia đình giúp con không lạc hướng và luôn có nơi trở về.', 'Thể hiện tình yêu thương thầm lặng, sâu sắc của mẹ dành cho con.'] },
      { num: 10, level: 'Vận dụng', pts: '1,0đ', dur: 98, thinkSec: 14, prompt: 'Từ thông điệp của đoạn trích, em rút ra bài học gì cho bản thân khi đối mặt với những "sân ga lạ" của tuổi học sinh lớp 10?', answer: 'Dũng cảm, bình tĩnh & nhớ cội nguồn', steps: ['Chấp nhận bỡ ngỡ ban đầu khi chuyển cấp là điều tự nhiên, đừng vội khép lòng.', 'Chủ động học hỏi, giữ nhịp sống cân bằng và đặt mục tiêu bằng hành động cụ thể.', 'Luôn biết ơn và chia sẻ với gia đình — "mùi khói bếp" tiếp thêm nội lực.'] },
    ],
    essayPrompt: 'Hãy viết bài văn nghị luận (khoảng 600–700 chữ) thuyết phục các bạn học sinh từ bỏ thói quen LẠM DỤNG ĐIỆN THOẠI VÀ MẠNG XÃ HỘI vào buổi tối.',
    essaySample: [
      'Mở bài: "Chiếc điện thoại là cánh cửa mở ra thế giới, nhưng sẽ ra sao nếu cánh cửa ấy đang khép lại giấc ngủ, khả năng tập trung và cả cuộc trò chuyện tối cùng gia đình?"',
      'Thân bài (1) Thực trạng & đồng cảm: Sau một ngày học dày đặc, ai cũng muốn thư giãn bằng vài video ngắn. Điều nguy hiểm không phải là cầm điện thoại, mà là để thuật toán dẫn dắt suốt 2–3 giờ không kiểm soát.',
      'Thân bài (2) Tác hại có dẫn chứng: Mất tập trung sâu (não quen nhảy thông tin 15 giây), suy giảm giấc ngủ do ánh sáng xanh, bỏ lỡ khoảnh khắc gắn kết với cha mẹ — những người vẫn ngồi ngay bên bàn ăn.',
      'Thân bài (3) Hóa giải phản bác & giải pháp: Bạn sợ bị "tối cổ" tin tức? Chỉ cần chọn 1 khung giờ cố định (20h00–20h20) trả lời tin nhắn nhóm lớp, bật chế độ tập trung khi học, để điện thoại sạc xa giường ngủ.',
      'Kết bài: "Công nghệ sinh ra để phục vụ ước mơ của chúng ta, chứ không phải để ta trao lại toàn bộ thanh xuân cho một màn hình phát sáng."',
    ],
    essayTree: {
      kind: 'essay-tree',
      title: 'Dàn ý ăn điểm 4,0đ · Lạm dụng điện thoại',
      root: 'TỪ BỎ LẠM DỤNG ĐIỆN THOẠI BUỔI TỐI',
      branches: [
        { heading: 'THỰC CHẤT', score: 'Mở + Đ1', points: ['Không cực đoan cấm đoán', 'Chỉ trích việc mất kiểm soát', 'Hiểu nhu cầu xả stress'] },
        { heading: 'HẬU QUẢ', score: 'Đ2 + Đ3', points: ['Đứt gãy tập trung sâu', 'Rối loạn giấc ngủ', 'Khoảng cách với gia đình'] },
        { heading: 'BƯỚC NHỎ', score: 'Đ4 + Kết', points: ['Khung giờ 20p online', 'Sạc máy xa bàn học', 'Chủ động làm chủ công nghệ'] },
      ],
    },
    essayNarration: 'Đề văn số hai chọn đúng chủ đề cực kỳ quen thuộc trong SGK Ngữ văn 10 Chân trời sáng tạo và VietJack: thuyết phục bạn trẻ từ bỏ thói quen lạm dụng điện thoại di động. Lưu ý không cực đoan đòi bỏ hẳn điện thoại, mà thuyết phục chuyển sang sử dụng có ý thức và đúng khung giờ.',
  });

  // ==================== CHƯƠNG 5: ĐỀ THI THỬ SỐ 3 — ĐÂY THÔN VỸ DẠ (Hàn Mặc Tử, PD) ====================
  addExamSet({
    chIdx: 5,
    chCode: '05',
    chTitle: 'Đề 3 · Đây thôn Vỹ Dạ',
    examLabel: 'Đề thi thử số 3',
    poemTitle: 'Đây thôn Vỹ Dạ (trích trọn 3 khổ)',
    author: 'Hàn Mặc Tử (1912–1940 · phạm vi công cộng)',
    sourceNote: 'Tham khảo Loigiaihay · Hàn Mặc Tử (PD, liên hệ Bài 2)',
    lines: [
      'Sao anh không về chơi thôn Vĩ?',
      'Nhìn nắng hàng cau nắng mới lên.',
      'Vườn ai mướt quá, xanh như ngọc',
      'Lá trúc che ngang mặt chữ điền.',
      '',
      'Gió theo lối gió, mây đường mây,',
      'Dòng nước buồn thiu, hoa bắp lay...',
      'Thuyền ai đậu bến sông trăng đó,',
      'Có chở trăng về kịp tối nay?',
      '',
      'Mơ khách đường xa, khách đường xa,',
      'Áo em trắng quá nhìn không ra...',
      'Ở đây sương khói mờ nhân ảnh,',
      'Ai biết tình ai có đậm đà?',
    ],
    poemMap: {
      kind: 'poem-map',
      title: 'Phân tích nhanh · Đây thôn Vỹ Dạ',
      form: 'Thơ 7 chữ (3 khổ × 4 dòng)',
      rhyme: 'Vần chân (lên–điền, mây–lay–nay, xa–ra–đà)',
      rhythm: 'Chủ yếu 4/3, chuyển sắc thái từ rạng rỡ → chia lìa → mơ hồ',
      devices: [
        { name: 'Câu hỏi tu từ', effect: 'Mở và khép bằng 3 câu hỏi tạo vòng xoáy tâm trạng khao khát & băn khoăn.' },
        { name: 'Phép đối & Nhân hóa', effect: '"Gió theo lối gió, mây đường mây" gợi cảm giác chia lìa, trống trải.' },
        { name: 'Điệp từ & So sánh', effect: '"nắng", "khách đường xa", "xanh như ngọc" khơi vẻ đẹp tinh khôi, huyền ảo.' },
      ],
    },
    poemNarration: 'Đề thi thử số ba chinh phục mức điểm chín và mười với kiệt tác Đây thôn Vỹ Dạ của Hàn Mặc Tử — nhà thơ đã qua đời năm 1940, tác phẩm thuộc phạm vi công cộng. Hãy theo dõi sự chuyển biến từ ánh nắng ban mai trong trẻo đến bến sông trăng và nỗi bâng khuâng cuối bài.',
    readingQuestions: [
      { num: 1, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Xác định thể thơ và số câu hỏi tu từ có trong bài thơ.', answer: 'Thơ 7 chữ · 3 câu hỏi', steps: ['Thể thơ: bảy chữ (thất ngôn hiện đại), gồm 3 khổ × 4 dòng.', '3 câu hỏi: "Sao anh không về chơi thôn Vĩ?", "Có chở trăng về kịp tối nay?", "Ai biết tình ai có đậm đà?".', 'Câu hỏi mở ra nỗi mong ngóng rồi khép lại bằng sự day dứt.'] },
      { num: 2, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Liệt kê 3 hình ảnh thiên nhiên tươi sáng, tinh khôi ở khổ thơ thứ nhất.', answer: 'nắng hàng cau, vườn xanh ngọc, lá trúc', steps: ['"Nắng hàng cau nắng mới lên" — ánh nắng sớm tinh khiết trên ngọn cau cao.', '"Vườn ai mướt quá, xanh như ngọc" — sắc xanh mơn mởn giàu sức sống.', '"Lá trúc che ngang mặt chữ điền" — vẻ đẹp hài hòa giữa người và cảnh.'] },
      { num: 3, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Chỉ ra đại từ phiếm chỉ xuất hiện lặp lại qua ba khổ thơ.', answer: 'Từ "ai" (vườn ai, thuyền ai, tình ai)', steps: ['Khổ 1: "Vườn ai mướt quá...".', 'Khổ 2: "Thuyền ai đậu bến sông trăng đó".', 'Khổ 3: "Ai biết tình ai có đậm đà?". Tạo vẻ đẹp hư ảo, xa vời và da diết.'] },
      { num: 4, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Chỉ ra các từ ngữ miêu tả sắc thái tâm trạng chuyển biến sang buồn ở khổ 2.', answer: 'buồn thiu, hoa bắp lay, kịp', steps: ['"Dòng nước buồn thiu" — nhân hóa trực tiếp nỗi buồn nhẹ mà sâu.', '"Hoa bắp lay" — chuyển động khe khẽ gợi sự hiu hắt.', '"Kịp" — nỗi thấp thỏm, gấp gáp sợ bỏ lỡ hạnh phúc.'] },
      { num: 5, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Xác định bố cục ba phần theo chuyển biến không gian & thời gian.', answer: 'Ban mai → Đêm trăng → Sương khói', steps: ['Khổ 1: Cảnh vườn Vỹ Dạ lúc bình minh trong trẻo.', 'Khổ 2: Cảnh sông Hương gió mây và bến sông trăng huyền ảo.', 'Khổ 3: Không gian tâm tưởng mờ sương khói, nặng nỗi hoài nghi.'] },
      { num: 6, level: 'Biết', pts: '0,5đ', dur: 66, thinkSec: 8, prompt: 'Xác định nhân vật trữ tình và nỗi niềm bao trùm cả bài thơ.', answer: 'Tác giả/chủ thể ẩn mình khao khát', steps: ['Chủ thể trữ tình khao khát giao cảm tha thiết với cuộc đời, thiên nhiên và tình người.', 'Giọng điệu chuyển từ dịu dàng, mời gọi sang bâng khuâng, u hoài và khắc khoải.', 'Tuy ẩn danh nhưng cái tôi trữ tình hiện lên cực kì mãnh liệt.'] },
      { num: 7, level: 'Hiểu', pts: '0,5đ', dur: 84, thinkSec: 10, prompt: 'Phân tích hiệu quả phép đối nghịch và nhân hóa trong: "Gió theo lối gió, mây đường mây / Dòng nước buồn thiu, hoa bắp lay...".', answer: 'Tô đậm chia lìa & nỗi sầu lặng lẽ', steps: ['Gió – mây vốn gắn bó nay tách thành hai lối riêng → gợi cảm giác chia lìa, trớ trêu.', 'Nhân hóa "dòng nước buồn thiu" nhuốm tâm trạng con người vào thiên nhiên.', 'Đoạn thơ đi từ ngoại cảnh sang nội cảnh cô đơn sâu thẳm.'] },
      { num: 8, level: 'Hiểu', pts: '0,5đ', dur: 86, thinkSec: 10, prompt: 'Từ "kịp" trong câu "Có chở trăng về kịp tối nay?" gợi lên điều gì trong tâm tư thi sĩ?', answer: 'Khát vọng gắn bó & nỗi sợ lỡ dở', steps: ['Chữ "kịp" tạo áp lực thời gian: giữa thực tại khắc nghiệt và niềm mong ước sum vầy.', 'Bộc lộ nỗi lo âu, mặc cảm chia xa nhưng vẫn cháy bỏng niềm khao khát tình đời.', 'Một chữ duy nhất nâng chiều sâu bi kịch mà rất nhân văn.'] },
      { num: 9, level: 'Hiểu', pts: '1,0đ', dur: 94, thinkSec: 12, prompt: 'Nhận xét sắc thái ý nghĩa của hai dòng thơ cuối: "Ở đây sương khói mờ nhân ảnh / Ai biết tình ai có đậm đà?".', answer: 'Hư ảo, khắc khoải & khao khát yêu', steps: ['"Ở đây" đối lập với "thôn Vỹ" xa xăm; sương khói làm mờ nhòa bóng người.', 'Câu hỏi tu từ "Ai biết tình ai..." chứa cả nỗi hoài nghi mong manh lẫn lời khát khao sự chân thành.', 'Nét đặc sắc của bút pháp lãng mạn pha tượng trưng ở Hàn Mặc Tử.'] },
      { num: 10, level: 'Vận dụng', pts: '1,0đ', dur: 98, thinkSec: 14, prompt: 'So sánh vẻ đẹp thế giới nghệ thuật trong "Đây thôn Vỹ Dạ" và "Mùa xuân chín" (cùng tác giả Hàn Mặc Tử, Bài 2 Ngữ văn 10).', answer: 'Cùng đắm say & giàu nhạc, khác sắc thái', steps: ['Tương đồng: Đều thấm đẫm tình yêu thiên nhiên quê hương thiết tha, ánh sáng/màu sắc tinh khôi và nỗi bâng khuâng trước thời gian.', 'Khác biệt: "Mùa xuân chín" trong trẻo, rạo rực tiếng hát thôn nữ; "Đây thôn Vỹ Dạ" mang nhiều sắc thái mộng ảo, chia lìa và hoài niệm hơn.', 'Cả hai khẳng định sức sống mãnh liệt của vẻ đẹp thơ ca trước nghịch cảnh.'] },
    ],
    essayPrompt: 'Hãy viết bài văn nghị luận (khoảng 600–700 chữ) thuyết phục người nghe từ bỏ quan niệm "ĐIỂM SỐ LÀ THƯỚC ĐO DUY NHẤT CỦA GIÁ TRỊ BẢN THÂN".',
    essaySample: [
      'Mở bài: "Một con điểm 7 có thể làm bạn mất cả buổi tối vui vẻ, nhưng liệu nó có đo được sự tử tế khi bạn giảng bài cho bạn bè, hay nghị lực lúc bạn tự đứng dậy sau thất bại?"',
      'Thân bài (1) Đồng cảm nguồn gốc quan niệm: Gia đình kì vọng, áp lực thi cử và bảng xếp hạng khiến người trẻ dễ đồng nhất bản thân với cột điểm.',
      'Thân bài (2) Lí lẽ phản biện & bằng chứng: Điểm số chỉ phản ánh mức độ nắm kiến thức tại một thời điểm, không đo hết trí tuệ cảm xúc, khả năng sáng tạo, tinh thần hợp tác và sức bền đạo đức.',
      'Thân bài (3) Hóa giải lo ngại: Từ bỏ quan niệm "điểm số là duy nhất" KHÔNG có nghĩa là lười học hay buông thả! Trái lại, nó giúp ta học với tâm thế khám phá bền vững và tôn trọng sự tiến bộ của chính mình.',
      'Kết bài: "Hãy coi điểm số là tấm bản đồ chỉ đường để tiến bộ hơn mỗi ngày — đừng bao giờ biến nó thành chiếc gương phán xét toàn bộ giá trị con người bạn."',
    ],
    essayTree: {
      kind: 'essay-tree',
      title: 'Dàn ý ăn điểm 4,0đ · Quan niệm điểm số',
      root: 'TỪ BỎ QUAN NIỆM "ĐIỂM SỐ LÀ DUY NHẤT"',
      branches: [
        { heading: 'THẤU HIỂU', score: 'Mở + Đ1', points: ['Áp lực kì vọng & xếp hạng', 'Khẳng định điểm vẫn có ích', 'Mở khóa tâm thế nhẹ nhàng'] },
        { heading: 'PHẢN BIỆN', score: 'Đ2 + Đ3', points: ['Điểm chỉ đo 1 khoảnh khắc', 'Chưa đo EQ & đạo đức', 'Không đồng nghĩa lười học'] },
        { heading: 'ĐỊNH HƯỚNG', score: 'Đ4 + Kết', points: ['Đặt mục tiêu tiến bộ cá nhân', 'Nuôi dưỡng kĩ năng mềm', 'Điểm là bản đồ, không là bản án'] },
      ],
    },
    essayNarration: 'Đề thi thử số ba rèn dạng khó hơn: thuyết phục từ bỏ một quan niệm sai lệch thay vì hành vi cụ thể. Chìa khóa đạt điểm cao là tránh cực đoan phủ nhận hoàn toàn giá trị của việc học và điểm thi; hãy đặt điểm số vào đúng vai trò là công cụ phản hồi năng lực.',
  });

  // ==================== CHƯƠNG 6: PHÒNG KHÁM BẪY MẤT ĐIỂM ====================
  scenes.push({
    id: 'nv-06-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 6,
    chapterTitle: 'Phòng khám Bẫy mất điểm',
    chapterCode: '06',
    title: '6 Bẫy Tự luận khiến học sinh\nmất điểm oan trong phòng thi',
    tagline: 'Sửa ngay trước khi bước vào kỳ thi thật để giữ trọn từng 0,25 điểm!',
    objectives: [
      'Nhận diện lỗi mất điểm ngớ ngẩn ở phần Đọc hiểu và phần Viết',
      'Thay thế thói quen viết dài lan man bằng trình bày súc tích, đúng ý chấm',
    ],
    durationSec: 20,
    narrationLang: 'vi',
    narration: 'Chương sáu: Phòng khám bẫy mất điểm. Cùng soi sáu sai lầm phổ biến nhất khiến bài làm Ngữ văn mười bị trừ oan từ một đến hai điểm.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const traps = [
    {
      id: 'nv-06-t1',
      title: 'Bẫy 1 · Gọi sai tên thể thơ',
      wrongTitle: 'Viết: "Thể thơ mới / thơ hiện đại"',
      wrongText: 'Học sinh nhầm phong trào văn học (Thơ mới 1932–1945) hoặc giai đoạn (thơ hiện đại) thành tên thể thơ nên mất trắng 0,5 điểm câu 1.',
      rightTitle: 'Viết đúng: "Bảy chữ / Tám chữ / Lục bát / Tự do"',
      rightText: 'Đếm số tiếng trên từng dòng trước rồi ghi tên thể thơ cụ thể kèm dấu hiệu nhận biết (số tiếng/dòng, vần, khổ).',
      explanation: 'Mọi đáp án chấm thi chính thức đều yêu cầu gọi đúng tên thể thơ theo hình thức tổ chức dòng thơ.',
    },
    {
      id: 'nv-06-t2',
      title: 'Bẫy 2 · Phân tích BPTT thiếu lớp nghĩa',
      wrongTitle: 'Chỉ ghi: "Nhân hóa. Giúp câu thơ sinh động hơn."',
      wrongText: 'Thiếu trích dẫn ngữ liệu cụ thể và thiếu nội dung cảm xúc sâu bên trong → chỉ được 0,25đ / 0,5–1,0đ.',
      rightTitle: 'Đủ 3 lớp: Tên + Trích dẫn + Hình thức + Nội dung',
      rightText: 'Trích chính xác cụm từ, nêu tác dụng gợi hình/gợi cảm, và làm sáng tỏ thái độ, tình cảm của chủ thể trữ tình.',
      explanation: 'Biểu điểm luôn tách riêng điểm nhận diện ngữ liệu và điểm phân tích giá trị biểu đạt.',
    },
    {
      id: 'nv-06-t3',
      title: 'Bẫy 3 · Nhầm nhân vật trữ tình với tác giả',
      wrongTitle: 'Trả lời chung: "Nhân vật trữ tình là nhà thơ."',
      wrongText: 'Mặc dù bài thơ do tác giả sáng tác, trong thế giới nghệ thuật ta phải gọi đúng người phát ngôn cảm xúc trong văn bản.',
      rightTitle: 'Chỉ rõ: xưng "tôi / anh / em" hay ẩn danh',
      rightText: 'Nếu không có đại từ xưng hô thì ghi "chủ thể trữ tình ẩn danh (thể hiện cái nhìn trực tiếp của người cảm nhận cảnh)".',
      explanation: 'Đây là tiêu chí phân biệt học sinh hiểu sâu đặc trưng thể loại thơ ca với học sinh trả lời theo cảm tính.',
    },
    {
      id: 'nv-06-t4',
      title: 'Bẫy 4 · Đề viết "thuyết phục" nhưng lại biến thành "chỉ trích"',
      wrongTitle: 'Giọng gay gắt, ra lệnh: "Phải chấm dứt ngay thói xấu!"',
      wrongText: 'Quá gay gắt, không đối thoại, không cảm thông → mất gần hết 2,0 điểm phần Vận dụng.',
      rightTitle: 'Giọng tôn trọng, đồng cảm, khích lệ thay đổi',
      rightText: 'Dùng "bạn ơi / chúng ta / tôi hiểu vì sao..." và luôn kèm một bước giải pháp nhỏ khả thi ngay hôm nay.',
      explanation: 'Bản đặc tả ma trận nêu rõ yêu cầu: "thể hiện sự cảm thông, tôn trọng đối tượng, tránh hô hào áp đặt".',
    },
    {
      id: 'nv-06-t5',
      title: 'Bẫy 5 · Quên "hóa giải phản bác" trong bài văn',
      wrongTitle: 'Chỉ liệt kê 1 chiều: tác hại → tác hại → tác hại.',
      wrongText: 'Người nghe sẽ nghĩ ngay "nói thì dễ, bỏ sao được" và không thực sự bị thuyết phục.',
      rightTitle: 'Đặt 1 đoạn giả định tâm lí e ngại rồi giải đáp',
      rightText: 'Chẳng hạn: "Có thể bạn lo bỏ thói quen ấy sẽ mất niềm vui; thực tế, niềm vui bền lâu đến từ sự chủ động."',
      explanation: 'Bản đặc tả chấm thẳng tiêu chí "dự đoán và hóa giải tâm lí e ngại của người nghe".',
    },
    {
      id: 'nv-06-t6',
      title: 'Bẫy 6 · Mất cân đối thời gian làm bài 90 phút',
      wrongTitle: 'Dành 55 phút chép dài Đọc hiểu → Viết vội 30 phút.',
      wrongText: 'Phần Viết 4,0đ không kịp Kết bài hoặc chữ viết ẩu, mất cả điểm cấu trúc lẫn điểm sáng tạo.',
      rightTitle: 'Khóa cứng: 30 phút Đọc hiểu · 55 phút Viết · 5 phút rà',
      rightText: 'Mỗi câu Biết Đọc hiểu chỉ trả lời 2–3 dòng súc tích, chừa toàn bộ thời gian sáng tạo cho bài văn 650 chữ.',
      explanation: 'Chiến lược thời gian tốt thường kéo thêm +0,75 đến +1,25 điểm cho cùng một năng lực.',
    },
  ];
  traps.forEach((t) => {
    scenes.push({
      id: t.id,
      kind: 'trap-clinic',
      chapterIndex: 6,
      chapterTitle: 'Phòng khám Bẫy mất điểm',
      title: t.title,
      level: 'Chiến lược',
      durationSec: 56,
      wrongTitle: t.wrongTitle,
      wrongText: t.wrongText,
      rightTitle: t.rightTitle,
      rightText: t.rightText,
      explanation: t.explanation,
      diagram: { kind: 'none' },
      narrationLang: 'vi',
      narration: `${t.title}. Tránh lỗi: ${t.wrongTitle}. Thay vào đó: ${t.rightTitle}. ${t.explanation}`,
      thinkSec: 0,
      revealAtFrac: 0.5,
    });
  });

  // ==================== CHƯƠNG 7: FLASHCARD & KHO DẪN CHỨNG ====================
  scenes.push({
    id: 'nv-07-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 7,
    chapterTitle: 'Flashcard & Dẫn chứng',
    chapterCode: '07',
    title: 'Kho Dẫn chứng Tuổi trẻ &\nFlashcard Phản xạ nhanh',
    tagline: '6 thẻ nhớ nhanh giúp bạn tự tin ứng biến mọi đề thơ & nghị luận xã hội!',
    objectives: [
      'Ghi nhớ kho dẫn chứng xác thực dùng linh hoạt cho mọi bài thuyết phục',
      'Phản xạ gọi tên & tác dụng nghệ thuật trong dưới 5 giây',
    ],
    durationSec: 18,
    narrationLang: 'vi',
    narration: 'Chương bảy: Kho dẫn chứng và flashcard phản xạ nhanh giúp các em sẵn sàng ngay trước giờ phát đề.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const flashcards = [
    { q: 'Thơ không chia khổ, câu 6–9–12 chữ xen kẽ là thể thơ gì?', a: 'Thơ tự do', steps: ['Nhận diện: không ràng buộc số tiếng/dòng.', 'Linh hoạt biểu đạt dòng tâm trạng hiện đại.'] },
    { q: 'Công thức "dùng sự vật vô tri có hành động của người" là BPTT gì?', a: 'Nhân hóa', steps: ['Tác dụng: làm cảnh vật gần gũi, có hồn.', 'Luôn kèm 1 dòng cảm xúc tác giả gửi gắm.'] },
    { q: 'Ba tác phẩm chính trong Bài 2 "Vẻ đẹp của thơ ca" (KNTT) để liên hệ?', a: 'Haiku · Thu hứng · Mùa xuân chín', steps: ['Haiku: hàm súc & quý ngữ.', 'Thu hứng: nỗi nhớ quê trong cảnh thu.', 'Mùa xuân chín: sức sống xuân thôn nữ.'] },
    { q: 'Đề nghị luận hỏi về "trì hoãn" — dẫn chứng nào tự nhiên và thuyết phục nhất?', a: 'Tâm lí học & thói quen học đường', steps: ['Ví dụ: học sinh ôn dồn sát đêm thi dễ căng thẳng và sai lỗi nhỏ.', 'Giải pháp: quy tắc 5 phút & chia nhỏ mục tiêu.'] },
    { q: 'Một câu mở bài thuyết phục cần đủ 3 tín hiệu nào?', a: 'Vấn đề · Đối tượng · Mục đích', steps: ['Vấn đề: thói quen/quan niệm cụ thể.', 'Đối tượng: người bạn / tuổi trẻ.', 'Mục đích: đồng hành để tốt hơn.'] },
    { q: 'Cấu trúc "Không phải... mà là..." dùng để làm gì trong bài văn?', a: 'Hóa giải phản bác tinh tế', steps: ['Ví dụ: "Từ bỏ điểm số tuyệt đối không phải là buông thả, mà là học bền vững."', 'Giúp tăng chiều sâu phản biện và điểm Vận dụng.'] },
  ];
  flashcards.forEach((fc, i) => {
    scenes.push({
      id: `nv-07-fc${i + 1}`,
      kind: 'short-answer',
      chapterIndex: 7,
      chapterTitle: 'Flashcard & Dẫn chứng',
      title: `Flashcard phản xạ #${i + 1}/6`,
      level: 'Biết',
      durationSec: 54,
      thinkSec: 6,
      revealAtFrac: 0.35,
      prompt: fc.q,
      answer: fc.a,
      steps: fc.steps,
      diagram: { kind: 'none' },
      narrationLang: 'vi',
      narration: `Thẻ nhớ số ${i + 1}. ${fc.q} Đáp án: ${fc.a}. ${fc.steps.join(' ')}`,
    });
  });

  // ==================== CHƯƠNG 8: CHECKLIST & OUTRO ====================
  scenes.push({
    id: 'nv-07b-bonus-luyen-tap',
    kind: 'chapter-bumper',
    chapterIndex: 7,
    chapterTitle: 'Flashcard & Dẫn chứng',
    chapterCode: '07B',
    title: 'Mở rộng thực chiến:\n3 Đề nghị luận hay nhất VietJack & Loigiaihay',
    tagline: 'Bỏ túi thêm 3 dàn ý sẵn sàng vào phòng thi gặp đề nào cũng trúng!',
    objectives: ['Từ bỏ thói quen trì hoãn', 'Từ bỏ định kiến giới / nghề nghiệp', 'Từ bỏ thói quen vô cảm trước thiên nhiên'],
    durationSec: 26,
    narrationLang: 'vi',
    narration: 'Phần mở rộng thực chiến: ba đề văn nghị luận thuyết phục hay xuất hiện nhất trên VietJack và Lời giải hay cuối học kỳ một.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const nvBonusEssays: Array<{ id: string; title: string; prompt: string; sample: string; branch1: string[]; branch2: string[]; branch3: string[] }> = [
    {
      id: 'nv-07b-e1',
      title: 'Đề mở rộng 1 · Thuyết phục bạn từ bỏ thói quen TRÌ HOÃN',
      prompt: 'Viết bài văn nghị luận thuyết phục người bạn thân từ bỏ thói quen "nước đến chân mới nhảy".',
      sample: 'Trì hoãn không chỉ làm mất đi sự chủ động mà còn biến việc học thành chuỗi ngày hoảng loạn. Hãy bắt đầu bằng quy tắc 5 phút: chỉ cần mở sách và làm đúng câu đầu tiên, sức ì sẽ tan biến ngay lập tức.',
      branch1: ['Tâm lý sợ khó', 'Mạng xã hội cuốn'],
      branch2: ['Kết quả chắp vá', 'Mất cơ hội lớn'],
      branch3: ['Quy tắc 5 phút', 'Chia nhỏ nhiệm vụ'],
    },
    {
      id: 'nv-07b-e2',
      title: 'Đề mở rộng 2 · Từ bỏ quan niệm "Chỉ đại học mới thành công"',
      prompt: 'Thuyết phục người khác từ bỏ quan niệm cứng nhắc rằng học đại học là con đường duy nhất đi đến thành công.',
      sample: 'Tri thức luôn đáng quý, nhưng năng lực nghề nghiệp, tinh thần tự học và thái độ tử tế mới quyết định đường dài. Tôn trọng mọi lựa chọn phù hợp giúp người trẻ phát huy đúng thế mạnh của bản thân.',
      branch1: ['Áp lực so sánh', 'Tâm lý bằng cấp'],
      branch2: ['Chọn sai ngành', 'Lãng phí 4 năm'],
      branch3: ['Tự hiểu năng lực', 'Học tập suốt đời'],
    },
    {
      id: 'nv-07b-e3',
      title: 'Đề mở rộng 3 · Từ bỏ thói quen sử dụng đồ nhựa dùng một lần',
      prompt: 'Thuyết phục bạn bè trong lớp từ bỏ thói quen uống nước đóng chai và dùng túi ni-lông hằng ngày.',
      sample: 'Một chiếc cốc nhựa chỉ phục vụ ta năm phút nhưng có thể nằm trong lòng đất hàng trăm năm. Mang theo bình nước cá nhân là hành động nhỏ bé nhưng là tuyên ngôn trưởng thành của công dân xanh.',
      branch1: ['Tiện lợi tức thời', 'Ít thấy hậu quả'],
      branch2: ['Ô nhiễm vi nhựa', 'Tốn tài nguyên'],
      branch3: ['Bình nước cá nhân', 'Túi vải tái dùng'],
    },
  ];
  for (const e of nvBonusEssays) {
    scenes.push({
      id: e.id,
      kind: 'essay',
      chapterIndex: 7,
      chapterTitle: 'Flashcard & Dẫn chứng',
      title: e.title,
      level: 'Vận dụng',
      points: '4,0đ (mẫu)',
      durationSec: 175,
      thinkSec: 0,
      revealAtFrac: 0.5,
      prompt: e.prompt,
      rubric: [
        { part: 'Mở bài (0,5đ)', score: '0,5đ', detail: 'Nêu rõ thói quen/quan niệm & giữ thái độ chân thành, tôn trọng.' },
        { part: 'Thân bài (2,5đ)', score: '2,5đ', detail: 'Nguyên nhân → tác hại (kèm dẫn chứng) → phản bác lý lẽ → giải pháp cụ thể.' },
        { part: 'Kết bài (1,0đ)', score: '1,0đ', detail: 'Khẳng định lợi ích tích cực & truyền động lực thay đổi ngay hôm nay.' },
      ],
      sampleLines: [e.sample],
      diagram: {
        kind: 'essay-tree',
        title: 'Sơ đồ lập luận thuyết phục',
        root: e.title.replace(/^Đề mở rộng \d+ · /, ''),
        branches: [
          { heading: 'NGUYÊN NHÂN', score: '0,75đ', points: e.branch1 },
          { heading: 'TÁC HẠI', score: '1,0đ', points: e.branch2 },
          { heading: 'GIẢI PHÁP', score: '0,75đ', points: e.branch3 },
        ],
      },
      narrationLang: 'vi',
      narration: `${e.title}. ${e.sample}`,
    });
  }

  // Bonus close-reading 4-card recap deck
  scenes.push({
    id: 'nv-07b-recap-deck',
    kind: 'formula-grid',
    chapterIndex: 7,
    chapterTitle: 'Flashcard & Dẫn chứng',
    title: 'Bảng 4 Thẻ nhớ nhanh Đọc hiểu & Viết điểm 10',
    subtitle: 'Chốt hạ kiến thức trước khi bước vào phòng thi!',
    level: 'Biết',
    durationSec: 210,
    thinkSec: 0,
    revealAtFrac: 0.5,
    cards: [
      { tag: 'ĐỌC HIỂU', title: 'Tính hàm súc của thơ', formula: 'Ý tại ngôn ngoại', note: 'Ít chữ nhưng gợi mở nhiều tầng nghĩa sâu xa (Đường luật, Haiku, ca dao).' },
      { tag: 'NGHỆ THUẬT', title: 'Lấy động tả tĩnh', formula: 'Âm nhỏ → Tĩnh sâu', note: 'Tiếng chim kêu, giọt sương rơi hay nhịp mái chèo khua làm bật vẻ yên ắng.' },
      { tag: 'KĨ THUẬT BPTT', title: 'Cấu trúc 3 bước ăn trọn điểm', formula: 'Tên → Hình/Cảm → Ý', note: 'Gọi tên + trích dẫn → tác dụng gợi hình/gợi cảm → tư tưởng nhân văn.' },
      { tag: 'VIẾT 4,0Đ', title: 'Giọng điệu nghị luận chuẩn', formula: 'Đồng cảm & Cầu thị', note: 'Khách quan, ấm áp, thuyết phục bằng lí lẽ — tuyệt đối không áp đặt!' },
    ],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Bốn thẻ nhớ nhanh chốt hạ: tính hàm súc của thơ, thủ pháp lấy động tả tĩnh, công thức ba bước phân tích biện pháp tu từ và giọng điệu đồng cảm cầu thị trong bài văn nghị luận thuyết phục.',
  });

  scenes.push({
    id: 'nv-08-checklist',
    kind: 'checklist',
    chapterIndex: 8,
    chapterTitle: 'Checklist & Tổng kết',
    title: 'Checklist 90 phút phòng thi Ngữ văn 10',
    subtitle: 'Giữ tâm thế bình tĩnh, nét chữ rõ ràng và rà soát từng tiêu chí',
    level: 'Chiến lược',
    durationSec: 75,
    thinkSec: 0,
    revealAtFrac: 0.5,
    items: [
      { tag: 'PHÚT 0–5', text: 'Đọc lướt toàn bộ đề & gạch từ khóa', detail: 'Khoanh thể thơ, yêu cầu trích dẫn, đối tượng thuyết phục.' },
      { tag: 'PHÚT 5–35', text: 'Hoàn thành 10 câu Đọc hiểu (6,0đ)', detail: 'Đánh số rõ ràng, xuống dòng rành mạch, đủ 3 lớp phân tích BPTT.' },
      { tag: 'PHÚT 35–40', text: 'Lập dàn ý nháp bài văn (4,0đ)', detail: 'Chốt 4 đoạn thân bài: nguyên nhân → hại → phản bác → giải pháp.' },
      { tag: 'PHÚT 40–85', text: 'Viết bài văn ~650 chữ chỉn chu', detail: 'Mỗi luận điểm tách đoạn, giọng điệu ấm áp tôn trọng, kết truyền cảm hứng.' },
      { tag: 'PHÚT 85–90', text: 'Soát chính tả, dấu câu & số câu', detail: 'Không viết tắt, đủ số thứ tự 10 câu Đọc hiểu và 3 phần bài Viết.' },
    ],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Trước khi bước vào phòng thi, hãy ghi nhớ bảng checklist 90 phút này: 5 phút đọc đề, 30 phút đọc hiểu, 5 phút dàn ý, 45 phút viết bài văn và 5 phút cuối rà soát chính tả cùng số câu.',
  });

  scenes.push({
    id: 'nv-08-outro',
    kind: 'outro',
    chapterIndex: 8,
    chapterTitle: 'Checklist & Tổng kết',
    title: 'Tổng kết',
    headline: 'Chúc các em tự tin tỏa sáng trong kỳ thi Ngữ văn 10!',
    summaryStats: [
      { value: '94+ phút', label: 'Nội dung bám sát ma trận' },
      { value: '30 câu', label: 'Đọc hiểu giải chi tiết' },
      { value: '3 bài văn', label: 'Dàn ý & mẫu 4,0 điểm' },
      { value: '6 bẫy', label: 'Đã được phòng tránh' },
    ],
    nextSteps: [
      'Tự bấm giờ 90 phút giải lại Đề số 2 trên giấy thi thật.',
      'Viết lại Mở bài & 1 đoạn hóa giải phản bác theo giọng văn riêng của em.',
      'Chuyển sang video Toán 10, Vật lí 10 và Tiếng Anh 10 trong cùng bản phát hành!',
    ],
    sources: [
      'MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx',
      'vietjack.com · Bài 2 Vẻ đẹp của thơ ca & Đề thi HK1',
      'loigiaihay.com · Đề thi & bài luận thuyết phục lớp 10',
      'github.com/nexu-io/open-design (HyperFrames style)',
    ],
    durationSec: 60,
    narrationLang: 'vi',
    narration: 'Chúc mừng các em đã hoàn thành toàn bộ khóa học Ngữ văn 10 cuối học kỳ một năm học 2026–2027. Hãy luyện viết lại ít nhất một bài văn hoàn chỉnh dưới áp lực 50 phút để thực sự làm chủ phòng thi. Hẹn gặp lại trong ba video môn Toán, Vật lí và Tiếng Anh!',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  return scenes;
}

export const NGU_VAN_10_COURSE: SubjectCourse = {
  id: 'ngu-van-10',
  shortName: 'Ngữ văn 10',
  subjectLabel: 'Ngữ văn 10 · HK1',
  title: 'Ngữ văn 10 — Ôn thi Cuối HKI 2026–2027',
  subtitle: 'Đọc hiểu thơ trữ tình hiện đại (6,0đ) & Viết thuyết phục (4,0đ)',
  matrixFile: 'MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx',
  examDurationMin: 90,
  schoolYear: '2026-2027',
  outputFileName: 'ngu-van-10-ck1-2026-2027-masterclass.mp4',
  musicProfile: {
    bpm: 72,
    rootMidi: 65, // F4 warm literary register
    scale: 'major',
    style: 'editorial-piano',
  },
  scenes: buildNguVanScenes(),
};

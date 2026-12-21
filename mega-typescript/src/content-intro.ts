import { Item } from './model';

export const INTRO_ITEMS: Item[] = [
  {
    id: 'I1', subject: 'Intro', part: 'Bản đồ ôn tập', level: 'Biết',
    title: 'Video này ôn những gì? Bốn ma trận cuối HKI lớp 10',
    prompt: [
      'Ngữ văn 10: tự luận 100%, đọc hiểu thơ trữ tình hiện đại 6 điểm, viết thuyết phục 4 điểm.',
      'Toán 10 (Kết nối tri thức): trắc nghiệm nhiều lựa chọn, đúng - sai, trả lời ngắn; 90 phút.',
      'Vật lí 10: 70% trắc nghiệm + 30% tự luận; động học và động lực học; 50 phút.',
      'Tiếng Anh 10: nghe, từ vựng - ngữ pháp, đọc hiểu, viết và nói theo 5 chủ đề đã học.',
    ],
    steps: [
      'Bốn ma trận này mô tả dạng câu hỏi và mức độ, không phải đề thi thật của trường bạn.',
      'Video biến từng ô trong ma trận thành bài luyện có đáp án để bạn tự kiểm tra.',
      'Xem theo thứ tự môn, hoặc nhảy thẳng tới môn còn yếu nhất bằng dấu thời gian chương.',
    ],
    answer: '4 môn - Văn, Toán, Lí, Anh - bám sát 4 ma trận cuối HKI',
    duration: 60,
    tip: 'Học môn nào trước thì ghi rõ mục tiêu điểm số cho môn đó.',
  },
  {
    id: 'I2', subject: 'Intro', part: 'Cách học với video', level: 'Biết',
    title: 'Cách xem để đạt hiệu quả: dừng video trước khi xem lời giải',
    prompt: [
      'Mỗi câu hỏi có khoảng dừng làm bài. Hãy làm ra giấy trước, rồi mới xem tiếp.',
      'Ngữ văn và Tiếng Anh có câu viết: tự viết đoạn của mình trước khi đọc đoạn mẫu.',
    ],
    steps: [
      'Bước 1: đọc câu hỏi, khoanh từ khóa (yêu cầu: nhận biết, phân tích hay vận dụng?).',
      'Bước 2: tự làm trong thời gian dừng, ghi đáp án của mình xuống giấy.',
      'Bước 3: xem lời giải từng bước, đối chiếu và sửa chỗ sai bằng bút mực khác màu.',
      'Bước 4: cuối buổi học, làm lại các câu đã sai mà không nhìn lời giải.',
    ],
    answer: 'Làm trước - xem lời giải sau - làm lại câu sai',
    duration: 60,
    tip: 'Xem thụ động từ đầu đến cuối gần như không làm tăng điểm thi.',
  },
  {
    id: 'I3', subject: 'Intro', part: 'Cách học với video', level: 'Hiểu',
    title: 'Ba mức độ trong ma trận: Biết - Hiểu - Vận dụng',
    prompt: [
      'Biết (khoảng 40%): nhận diện khái niệm, công thức, thể thơ, từ vựng.',
      'Hiểu (khoảng 30%): giải thích, phân tích, tính toán theo mẫu đã học.',
      'Vận dụng (khoảng 30%): bài toán thực tế, liên hệ bản thân, viết sáng tạo.',
    ],
    steps: [
      'Mỗi câu trong video đều ghi mức độ ở góc trên slide.',
      'Câu mức Biết làm nhanh; câu Vận dụng hãy dành gấp đôi thời gian làm bài.',
      'Khi luyện đề, hãy chia thời gian theo tỉ lệ 40 - 30 - 30 này.',
    ],
    answer: 'Biết 40% - Hiểu 30% - Vận dụng 30%',
    duration: 55,
  },
  {
    id: 'I4', subject: 'Intro', part: 'Chiến lược phòng thi', level: 'Vận dụng',
    title: 'Chiến thuật phân bổ thời gian trong phòng thi',
    prompt: [
      'Toán 90 phút: phần nhiều lựa chọn làm trước, câu khó đánh dấu quay lại sau.',
      'Văn 90 phút: đọc hiểu 55 phút, viết 35 phút - viết chậm rãi nhưng đúng cấu trúc.',
      'Lí 50 phút: trắc nghiệm mỗi câu tối đa 1,5 phút, tự luận để dành 12 phút cuối.',
    ],
    steps: [
      'Vòng 1: làm tất cả câu dễ, bỏ qua câu kẹt quá 2 phút.',
      'Vòng 2: quay lại câu đã đánh dấu, lúc này đầu óc đã quen đề.',
      '5 phút cuối: rà soát đáp án trắc nghiệm và chính tả bài văn.',
    ],
    answer: 'Làm vòng dễ trước - câu khó quay lại sau - dành 5 phút rà soát',
    duration: 60,
  },
  {
    id: 'I5', subject: 'Intro', part: 'Chiến lược phòng thi', level: 'Hiểu',
    title: 'Nhật ký lỗi sai: vũ khí bí mật để lên điểm',
    prompt: [
      'Sau mỗi buổi luyện, ghi lại: câu nào sai, sai vì sao (kiến thức, tính toán hay đọc nhầm đề?).',
      'Ba nhóm lỗi thường gặp: hổng kiến thức, tính sai số, đọc sót yêu cầu.',
    ],
    steps: [
      'Mỗi lỗi ghi một dòng và cách tránh: ví dụ "đổi km/h sang m/s phải chia 3,6".',
      'Trước ngày thi một tuần, chỉ đọc lại nhật ký lỗi, không học thêm lan man.',
      'Thi thật: đọc kỹ đề từng câu, nhất định không để mất điểm vì đọc nhầm.',
    ],
    answer: 'Ghi lỗi sai và nguyên nhân - ôn lại nhật ký trước ngày thi',
    duration: 55,
  },
  {
    id: 'I6', subject: 'Intro', part: 'Lưu ý trung thực', level: 'Biết',
    title: 'Lưu ý quan trọng về nguồn câu hỏi của video',
    prompt: [
      'Câu hỏi trong video được biên soạn mới theo ma trận, kèm lời giải từng bước.',
      'Tham khảo cấu trúc đề tại VietJack và Lời Giải Hay (liên kết trong mô tả/release).',
    ],
    steps: [
      'Đề chính thức do trường bạn ra theo ma trận, video không thể biết trước đề thật.',
      'Không có video nào đảm bảo điểm 10 tuyệt đối cho mọi người xem.',
      'Điểm cao đến từ việc luyện tập chủ động trong video này - hãy làm thật nhiều.',
    ],
    answer: 'Luyện tập chủ động theo ma trận là con đường tới điểm cao',
    duration: 55,
    tip: 'Bắt đầu ngay: mở môn bạn yếu nhất và làm câu đầu tiên.',
  },
];

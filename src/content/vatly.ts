// VẬT LÝ 10 – dựa trên Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf
// Hình thức: 70% trắc nghiệm (18 câu) + 30% tự luận (Phần II: 2 câu × 4 ý; Phần III: 2 câu)
// Chủ đề: Động học (1.1–1.9) & Động lực học (2.1–2.8)
// Nguồn tham khảo: vietjack.com (đề HK1 Vật lí 10 Kết nối tri thức 2026-2027)
import type { Subject } from './types';

export const VATLY: Subject = {
  id: 'vatly',
  name: 'Vật Lí 10',
  short: ' Vật Lí',
  color: '#ffc800',
  meta: { time: '50 phút', form: '70% TN + 30% tự luận' },
  intro:
    'Động học & Động lực học theo ma trận Vật lí 10 (18 câu TN + tự luận 4 ý). ' +
    'Video giải chi tiết từng câu, kèm công thức và bài toán thực tiễn.',
  matrix: {
    title: 'MA TRẬN ĐỀ KIỂM TRA CUỐI HKI – VẬT LÍ 10',
    rows: [
      { topic: '1.1–1.4 Dịch chuyển, tốc độ, đồ thị s–t', know: '2 câu TN', understand: '2 câu TN', apply: '–', pct: '11%' },
      { topic: '1.5–1.9 Gia tốc, CTBTĐ, rơi tự do, ném', know: '3 câu TN', understand: '2 câu TN', apply: '1 câu TN + Phần II.1', pct: '22%' },
      { topic: '2.1–2.4 Phân tích lực, 3 định luật Newton', know: '4 câu TN', understand: '1 câu TN', apply: 'Phần II.2', pct: '22%' },
      { topic: '2.5–2.8 Trọng lực, ma sát, lực cản/nâng, bài toán ĐLH', know: '3 câu TN', understand: '1 câu TN', apply: 'Phần III', pct: '22%' },
      { topic: 'Tự luận: Phần II (2 câu × 4 ý) + Phần III (2 câu)', know: '–', understand: '–', apply: '30%', pct: '30%' },
    ],
    desc: [
      'Tổng: 12 câu Biết + 6 câu Hiểu (Phần I, 18 câu) = 70%; Phần II 2 câu mỗi câu 4 ý và ' +
      'Phần III 2 câu = 30% (vận dụng). Thời gian làm bài: 50 phút.',
    ],
  },
  sections: [
    {
      title: 'PHẦN I. ĐỘNG HỌC (1.1 – 1.9) – 8 CÂU TRẮC NGHIỆM',
      note: 'Đơn vị của gia tốc · Đồ thị s–t, v–t · CTBTĐ · Rơi tự do · Ném ngang',
      items: [
        { t: 'mc', code: 'Câu 1', topic: '1.5 Gia tốc', stem: 'Đơn vị của đại lượng gia tốc trong SI là:', opts: ['m/s', 'm/s²', 'm', 'm/s³'], ans: 1, exp: [
          'Gia tốc a = Δv/Δt, đơn vị vận tốc chia thời gian → m/s² (B).',
        ] },
        { t: 'mc', code: 'Câu 2', topic: '1.4 Đồ thị s–t', stem: 'Độ dốc của đường thẳng trên đồ thị độ dịch chuyển – thời gian (s–t) bằng:', opts: ['Vận tốc', 'Gia tốc', 'Quãng đường', 'Thời gian'], ans: 0, exp: [
          'v = Δs/Δt = độ dốc đồ thị s–t → đúng A.',
          'Đường nằm ngang ⇒ v = 0 (vật đứng yên); dốc càng lớn ⇒ vận tốc càng lớn.',
        ] },
        { t: 'mc', code: 'Câu 3', topic: '1.4 Đồ thị v–t', stem: 'Đồ thị vận tốc – thời gian là đường thẳng nằm ngang. Vật chuyển động theo:', opts: [
          'Nghỉ (đứng yên)', 'Chuyển động thẳng đều', 'Nhanh dần đều', 'Chậm dần đều'], ans: 1, exp: [
          'v không đổi theo thời gian ⇒ chuyển động thẳng đều (B).',
        ] },
        { t: 'mc', code: 'Câu 4', topic: '1.6 CTBTĐ', stem: 'Vật chuyển động thẳng biến đổi đều từ v₀ = 2 m/s với a = 3 m/s². Sau 4 s, vận tốc của vật bằng:', opts: ['8 m/s', '11 m/s', '14 m/s', '17 m/s'], ans: 2, exp: [
          'v = v₀ + at = 2 + 3×4 = 14 m/s → C.',
        ] },
        { t: 'mc', code: 'Câu 5', topic: '1.7 Rơi tự do', stem: 'Thả một vật rơi tự do, lấy g = 10 m/s². Vận tốc của vật ở cuối giây thứ 3 bằng:', opts: ['10 m/s', '20 m/s', '30 m/s', '40 m/s'], ans: 2, exp: [
          'Rơi tự do: v = gt = 10×3 = 30 m/s → C.',
        ] },
        { t: 'mc', code: 'Câu 6', topic: '1.7 Rơi tự do', stem: 'Vật rơi tự do từ yên. Quãng đường vật đi được trong 2 giây đầu (g = 10 m/s²) bằng:', opts: ['10 m', '20 m', '30 m', '40 m'], ans: 1, exp: [
          's = ½gt² = ½×10×4 = 20 m → B.',
        ] },
        { t: 'mc', code: 'Câu 7', topic: '1.9 Ném ngang', stem: 'Một vật được ném ngang từ độ cao 45 m với v₀ = 20 m/s (g = 10 m/s²). Thời gian vật rơi xuống đất là:', opts: ['2 s', '2,5 s', '3 s', '4,5 s'], ans: 2, exp: [
          'Phân tích: ngang – chuyển động thẳng đều; dọc – rơi tự do từ yên.',
          'h = ½gt² ⇒ 45 = 5t² ⇒ t² = 9 ⇒ t = 3 s → C.',
        ] },
        { t: 'mc', code: 'Câu 8', topic: '1.6 + 2.3 Vận dụng', stem: 'Một vật khối lượng 2 kg chuyển động thẳng nhanh dần đều từ trạng thái nghỉ, đi được 100 cm trong 0,25 s. Gia tốc của vật và hợp lực tác dụng lên vật lần lượt là:', opts: [
          '32 m/s²; 64 N', '0,64 m/s²; 1,2 N', '6,4 m/s²; 12,8 N', '3,2 m/s²; 6,4 N'], ans: 0, exp: [
          'v₀ = 0, s = 1 m, t = 0,25 s: s = at²/2 ⇒ a = 2s/t² = 2/0,0625 = 32 m/s².',
          'F = ma = 2×32 = 64 N → A.',
        ] },
      ],
    },
    {
      title: 'PHẦN I (tiếp). ĐỘNG LỰC HỌC (2.1 – 2.8) – 10 CÂU TRẮC NGHIỆM',
      note: 'Tổng hợp lực · 3 định luật Newton · Trọng lực – ma sát – lực cản/nâng',
      items: [
        { t: 'mc', code: 'Câu 9', topic: '2.2 Định luật I', stem: 'Theo định luật I Newton, nhận xét nào đúng?', opts: [
          'Lực là yếu tố cần thiết để duy trì chuyển động của vật',
          'Lực là nguyên nhân duy nhất làm thay đổi vận tốc',
          'Lực không phải là yếu tố cần thiết để duy trì chuyển động của vật',
          'Mọi vật chuyển động đều chịu lực tác dụng'], ans: 2, exp: [
          'Định luật I: vật nghỉ hoặc chuyển động thẳng đều khi hợp lực bằng 0 → lực KHÔNG cần để duy trì chuyển động (C).',
          'Đó chính là tính quán tính của vật.',
        ] },
        { t: 'mc', code: 'Câu 10', topic: '2.1 Phân tích lực', stem: 'Một vật đặt yên trên mặt bàn nằm ngang. Các lực tác dụng lên VẬT gồm:', opts: [
          'Trọng lực (Trái Đất hút vật) và lực đẩy của bàn lên vật', 'Trọng lực của vật và trọng lực của Trái Đất',
          'Lực đẩy của bàn và lực đẩy của vật lên bàn', 'Chỉ có trọng lực'], ans: 0, exp: [
          'Vật chịu: trọng lực (do Trái Đất gây ra) và lực đẩy của bàn (do bàn gây ra) – cùng chất “vật”, là cặp lực cân bằng.',
          'Lưu ý: “lực hút của Trái Đất” chính là trọng lực; phản lực của trọng lực là vật hút Trái Đất (hành động lên Trái Đất).',
        ] },
        { t: 'mc', code: 'Câu 11', topic: '2.7 Lực nâng', stem: 'Lực nào làm cho thuyền (có mái chèo) chuyển động được trên mặt hồ?', opts: [
          'Lực hút của Trái Đất tác dụng lên thuyền', 'Lực nâng của nước tác dụng lên thuyền',
          'Lực đẩy của nước tác dụng lên thuyền', 'Lực của thuyền tác dụng vào nước'], ans: 2, exp: [
          'Mái chèo đẩy nước về phía sau → nước đẩy chèo (và thuyền) về phía trước: lực ĐẨY của nước (C) – định luật III.',
        ] },
        { t: 'mc', code: 'Câu 12', topic: '2.3 Định luật II', stem: 'Một vật khối lượng 5 kg chịu tác dụng của hợp lực 15 N. Gia tốc của vật bằng:', opts: ['1 m/s²', '2 m/s²', '3 m/s²', '7,5 m/s²'], ans: 2, exp: [
          'F = ma ⇒ a = F/m = 15/5 = 3 m/s² → C.',
        ] },
        { t: 'mc', code: 'Câu 13', topic: '2.3 Định luật II', stem: 'Khối lượng vật không đổi, khi hợp lực tác dụng lên vật tăng lên 3 lần thì gia tốc của vật:', opts: [
          'Tăng 3 lần', 'Giảm 3 lần', 'Tăng 9 lần', 'Không thay đổi'], ans: 0, exp: [
          'a = F/m ⇒ a tỉ lệ thuận với F (m hằng) → tăng 3 lần (A).',
        ] },
        { t: 'mc', code: 'Câu 14', topic: '2.6 Lực ma sát', stem: 'Một người kéo một vật trượt thẳng đều trên sàn nhà nằm ngang bằng một lực nằm ngang 30 N. Độ lớn lực ma sát trượt tác dụng lên vật bằng:', opts: [
          'Lớn hơn 30 N', 'Bằng 30 N', 'Nhỏ hơn 30 N', 'Bằng 0'], ans: 1, exp: [
          'Trượt đều ⇒ hợp lực = 0 ⇒ F = f = 30 N → B.',
        ] },
        { t: 'mc', code: 'Câu 15', topic: '2.5 Lực căng', stem: 'Phát biểu nào sau đây SAI khi treo vật nặng lên giá đỡ bằng dây?', opts: [
          'Lực căng dây xuất hiện chống lại xu hướng bị kéo giãn của dây',
          'Vật chịu tác dụng của trọng lực và lực căng dây',
          'Lực căng dây tác dụng lên giá treo và trọng lực của vật là hai lực cân bằng',
          'Độ lớn lực căng bằng nhau tại mọi điểm trên dây có vật đứng yên'], ans: 2, exp: [
          'Lực căng (tác dụng lên vật) và trọng lực (Trái Đất hút vật) KHÁC CHẤT → không phải cặp lực cân bằng → C sai.',
          'Cặp lực cân bằng ở đây: trọng lực của vật ↔ lực đẩy của dây (bàn tay/giá đỡ) lên vật – cùng chất “vật”.',
        ] },
        { t: 'mc', code: 'Câu 16', topic: '2.1 Tổng hợp lực', stem: 'Phát biểu nào sau đây SAI về tổng hợp lực?', opts: [
          'Tổng hợp lực là phép cộng các vectơ lực cùng tác dụng lên một vật',
          'Có thể xác định bằng quy tắc hình bình hành, tam giác lực hoặc đa giác lực',
          'Độ lớn của lực tổng hợp có thể lớn hơn tổng độ lớn của hai lực thành phần',
          'Lực tổng hợp thay thế các lực thành phần với tác dụng tương đương'], ans: 2, exp: [
          'Theo bất đẳng thức vectơ: |F₁ + F₂| ≤ |F₁| + |F₂| → không thể lớn hơn tổng độ lớn → C sai.',
        ] },
        { t: 'mc', code: 'Câu 17', topic: '2.5 Thành phần lực', stem: 'Vật nằm trên mặt phẳng nghiêng 60° so với phương ngang, trọng lực có độ lớn 40 N. Thành phần của trọng lực theo phương song song và vuông góc với mặt phẳng nghiêng lần lượt là:', opts: [
          '34,6 N và 20 N', '20 N và 34,6 N', '40 N và 20 N', '34,6 N và 34,6 N'], ans: 0, exp: [
          'F∥ = G·sin60° = 40×0,866 ≈ 34,6 N; F⊥ = G·cos60° = 40×0,5 = 20 N → A.',
        ] },
        { t: 'mc', code: 'Câu 18', topic: '2.4 Định luật III', stem: 'Khi chèo thuyền, mái chèo đẩy nước về phía sau, đồng thời nước đẩy mái chèo về phía trước. Hai lực đó là:', opts: [
          'Hai lực cân bằng', 'Lực và phản lực (định luật III Newton)',
          'Hai lực cùng chất', 'Trọng lực và lực đẩy'], ans: 1, exp: [
          'Khác chất (chèo ↔ nước), cùng độ lớn, khác chiều, cùng tính chất (cùng là lực cơ học) → lực và phản lực (B).',
        ] },
      ],
    },
    {
      title: 'PHẦN II. TỰ LUẬN – 2 CÂU, MỖI CÂU 4 Ý (2,0 điểm)',
      note: 'Mỗi ý 0,25 điểm – trình bày kèm công thức, thay số, kết luận',
      items: [
        {
          t: 'tf', code: 'Tự luận II.1', topic: 'Rơi tự do',
          stem: 'Một vật rơi tự do từ yên, lấy g = 9,8 m/s². Kiểm tra tính đúng/sai các kết quả sau:',
          items: [
            { s: 'Vận tốc của vật ở cuối giây thứ 2 bằng 19,6 m/s.', ok: true, exp: 'v = gt = 9,8×2 = 19,6 m/s – ĐÚNG.' },
            { s: 'Quãng đường vật đi được trong 2 giây đầu bằng 19,6 m.', ok: true, exp: 's = ½gt² = ½×9,8×4 = 19,6 m – ĐÚNG.' },
            { s: 'Quãng đường vật đi được trong giây đầu tiên bằng 9,8 m.', ok: false, exp: 's₁ = ½g·1² = 4,9 m (không phải 9,8 m) – SAI.' },
            { s: 'Mỗi giây, vật tăng thêm vận tốc 9,8 m/s.', ok: true, exp: 'Δv = g·Δt = 9,8 m/s mỗi giây – ĐÚNG.' },
          ],
        },
        {
          t: 'tf', code: 'Tự luận II.2', topic: 'Định luật II Newton',
          stem: 'Một vật khối lượng 5 kg chịu tác dụng của lực F = 15 N; sau đó tăng lực lên 30 N (giữ khối lượng). Kiểm tra:',
          items: [
            { s: 'Gia tốc ban đầu của vật bằng 3 m/s².', ok: true, exp: 'a₁ = F/m = 15/5 = 3 m/s² – ĐÚNG.' },
            { s: 'Gia tốc sau khi tăng lực bằng 6 m/s².', ok: true, exp: 'a₂ = 30/5 = 6 m/s² – ĐÚNG.' },
            { s: 'Nếu lực tăng 3 lần thì gia tốc tăng 6 lần.', ok: false, exp: 'a tỉ lệ thuận F ⇒ tăng 3 lần (không phải 6) – SAI.' },
            { s: 'Nếu khối lượng tăng gấp đôi (lực không đổi) thì gia tốc giảm một nửa.', ok: true, exp: 'a = F/m ⇒ m×2 ⇒ a/2 – ĐÚNG.' },
          ],
        },
      ],
    },
    {
      title: 'PHẦN III. TỰ LUẬN – 2 CÂU BÀI TOÁN LỚN (1,0 điểm)',
      note: 'Lời giải chi tiết từng bước',
      items: [
        {
          t: 'sl', code: 'Phần III.1', topic: 'Lực ma sát – Định luật II',
          stem: 'Một toa tàu có khối lượng 80 tấn chuyển động thẳng với vận tốc không đổi dưới tác dụng của lực kéo nằm ngang 6×10⁴ N. Tính hệ số ma sát giữa tàu và đường ray (lấy g = 10 m/s²).',
          ans: 'k = 0,075',
          exp: [
            'Chuyển động đều ⇒ hợp lực = 0 ⇒ f = F = 6×10⁴ N.',
            'N = mg = 80×10³×10 = 8×10⁵ N.',
            'f = kN ⇒ k = f/N = 6×10⁴ / 8×10⁵ = 0,075.',
          ],
        },
        {
          t: 'sl', code: 'Phần III.2', topic: 'Rơi tự do',
          stem: 'Một vật rơi tự do từ yên, vận tốc lúc chạm đất v = 39,2 m/s (lấy g = 9,8 m/s²). Tính độ cao nơi vật được thả và thời gian rơi.',
          ans: 'h = 78,4 m; t = 4 s',
          exp: [
            'v = gt ⇒ t = v/g = 39,2/9,8 = 4 s.',
            'h = v²/(2g) = 39,2²/(2×9,8) = 1536,64/19,6 = 78,4 m.',
            'Kiểm tra: h = ½gt² = ½×9,8×16 = 78,4 m ✓.',
          ],
        },
      ],
    },
  ],
  tips: [
    'Phần I (18 câu) chiếm 70% – làm nhanh nhưng chắc: đọc kỹ “SAI”, “lớn nhất”, “cùng phương”.',
    'Rơi tự do & ném ngang: tách thành 2 chuyển động thành phần – ngang (đều) + dọc (rơi tự do).',
    'Ma sát: nhớ 2 công thức f = kN và trạng thái “đều ⇒ F = f”.',
    'Định luật III: KHÁC chất (lực cùng chất là lực cân bằng) – bẫy hay ra trong đề.',
    'Mặt phẳng nghiêng: F∥ = G·sinα (kéo xuôi), F⊥ = G·cosα – α là góc nghiêng so với phương ngang.',
    'Tự luận 4 ý: mỗi ý 0,25 điểm – viết đủ công thức → thay số → kết luận, KHÔNG bỏ ý nào.',
  ],
};

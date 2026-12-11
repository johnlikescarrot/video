"""PR #5 — Luyện đề tổng hợp: a full timed mock exam told as a coaching session,
then a guided review of the learner's answers.

Scenes alternate teaching beats and real timers (hold), so the section plays as
a 70-minute exam block plus walkthrough."""
from .kit import scene, practice

CHAPTERS = []


def model_answer(idx):
    from . import exam
    return exam.QUESTIONS[idx - 1]["answer"]


CHAPTERS.append(("LUYỆN ĐỀ", "05 · Luyện đề tổng hợp · Hướng dẫn", [
    scene("section",
          "Chào mừng các em đến với chặng luyện đề tổng hợp. Đây là chặng mà các em sẽ làm bài thật. "
          "Chúng ta sẽ mô phỏng một buổi thi đúng chín mươi phút: năm phút đọc đề, bốn mươi lăm phút đọc hiểu, ba mươi lăm phút viết, năm phút rà soát. "
          "Khi đồng hồ chạy trên màn hình, các em hãy viết thật, không tua. Mình sẽ chỉ can thiệp khi chuyển phần. "
          "Sau buổi làm bài, chúng ta sẽ cùng chữa: mình đọc đáp án và chỉ ra những lỗi cụ thể mà học sinh hay mắc ở từng câu.",
          layout="section", section_no="IV", kicker="PHẦN IV · LUYỆN ĐỀ",
          title="MỘT BUỔI THI THẬT",
          subtitle="90 phút · 6 câu đọc hiểu · 1 bài viết",
          body="Chuẩn bị: giấy thi hoặc giấy trắng, bút, đồng hồ. Tắt thông báo. Mục tiêu: làm trọn đề trong đúng thời gian.",
          points="5' đọc đề · 45' đọc hiểu · 35' viết · 5' rà soát"),
    scene("numbered",
          "Trước khi đồng hồ chạy, mình dặn ba điều. Một: hãy viết như thi thật, kể cả chữ xấu cũng không sao, miễn đọc được. "
          "Hai: nếu gặp câu khó, hãy làm nháp trong ba mươi giây, nếu chưa ra thì đánh dấu và đi tiếp, quay lại sau. "
          "Ba: đừng bao giờ bỏ trắng. Một câu trả lời dở vẫn có điểm, một trang trắng thì không. "
          "Bây giờ chúng ta bắt đầu. Mình sẽ đọc đề, các em nghe và ghi lại những gì cần ghi.",
          layout="numbered", kicker="DẶN DÒ TRƯỚC KHI THI",
          blocks=[{"label": "01", "text": "**Viết như thi thật.** Chữ xấu không sao, miễn đọc được và đúng chính tả cơ bản."},
                  {"label": "02", "text": "**Câu khó:** làm nháp 30 giây, đánh dấu, đi tiếp, quay lại sau."},
                  {"label": "03", "text": "**Không bỏ trắng.** Một câu dở vẫn có điểm; một trang trắng thì không."}]),
    practice(5, "Đọc toàn bộ đề và ngữ liệu. Gạch chân **từ khoá của từng câu hỏi**; ghi bên lề mức độ và số điểm.",
             ["Đọc hết sáu câu hỏi trước khi viết câu nào.", "Gạch chân động từ yêu cầu của từng câu.",
              "Khoanh vùng ngữ liệu cho mỗi câu.", "Ghi thứ tự làm bài."],
             narration="Năm phút đọc đề bắt đầu. Các em hãy đọc toàn bộ sáu câu hỏi và ngữ liệu, gạch chân từ khoá. "
                       "Đừng viết vội, năm phút này sẽ giúp các em tiết kiệm mười phút sau đó.",
             kicker="BƯỚC 1 · ĐỌC ĐỀ (5 PHÚT)"),
    scene("question",
          "Trước khi bắt đầu làm, hãy nhìn lại toàn bộ đề trên một màn hình. Câu một và hai nửa điểm, câu ba bốn năm mỗi câu một điểm, câu sáu một điểm. "
          "Phần viết bốn điểm. Đây là đề mà các em sắp làm. Hãy ghi nhớ thứ tự và số điểm để phân bổ thời gian.",
          label="Đề đầy đủ", num="Phần I", text="Đọc hiểu: " + " ".join(f"({i}) {q['text']}" for i, q in enumerate(
              __import__('content.exam', fromlist=['QUESTIONS']).QUESTIONS, start=1)) +
          " Phần II: Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm chưa phù hợp trong đời sống giới trẻ hiện nay.",
          tag="Biết", points="10,0 điểm", dots=(1, 1), kicker="ĐỀ ĐẦY ĐỦ · 90 PHÚT"),
]))

# ---------------------------------------------------------------- exam blocks
CHAPTERS.append(("LUYỆN ĐỀ · ĐỌC HIỂU", "05 · Thi thật · Đọc hiểu", [
    practice(8, "**Câu 1–2** (1,0 điểm). Trả lời ngắn, đúng ý. Câu 1: thể thơ. Câu 2: các từ ngữ, hình ảnh thiên nhiên ở khổ 1.",
             ["Câu 1 viết 1–2 câu, nêu thể thơ và dấu hiệu.", "Câu 2 liệt kê đủ các hình ảnh, chia nhóm nếu được.",
              "Không phân tích dài ở câu 0,5 điểm."],
             narration="Bắt đầu câu một và câu hai. Tám phút cho một điểm. Đây là phần các em phải lấy trọn, nên hãy viết gọn và đúng. "
                       "Đồng hồ chạy.",
             kicker="CÂU 1–2 · 1,0 ĐIỂM · 8 PHÚT"),
    practice(7, "**Câu 3** (1,0 điểm). Phân tích tác dụng của nhân hoá trong hai câu thơ về gió và mùa xuân.",
             ["Gọi đúng tên biện pháp.", "Chỉ ra chữ “trêu”, “sang”.",
              "Phân tích hiệu quả hình ảnh và hiệu quả cảm xúc."],
             narration="Câu ba, bảy phút. Đây là câu đầu tiên cần lí lẽ. Hãy viết đủ bốn bước: gọi tên, chỉ chữ, phân tích cách hoạt động, nêu hiệu quả. "
                       "Đừng quên hiệu quả cảm xúc, đó là phần nhiều bạn bỏ sót.",
             kicker="CÂU 3 · 1,0 ĐIỂM · 7 PHÚT"),
    practice(8, "**Câu 4** (1,0 điểm). Nêu cảm hứng chủ đạo và lí giải vì sao bài thơ vừa tươi sáng vừa man mác.",
             ["Nêu cảm hứng bằng một câu.", "Hai vẻ: tươi sáng (dẫn chứng khổ 1–2), man mác (dẫn chứng khổ 2–4).",
              "Kết bằng một câu đánh giá."],
             narration="Câu bốn, tám phút. Đây là câu có hai vế, đừng trả lời một vế. Hãy viết vế thứ nhất trong hai câu, vế thứ hai trong ba đến bốn câu, "
                       "rồi kết bằng một câu đánh giá.",
             kicker="CÂU 4 · 1,0 ĐIỂM · 8 PHÚT"),
    practice(7, "**Câu 5** (1,0 điểm). Chỉ ra và phân tích hiệu quả của dấu gạch đầu dòng và dấu ngoặc kép trong khổ cuối.",
             ["Chỉ đúng vị trí hai dấu câu.", "Nêu hiệu quả: tạo lời thoại nội tâm.",
              "Gắn với nỗi nhớ của “khách xa”."],
             narration="Câu năm, bảy phút. Đề yêu cầu hai việc: chỉ ra và phân tích. Hãy chắc chắn câu trả lời của các em có cả hai. "
                       "Phần phân tích nên gắn với nỗi nhớ của người khách xa.",
             kicker="CÂU 5 · 1,0 ĐIỂM · 7 PHÚT"),
    practice(10, "**Câu 6** (1,0 điểm). Viết đoạn 5–7 câu: bài học về cách sống, cách ứng xử rút ra từ bài thơ.",
             ["Đúng 5–7 câu (đếm!).", "Bài học gắn với một hình ảnh của bài thơ.",
              "Có một liên hệ bản thân cụ thể.", "Không hô khẩu hiệu."],
             narration="Câu sáu, mười phút. Đây là câu vận dụng, cần suy nghĩ. Hãy viết một câu nêu bài học, hai đến ba câu lí giải, "
                       "một đến hai câu liên hệ bản thân, và một câu kết. Hãy đếm số câu trước khi nộp.",
             kicker="CÂU 6 · 1,0 ĐIỂM · 10 PHÚT"),
    scene("advice",
          "Đọc hiểu xong. Các em đã dùng bốn mươi phút, đúng kế hoạch. Trước khi sang phần viết, hãy dành một phút đọc lại câu trả lời của mình "
          "và tự hỏi ba câu: mình có trả lời đúng động từ của đề không, mình có dẫn chứng chưa, và mình có viết quá dài so với số điểm không. "
          "Sửa những chỗ cần sửa, rồi chuyển sang phần viết. Phần viết là bốn điểm, đừng để nó thiếu thời gian.",
          layout="advice", kicker="CHUYỂN PHẦN",
          headline="Đọc lại 1 phút trước khi sang phần viết.",
          body="Ba câu tự kiểm tra: đúng động từ của đề? có dẫn chứng? độ dài phù hợp số điểm? Sửa nhanh rồi sang phần viết — bốn điểm đang chờ."),
]))

# ---------------------------------------------------------------- writing block
CHAPTERS.append(("LUYỆN ĐỀ · VIẾT", "05 · Thi thật · Phần viết", [
    practice(5, "**Lập dàn ý** cho bài văn 4,0 điểm. Ghi nhanh: vấn đề, mở bài bốn bước, ba luận điểm, kết bài.",
             ["Chọn vấn đề cụ thể, đúng giới trẻ.", "Mỗi luận điểm ghi kèm một bằng chứng dự kiến.",
              "Kết bài có lời mời gọi."],
             narration="Năm phút lập dàn ý. Đừng viết thành văn. Chỉ cần một bộ xương: vấn đề, mở bài, ba luận điểm, kết bài. "
                       "Dàn ý tốt sẽ giúp các em viết nhanh và không lạc.",
             kicker="PHẦN II · DÀN Ý · 5 PHÚT"),
    practice(25, "**Viết bài văn** trong 25 phút. Mở bài bốn bước, ba đoạn thân bài, kết bài khích lệ.",
             ["Mỗi đoạn có câu chủ đề.", "Lí lẽ có giải thích, không chỉ khẳng định.",
              "Bằng chứng cụ thể, gần gũi.", "Giọng đồng cảm, có đại từ “chúng ta”."],
             narration="Hai mươi lăm phút viết bài. Mình sẽ im lặng để các em tập trung. Hãy viết liền mạch, đừng dừng lại sửa từng câu. "
                       "Sửa sẽ làm ở năm phút cuối. Chúc các em viết tốt.",
             kicker="PHẦN II · VIẾT BÀI · 25 PHÚT"),
    practice(5, "**Rà soát toàn bài**: đếm câu câu 6, kiểm tra bố cục ba phần, lỗi chính tả, dấu câu, xưng hô.",
             ["Câu 6 đúng 5–7 câu.", "Bài viết đủ ba phần, mỗi phần rõ ràng.",
              "Không có câu cụt, không có lỗi chính tả nặng.", "Thay các từ lặp bằng từ đồng nghĩa."],
             narration="Năm phút cuối. Đây là năm phút quý nhất. Hãy đọc lại toàn bài, đếm số câu của câu sáu, kiểm tra ba phần của bài viết, "
                       "và sửa các lỗi chính tả. Đừng viết thêm ý mới, chỉ sửa những gì đã có.",
             kicker="RÀ SOÁT · 5 PHÚT"),
]))

# ---------------------------------------------------------------- walkthrough
CHAPTERS.append(("CHỮA ĐỀ", "05 · Chữa đề · Đọc hiểu", [
    scene("section",
          "Bây giờ chúng ta chữa đề. Mình sẽ đọc lại từng câu, đưa đáp án, và quan trọng hơn, chỉ ra những chỗ học sinh thường mất điểm. "
          "Các em hãy cầm bài của mình, so từng câu, và ghi lại lỗi. Đây là phần học nhiều nhất trong cả bộ phim, "
          "vì các em đang học từ chính bài của mình.",
          layout="section", section_no="IV", kicker="PHẦN IV · CHỮA ĐỀ",
          title="CHỮA BÀI",
          subtitle="Đọc hiểu · Viết · Lỗi cụ thể",
          body="Cầm bài của em, so từng câu, đánh dấu lỗi. Mục tiêu không phải điểm số mà là biết mình yếu ở đâu.",
          points="Đáp án · Lỗi · Sửa"),
    scene("advice",
          "Câu một, đáp án là thơ bảy chữ. Lỗi phổ biến nhất là ghi thơ tự do vì thấy số câu mỗi khổ không đều, hoặc ghi lục bát vì nghe êm. "
          "Cả hai đều sai. Dấu hiệu để khẳng định: mỗi dòng bảy chữ, nhịp bốn ba, vần chân. Nếu bài của các em chỉ ghi thơ bảy chữ mà không có dấu hiệu, "
          "vẫn được điểm nhưng có thể mất nửa ý. Hãy viết thêm một câu dấu hiệu.",
          layout="advice", kicker="CHỮA CÂU 1",
          headline=model_answer(1)[:60],
          body="Đáp án đầy đủ: " + model_answer(1) + " Lỗi: ghi “thơ tự do” hoặc “lục bát”; thiếu dấu hiệu nhận biết."),
    scene("advice",
          "Câu hai, đáp án là các hình ảnh: nắng ửng, khói mơ tan, mái nhà tranh lấm tấm vàng, gió trêu tà áo biếc, giàn thiên lý, bóng xuân sang. "
          "Lỗi phổ biến: kể cả hình ảnh con người vào, hoặc chép nguyên khổ thơ mà không chỉ ra hình ảnh nào. Đề hỏi chỉ ra, nên các em cần liệt kê rõ. "
          "Một mẹo: chia thành hai nhóm, nhóm ánh sáng và nhóm chuyển động, bài làm sẽ gọn và dễ chấm.",
          layout="advice", kicker="CHỮA CÂU 2",
          headline="Sáu hình ảnh, hai nhóm.",
          body="Đáp án: " + model_answer(2) + " Lỗi: lẫn hình ảnh con người; chép khổ thơ mà không chỉ ra."),
    scene("advice",
          "Câu ba, đáp án là nhân hoá với hai chữ trêu và sang. Lỗi phổ biến: gọi ẩn dụ, hoặc nói chung chung là làm câu thơ sinh động mà không chỉ chữ. "
          "Cách sửa: mỗi khi nêu biện pháp, hãy đặt ngay một dấu ngoặc kép chứa từ ngữ. Đó là bằng chứng. Giám khảo nhìn thấy bằng chứng sẽ tin bài của em.",
          layout="advice", kicker="CHỮA CÂU 3",
          headline="Gọi tên + chỉ chữ + hiệu quả.",
          body="Đáp án: " + model_answer(3) + " Lỗi: gọi sai biện pháp; thiếu dẫn chứng; thiếu hiệu quả cảm xúc."),
    scene("advice",
          "Câu bốn, đáp án là cảm hứng yêu thiên nhiên, làng quê hoà với nỗi nhớ quê. Lỗi phổ biến nhất: chỉ nêu tình yêu thiên nhiên mà bỏ nỗi nhớ. "
          "Đề hỏi vì sao tươi sáng mà man mác, nên bắt buộc phải có cả hai vẻ và phải lí giải. Đây là câu dễ mất nửa điểm nhất nếu chỉ trả lời một vế.",
          layout="advice", kicker="CHỮA CÂU 4",
          headline="Hai vẻ, hai dẫn chứng.",
          body="Đáp án: " + model_answer(4) + " Lỗi: bỏ vế “man mác”; không lí giải vì sao."),
    scene("advice",
          "Câu năm, đáp án là gạch đầu dòng và ngoặc kép tạo lời thoại nội tâm, nhấn nỗi nhớ. Lỗi phổ biến: chỉ nói tạo nhịp điệu mà không gắn với lời thoại. "
          "Cách sửa: luôn trả lời hai câu hỏi: dấu câu này đánh dấu cái gì, và nó góp phần tạo cảm xúc gì. Hai câu trả lời đó là hai nửa điểm.",
          layout="advice", kicker="CHỮA CÂU 5",
          headline="Dấu câu đánh dấu điều gì?",
          body="Đáp án: " + model_answer(5) + " Lỗi: phân tích chung chung; không gắn với nỗi nhớ của khách xa."),
    scene("advice",
          "Câu sáu, đáp án mở. Điểm được cho khi bài học gắn với bài thơ, có lí giải, có liên hệ bản thân, đúng số câu. "
          "Lỗi phổ biến: viết quá dài, kể một câu chuyện cá nhân không liên quan, hoặc hô khẩu hiệu. Hãy nhớ: năm đến bảy câu, không hơn. "
          "Đếm câu trước khi nộp là một thói quen rất đáng có.",
          layout="advice", kicker="CHỮA CÂU 6",
          headline="5–7 câu, đếm trước khi nộp.",
          body="Đáp án mở: " + model_answer(6) + " Lỗi: quá dài; lạc đề; hô khẩu hiệu; không liên hệ bản thân."),
]))

CHAPTERS.append(("CHỮA ĐỀ · VIẾT", "05 · Chữa đề · Phần viết", [
    scene("numbered",
          "Phần viết, chúng ta chấm theo bảng tám dòng. Hãy tự cho điểm từng dòng. Dòng một: đúng kiểu bài. Dòng hai: vấn đề cụ thể. "
          "Dòng ba: đủ ba phần. Dòng bốn: ba luận điểm. Dòng năm: lí lẽ có giải thích. Dòng sáu: bằng chứng gần gũi. "
          "Dòng bảy: cách từ bỏ cụ thể. Dòng tám: giọng đồng cảm. Nếu các em được sáu đến tám dòng, bài đã ở mức khá đến tốt. "
          "Dưới năm dòng, hãy xem lại cấu trúc trước khi luyện tiếp.",
          layout="numbered", kicker="CHẤM BÀI CỦA EM",
          blocks=[{"label": "01", "text": "**Đúng kiểu bài** thuyết phục, không phải phân tích văn học."},
                  {"label": "02", "text": "**Vấn đề cụ thể** trong đời sống giới trẻ hiện nay."},
                  {"label": "03", "text": "**Đủ ba phần**, mỗi phần có chức năng rõ ràng."},
                  {"label": "04", "text": "**Ba luận điểm:** biểu hiện – lí do – cách từ bỏ."},
                  {"label": "05", "text": "**Lí lẽ có phần giải thích**, không chỉ khẳng định."},
                  {"label": "06", "text": "**Bằng chứng gần gũi**, xác thực, ưu tiên tích cực."},
                  {"label": "07", "text": "**Cách từ bỏ cụ thể**, khả thi, có thể làm trong tuần này."},
                  {"label": "08", "text": "**Giọng đồng cảm**, có đại từ nói với người đọc."}]),
    scene("columns",
          "Ba lỗi lớn nhất trong phần viết của học sinh, theo thứ tự từ nặng đến nhẹ. Lỗi nặng nhất: không đúng kiểu bài, viết thành bài phân tích vấn đề "
          "mà không có người nghe. Lỗi thứ hai: thiếu cách từ bỏ, chỉ nói tác hại mà không nói làm thế nào. Lỗi thứ ba: giọng lên gân, "
          "khiến người đọc cảm thấy bị mắng. Ba lỗi này chiếm phần lớn số điểm bị mất. Nếu các em sửa được cả ba, bài sẽ lên ít nhất một điểm.",
          layout="columns", kicker="BA LỖI LỚN NHẤT",
          cols=[{"head": "Sai kiểu bài", "body": "Viết như phân tích vấn đề, không có người nghe, không có đại từ, không có lời đề nghị. Mất điểm mức Biết.", "color": "#C9705A"},
                {"head": "Thiếu cách bỏ", "body": "Chỉ nói tác hại mà không nói làm thế nào. Người đọc biết vấn đề nhưng không biết hành động. Mất điểm Vận dụng.", "color": "#D9A441"},
                {"head": "Giọng lên gân", "body": "Mắng, hô hào, giảng bài. Người đọc phòng vệ thay vì thay đổi. Mất điểm Vận dụng cao.", "color": "#7FB069"}]),
    practice(10, "**Viết lại đoạn yếu nhất** trong bài của em, dựa trên bảng chấm tám dòng và ba lỗi lớn vừa nêu.",
             ["Xác định đúng đoạn yếu nhất.", "Viết lại theo đúng kỹ năng còn thiếu.",
              "So sánh bản cũ và bản mới để thấy tiến bộ."],
             narration="Mười phút cuối của chặng chữa đề: hãy chọn đoạn yếu nhất trong bài của em và viết lại. "
                       "Đây là bài học lớn nhất: không phải viết nhiều, mà là sửa đúng chỗ. Chúc các em sửa tốt.",
             kicker="PHIẾU · VIẾT LẠI ĐOẠN YẾU"),
]))

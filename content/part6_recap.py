"""PR #6 — Ôn nhanh & tổng kết: a spaced-recall sweep, a one-page cheat sheet,
the final week plan, exam-day protocol and closing."""
from . import exam
from .kit import scene, practice

CHAPTERS = []

QUESTION_SUMMARY = []
for i, q in enumerate(exam.QUESTIONS, start=1):
    QUESTION_SUMMARY.append({
        "label": f"Câu {i} · {q['points']}",
        "text": q["text"],
        "color": ["#7FB069", "#7FB069", "#D9A441", "#D9A441", "#D9A441", "#C9705A"][i - 1],
    })

CHAPTERS.append(("ÔN NHANH", "06 · Ôn nhanh", [
    scene("section",
          "Đây là chặng cuối: ôn nhanh và tổng kết. Nếu các em chỉ còn một buổi tối, hãy nghe chặng này. "
          "Chúng ta sẽ đi lại toàn bộ nội dung dưới dạng bản đồ, câu hỏi tự kiểm tra, và một kế hoạch bảy ngày. "
          "Mục tiêu: bước vào phòng thi với một cái đầu có tổ chức, và một tờ giấy ghi những điều không được quên.",
          layout="section", section_no="V", kicker="PHẦN V · ÔN NHANH",
          title="ÔN NHANH & TỔNG KẾT",
          subtitle="Bản đồ · Tự kiểm tra · Kế hoạch 7 ngày · Ngày thi",
          body="Dùng chặng này để tự kiểm tra. Câu nào trả lời được ngay khi nghe, đánh dấu. Câu nào chưa, quay lại chặng tương ứng.",
          points="Bản đồ · Tự kiểm tra · 7 ngày · Ngày thi"),
    scene("grid",
          "Bản đồ kiến thức bắt buộc nhớ. Văn bản: Mùa xuân chín của Hàn Mặc Tử, thơ bảy chữ, in trong tập Nắng xuân, một chín ba bảy. "
          "Cảm hứng: yêu thiên nhiên, làng quê hoà với nỗi nhớ quê. Nghệ thuật: nhân hoá với hai chữ trêu và sang, từ láy, động từ mạnh, "
          "dấu gạch đầu dòng và ngoặc kép ở khổ cuối. Phần viết: nghị luận thuyết phục, ba luận điểm, giọng đồng cảm. "
          "Cấu trúc đề: bốn ba ba. Thời gian: chín mươi phút. Nếu các em nhớ được sáu ô này, các em đã có một tấm bản đồ đủ tốt để vào phòng thi.",
          layout="grid", kicker="BẢN ĐỒ KIẾN THỨC", cols=3,
          cells=[{"label": "Văn bản", "text": "Mùa xuân chín – Hàn Mặc Tử. Thơ bảy chữ, 8 khổ, Nắng xuân (1937).", "color": "#C9A227"},
                 {"label": "Cảm hứng", "text": "Yêu thiên nhiên, làng quê hoà với nỗi nhớ quê của kẻ xa xứ.", "color": "#7FB069"},
                 {"label": "Nghệ thuật", "text": "Nhân hoá (“trêu”, “sang”), từ láy (lấm tấm, sột soạt, thầm thì), dấu câu ở khổ cuối.", "color": "#D9A441"},
                 {"label": "Phần viết", "text": "Nghị luận thuyết phục: biểu hiện – lí do – cách từ bỏ; giọng đồng cảm.", "color": "#C9705A"},
                 {"label": "Cấu trúc đề", "text": "Biết 4,0 · Hiểu 3,0 · Vận dụng 3,0; đọc hiểu 6,0, viết 4,0.", "color": "#8FB3FF"},
                 {"label": "Thời gian", "text": "90 phút: 5 đọc đề – 45 đọc hiểu – 35 viết – 5 rà soát.", "color": "#C9A227"}]),
    scene("grid",
          "Sáu câu hỏi, và một từ khoá cho mỗi câu để các em nhớ. Câu một: thể thơ. Câu hai: hình ảnh. Câu ba: nhân hoá. "
          "Câu bốn: cảm hứng. Câu năm: dấu câu. Câu sáu: bài học. Khi vào phòng thi, các em chỉ cần nhìn thấy số câu là nhớ ngay từ khoá, "
          "và từ từ khoá ấy, trí nhớ sẽ kéo theo cả câu trả lời. Đây là kỹ thuật gọi là móc neo ký ức.",
          layout="grid", kicker="MỘT TỪ KHOÁ MỖI CÂU", cols=3,
          cells=[{"label": "Câu 1", "text": "**Thể thơ** → bảy chữ, nhịp 4/3.", "color": "#7FB069"},
                 {"label": "Câu 2", "text": "**Hình ảnh** → nắng ửng, khói mơ, mái tranh.", "color": "#7FB069"},
                 {"label": "Câu 3", "text": "**Nhân hoá** → trêu, sang.", "color": "#D9A441"},
                 {"label": "Câu 4", "text": "**Cảm hứng** → yêu thiên nhiên, nhớ quê.", "color": "#D9A441"},
                 {"label": "Câu 5", "text": "**Dấu câu** → gạch đầu dòng, ngoặc kép.", "color": "#D9A441"},
                 {"label": "Câu 6", "text": "**Bài học** → nâng niu khoảnh khắc.", "color": "#C9705A"}]),
    scene("numbered",
          "Mười câu tự kiểm tra. Mình đọc chậm, các em trả lời trong đầu. Một: thể thơ gì? Hai: mấy chữ mỗi dòng? Ba: hai chữ gợi màu nắng? "
          "Bốn: biện pháp ở hai câu về gió và mùa xuân? Năm: cảm hứng chủ đạo? Sáu: câu báo trước chia ly? Bảy: dấu gạch đầu dòng đánh dấu gì? "
          "Tám: bài học ở câu sáu nên gắn với hình ảnh nào? Chín: ba luận điểm phần viết? Mười: giọng điệu bài thuyết phục? "
          "Nếu trả lời đúng từ tám câu, các em đã sẵn sàng. Nếu dưới sáu, hãy xem lại chặng tương ứng.",
          layout="numbered", kicker="MƯỜI CÂU TỰ KIỂM TRA",
          blocks=[{"label": "01", "text": "Thể thơ? → **Bảy chữ (thất ngôn).**"},
                  {"label": "02", "text": "Mấy chữ mỗi dòng? → **Bảy chữ.**"},
                  {"label": "03", "text": "Hai chữ gợi màu nắng? → **“nắng ửng”.**"},
                  {"label": "04", "text": "Biện pháp ở câu 3–4? → **Nhân hoá (“trêu”, “sang”).**"},
                  {"label": "05", "text": "Cảm hứng chủ đạo? → **Yêu thiên nhiên, nhớ quê.**"},
                  {"label": "06", "text": "Câu báo trước chia ly? → **“Có kẻ theo chồng, bỏ cuộc chơi.”**"},
                  {"label": "07", "text": "Gạch đầu dòng đánh dấu gì? → **Lời tự vấn của “khách xa”.**"},
                  {"label": "08", "text": "Bài học gắn với gì? → **Nâng niu khoảnh khắc, nhớ cội nguồn.**"},
                  {"label": "09", "text": "Ba luận điểm phần viết? → **Biểu hiện – lí do – cách từ bỏ.**"},
                  {"label": "10", "text": "Giọng bài thuyết phục? → **Đồng cảm, tôn trọng, khích lệ.**"}]),
    scene("numbered",
          "Một kế hoạch bảy ngày nếu các em còn một tuần. Ngày một: xem lại toàn bộ chặng cấu trúc đề và bài thơ, không viết gì, chỉ đọc và ghi chú. "
          "Ngày hai: làm câu một đến câu ba, viết thật. Ngày ba: câu bốn đến câu sáu, viết thật. Ngày bốn: viết trọn một bài văn trong ba mươi lăm phút. "
          "Ngày năm: chữa bài, sửa đoạn yếu nhất. Ngày sáu: làm lại toàn bộ đề trong chín mươi phút, như thi thật. Ngày bảy: nghỉ, chỉ đọc lại bản đồ kiến thức. "
          "Đừng học bài mới vào ngày bảy. Hãy để trí nhớ sắp xếp những gì đã học.",
          layout="numbered", kicker="KẾ HOẠCH 7 NGÀY",
          blocks=[{"label": "N1", "text": "Đọc và ghi chú cấu trúc đề + mạch cảm xúc bài thơ. Không viết."},
                  {"label": "N2", "text": "Viết thật câu 1–3 (đọc hiểu)."},
                  {"label": "N3", "text": "Viết thật câu 4–6 (đọc hiểu)."},
                  {"label": "N4", "text": "Viết trọn một bài văn thuyết phục trong 35 phút."},
                  {"label": "N5", "text": "Chữa bài; viết lại đoạn yếu nhất; cập nhật bảng tự chấm."},
                  {"label": "N6", "text": "Làm lại toàn đề 90 phút, như thi thật, không tua."},
                  {"label": "N7", "text": "Nghỉ. Chỉ đọc bản đồ kiến thức và mười câu tự kiểm tra."}]),
    scene("advice",
          "Ngày thi, có một giao thức đơn giản. Trước giờ vào phòng mười lăm phút: uống nước, đi vệ sinh, không mở sách. "
          "Trong phòng: đọc đề một lượt, gạch chân từ khoá, ghi giờ cho từng phần ra lề giấy. Làm câu dễ lấy điểm trước. Nếu bí, đánh dấu và đi tiếp. "
          "Khi hết giờ đọc hiểu, dừng đúng kế hoạch để viết. Năm phút cuối, rà soát. Nếu ai đó xong sớm, đừng nộp ngay — hãy dùng thời gian để đọc lại. "
          "Và nhớ: một bài thi tốt là một bài thi có tổ chức, không phải một bài thi dài.",
          layout="advice", kicker="GIAO THỨC NGÀY THI",
          headline="Tổ chức thắng sức lực.",
          body="15 phút trước: uống nước, không mở sách. Trong phòng: đọc đề, ghi giờ cho từng phần, làm câu dễ trước. Năm phút cuối: rà soát. Xong sớm: đọc lại, đừng nộp ngay."),
    practice(8, "Viết **tờ cheat sheet** của riêng em: một trang giấy, những điều em không được quên khi vào phòng thi.",
             ["Sáu từ khoá cho sáu câu hỏi.", "Ba luận điểm phần viết.",
              "Ba lỗi cần tránh.", "Khung giờ 90 phút."],
             narration="Mười phút cuối để các em viết tờ cheat sheet của riêng mình, một trang giấy. "
                       "Đây là tờ giấy các em sẽ đọc lại trước khi vào phòng thi. Hãy viết bằng tay, ngắn, chỉ những gì các em hay quên nhất.",
             kicker="PHIẾU CUỐI · CHEAT SHEET"),
    scene("advice",
          "Lời dặn cuối của mình. Thứ nhất, đừng học thuộc đáp án, hãy học cách nghĩ ra đáp án. Đề năm sau có thể đổi ngữ liệu, nhưng kỹ năng thì không đổi. "
          "Thứ hai, hãy viết ít nhất một bài thuyết phục hoàn chỉnh trước khi thi, trong đúng ba mươi lăm phút. Đôi tay cần được tập, không chỉ cái đầu. "
          "Thứ ba, hãy ngủ đủ trước ngày thi. Một cái đầu tỉnh táo làm bài tốt hơn một cái đầu thuộc nhưng mệt. "
          "Cuối cùng, hãy tin rằng mùa xuân của các em đang chín. Chúc các em bình tĩnh, tự tin, và làm bài hết mình.",
          layout="advice", kicker="LỜI DẶN CUỐI",
          headline="Học cách nghĩ, đừng học thuộc đáp án.",
          body="Viết trọn một bài trong 35 phút. Ngủ đủ trước ngày thi. Bình tĩnh, tự tin, làm hết mình. Mùa xuân của các em đang chín."),
    scene("closing",
          "Cảm ơn các em đã đồng hành cùng mình đến cuối bộ phim. Nếu hôm nay các em học được một điều, hãy áp dụng nó vào bài viết đầu tiên của mình. "
          "Chúc các em một kì thi cuối học kì thật tốt. Hẹn gặp lại ở học kì hai.",
          layout="closing", kicker="KẾT",
          title="MÙA XUÂN CỦA BẠN ĐANG CHÍN",
          body="Đề kiểm tra cuối học kì I · Ngữ văn 10 · Năm học 2026–2027\nChúc các em làm bài thật tốt."),
]))

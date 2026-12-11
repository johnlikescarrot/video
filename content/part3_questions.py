"""PR #3 — the six official questions, each with a full teaching sequence.

For every question: verbatim question card, marking guide, model answer,
deep analysis (3 slides), common traps, comparison, five-question drill,
a model short answer read aloud, and a timed writing pause.
"""
from . import exam
from .kit import scene, practice

CHAPTERS = []

# ---------------------------------------------------------------- intro
CHAPTERS.append(("PHẦN I · ĐỌC HIỂU", "03 · Sáu câu đọc hiểu · Mở đầu", [
    scene("section",
          "Đây là chặng quan trọng nhất của bộ phim. Chúng ta sẽ đi qua sáu câu hỏi chính thức của đề, theo đúng thứ tự trong đề thi. "
          "Với mỗi câu, mình sẽ làm bốn việc: thứ nhất, đọc nguyên văn câu hỏi và để các em tự trả lời; thứ hai, đưa hướng dẫn chấm của giáo viên; "
          "thứ ba, phân tích sâu những gì cần hiểu đằng sau câu trả lời; thứ tư, đưa đáp án tham khảo và bài luyện tập. "
          "Các em hãy chuẩn bị giấy, và thật sự viết cho từng câu. Sáu câu này chiếm sáu điểm, tức là sáu mươi phần trăm bài thi.",
          layout="section", section_no="III", kicker="PHẦN I · SÁU CÂU HỎI",
          title="SÁU CÂU HỎI",
          subtitle="Từ nhận biết đến vận dụng · 6,0 điểm",
          body="Mỗi câu: câu hỏi nguyên văn → hướng dẫn chấm → phân tích sâu → đáp án tham khảo → luyện tập. Tổng cộng bốn mươi hai slide giảng.",
          points="Mức độ Biết 3,0 · Hiểu 2,0 · Vận dụng 1,0"),
    scene("grid",
          "Trước khi vào câu một, hãy nhìn lại bản đồ sáu câu hỏi. Câu một và hai là mức Biết, tổng một điểm. Câu ba, bốn, năm là mức Hiểu, tổng ba điểm. "
          "Câu sáu là Vận dụng, một điểm. Một chiến lược rất thực tế: nếu các em chỉ còn ba mươi phút, hãy lấy trọn câu một, hai, ba, bốn, năm trước. "
          "Còn mười lăm phút cho câu sáu và phần viết. Đó là cách phân bổ an toàn nhất. Nhưng nếu các em có đủ chín mươi phút, hãy làm từ tốn từng câu, "
          "vì câu nào cũng có điểm dễ và điểm khó riêng.",
          layout="grid", kicker="BẢN ĐỒ SÁU CÂU", cols=3,
          cells=[{"label": "Câu 1 · 0,5", "text": "Thể thơ — nhận diện thuần túy, trả lời trong một câu.", "color": "#7FB069"},
                 {"label": "Câu 2 · 0,5", "text": "Hình ảnh thiên nhiên khổ 1 — chỉ ra, không cần phân tích.", "color": "#7FB069"},
                 {"label": "Câu 3 · 1,0", "text": "Nhân hoá trong hai câu thơ — gọi tên, chỉ chữ, nêu hiệu quả.", "color": "#D9A441"},
                 {"label": "Câu 4 · 1,0", "text": "Cảm hứng chủ đạo — hai vế: nêu cảm hứng, lí giải.", "color": "#D9A441"},
                 {"label": "Câu 5 · 1,0", "text": "Dấu gạch đầu dòng và ngoặc kép — chỉ ra và phân tích.", "color": "#D9A441"},
                 {"label": "Câu 6 · 1,0", "text": "Bài học — đoạn 5–7 câu, gắn với bài thơ.", "color": "#C9705A"}]),
    scene("advice",
          "Một lời nhắc quan trọng trước khi bắt đầu: đề bài ở đây chính là đề thật. Câu chữ được ghi nguyên văn. "
          "Khi các em làm bài, hãy trả lời đúng câu chữ đó. Ví dụ câu hai hỏi chỉ ra những từ ngữ, hình ảnh tiêu biểu. Đề không hỏi phân tích, "
          "nên các em chỉ cần chỉ ra và có thể giải thích rất ngắn. Ngược lại, câu ba hỏi phân tích tác dụng, thì bắt buộc phải có lí lẽ. "
          "Đọc đúng đề là kỹ năng đầu tiên, và cũng là kỹ năng dễ rèn nhất.",
          layout="advice", kicker="NGUYÊN TẮC LÀM BÀI",
          headline="Đề hỏi gì, trả lời đúng cái đó.",
          body="“Chỉ ra” khác “phân tích”, “nêu” khác “vì sao”. Trước mỗi câu, hãy gạch chân động từ chỉ yêu cầu trong đề. Đó là chìa khoá để ăn trọn điểm."),
]))

# ---------------------------------------------------------------- per-question builder
def build_question(q, n, prev_topic, next_topic):
    tag = q["tag"]
    pts = q["points"]
    blocks = []

    # 1. the verbatim question
    blocks.append(scene("question",
        f"Đây là câu hỏi chính thức số {n} của đề kiểm tra. Nguyên văn: {q['text']} "
        "Hãy tạm dừng video ít nhất hai phút, tự viết câu trả lời của mình ra giấy, rồi bật lại để so sánh với hướng dẫn. "
        "Đừng bỏ qua bước tự viết này, vì đó là lúc các em thật sự học.",
        label=q["num"], num=q["num"], text=q["text"], tag=tag, points=pts,
        dots=(6, n), kicker=f"PHẦN I · ĐỌC HIỂU · CÂU {n}"))

    # 2. what the marker wants
    blocks.append(scene("numbered",
        f"Câu {n} thuộc mức độ {tag.lower()}, {pts}. Điều đầu tiên cần hiểu là giám khảo chấm gì. " +
        " ".join(q["key_points"]) +
        " Hãy xem đây như một danh sách kiểm tra. Khi viết xong, các em tự đọc lại và đánh dấu xem mình đã có đủ các ý này chưa. "
        "Thiếu ý nào, bổ sung ý đó. Đây là cách nhanh nhất để không mất điểm oan.",
        label="Hướng dẫn chấm", layout="numbered",
        kicker=f"HƯỚNG DẪN CHẤM · CÂU {n} · {pts.upper()}",
        blocks=[{"label": f"{j+1:02d}", "text": kp} for j, kp in enumerate(q["key_points"])]))

    # 3. the model answer, read aloud
    blocks.append(scene("advice",
        f"Đây là đáp án tham khảo cho câu {n}. Mình đọc chậm để các em nghe cách diễn đạt. {q['answer']} "
        "Các em lưu ý ba điều trong đáp án này: một, câu trả lời mở bằng đúng yêu cầu của đề; hai, có dẫn chứng cụ thể từ bài thơ; "
        "ba, kết câu gọn và không lan man. Hãy học cách diễn đạt, đừng học thuộc lòng. Khi vào phòng thi, các em sẽ viết bằng lời của mình.",
        label="Đáp án tham khảo", layout="advice", kicker=f"ĐÁP ÁN THAM KHẢO · CÂU {n}",
        headline=f"Câu {n} · {tag} · {pts}",
        body=q["answer"]))

    # 4-6. deep analysis, one slide per point so each gets its own narration beat
    for j, (head, body) in enumerate(q["analysis"], start=1):
        blocks.append(scene("numbered",
            f"Phân tích sâu, ý thứ {j}. {head} {body} "
            "Các em không cần chép phần này vào bài, nhưng hãy nghe để hiểu vì sao đáp án lại viết như vậy. "
            "Khi hiểu được lí do, các em sẽ tự tin hơn khi gặp một đề khác có cùng dạng câu hỏi.",
            label=f"Phân tích {j}",
            layout="numbered",
            kicker=f"PHÂN TÍCH SÂU · CÂU {n} · Ý {j}",
            blocks=[{"label": f"{j:02d}", "text": f"**{head}** {body}"},
                    {"label": "→", "text": "Áp dụng: khi viết, hãy dùng chính cách lí giải này cho câu trả lời của em."}]))

    # 7. traps and comparison
    blocks.append(scene("advice",
        f"Bây giờ là phần cảnh báo cho câu {n}. Lỗi thường gặp: {q['traps']} "
        "Cách phòng tránh rất đơn giản: sau khi viết xong, hãy đọc lại câu trả lời và tự hỏi, mình đã chỉ ra dẫn chứng chưa, "
        "mình có trả lời đúng động từ của đề không, và mình có viết quá dài so với số điểm không. Ba câu hỏi tự kiểm tra đó sẽ cứu các em rất nhiều điểm.",
        label="Bẫy & so sánh", layout="advice", kicker=f"CẢNH BÁO · CÂU {n}",
        headline="Ba câu tự kiểm tra trước khi sang câu tiếp.",
        body=q["traps"] + "\n\nLiên hệ mở rộng: " + q["compare"]))

    # 8. five-question drill
    blocks.append(scene("grid",
        f"Luyện tập nhanh cho câu {n}. Mình đọc năm câu hỏi, các em tự trả lời trong đầu hoặc viết tắt ra giấy. " +
        " ".join(f"{qq} Trả lời: {aa}" for qq, aa in q["quiz"]) +
        " Nếu các em trả lời đúng từ bốn câu trở lên, phần kiến thức này đã chắc. Nếu sai nhiều, hãy xem lại phần hướng dẫn chấm và phần phân tích sâu.",
        label="Luyện tập nhanh", layout="grid", cols=2,
        kicker=f"LUYỆN TẬP · CÂU {n}",
        cells=[{"label": f"Hỏi {k+1}", "text": qq, "color": "#C9A227"} for k, (qq, aa) in enumerate(q["quiz"])]))

    # 9. timed writing
    blocks.append(practice(2, f"Viết câu trả lời của em cho **câu {n}** ({pts}) ra giấy, đúng độ dài đề cho phép.",
        ["Mở bằng đúng động từ của đề.", "Có dẫn chứng từ ngữ liệu.",
         "Đủ các ý trong hướng dẫn chấm."],
        narration=f"Bây giờ là phiếu luyện tập cho câu {n}. Hai phút để các em viết thật. "
                  "Hãy đặt đồng hồ và viết như đang trong phòng thi. Khi bốn phút kết thúc, các em tự chấm bằng ba tiêu chí trên màn hình.",
        kicker=f"PHIẾU LUYỆN TẬP · CÂU {n}"))

    # 10. transition
    if next_topic:
        blocks.append(scene("advice",
            f"Câu {n} đã xong. Trước khi sang {next_topic}, hãy tự nhắc mình một câu: {q['key_points'][0]} "
            "Nếu các em nhớ được câu này, các em đã giữ được phần lớn điểm cho dạng câu hỏi này. "
            "Hãy nghỉ mười giây, rồi chúng ta đi tiếp.",
            label="Chuyển câu", layout="advice", kicker="CHUYỂN CÂU",
            headline=f"Đã xong câu {n}.",
            body="Tự nhắc: " + q["key_points"][0] + " Nghỉ mười giây rồi đi tiếp."))
    return blocks


TOPICS = {1: "câu hai, câu hỏi về hình ảnh thiên nhiên", 2: "câu ba, câu hỏi về biện pháp tu từ",
          3: "câu bốn, câu hỏi về cảm hứng chủ đạo", 4: "câu năm, câu hỏi về dấu câu",
          5: "câu sáu, câu hỏi vận dụng", 6: None}

for idx, q in enumerate(exam.QUESTIONS, start=1):
    label = f"03 · Câu {idx}"
    CHAPTERS.append((f"CÂU {idx}", label, build_question(q, idx, None, TOPICS[idx])))

# ---------------------------------------------------------------- question-type handbook
CHAPTERS.append(("SỔ TAY DẠNG CÂU", "03 · Sổ tay dạng câu hỏi", [
    scene("section",
          "Trước khi rời phần đọc hiểu, mình muốn trang bị thêm cho các em một cuốn sổ tay nhỏ: các dạng câu hỏi có thể gặp trong bài đọc hiểu thơ. "
          "Đề năm nay hỏi sáu câu, nhưng đề năm sau có thể đổi. Cái không đổi là các dạng câu hỏi. Nếu các em nhận diện được dạng, các em sẽ biết cách trả lời. "
          "Chúng ta đi qua bảy dạng phổ biến nhất, mỗi dạng kèm một công thức trả lời.",
          layout="section", section_no="III", kicker="SỔ TAY",
          title="BẢY DẠNG CÂU HỎI",
          subtitle="Công thức trả lời cho từng dạng",
          body="Dạng câu hỏi → động từ yêu cầu → cấu trúc trả lời → lỗi thường gặp.",
          points="Nhận diện · Công thức · Luyện"),
    scene("numbered",
          "Dạng thứ nhất: dạng nhận diện hình thức. Đề hỏi thể thơ, bố cục, nhân vật trữ tình, đối tượng trữ tình. Công thức: gọi tên, nêu dấu hiệu, thế là đủ. "
          "Dạng thứ hai: dạng chỉ ra hình ảnh, từ ngữ. Công thức: liệt kê đúng, không phân tích, có thể chia nhóm. "
          "Dạng thứ ba: dạng biện pháp tu từ. Công thức: gọi tên, chỉ chữ thể hiện, phân tích cách hoạt động, nêu hiệu quả. "
          "Bốn dạng còn lại là cảm hứng, dấu câu, liên hệ và bài học. Mỗi dạng có một khung riêng, chúng ta sẽ đi vào từng dạng ngay sau đây.",
          layout="numbered", kicker="BẢY DẠNG · TỔNG QUAN",
          blocks=[{"label": "01", "text": "**Nhận diện hình thức:** thể thơ, bố cục, nhân vật trữ tình → gọi tên + dấu hiệu."},
                  {"label": "02", "text": "**Chỉ ra hình ảnh, từ ngữ:** → liệt kê đúng, không lan sang phân tích."},
                  {"label": "03", "text": "**Biện pháp tu từ:** → gọi tên + chỉ chữ + cách hoạt động + hiệu quả."},
                  {"label": "04", "text": "**Cảm hứng, chủ đề:** → nêu + chứng minh bằng hai dẫn chứng + đánh giá."},
                  {"label": "05", "text": "**Dấu câu, nhịp, vần:** → chỉ vị trí + hiệu quả nghệ thuật + tác động tới cảm xúc."},
                  {"label": "06", "text": "**Liên hệ, so sánh:** → nêu điểm chung + điểm khác + lí giải nguyên nhân."},
                  {"label": "07", "text": "**Bài học, ứng dụng:** → nêu bài học + lí giải từ văn bản + liên hệ bản thân."}]),
    scene("columns",
          "Chúng ta đi sâu vào dạng thứ ba, dạng biện pháp tu từ, vì đây là dạng chiếm nhiều điểm nhất trong các đề thơ. Bốn bước: một, gọi đúng tên. "
          "Hai, chỉ ra từ ngữ thể hiện. Ba, phân tích cách biện pháp ấy hoạt động, tức là nó biến cái gì thành cái gì. Bốn, nêu hiệu quả với hình ảnh và với cảm xúc. "
          "Ví dụ với nhân hoá trong bài của chúng ta: gọi tên nhân hoá; chỉ chữ trêu và sang; phân tích gió thành đứa trẻ, xuân thành người khách; "
          "hiệu quả là thiên nhiên có hồn, gợi sự tinh nghịch và sự chuyển mình êm ái của mùa xuân.",
          layout="columns", kicker="DẠNG 3 · BIỆN PHÁP TU TỪ",
          cols=[{"head": "Bước 1–2", "body": "Gọi tên biện pháp; trích đúng chữ thể hiện. Sai tên là mất cả câu, nên hãy đọc kỹ: nhân hoá, so sánh, ẩn dụ, hoán dụ, điệp, đảo ngữ.", "color": "#7FB069"},
                {"head": "Bước 3", "body": "Phân tích cách hoạt động: biện pháp biến A thành B như thế nào? Chỉ ra cơ chế, không chỉ nêu tên.", "color": "#D9A441"},
                {"head": "Bước 4", "body": "Hiệu quả hai lớp: hiệu quả hình ảnh (gợi được gì) và hiệu quả cảm xúc (nói được tình cảm gì của tác giả).", "color": "#C9705A"}]),
    scene("columns",
          "Dạng thứ bảy, dạng bài học, là dạng nhiều bạn sợ nhất nhưng thực ra lại dễ ăn điểm nhất nếu làm đúng cấu trúc. Ba bước: một, nêu bài học bằng một câu khẳng định. "
          "Hai, lí giải vì sao bài thơ gợi ra bài học ấy, gắn với một hình ảnh cụ thể. Ba, liên hệ bản thân bằng một hành động nhỏ, cụ thể. "
          "Đừng viết những câu chung chung như phải sống đẹp, phải yêu quê hương. Hãy viết cụ thể: tuần này mình sẽ gọi cho bà, "
          "mình sẽ dậy sớm hơn để nhìn buổi sáng, mình sẽ ghi lại ba kỷ niệm tuổi thơ. Càng cụ thể, điểm càng cao.",
          layout="columns", kicker="DẠNG 7 · BÀI HỌC",
          cols=[{"head": "Nêu", "body": "Một câu khẳng định bài học, gắn với nội dung bài thơ. Ví dụ: bài thơ dạy ta biết nâng niu khoảnh khắc.", "color": "#7FB069"},
                {"head": "Lí giải", "body": "Vì sao bài thơ gợi điều đó? Dẫn một hình ảnh: nắng ửng, bóng xuân sang, sực nhớ làng.", "color": "#D9A441"},
                {"head": "Liên hệ", "body": "Một hành động nhỏ, cụ thể, có thể làm ngay trong tuần này. Đây là phần tạo khác biệt.", "color": "#C9705A"}]),
    scene("advice",
          "Một mẹo tổng hợp cho cả sáu câu: hãy học thuộc năm câu mở đầu. Mở đầu cho dạng nhận diện: bài thơ viết theo thể… Mở đầu cho dạng chỉ ra: "
          "những từ ngữ, hình ảnh tiêu biểu là… Mở đầu cho dạng biện pháp: tác giả đã sử dụng biện pháp… Mở đầu cho dạng cảm hứng: cảm hứng chủ đạo của bài thơ là… "
          "Mở đầu cho dạng bài học: từ bài thơ, em rút ra bài học… Năm câu mở đầu này giúp các em không mất thời gian suy nghĩ cách vào bài, "
          "và giúp giám khảo thấy ngay là em trả lời đúng hướng.",
          layout="advice", kicker="MẸO TỔNG HỢP",
          headline="Năm câu mở đầu cho năm dạng câu hỏi.",
          body="“Bài thơ viết theo thể…” · “Những từ ngữ, hình ảnh tiêu biểu là…” · “Tác giả đã sử dụng biện pháp…” · “Cảm hứng chủ đạo của bài thơ là…” · “Từ bài thơ, em rút ra bài học…”"),
    practice(6, "Chọn **hai dạng câu hỏi** trong sổ tay và viết hai câu trả lời mẫu (mỗi câu 3–5 dòng) cho bài Mùa xuân chín.",
             ["Mỗi câu mở bằng đúng công thức của dạng.", "Có ít nhất một dẫn chứng từ bài thơ.",
              "Không vượt quá số điểm cho phép."],
             narration="Phiếu luyện tập cuối chặng: tám phút để các em chọn hai dạng câu hỏi trong sổ tay và viết hai câu trả lời mẫu. "
                       "Hãy chọn những dạng các em còn yếu nhất. Tám phút này sẽ cho các em biết mình cần ôn thêm gì.",
             kicker="PHIẾU LUYỆN TẬP · SỔ TAY DẠNG CÂU"),
]))

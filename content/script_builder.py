"""Assembles the complete film script from the content parts.

Timeline contract: every part exports CHAPTERS = [(chapter_name, chapter_label, [scene,...])].
Scene dict: kind (renderer), narration (speech), optional hold (silent seconds),
plus arbitrary slide metadata (kicker, blocks, cols, ...).
"""
from . import exam
from .import_safe import optional_parts
from .kit import scene, practice


def _opening():
    return ("MỞ ĐẦU", "00 · Mở đầu", [
        scene("title",
              "Chào mừng các em đến với bộ phim ôn thi cuối học kì Một, môn Ngữ văn lớp Mười, "
              "năm học hai nghìn không trăm hai mươi sáu, hai nghìn không trăm hai mươi bảy. "
              "Mình tên là Mai. Trong suốt bộ phim này, mình sẽ cùng các em đi qua trọn vẹn đề kiểm tra "
              "cuối học kì: đọc hiểu bài thơ Mùa xuân chín của Hàn Mặc Tử, và phần viết bài văn nghị luận "
              "thuyết phục. Không chỉ đọc đáp án, chúng ta sẽ học cách nghĩ trước mỗi câu hỏi, cách nhận diện "
              "mức độ điểm, và cách viết để đạt từng phần điểm một cách chắc chắn.",
              title="ĐỀ KIỂM TRA CUỐI HỌC KỲ I",
              subtitle="Môn Ngữ văn · Lớp 10 · Năm học 2026–2027",
              kicker="Kỳ thi cuối học kì I",
              meta_line="Thời gian làm bài 90 phút · Tự luận 100% · Cấu trúc 4–3–3 theo bản đặc tả"),
        scene("grid",
              "Trước khi vào bài, chúng ta nhìn vào tấm bản đồ của cả bộ phim. Bộ phim có sáu chặng. "
              "Chặng một, làm quen với cấu trúc đề và cách dùng bộ phim. "
              "Chặng hai, đọc kỹ bài thơ: bối cảnh, từng khổ, và tay nghề của Hàn Mặc Tử. "
              "Chặng ba, sáu câu hỏi đọc hiểu, mỗi câu có hướng dẫn chấm, phân tích và luyện tập. "
              "Chặng bốn, phần viết bốn điểm. Chặng năm, luyện đề tổng hợp trong điều kiện có thời gian. "
              "Chặng sáu, ôn nhanh và tổng kết. Các em có thể xem theo thứ tự, hoặc nhảy đến chặng mình cần.",
              label="Bản đồ bài học", layout="grid", kicker="BẢN ĐỒ BỘ PHIM", cols=3,
              cells=[{"label": "01", "text": "Cấu trúc đề & cách dùng phim", "color": "#7FB069"},
                     {"label": "02", "text": "Mùa xuân chín: bối cảnh, từng khổ, nghệ thuật", "color": "#8FB3FF"},
                     {"label": "03", "text": "Sáu câu đọc hiểu (6,0 điểm)", "color": "#D9A441"},
                     {"label": "04", "text": "Viết: nghị luận thuyết phục (4,0 điểm)", "color": "#C9705A"},
                     {"label": "05", "text": "Luyện đề tổng hợp có thời gian", "color": "#C9A227"},
                     {"label": "06", "text": "Ôn nhanh & tổng kết", "color": "#7FB069"}]),
        scene("numbered",
              "Các em nên dùng bộ phim thế nào cho hiệu quả? Thứ nhất, đừng cố nghe liền một mạch. "
              "Hãy chia theo chặng: mỗi chặng từ hai mươi đến bốn mươi phút, rồi dừng lại tự trả lời câu hỏi trong đề trước khi nghe đáp án. "
              "Thứ hai, hãy chuẩn bị giấy bút: có những đoạn mình sẽ đọc chậm để các em chép lại dàn ý, và có những phiếu luyện tập đếm ngược để các em viết tại chỗ. "
              "Thứ ba, phần cuối có mục luyện đề tổng hợp, hãy tự chấm mình bằng các tiêu chí đã nêu. Nếu chỉ nghe mà không viết, "
              "các em sẽ quên rất nhanh. Ngược lại, nếu vừa nghe vừa viết, một buổi tối của các em có thể bằng cả tuần ôn tập.",
              label="Cách dùng bộ phim này", layout="numbered", kicker="HƯỚNG DẪN",
              blocks=[{"label": "01", "text": "Chia theo chặng, mỗi chặng 20–40 phút; tự trả lời trước khi nghe đáp án."},
                      {"label": "02", "text": "Chuẩn bị giấy bút: chép dàn ý khi được đọc chậm, viết tại chỗ trong các phiếu luyện tập có đếm ngược."},
                      {"label": "03", "text": "Tự chấm bằng tiêu chí ở chặng luyện đề; nghe mà không viết thì rất mau quên."}]),
        scene("advice",
              "Trước khi bấm nút, hãy chuẩn bị ba thứ. Một: đề bài hoặc một tờ giấy trắng để chép đề. Hai: bút và giấy nháp, vì các em sẽ viết thật. "
              "Ba: một chiếc đồng hồ để tự bấm giờ ở chặng luyện đề. Bộ phim này là một lớp học, không phải một video giải trí. "
              "Nếu các em ngồi yên và nghe, các em sẽ học được nhiều. Nếu các em vừa nghe vừa viết, các em sẽ học được gấp đôi.",
              label="Ba thứ cần có", layout="advice", kicker="CHUẨN BỊ",
              headline="Đây là một lớp học, không phải một video xem cho vui.",
              body="Chuẩn bị: tờ đề hoặc giấy chép đề · bút và giấy nháp · đồng hồ bấm giờ cho chặng luyện đề."),
    ])


def _exam_anatomy():
    return ("CẤU TRÚC ĐỀ", "01 · Cấu trúc đề", [
        scene("section",
              "Chúng ta bắt đầu với phần quan trọng nhất nhưng hay bị bỏ qua: hiểu cấu trúc đề. "
              "Đề kiểm tra cuối học kì một môn Ngữ văn lớp Mười năm nay có hai phần. Phần một, đọc hiểu, chiếm sáu điểm, "
              "gồm sáu câu hỏi trên một ngữ liệu thơ trữ tình hiện đại. Phần hai, viết, chiếm bốn điểm, gồm một câu duy nhất: "
              "viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm. Thời gian làm bài là chín mươi phút. "
              "Hiểu rõ cấu trúc này giúp các em phân bổ thời gian và không bị bất ngờ khi mở đề.",
              label="Cấu trúc đề thi", layout="section", section_no="I", kicker="PHẦN MỘT",
              title="CẤU TRÚC ĐỀ THI",
              subtitle="Đọc hiểu 6,0 điểm · Viết 4,0 điểm · 90 phút",
              body="Ngữ liệu: một văn bản thơ trữ tình hiện đại, trích bốn khổ. Câu hỏi chia theo ba mức độ nhận thức: Biết, Hiểu, Vận dụng.",
              points="Biết 3,0 · Hiểu 2,0 · Vận dụng 1,0"),
        scene("columns",
              "Bản đặc tả của đề dùng một tỉ lệ rất quen thuộc: bốn ba ba. Bốn mươi phần trăm cho mức độ Biết, ba mươi phần trăm cho Hiểu, "
              "ba mươi phần trăm cho Vận dụng. Với thang điểm mười, điều đó nghĩa là bốn điểm Biết, ba điểm Hiểu, ba điểm Vận dụng. "
              "Nhìn vào đây, các em thấy ngay một chiến lược: bốn điểm Biết là phần dễ lấy nhất, chỉ cần nhớ đúng khái niệm và chỉ ra đúng ngữ liệu. "
              "Ba điểm Hiểu đòi hỏi phân tích. Ba điểm Vận dụng đòi hỏi suy nghĩ riêng và kỹ năng viết. Đừng bỏ bốn điểm dễ để dồn sức cho phần khó.",
              label="Ma trận 4–3–3", layout="columns", kicker="MA TRẬN ĐIỂM",
              cols=[{"head": "Biết · 40%", "body": "4,0 điểm. Nhận diện thể thơ, hình ảnh, biện pháp tu từ; xác định đúng vấn đề nghị luận. Phần cần lấy trọn.", "color": "#7FB069"},
                    {"head": "Hiểu · 30%", "body": "3,0 điểm. Phân tích tác dụng của biện pháp nghệ thuật, lí giải cảm hứng, chỉ ra hiệu quả của dấu câu. Cần lí lẽ, không chỉ liệt kê.", "color": "#D9A441"},
                    {"head": "Vận dụng · 30%", "body": "3,0 điểm. Rút bài học, liên hệ bản thân, viết đoạn thuyết phục với giọng điệu phù hợp. Phần phân loại học sinh.", "color": "#C9705A"}]),
        scene("grid",
              "Sáu câu đọc hiểu của đề không ngẫu nhiên. Chúng đi theo một trình tự tăng dần. Câu một hỏi thể thơ, nửa điểm. "
              "Câu hai hỏi hình ảnh tiêu biểu, nửa điểm. Câu ba và câu bốn mỗi câu một điểm, hỏi về biện pháp tu từ và cảm hứng chủ đạo. "
              "Câu năm một điểm, hỏi về dấu câu trong khổ cuối. Câu sáu một điểm, là câu vận dụng, yêu cầu rút bài học. "
              "Nắm được trình tự này, các em biết câu nào làm trước, câu nào cần thời gian. Thông thường, hãy làm câu một đến câu năm trước, "
              "dành câu sáu cho gần cuối, vì câu sáu cần suy nghĩ và viết đoạn.",
              label="Sáu câu đọc hiểu", layout="grid", kicker="TRÌNH TỰ CÂU HỎI", cols=3,
              cells=[{"label": "Câu 1 · 0,5", "text": "Thể thơ của bài thơ.", "color": "#7FB069"},
                     {"label": "Câu 2 · 0,5", "text": "Từ ngữ, hình ảnh miêu tả thiên nhiên.", "color": "#7FB069"},
                     {"label": "Câu 3 · 1,0", "text": "Tác dụng của biện pháp nhân hoá.", "color": "#D9A441"},
                     {"label": "Câu 4 · 1,0", "text": "Cảm hứng chủ đạo; vì sao tươi sáng mà man mác.", "color": "#D9A441"},
                     {"label": "Câu 5 · 1,0", "text": "Hiệu quả của dấu gạch đầu dòng, ngoặc kép.", "color": "#D9A441"},
                     {"label": "Câu 6 · 1,0", "text": "Bài học về cách sống, cách ứng xử.", "color": "#C9705A"}]),
        scene("advice",
              "Trước khi đi vào từng câu, mình muốn điểm ba sai lầm khiến học sinh mất điểm oan. "
              "Sai lầm thứ nhất: trả lời đúng nhưng không gắn với ngữ liệu. Ví dụ hỏi biện pháp tu từ, các em nói nhân hoá là gì, nhưng không chỉ ra chữ nào nhân hoá. Giám khảo cần dẫn chứng. "
              "Sai lầm thứ hai: câu nửa điểm viết thành đoạn văn dài nửa trang, vừa mất thời gian vừa dễ lạc. Hãy trả lời đúng độ dài đề hỏi. "
              "Sai lầm thứ ba: bỏ trắng câu vận dụng vì sợ sai. Câu vận dụng chấm theo ý, chỉ cần lập luận hợp lí là có điểm. Bỏ trắng là mất chắc chắn.",
              label="Ba sai lầm hay mất điểm", layout="advice", kicker="CẢNH BÁO",
              headline="Đúng ý mà thiếu dẫn chứng vẫn mất điểm.",
              body="Ba lỗi phổ biến: (1) nói khái niệm mà không chỉ ra từ ngữ trong bài; (2) viết quá dài ở câu 0,5 điểm; (3) bỏ trắng câu vận dụng."),
        scene("numbered",
              "Một quy trình chín mươi phút hợp lí trông như thế này. Năm phút đầu, đọc toàn bộ đề và ngữ liệu, gạch chân các từ khoá của câu hỏi. "
              "Bốn mươi lăm phút tiếp theo, làm phần đọc hiểu từ câu một đến câu năm, mỗi câu khoảng năm đến bảy phút, còn lại dành cho câu sáu. "
              "Ba mươi lăm phút cho phần viết: năm phút lập dàn ý, hai mươi lăm phút viết, năm phút đọc lại và sửa lỗi chính tả. "
              "Năm phút cuối, rà soát toàn bài, kiểm tra số câu của câu sáu, kiểm tra xưng hô và dấu câu. Hãy tập đúng khung giờ này ít nhất hai lần trước khi thi.",
              label="Quy trình 90 phút", layout="numbered", kicker="PHÂN BỔ THỜI GIAN",
              blocks=[{"label": "05'", "text": "Đọc đề, gạch chân từ khoá, xác định mức độ và số điểm từng câu."},
                      {"label": "45'", "text": "Đọc hiểu câu 1–5 (mỗi câu 5–7 phút) và câu 6 (đoạn 5–7 câu)."},
                      {"label": "35'", "text": "Phần viết: 5' dàn ý, 25' viết, 5' đọc lại và sửa lỗi."},
                      {"label": "05'", "text": "Rà soát: đếm câu, kiểm xưng hô, dấu câu, chính tả, bố cục 3 phần."}]),
        practice(3, "Viết ra giấy: **ba điều** em sẽ làm khác đi khi mở đề thi thật, dựa trên cấu trúc và ma trận vừa học.",
                 ["Một việc về phân bổ thời gian.", "Một việc về trình tự làm câu.",
                  "Một việc để tránh mất điểm oan."],
                 narration="Bây giờ là một phiếu nhỏ: ba phút để các em viết ra giấy ba điều mình sẽ làm khác đi khi mở đề thi thật. "
                           "Hãy dừng video lại và viết thật. Ba phút này là của các em.",
                 kicker="PHIẾU LUYỆN TẬP · CẤU TRÚC ĐỀ"),
    ])


def official_questions():
    """The verbatim exam questions with their full teaching sequence."""
    out = []
    for i, q in enumerate(exam.QUESTIONS):
        n = i + 1
        out.append(scene("question",
            f"Đây là câu hỏi chính thức số {n} của đề. Đề hỏi: {q['text']} "
            "Hãy tạm dừng video, tự viết câu trả lời của các em ra giấy trong khoảng hai phút, rồi bật lại để so sánh với hướng dẫn.",
            label=q["num"], num=q["num"], text=q["text"], tag=q["tag"],
            points=q["points"], dots=(6, n), kicker=f"PHẦN I · ĐỌC HIỂU · CÂU {n}"))
        out.append(scene("numbered",
            f"Hướng dẫn chấm cho {q['num'].lower()}. " + " ".join(q["key_points"]) +
            " Khi viết, các em nên triển khai đúng thứ tự các ý này, mỗi ý một đến hai câu, và luôn gắn với ngữ liệu của bài thơ.",
            label="Hướng dẫn chấm", layout="numbered",
            kicker="HƯỚNG DẪN CHẤM · " + q["points"].upper(),
            blocks=[{"label": f"{j+1:02d}", "text": kp} for j, kp in enumerate(q["key_points"])]))
        out.append(scene("grid",
            f"Bây giờ chúng ta phân tích sâu {q['num'].lower()}. " +
            " ".join(f"{a} {b}" for a, b in q["analysis"]) +
            " Các em chú ý: phần phân tích này không cần chép vào bài, nhưng nó là nền để các em viết câu trả lời có chiều sâu, "
            "đặc biệt khi cô giáo chấm theo hướng mở.",
            label="Phân tích chi tiết", layout="grid", cols=2,
            cells=[{"label": "Luận điểm", "text": a, "color": "#D9A441"} for a, b in q["analysis"]] +
                  [{"label": "Lí giải", "text": b, "color": "#7FB069"} for a, b in q["analysis"]][:2],
            kicker="PHÂN TÍCH SÂU · " + q["num"].upper()))
        out.append(scene("advice",
            "Với câu hỏi này, có một số lỗi rất dễ mắc. " + q["traps"] + " "
            "Cách phòng tránh: trước khi viết, các em gạch chân từ khoá trong đề, xác định đề hỏi gì, và sau khi viết, đọc lại để chắc rằng câu trả lời có đủ dẫn chứng. "
            "Hãy nhớ: một câu trả lời tốt là câu trả lời trả lời đúng câu hỏi, không phải câu trả lời dài nhất.",
            label="Lỗi thường gặp", layout="advice",
            kicker="LỖI THƯỜNG GẶP · " + q["num"].upper(),
            headline="Đọc kỹ đề trước khi viết hai phút.",
            body=q["traps"] + " Liên hệ mở rộng: " + q["compare"]))
        out.append(scene("grid",
            f"Luyện tập nào. Mình sẽ đọc năm câu hỏi nhanh, các em tự trả lời trong đầu trước khi nghe đáp án. " +
            " ".join(f"{qq} … {aa}" for qq, aa in q["quiz"]) +
            " Nếu các em trả lời đúng từ bốn câu trở lên, phần này đã ổn. Nếu sai nhiều, hãy quay lại phần hướng dẫn chấm một lần nữa.",
            label="Luyện tập", layout="grid", cols=2,
            cells=[{"label": f"Hỏi {j+1}", "text": qq, "color": "#C9A227"} for j, (qq, aa) in enumerate(q["quiz"])],
            kicker="LUYỆN TẬP · " + q["num"].upper()))
        out.append(scene("advice",
            f"Đây là đáp án tham khảo cho {q['num'].lower()}, viết theo kiểu bài thi. {q['answer']} "
            "Các em không cần chép nguyên văn; hãy học cách diễn đạt, cách nêu dẫn chứng, và cách kết câu. "
            "Sau khi nghe, hãy viết lại câu trả lời bằng lời của mình trong thời gian đề cho phép.",
            label="Đáp án tham khảo", layout="advice", kicker="ĐÁP ÁN THAM KHẢO",
            headline=q["num"] + " · " + q["tag"] + " · " + q["points"],
            body=q["answer"]))
    return out


def build():
    chapters = [_opening(), _exam_anatomy()]
    from . import part2_poem
    chapters.extend(part2_poem.CHAPTERS)
    for part in optional_parts():
        chapters.extend(part.CHAPTERS)
    return chapters

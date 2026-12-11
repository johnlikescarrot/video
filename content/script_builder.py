"""Builds the complete film script as a timeline of scenes.

Each scene = one slide + one narration clip. Durations are *measured from the
generated audio*, so the total runtime is the sum of real speech, not an
estimate."""
from . import exam

CHAPTERS = []


def scene(kind, label, narration, **meta):
    meta.setdefault("title", label)
    return {"kind": kind, "label": label, "narration": narration, **meta}


def build():
    """Return list of chapters; each chapter has scenes."""
    ch = []

    # ------------------------------------------------------------ 0. Opening
    scenes = [
        scene("title", "Mở đầu",
              "Chào mừng các em đến với bộ phim ôn thi cuối học kì Một, môn Ngữ văn lớp Mười, "
              "năm học hai nghìn không trăm hai mươi sáu, hai nghìn không trăm hai mươi bảy. "
              "Mình tên là Mai. Trong ba tiếng tới, mình sẽ cùng các em đi qua trọn vẹn đề kiểm tra "
              "cuối học kì: đọc hiểu bài thơ Mùa xuân chín của Hàn Mặc Tử, và phần viết bài văn nghị luận "
              "thuyết phục. Không chỉ đọc đáp án, chúng ta sẽ học cách nghĩ trước mỗi câu hỏi, cách nhận diện "
              "mức độ điểm, và cách viết để đạt từng phần điểm một cách chắc chắn.",
              layout="title", title="ĐỀ KIỂM TRA CUỐI HỌC KỲ I",
              subtitle="Môn Ngữ văn · Lớp 10 · Năm học 2026–2027",
              kicker="Kỳ thi cuối học kì I",
              meta_line="Thời gian làm bài 90 phút · Tự luận 100% · Cấu trúc 4–3–3 theo bản đặc tả"),
        scene("grid", "Bản đồ bài học",
              "Trước khi vào bài, chúng ta nhìn vào tấm bản đồ của cả bộ phim. Bộ phim có bốn chặng. "
              "Chặng một, làm quen với cấu trúc đề: ma trận bốn ba ba, và những gì giám khảo chấm điểm trông đợi. "
              "Chặng hai, phần đọc hiểu: sáu câu hỏi, sáu điểm, đi từ thể thơ, hình ảnh, biện pháp tu từ, cảm hứng, "
              "đến dấu câu và bài học rút ra. Chặng ba, phần viết: bốn điểm dành cho bài văn thuyết phục từ bỏ một thói quen. "
              "Chặng bốn, luyện tập và tổng kết: chúng ta sẽ ráp lại toàn bộ kỹ năng thành một quy trình làm bài trong chín mươi phút.",
              layout="grid", kicker="BẢN ĐỒ BỘ PHIM", cols=4,
              cells=[{"label": "01", "text": "Cấu trúc đề & ma trận điểm", "color": "#7FB069"},
                     {"label": "02", "text": "Đọc hiểu Mùa xuân chín (6,0)", "color": "#D9A441"},
                     {"label": "03", "text": "Viết: thuyết phục (4,0)", "color": "#C9705A"},
                     {"label": "04", "text": "Luyện tập & tổng kết", "color": "#C9A227"}]),
        scene("numbered", "Cách dùng bộ phim này",
              "Các em nên dùng bộ phim thế nào cho hiệu quả? Thứ nhất, đừng cố nghe liền một mạch ba tiếng. "
              "Hãy chia theo chặng: mỗi chặng từ hai mươi đến bốn mươi phút, rồi dừng lại tự trả lời câu hỏi trong đề trước khi nghe đáp án. "
              "Thứ hai, hãy chuẩn bị giấy bút: có những đoạn mình sẽ đọc chậm để các em chép lại dàn ý. "
              "Thứ ba, phần cuối có mục luyện tập, hãy tự chấm mình bằng các tiêu chí đã nêu. Nếu chỉ nghe mà không viết, "
              "các em sẽ quên rất nhanh. Ngược lại, nếu vừa nghe vừa viết, một buổi tối của các em có thể bằng cả tuần ôn tập.",
              layout="numbered", kicker="HƯỚNG DẪN",
              blocks=[{"label": "01", "text": "Chia theo chặng, đừng nghe liền mạch – mỗi chặng 20–40 phút, dừng lại tự trả lời trước khi nghe đáp án."},
                      {"label": "02", "text": "Chuẩn bị giấy bút: có đoạn đọc chậm để chép dàn ý, có đoạn dành cho các em tự viết."},
                      {"label": "03", "text": "Tự chấm bằng tiêu chí ở phần cuối; nghe mà không viết thì rất mau quên."}]),
    ]
    ch.append(("MỞ ĐẦU", "00 · Mở đầu", scenes))

    # ------------------------------------------------------------ 1. Exam anatomy
    scenes = [
        scene("section", "Cấu trúc đề thi",
              "Chúng ta bắt đầu với phần quan trọng nhất nhưng hay bị bỏ qua: hiểu cấu trúc đề. "
              "Đề kiểm tra cuối học kì một môn Ngữ văn lớp Mười năm nay có hai phần. Phần một, đọc hiểu, chiếm sáu điểm, "
              "gồm sáu câu hỏi trên một ngữ liệu thơ trữ tình hiện đại. Phần hai, viết, chiếm bốn điểm, gồm một câu duy nhất: "
              "viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm. Thời gian làm bài là chín mươi phút. "
              "Hiểu rõ cấu trúc này giúp các em phân bổ thời gian và không bị bất ngờ khi mở đề.",
              layout="section", section_no="I", kicker="PHẦN MỘT", title="CẤU TRÚC ĐỀ THI",
              subtitle="Đọc hiểu 6,0 điểm · Viết 4,0 điểm · 90 phút",
              body="Ngữ liệu: một văn bản thơ trữ tình hiện đại. Câu hỏi đọc hiểu chia theo ba mức độ nhận thức: Biết, Hiểu, Vận dụng.",
              points="Biết 3,0 · Hiểu 2,0 · Vận dụng 1,0"),
        scene("columns", "Ma trận 4–3–3",
              "Bản đặc tả của đề dùng một tỉ lệ rất quen thuộc: bốn ba ba. Bốn mươi phần trăm cho mức độ Biết, ba mươi phần trăm cho Hiểu, "
              "ba mươi phần trăm cho Vận dụng. Với thang điểm mười, điều đó nghĩa là bốn điểm Biết, ba điểm Hiểu, ba điểm Vận dụng. "
              "Nhìn vào đây, các em thấy ngay một chiến lược: bốn điểm Biết là phần dễ lấy nhất, chỉ cần nhớ đúng khái niệm và chỉ ra đúng ngữ liệu. "
              "Ba điểm Hiểu đòi hỏi phân tích. Ba điểm Vận dụng đòi hỏi suy nghĩ riêng và kỹ năng viết. Đừng bỏ bốn điểm dễ để dồn sức cho phần khó.",
              layout="columns", kicker="MA TRẬN ĐIỂM",
              cols=[{"head": "Biết · 40%", "body": "4,0 điểm. Nhận diện thể thơ, hình ảnh, biện pháp tu từ; xác định đúng vấn đề nghị luận. Đây là phần cần lấy trọn.", "color": "#7FB069"},
                    {"head": "Hiểu · 30%", "body": "3,0 điểm. Phân tích tác dụng của biện pháp nghệ thuật, lí giải cảm hứng, chỉ ra hiệu quả của dấu câu. Cần lí lẽ, không chỉ liệt kê.", "color": "#D9A441"},
                    {"head": "Vận dụng · 30%", "body": "3,0 điểm. Rút bài học, liên hệ bản thân, viết đoạn thuyết phục với giọng điệu phù hợp. Đây là phần phân loại học sinh.", "color": "#C9705A"}]),
        scene("grid", "Sáu câu đọc hiểu",
              "Sáu câu đọc hiểu của đề không ngẫu nhiên. Chúng đi theo một trình tự tăng dần. Câu một hỏi thể thơ, nửa điểm. "
              "Câu hai hỏi hình ảnh tiêu biểu, nửa điểm. Câu ba và câu bốn mỗi câu một điểm, hỏi về biện pháp tu từ và cảm hứng chủ đạo. "
              "Câu năm một điểm, hỏi về dấu câu trong khổ cuối. Câu sáu một điểm, là câu vận dụng, yêu cầu rút bài học. "
              "Nắm được trình tự này, các em biết câu nào làm trước, câu nào cần thời gian. Thông thường, hãy làm câu một đến câu năm trước, "
              "dành câu sáu cho gần cuối, vì câu sáu cần suy nghĩ và viết đoạn.",
              layout="grid", kicker="TRÌNH TỰ CÂU HỎI", cols=3,
              cells=[{"label": "Câu 1 · 0,5", "text": "Thể thơ của bài thơ.", "color": "#7FB069"},
                     {"label": "Câu 2 · 0,5", "text": "Từ ngữ, hình ảnh miêu tả thiên nhiên.", "color": "#7FB069"},
                     {"label": "Câu 3 · 1,0", "text": "Tác dụng của biện pháp nhân hoá.", "color": "#D9A441"},
                     {"label": "Câu 4 · 1,0", "text": "Cảm hứng chủ đạo; vì sao tươi sáng mà man mác.", "color": "#D9A441"},
                     {"label": "Câu 5 · 1,0", "text": "Hiệu quả của dấu gạch đầu dòng, ngoặc kép.", "color": "#D9A441"},
                     {"label": "Câu 6 · 1,0", "text": "Bài học về cách sống, cách ứng xử.", "color": "#C9705A"}]),
        scene("advice", "Ba sai lầm hay mất điểm",
              "Trước khi đi vào từng câu, mình muốn điểm ba sai lầm khiến học sinh mất điểm oan. "
              "Sai lầm thứ nhất: trả lời đúng nhưng không gắn với ngữ liệu. Ví dụ hỏi biện pháp tu từ, các em nói nhân hoá là gì, nhưng không chỉ ra chữ nào nhân hoá. Giám khảo cần dẫn chứng. "
              "Sai lầm thứ hai: câu 0,5 điểm viết thành đoạn văn dài nửa trang, vừa mất thời gian vừa dễ lạc. Hãy trả lời đúng độ dài đề hỏi. "
              "Sai lầm thứ ba: bỏ trắng câu vận dụng vì sợ sai. Câu vận dụng chấm theo ý, chỉ cần lập luận hợp lí là có điểm. Bỏ trắng là mất chắc chắn.",
              layout="advice", kicker="CẢNH BÁO",
              headline="Đúng ý mà thiếu dẫn chứng vẫn mất điểm.",
              body="Ba lỗi phổ biến: (1) nói khái niệm mà không chỉ ra từ ngữ trong bài; (2) viết quá dài ở câu 0,5 điểm; (3) bỏ trắng câu vận dụng."),
        scene("numbered", "Quy trình 90 phút",
              "Một quy trình chín mươi phút hợp lí trông như thế này. Năm phút đầu, đọc toàn bộ đề và ngữ liệu, gạch chân các từ khóa của câu hỏi. "
              "Bốn mươi lăm phút tiếp theo, làm phần đọc hiểu từ câu một đến câu năm, mỗi câu khoảng năm đến bảy phút, còn lại dành cho câu sáu. "
              "Ba mươi lăm phút cho phần viết: năm phút lập dàn ý, hai mươi lăm phút viết, năm phút đọc lại và sửa lỗi chính tả. "
              "Năm phút cuối, rà soát toàn bài, kiểm tra số câu của câu sáu, kiểm tra xưng hô và dấu câu. Hãy tập đúng khung giờ này ít nhất hai lần trước khi thi.",
              layout="numbered", kicker="PHÂN BỔ THỜI GIAN",
              blocks=[{"label": "05'", "text": "Đọc đề, gạch chân từ khoá, xác định mức độ và số điểm từng câu."},
                      {"label": "45'", "text": "Đọc hiểu câu 1–5 (mỗi câu 5–7 phút) và câu 6 (đoạn 5–7 câu)."},
                      {"label": "35'", "text": "Phần viết: 5' dàn ý, 25' viết, 5' đọc lại và sửa lỗi."},
                      {"label": "05'", "text": "Rà soát: đếm câu, kiểm xưng hô, dấu câu, chính tả, bố cục 3 phần."}]),
    ]
    ch.append(("CẤU TRÚC ĐỀ", "01 · Cấu trúc đề", scenes))

    # ------------------------------------------------------------ 2. Poem intro
    scenes = [
        scene("section", "Mùa xuân chín",
              "Bây giờ chúng ta đến với trái tim của phần đọc hiểu: bài thơ Mùa xuân chín của Hàn Mặc Tử. "
              "Trước khi đọc, hãy nhớ ba điều về tác giả và bài thơ. Hàn Mặc Tử, tên thật là Nguyễn Trọng Trí, "
              "sống một cuộc đời ngắn mà để lại những vần thơ mãnh liệt bậc nhất của thơ mới. Mùa xuân chín rút từ tập Nắng xuân, "
              "in năm một chín ba bảy. Bài thơ tám khổ, bảy chữ mỗi dòng. Nhưng điều quan trọng nhất: đây không chỉ là bài thơ tả cảnh. "
              "Đây là bài thơ về một mùa xuân đang ở đỉnh cao nhất, và về con người đứng trước vẻ đẹp ấy mà nhớ quê.",
              layout="section", section_no="II", kicker="PHẦN HAI", title="MÙA XUÂN CHÍN",
              subtitle="Hàn Mặc Tử · tập Nắng xuân (1937) · 8 khổ, thơ bảy chữ",
              body="Bài thơ là ngữ liệu của đề kiểm tra: đọc hiểu hình thức, phân tích nghệ thuật, và rút ra bài học.",
              points="Tác giả · Tác phẩm · Mạch cảm xúc"),
        scene("title_poem", "Hàn Mặc Tử",
              "Vài nét về Hàn Mặc Tử. Ông sinh năm một chín mười hai, mất năm một chín bốn mươi, chỉ hai mươi tám tuổi. "
              "Cuộc đời ông gắn với Quy Nhơn, Phan Thiết, và một căn bệnh hiểm nghèo đã thành bi kịch nổi tiếng trong thi ca Việt Nam. "
              "Nhưng thơ ông không chỉ là tiếng kêu đau. Thơ ông là ánh sáng: trăng, nắng, máu, mơ, những vũ điệu của chữ nghĩa. "
              "Mùa xuân chín là một trong những bài thơ trong trẻo nhất của ông, viết khi tâm hồn còn yêu đời và còn háo hức với vẻ đẹp trần gian.",
              layout="title_poem", kicker="TÁC GIẢ", title="HÀN MẶC TỬ",
              subtitle="1912 – 1940 · Quy Nhơn – Phan Thiết",
              body="Tên thật Nguyễn Trọng Trí. Một trong những gương mặt rực rỡ nhất của phong trào Thơ mới. Mùa xuân chín in trong tập Nắng xuân, 1937.",
              still="poem-spring.jpg"),
        scene("quote", "Đọc bài thơ",
              "Mời các em đọc cùng mình toàn bộ bài thơ. Trong làn nắng ửng: khói mơ tan, đôi mái nhà tranh lấm tấm vàng. "
              "Sột soạt gió trêu tà áo biếc, trên giàn thiên lý, bóng xuân sang. Sóng cỏ xanh tươi gợn tới trời, bao cô thôn nữ hát trên đồi. "
              "Ngày mai trong đám xuân xanh ấy, có kẻ theo chồng, bỏ cuộc chơi. Tiếng ca vắt vẻo lưng chừng núi, hổn hển như lời của nước mây. "
              "Thầm thì với ai ngồi dưới trúc, nghe ra ý vị và thơ ngây. Khách xa, gặp lúc mùa xuân chín, lòng trí bâng khuâng sực nhớ làng. "
              "Chị ấy, năm nay còn gánh thóc dọc bờ sông trắng nắng chang chang?",
              layout="quote", kicker="NGỮ LIỆU · TOÀN BÀI",
              quote="\n".join(f"{l}" for l, _ in exam.POEM),
              size=34, attribution="— Hàn Mặc Tử, Mùa xuân chín (Nắng xuân, 1937)"),
        scene("recitation", "Khổ 1–2",
              "Đọc khổ một và khổ hai. Mình đọc chậm để các em cảm nhận nhịp. Trong làn nắng ửng: khói mơ tan. Đôi mái nhà tranh lấm tấm vàng. "
              "Sột soạt gió trêu tà áo biếc. Trên giàn thiên lý, bóng xuân sang. Bốn dòng, bốn bức vẽ: ánh nắng hồng lên, khói mờ tan, mái tranh đầy nắng, "
              "gió trêu áo, mùa xuân bước vào. Rồi khổ hai mở không gian: sóng cỏ xanh tươi gợn tới trời. Bao cô thôn nữ hát trên đồi. "
              "Các em chú ý từ gợn: cỏ không đứng yên mà gợn lên như sóng. Chỉ một chữ mà cả đồi cỏ chuyển động. "
              "Ngày mai trong đám xuân xanh ấy, có kẻ theo chồng, bỏ cuộc chơi. Hai câu cuối chuyển giọng, từ tả sang ngẫm.",
              layout="recitation", kicker="ĐỌC · KHỔ 1–2",
              lines=[l for l, k in exam.POEM if k in (1, 2)], active=0, numbered=True),
        scene("recitation", "Khổ 3–4",
              "Tiếp theo là khổ ba và khổ bốn. Tiếng ca vắt vẻo lưng chừng núi. Hổn hển như lời của nước mây. "
              "Thầm thì với ai ngồi dưới trúc. Nghe ra ý vị và thơ ngây. Các em hãy để ý chuỗi âm thanh: vắt vẻo, hổn hển, thầm thì. "
              "Ba từ láy ba trạng thái: tiếng ca treo trên lưng chừng núi, rồi như hơi thở của nước mây, rồi hạ xuống thầm thì. "
              "Âm thanh đi từ cao xuống thấp, từ xa đến gần, từ vang đến thì thầm. Đó là một dàn đồng ca của thiên nhiên và con người. "
              "Đến khổ bốn, khách xa xuất hiện: khách xa, gặp lúc mùa xuân chín, lòng trí bâng khuâng sực nhớ làng. Chữ sực rất mạnh: nhớ bật lên, không hẹn trước.",
              layout="recitation", kicker="ĐỌC · KHỔ 3–4",
              lines=[l for l, k in exam.POEM if k in (3, 4)], active=0, numbered=True),
        scene("numbered", "Ba tầng của bài thơ",
              "Bài thơ có ba tầng, các em nên nhớ để dùng cho nhiều câu hỏi. Tầng một, bức tranh thiên nhiên: nắng, khói, mái tranh, gió, giàn thiên lý, "
              "sóng cỏ, tiếng ca. Tầng hai, con người: các cô thôn nữ hát trên đồi, người ngồi dưới trúc, người chị gánh thóc bên sông. "
              "Tầng ba, tâm trạng: cái ngày mai chia ly, và người khách xa nhớ làng. Ba tầng này xếp lên nhau như ba lớp màu, làm nên độ chín của mùa xuân. "
              "Chữ chín trong nhan đề vì vậy vừa là chín của thời gian, vừa là chín của cảm xúc, vừa là chín của một đời người trước một cuộc chia tay.",
              layout="numbered", kicker="TỔNG QUAN",
              blocks=[{"label": "01", "text": "**Thiên nhiên:** nắng ửng, khói mơ, mái tranh, gió, thiên lý, sóng cỏ, tiếng ca – tất cả đang ở độ căng, độ đầy."},
                      {"label": "02", "text": "**Con người:** cô thôn nữ hát, người ngồi dưới trúc, người chị gánh thóc – con người là một phần của bức tranh."},
                      {"label": "03", "text": "**Tâm trạng:** chia ly (ngày mai…), nhớ làng (khách xa…) – lớp cảm xúc làm mùa xuân “chín” về nghĩa."}]),
    ]
    ch.append(("MÙA XUÂN CHÍN", "02 · Mùa xuân chín", scenes))

    # ------------------------------------------------------------ 3. Q1–Q6
    scenes = []
    for i, q in enumerate(exam.QUESTIONS):
        n = i + 1
        scenes.append(scene("question", q["num"],
            f"Chúng ta đến {q['num'].lower()}. Đề hỏi: {q['text']} "
            "Hãy tạm dừng video, tự viết câu trả lời của các em ra giấy trong khoảng hai phút, rồi bật lại để so sánh với hướng dẫn.",
            layout="question", num=q["num"], text=q["text"], tag=q["tag"],
            points=q["points"], dots=(6, n), kicker="PHẦN I · ĐỌC HIỂU"))
        scenes.append(scene("numbered", "Hướng dẫn chấm",
            f"Hướng dẫn chấm cho {q['num'].lower()}. " + " ".join(q["key_points"]) +
            " Khi viết, các em nên triển khai đúng thứ tự các ý này, mỗi ý một đến hai câu, và luôn gắn với ngữ liệu của bài thơ.",
            layout="numbered", kicker="HƯỚNG DẪN CHẤM · " + q["points"].upper(),
            blocks=[{"label": f"{j+1:02d}", "text": kp} for j, kp in enumerate(q["key_points"])]))
        scenes.append(scene("columns", "Phân tích chi tiết",
            f"Bây giờ chúng ta phân tích sâu {q['num'].lower()}. " +
            " ".join(f"{a} {b}" for a, b in q["analysis"]) +
            " Các em chú ý: phần phân tích này không cần chép vào bài, nhưng nó là nền để các em viết câu trả lời có chiều sâu, "
            "đặc biệt khi cô giáo chấm theo hướng mở.",
            layout="grid", cols=2,
            cells=[{"label": "Luận điểm", "text": a, "color": "#D9A441"} for a, b in q["analysis"]] +
                  [{"label": "Lí giải", "text": b, "color": "#7FB069"} for a, b in q["analysis"]][:2],
            kicker="PHÂN TÍCH SÂU · " + q["num"].upper()))
        scenes.append(scene("advice", "Lỗi thường gặp",
            "Với câu hỏi này, có một số lỗi rất dễ mắc. " + q["traps"] + " "
            "Cách phòng tránh: trước khi viết, các em gạch chân từ khoá trong đề, xác định đề hỏi gì, và sau khi viết, đọc lại để chắc rằng câu trả lời có đủ dẫn chứng. "
            "Hãy nhớ: một câu trả lời tốt là câu trả lời trả lời đúng câu hỏi, không phải câu trả lời dài nhất.",
            layout="advice", kicker="LỖI THƯỜNG GẶP · " + q["num"].upper(),
            headline="Đọc kỹ đề trước khi viết hai phút.",
            body=q["traps"] + " Liên hệ mở rộng: " + q["compare"]))
        scenes.append(scene("numbered", "Luyện tập",
            f"Luyện tập nào. Mình sẽ đọc năm câu hỏi nhanh, các em tự trả lời trong đầu trước khi nghe đáp án. " +
            " ".join(f"{qq} … {aa}" for qq, aa in q["quiz"]) +
            " Nếu các em trả lời đúng từ bốn câu trở lên, phần này đã ổn. Nếu sai nhiều, hãy quay lại phần hướng dẫn chấm một lần nữa.",
            layout="grid", cols=2,
            cells=[{"label": f"Hỏi {j+1}", "text": qq, "color": "#C9A227"} for j, (qq, aa) in enumerate(q["quiz"])],
            kicker="LUYỆN TẬP · " + q["num"].upper()))
        scenes.append(scene("advice", "Đáp án tham khảo",
            f"Đây là đáp án tham khảo cho {q['num'].lower()}, viết theo kiểu bài thi. {q['answer']} "
            "Các em không cần chép nguyên văn; hãy học cách diễn đạt, cách nêu dẫn chứng, và cách kết câu. "
            "Sau khi nghe, hãy viết lại câu trả lời bằng lời của mình trong thời gian đề cho phép.",
            layout="advice", kicker="ĐÁP ÁN THAM KHẢO",
            headline=q["num"] + " · " + q["tag"] + " · " + q["points"],
            body=q["answer"]))
    ch.append(("SÁU CÂU ĐỌC HIỂU", "03 · Sáu câu đọc hiểu", scenes))

    # ------------------------------------------------------------ 4. Poem craft
    scenes = [
        scene("columns", "So sánh với Vội vàng",
              "Thường trong đề, câu hỏi hiểu sẽ yêu cầu liên hệ với một tác phẩm đã học. Hãy ôn sẵn hai cặp so sánh. "
              "Cặp thứ nhất: Mùa xuân chín và Vội vàng của Xuân Diệu. Cả hai cùng bảy chữ, cùng chủ đề mùa xuân. Nhưng Vội vàng gấp gáp, "
              "giục giã, sợ thời gian trôi; Mùa xuân chín chậm rãi, ngân nga, nghe mùa xuân bước. Cặp thứ hai: Mùa xuân chín và Đây thôn Vĩ Dạ. "
              "Cả hai cùng là những bức tranh quê trong nỗi nhớ của người đi xa. Khác nhau ở sắc thái: Đây thôn Vĩ Dạ nhớ một khu vườn, Mùa xuân chín nhớ cả một mùa.",
              layout="columns", kicker="LIÊN HỆ · SO SÁNH",
              cols=[{"head": "Mùa xuân chín", "body": "Nhịp chậm, ngân dài. Mùa xuân như người khách lịch thiệp. Nỗi nhớ quê hiện lên qua câu hỏi cuối bài.", "color": "#C9A227"},
                    {"head": "Vội vàng", "body": "Nhịp nhanh, gấp gáp. Mùa xuân như bữa tiệc trần gian. Khát vọng sống mãnh liệt, sợ thời gian trôi.", "color": "#7FB069"},
                    {"head": "Đây thôn Vĩ Dạ", "body": "Nhớ một khu vườn với cau, nắng, khóm trúc. Nỗi nhớ day dứt, có cả câu hỏi vọng về người cũ.", "color": "#C9705A"}]),
        scene("numbered", "Âm thanh và mùa xuân",
              "Các em hãy để ý cách bài thơ chuyển từ im lặng sang âm thanh. Khổ một gần như im: chỉ có sột soạt của gió. "
              "Khổ hai, âm thanh bắt đầu: tiếng hát của các cô thôn nữ trên đồi. Khổ ba, âm thanh mở rộng: tiếng ca vắt vẻo lưng chừng núi, "
              "rồi hổn hển như lời của nước mây, rồi thầm thì dưới trúc. Các em thấy một đường cong: từ im lặng đến ào vang, rồi lắng lại thành lời thì thầm. "
              "Đó là nhạc điệu của mùa xuân chín.",
              layout="numbered", kicker="NGHỆ THUẬT ÂM THANH",
              blocks=[{"label": "01", "text": "**Khổ 1 – gần im:** “sột soạt” là âm thanh duy nhất, rất nhẹ, đủ để nghe ra sự chuyển động của gió."},
                      {"label": "02", "text": "**Khổ 2 – bật lên:** tiếng hát của các cô thôn nữ làm bức tranh có người, có giọng."},
                      {"label": "03", "text": "**Khổ 3 – dày lên rồi lắng:** “vắt vẻo”, “hổn hển”, “thầm thì” – ba độ của một tiếng ca, từ xa đến gần, từ vang đến thì thầm."},
                      {"label": "04", "text": "**Khổ 4 – trở về im lặng:** tiếng hỏi của “khách xa” là âm thanh cuối, ngân trong im lặng của nỗi nhớ."}]),
        scene("advice", "Mẹo trích dẫn",
              "Một mẹo rất thực dụng cho phần đọc hiểu: hãy học thuộc sẵn sáu câu thơ chủ chốt. Thứ nhất, câu mở đầu: Trong làn nắng ửng, khói mơ tan. "
              "Thứ hai, câu gió trêu áo biếc. Thứ ba, câu sóng cỏ xanh tươi gợn tới trời. Thứ tư, câu có kẻ theo chồng, bỏ cuộc chơi. "
              "Thứ năm, câu tiếng ca vắt vẻo lưng chừng núi. Thứ sáu, câu chị ấy, năm nay còn gánh thóc. Khi trích dẫn trong bài, hãy trích ngắn và đặt trong ngoặc kép. "
              "Không cần chép cả khổ, chỉ cần đúng câu là đủ để giám khảo thấy em hiểu bài.",
              layout="advice", kicker="MẸO THI",
              headline="Sáu câu thơ nên thuộc lòng",
              body="1. “Trong làn nắng ửng: khói mơ tan” · 2. “Sột soạt gió trêu tà áo biếc” · 3. “Sóng cỏ xanh tươi gợn tới trời” · 4. “Có kẻ theo chồng, bỏ cuộc chơi” · 5. “Tiếng ca vắt vẻo lưng chừng núi” · 6. “Chị ấy, năm nay còn gánh thóc”."),
    ]
    ch.append(("NGHỆ THUẬT BÀI THƠ", "04 · Nghệ thuật bài thơ", scenes))

    # ------------------------------------------------------------ 5. Writing
    scenes = [
        scene("section", "Phần viết",
              "Chúng ta chuyển sang phần hai, phần viết, bốn điểm. Đề yêu cầu viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen "
              "hay một quan niệm chưa phù hợp trong đời sống giới trẻ hiện nay. Đây là kiểu bài vừa quen vừa lạ. Quen vì các em đã viết nghị luận xã hội. "
              "Lạ vì mục đích không phải phân tích vấn đề, mà là thuyết phục một người cụ thể từ bỏ một điều họ đang làm. "
              "Vì vậy, giọng điệu quan trọng ngang với lập luận.",
              layout="section", section_no="III", kicker="PHẦN HAI", title="VIẾT · 4,0 ĐIỂM",
              subtitle="Nghị luận thuyết phục từ bỏ một thói quen / quan niệm",
              body="Yêu cầu: đúng kiểu bài, đủ ba phần, hệ thống luận điểm mạch lạc, bằng chứng gần gũi, giọng điệu cảm thông và tôn trọng.",
              points="Biết 1,0 · Hiểu 1,0 · Vận dụng 2,0"),
        scene("question", "Đề bài",
              "Đề bài đây. Hãy đọc thật kỹ và gạch chân bốn cụm từ: thuyết phục, từ bỏ, một thói quen hay một quan niệm, giới trẻ hiện nay. "
              "Bốn cụm từ này là bốn ràng buộc. Thuyết phục nghĩa là phải có người nghe. Từ bỏ nghĩa là phải chỉ ra cái cần bỏ và cách bỏ. "
              "Một thói quen hay một quan niệm nghĩa là em được chọn, nhưng phải cụ thể. Giới trẻ hiện nay nghĩa là bằng chứng phải gần gũi, có tính thời sự.",
              layout="question", num="Phần II", text=exam.WRITING_TASK["text"], tag="Vận dụng",
              points="4,0 điểm", dots=(1, 1), kicker="PHẦN II · VIẾT"),
        scene("numbered", "Chọn vấn đề",
              "Bước đầu tiên và cũng là bước quyết định: chọn vấn đề. Mình gợi ý năm vấn đề vừa gần gũi vừa đủ sức viết bốn điểm. "
              "Một: thói quen trì hoãn, luôn để việc đến sát hạn. Hai: quan niệm sống ảo, đăng gì cũng được, không cần kiểm chứng. "
              "Ba: thói quen lướt điện thoại trước giờ ngủ. Bốn: quan niệm học chỉ để thi, học xong là bỏ. Năm: thói quen ngại hỏi, sợ mình ngu. "
              "Mỗi vấn đề các em chọn, hãy tự kiểm tra xem mình có ít nhất hai bằng chứng và một câu chuyện cụ thể hay không. Không có bằng chứng thì đổi vấn đề.",
              layout="numbered", kicker="CHỌN VẤN ĐỀ",
              blocks=[{"label": "01", "text": "**Trì hoãn:** luôn để việc đến sát hạn, tự nhủ “còn kịp”."},
                      {"label": "02", "text": "**Sống ảo:** đăng thông tin không kiểm chứng, so sánh mình với hình ảnh đã chỉnh sửa."},
                      {"label": "03", "text": "**Lướt điện thoại trước giờ ngủ:** mất ngủ, sáng hôm sau uể oải."},
                      {"label": "04", "text": "**Học để thi:** học xong là bỏ, không giữ lại kiến thức."},
                      {"label": "05", "text": "**Ngại hỏi:** sợ bị đánh giá là chậm, tự bịt lỗ hổng kiến thức."}]),
        scene("numbered", "Dàn ý ba phần",
              "Dàn ý của bài văn thuyết phục gồm ba phần. Mở bài: nêu vấn đề, chỉ ra thói quen hoặc quan niệm, và nói rõ mục đích thuyết phục. "
              "Có một mẹo ở mở bài: hãy nói với người đọc rằng em hiểu vì sao họ làm vậy. Điều đó tạo thiện cảm trước khi em đề nghị họ thay đổi. "
              "Thân bài: ba luận điểm. Một, thói quen ấy đang diễn ra thế nào. Hai, vì sao cần từ bỏ. Ba, từ bỏ bằng cách nào. "
              "Kết bài: khẳng định lại và khích lệ. Nhớ gọi tên người đọc: các bạn, chúng ta, bạn trẻ.",
              layout="numbered", kicker="DÀN Ý",
              blocks=[{"label": "MB", "text": "**Mở bài:** dẫn vấn đề bằng một tình huống gần gũi; nêu thói quen/quan niệm; xác định mục đích thuyết phục và đối tượng."},
                      {"label": "TH", "text": "**Thân bài – ý 1:** biểu hiện. Miêu tả chân thực thói quen trong đời sống giới trẻ, không phán xét."},
                      {"label": "TH", "text": "**Thân bài – ý 2:** lí do cần từ bỏ. Phân tích hệ quả với bản thân, quan hệ, học tập, sức khỏe."},
                      {"label": "TH", "text": "**Thân bài – ý 3:** cách từ bỏ. Đề xuất từng bước nhỏ, khả thi; dự đoán và hóa giải tâm lí e ngại."},
                      {"label": "KB", "text": "**Kết bài:** khẳng định lại, khích lệ, mời gọi cùng thay đổi."}]),
        scene("advice", "Giọng điệu thuyết phục",
              "Điểm khác biệt giữa bài văn thuyết phục và bài văn phân tích nằm ở giọng điệu. Các em hãy dùng đại từ chúng ta, các bạn. "
              "Đặt câu hỏi tu từ: các bạn có bao giờ thức đến hai giờ sáng để xem một video chưa? Thừa nhận điểm mạnh của người đọc trước khi đề nghị họ thay đổi. "
              "Đừng dùng những câu như kẻ hèn nhát, người vô trách nhiệm. Hãy nói: mình cũng từng như vậy, và mình đã tìm được một cách khác. "
              "Thuyết phục là giúp người ta thấy việc thay đổi là khả thi, không phải chứng minh mình giỏi hơn họ.",
              layout="advice", kicker="GIỌNG ĐIỆU",
              headline="Thuyết phục bằng sự đồng cảm, không bằng phán xét.",
              body="Dùng “chúng ta”, “các bạn”. Thừa nhận điểm mạnh. Đặt câu hỏi tu từ. Đề xuất bước nhỏ khả thi. Dự đoán tâm lí “khó bỏ” và hóa giải bằng một hành động cụ thể trong ba ngày đầu."),
        scene("numbered", "Lí lẽ và bằng chứng",
              "Bằng chứng trong bài thuyết phục phải có ba tính chất: xác thực, tiêu biểu, gần gũi. Xác thực nghĩa là không bịa số liệu. "
              "Tiêu biểu nghĩa là chọn trường hợp điển hình, không kể lể. Gần gũi nghĩa là trong đời sống của chính các em, không phải của người ở đâu xa. "
              "Một cách làm rất hiệu quả là dùng bằng chứng tích cực: ví dụ một bạn đã bỏ được thói quen trì hoãn bằng cách chia nhỏ việc. "
              "Bằng chứng tích cực vừa chứng minh vấn đề, vừa khích lệ người đọc. Đó là hai việc cùng lúc.",
              layout="numbered", kicker="BẰNG CHỨNG",
              blocks=[{"label": "01", "text": "**Xác thực:** con số, câu chuyện có thật, không phóng đại."},
                      {"label": "02", "text": "**Tiêu biểu:** chọn một trường hợp điển hình thay vì liệt kê mười trường hợp."},
                      {"label": "03", "text": "**Gần gũi:** bằng chứng từ lớp học, gia đình, mạng xã hội mà các em trực tiếp biết."},
                      {"label": "04", "text": "**Tích cực:** ưu tiên câu chuyện thành công, vì nó khích lệ và mở đường cho thay đổi."}]),
        scene("columns", "Bố cục bài làm",
              "Khi viết, hãy giữ bố cục ba phần rõ ràng. Mỗi luận điểm một đoạn văn, mở đầu đoạn bằng câu chủ đề. Trong đoạn, dùng lí lẽ trước, bằng chứng sau, "
              "rồi kết đoạn bằng một câu định hướng. Lưu ý kỹ thuật: câu chủ đề không nên quá dài. Bằng chứng không nên dài hơn lí lẽ. "
              "Và luôn viết bằng câu hoàn chỉnh, tránh gạch đầu dòng trong bài văn. Gạch đầu dòng chỉ dùng khi lập dàn ý nháp.",
              layout="columns", kicker="KỸ THUẬT VIẾT",
              cols=[{"head": "Mở bài", "body": "Dẫn dắt – nêu vấn đề – xác định mục đích và đối tượng. Khoảng 5–7 câu.", "color": "#7FB069"},
                    {"head": "Thân bài", "body": "Ba luận điểm, mỗi luận điểm một đoạn: biểu hiện – lí do – cách từ bỏ. Mỗi đoạn có câu chủ đề, lí lẽ, bằng chứng.", "color": "#D9A441"},
                    {"head": "Kết bài", "body": "Khẳng định lại, khích lệ, mời gọi. Khoảng 3–5 câu.", "color": "#C9705A"}]),
        scene("advice", "Ba lỗi phần viết",
              "Ba lỗi khiến bài viết mất điểm. Một: chọn vấn đề quá lớn, như nghiện mạng xã hội nói chung, mà không có biểu hiện cụ thể. "
              "Hai: giọng điệu lên gân, đọc lên thấy giống diễn văn chứ không giống lời nói với một người. Ba: kết bài qua loa, không khích lệ, "
              "khiến người đọc không biết phải làm gì tiếp. Hãy nhớ: bài thuyết phục thành công khi người đọc gấp bài lại và biết chính xác ngày mai làm gì khác đi.",
              layout="advice", kicker="LỖI PHẦN VIẾT",
              headline="Viết cho một người, không phải cho một hội trường.",
              body="Tránh: vấn đề quá rộng, giọng lên gân, kết bài hời hợt. Hướng tới: biểu hiện cụ thể, giọng đồng cảm, kết bài có hành động ngày mai."),
        scene("numbered", "Bài mẫu – mở bài",
              "Mình đọc một mở bài mẫu, các em nghe cách đặt vấn đề. Có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết: thức khuya để lướt điện thoại. "
              "Chúng ta biết nó không tốt. Vậy mà sáng hôm sau, chúng ta vẫn hứa tối nay sẽ ngủ sớm. Mình không viết bài này để trách ai. "
              "Mình viết vì mình đã từng thức đến hai giờ sáng, và mình hiểu cảm giác ấy. Nhưng mình cũng biết một cách để thoát ra, và mình muốn chia sẻ với các bạn. "
              "Các em thấy không: thừa nhận, đồng cảm, rồi mới đề nghị. Đó là giọng của thuyết phục.",
              layout="quote", kicker="BÀI MẪU · MỞ BÀI",
              quote="Có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết: thức khuya để lướt điện thoại. Chúng ta biết nó không tốt. Vậy mà sáng hôm sau, chúng ta vẫn hứa tối nay sẽ ngủ sớm.\n\nMình không viết bài này để trách ai. Mình viết vì mình đã từng thức đến hai giờ sáng, và mình hiểu cảm giác ấy. Nhưng mình cũng biết một cách để thoát ra — và mình muốn chia sẻ với các bạn.",
              size=38, attribution="Mở bài tham khảo · đề thuyết phục"),
        scene("numbered", "Bài mẫu – thân bài",
              "Thân bài đi ba bước. Bước một, biểu hiện: cầm điện thoại lên chỉ định xem mười phút, và một giờ sau vẫn còn lướt. "
              "Bước hai, lí do cần từ bỏ: mất ngủ làm giảm trí nhớ, tăng lo âu, và lấy đi buổi sáng của chính mình. "
              "Bước ba, cách từ bỏ: đặt điện thoại ra khỏi giường, dùng chế độ màu ấm sau mười giờ, và tự thưởng cho mình một buổi sáng không mệt. "
              "Ba bước này chính là ba luận điểm. Các em hãy viết mỗi bước thành một đoạn văn khoảng bảy đến chín câu.",
              layout="numbered", kicker="BÀI MẪU · THÂN BÀI",
              blocks=[{"label": "B1", "text": "**Biểu hiện:** “chỉ xem mười phút” rồi một giờ trôi qua; kiểm tra điện thoại ngay khi tỉnh dậy."},
                      {"label": "B2", "text": "**Lí do:** mất ngủ, giảm trí nhớ, tăng lo âu; buổi sáng bị lấy đi; các mối quan hệ thật bị thay bằng tương tác ảo."},
                      {"label": "B3", "text": "**Cách từ bỏ:** bước nhỏ trong 3 ngày đầu – sạc điện thoại ngoài phòng ngủ, bật chế độ màu ấm, hẹn giờ tắt ứng dụng."},
                      {"label": "KB", "text": "**Kết:** “Thay đổi không cần lớn. Chỉ cần bắt đầu từ tối nay.” – câu kết mời gọi, khích lệ."}]),
        scene("numbered", "Tiêu chí chấm phần viết",
              "Bốn điểm phần viết được chia theo ba mức. Một điểm cho biết: đúng kiểu bài, đúng vấn đề, đủ ba phần. Một điểm cho hiểu: luận điểm rõ, "
              "lí lẽ và bằng chứng mạch lạc. Hai điểm cho vận dụng: giọng điệu thuyết phục, bằng chứng tích cực, hóa giải tâm lí e ngại, có yếu tố biểu cảm. "
              "Nhìn vào ba mức này, các em thấy: phần đúng kiểu bài chỉ một điểm nhưng nếu sai là mất cả điểm hiểu và vận dụng phía sau. Vì vậy hãy chắc chắn mình viết đúng kiểu trước.",
              layout="grid", kicker="TIÊU CHÍ CHẤM",
              cols=3,
              cells=[{"label": "Biết · 1,0", "text": "Đúng kiểu bài thuyết phục; xác định đúng thói quen/quan niệm; đủ bố cục 3 phần.", "color": "#7FB069"},
                     {"label": "Hiểu · 1,0", "text": "Hệ thống luận điểm rõ; lí lẽ sắc bén; bằng chứng xác thực, gần gũi.", "color": "#D9A441"},
                     {"label": "Vận dụng · 2,0", "text": "Giọng điệu cảm thông, tôn trọng; bằng chứng tích cực; dự đoán và hóa giải e ngại; yếu tố biểu cảm.", "color": "#C9705A"}]),
    ]
    ch.append(("PHẦN VIẾT", "05 · Phần viết", scenes))

    # ------------------------------------------------------------ 6. Recap
    scenes = [
        scene("section", "Ôn nhanh",
              "Đây là chặng ôn nhanh trước khi kết thúc. Nếu các em chỉ còn một buổi tối, hãy nghe chặng này thật kỹ. "
              "Chúng ta sẽ đi lại toàn bộ nội dung trong hai mươi phút, dưới dạng bản đồ và câu hỏi tự kiểm tra.",
              layout="section", section_no="IV", kicker="CHẶNG CUỐI", title="ÔN NHANH",
              subtitle="Tóm tắt 4 chặng · 90 phút · 10 điểm",
              body="Dùng chặng này để tự kiểm tra: nếu câu nào các em trả lời được ngay khi nghe, hãy đánh dấu. Câu nào chưa, quay lại chặng tương ứng.",
              points="Bản đồ · Tự kiểm tra · Tổng kết"),
        scene("grid", "Bản đồ kiến thức",
              "Bản đồ kiến thức cần nhớ. Văn bản: Mùa xuân chín của Hàn Mặc Tử, thơ bảy chữ, tám khổ, in trong Nắng xuân, một chín ba bảy. "
              "Cảm hứng: yêu thiên nhiên, nhớ quê. Nghệ thuật: nhân hoá, từ láy, động từ mạnh, dấu câu ở khổ cuối. "
              "Phần viết: nghị luận thuyết phục, ba luận điểm, giọng điệu đồng cảm. Ma trận: bốn ba ba. Thời gian: chín mươi phút. "
              "Nếu các em nhớ được sáu ô này, các em đã có một tấm bản đồ đủ tốt để đi vào phòng thi.",
              layout="grid", kicker="BẢN ĐỒ KIẾN THỨC", cols=3,
              cells=[{"label": "Văn bản", "text": "Mùa xuân chín – Hàn Mặc Tử. Thơ bảy chữ, 8 khổ, Nắng xuân (1937).", "color": "#C9A227"},
                     {"label": "Cảm hứng", "text": "Yêu thiên nhiên, làng quê hòa với nỗi nhớ quê của kẻ xa xứ.", "color": "#7FB069"},
                     {"label": "Nghệ thuật", "text": "Nhân hoá (trêu, sang), từ láy (lấm tấm, sột soạt, thầm thì), dấu gạch đầu dòng và ngoặc kép.", "color": "#D9A441"},
                     {"label": "Phần viết", "text": "Nghị luận thuyết phục: biểu hiện – lí do – cách từ bỏ; giọng đồng cảm.", "color": "#C9705A"},
                     {"label": "Ma trận", "text": "Biết 4,0 · Hiểu 3,0 · Vận dụng 3,0.", "color": "#8FB3FF"},
                     {"label": "Thời gian", "text": "90 phút: 5 đọc đề – 45 đọc hiểu – 35 viết – 5 rà soát.", "color": "#C9A227"}]),
        scene("numbered", "Tự kiểm tra nhanh",
              "Bây giờ là phần tự kiểm tra nhanh. Mình đọc mười câu, các em trả lời trong đầu thật nhanh. "
              "Một: bài thơ viết theo thể thơ nào? Hai: mỗi khổ có mấy dòng? Ba: hai chữ nào gợi màu nắng trong khổ một? "
              "Bốn: biện pháp tu từ chính trong hai câu về gió và mùa xuân là gì? Năm: cảm hứng chủ đạo của bài thơ là gì? "
              "Sáu: câu thơ nào báo trước chia ly? Bảy: dấu gạch đầu dòng trong khổ cuối đánh dấu điều gì? Tám: bài học ở câu sáu nên gắn với hình ảnh nào? "
              "Chín: phần viết cần ba luận điểm nào? Mười: bài thuyết phục cần giọng điệu ra sao? Nếu trả lời đúng từ tám câu, các em đã sẵn sàng.",
              layout="numbered", kicker="TỰ KIỂM TRA",
              blocks=[{"label": "01", "text": "Thể thơ? – **Bảy chữ (thất ngôn).**"},
                      {"label": "02", "text": "Mỗi khổ mấy dòng? – **Bốn dòng.**"},
                      {"label": "03", "text": "Hai chữ gợi màu nắng? – **“nắng ửng”.**"},
                      {"label": "04", "text": "Biện pháp tu từ ở câu 3–4? – **Nhân hoá (“trêu”, “sang”).**"},
                      {"label": "05", "text": "Cảm hứng chủ đạo? – **Yêu thiên nhiên, nhớ quê.**"},
                      {"label": "06", "text": "Câu báo trước chia ly? – **“Có kẻ theo chồng, bỏ cuộc chơi.”**"},
                      {"label": "07", "text": "Dấu gạch đầu dòng đánh dấu gì? – **Lời tự vấn của “khách xa”.**"},
                      {"label": "08", "text": "Bài học nên gắn với gì? – **Nâng niu khoảnh khắc, nhớ cội nguồn.**"},
                      {"label": "09", "text": "Ba luận điểm phần viết? – **Biểu hiện – lí do – cách từ bỏ.**"},
                      {"label": "10", "text": "Giọng điệu bài thuyết phục? – **Đồng cảm, tôn trọng, khích lệ.**"}]),
        scene("advice", "Lời dặn cuối",
              "Lời dặn cuối của mình. Thứ nhất, đừng học thuộc đáp án, hãy học cách nghĩ ra đáp án. Đề năm nay có thể đổi ngữ liệu, nhưng kỹ năng thì không đổi. "
              "Thứ hai, hãy viết ít nhất một bài thuyết phục hoàn chỉnh trước khi thi, trong đúng ba mươi lăm phút. Đôi tay cần được tập, không chỉ cái đầu. "
              "Thứ ba, hãy ngủ đủ trước ngày thi. Một cái đầu tỉnh táo làm bài tốt hơn một cái đầu thuộc nhưng mệt. "
              "Cuối cùng, hãy tin rằng mùa xuân của các em đang chín. Chúc các em bình tĩnh, tự tin, và làm bài hết mình.",
              layout="advice", kicker="LỜI DẶN",
              headline="Học cách nghĩ, đừng học thuộc đáp án.",
              body="Viết trọn một bài trong 35 phút. Ngủ đủ trước ngày thi. Bình tĩnh, tự tin, làm hết mình. Mùa xuân của các em đang chín."),
        scene("closing", "Cảm ơn",
              "Cảm ơn các em đã đồng hành cùng mình đến cuối bộ phim. Nếu hôm nay các em học được một điều, hãy áp dụng nó vào bài viết đầu tiên của mình. "
              "Chúc các em một kì thi cuối học kì thật tốt. Hẹn gặp lại ở học kì hai.",
              layout="closing", kicker="KẾT",
              title="MÙA XUÂN CỦA BẠN ĐANG CHÍN",
              body="Đề kiểm tra cuối học kì I · Ngữ văn 10 · Năm học 2026–2027\nChúc các em làm bài thật tốt."),
    ]
    ch.append(("ÔN NHANH", "06 · Ôn nhanh", scenes))

    return ch

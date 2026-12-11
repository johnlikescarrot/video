"""Chapter 03 — Sáu câu Nhận biết (3,0 điểm).

Every question gets its own examination: the prompt as it appears on the paper,
the method, the worked answer written the way a strong student would write it,
the marking logic, and the traps. Shared method scenes sit between questions so
the chapter teaches transfer, not memorisation.
"""
from video_engine.core import Scene
from video_engine import tokens as T

CHAPTER = "03"
TITLE = "Sáu câu Nhận biết"

Q = {q["no"]: q for q in []}


def _q_scene(exam, scene_id, no, prompt_extra="", extra_note=""):
    q = next(x for x in exam.QUESTIONS if x["no"] == no)
    return Scene(
        id=scene_id, kind="question", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "no": q["no"], "total": "10", "level": q["level"],
            "points_label": f"{str(q['points']).replace('.', ',')} ĐIỂM",
            "prompt": q["prompt"] + prompt_extra,
            "timer": f"Thời gian gợi ý: {q['minutes']} phút · Nhận biết · {str(q['points']).replace('.', ',')} điểm",
            "focus": q["focus"],
            "note": q["note"] + extra_note,
        },
    )


def scenes(exam, wpm):
    S = []

    S.append(Scene(
        id="03-chapter", kind="chapter", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "no": "03", "kicker": "CHƯƠNG BA", "chapter_title": TITLE,
            "title": "Sáu câu Nhận biết",
            "subtitle": "Ba điểm nằm trong tầm tay: chỉ cần nhìn đúng, gọi đúng tên, "
                        "và viết đúng trọng tâm.",
            "items": ["Câu 1 · thể thơ và bố cục", "Câu 2–6 · nhân vật, hình ảnh, tu từ, giọng điệu, đối – nhịp",
                      "Bốn lỗi mất điểm ở câu dễ"],
        },
        narration=(
            "Chặng thứ ba: sáu câu nhận biết. Sáu câu, mỗi câu nửa điểm, tổng cộng ba điểm — ba mươi phần "
            "trăm của bài thi. Đây là vùng điểm an toàn, nhưng cũng là nơi các em dễ mất điểm nhất vì chủ "
            "quan. Lí do rất đơn giản: câu dễ khiến người ta trả lời nhanh, mà trả lời nhanh thì dễ trả lời "
            "thiếu. Trong chương này, mỗi câu sẽ được mổ xẻ theo bốn bước: đề bài yêu cầu gì, ta làm theo "
            "cách nào, một bài làm đạt trông ra sao, và điểm được cho như thế nào. Xen giữa các câu là những "
            "trang phương pháp chung, để em không học thuộc lời giải mà học được cách nghĩ."
        ),
    ))

    # ---------------------------------------------------------------- method
    S.append(Scene(
        id="03-method", kind="steps", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "PHƯƠNG PHÁP CHUNG",
            "title": "Bốn bước cho mọi câu nhận biết",
            "right": "QUY TRÌNH",
            "items": [
                {"title": "Đọc yêu cầu, gạch chân động từ",
                 "body": "Chỉ ra? Xác định? Nêu? Gọi tên? Mỗi động từ ứng với một kiểu câu trả lời khác nhau. "
                         "“Chỉ ra” thì phải trích dẫn; “phân tích” thì phải lí giải."},
                {"title": "Xác định đơn vị kiến thức",
                 "body": "Câu hỏi đang hỏi về thể thơ, nhân vật trữ tình, hình ảnh, biện pháp tu từ, "
                         "đối – nhịp hay giọng điệu? Mỗi đơn vị có một bộ thuật ngữ riêng."},
                {"title": "Trả lời thành câu, không trả lời bằng cụm từ",
                 "body": "Viết: “Bài thơ được viết theo thể thơ năm chữ, căn cứ là…”, thay vì chỉ viết “năm chữ”. "
                         "Câu trả lời hoàn chỉnh tự nó đã chứng minh em hiểu."},
                {"title": "Kiểm tra: có đủ số ý đề yêu cầu chưa?",
                 "body": "Đề hỏi “thể thơ và bố cục” thì phải có hai ý. Đề hỏi “ba hình ảnh” thì phải đếm đủ ba, "
                         "không thừa, không thiếu."},
            ],
        },
        narration=(
            "Trước khi vào từng câu, cô muốn thống nhất với các em một quy trình bốn bước dùng cho mọi câu "
            "nhận biết. Bước một: đọc yêu cầu và gạch chân động từ. Đừng xem nhẹ việc này. Chỉ ra khác với "
            "xác định, xác định khác với nêu, nêu khác với nhận xét. Chỉ ra thì em phải trích dẫn nguyên văn. "
            "Xác định thì em phải gọi đúng tên. Nêu thì em phải trình bày thành câu. Bước hai: xác định đơn vị "
            "kiến thức mà câu hỏi nhắm tới. Thể thơ có bộ thuật ngữ của thể thơ, biện pháp tu từ có bộ thuật "
            "ngữ của biện pháp tu từ. Dùng lẫn thuật ngữ là mất điểm oan. Bước ba: trả lời thành câu hoàn "
            "chỉnh, không trả lời bằng một cụm từ cụt lủn. Một câu trả lời đầy đủ tự nó đã cho thấy em hiểu "
            "vấn đề. Bước bốn: kiểm tra lại xem đã đủ số ý đề yêu cầu chưa. Đề hỏi thể thơ và bố cục thì phải "
            "có hai ý; đề hỏi ba hình ảnh thì phải đếm đủ ba. Bốn bước này nghe đơn giản, nhưng chính chúng "
            "là thứ giữ lại cho em gần trọn ba điểm của phần này."
        ),
    ))

    # ---------------------------------------------------------------- câu 1
    S.append(_q_scene(exam, "03-q1-paper", 1))
    S.append(Scene(
        id="03-q1-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 1 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Thể thơ và bố cục — viết thế nào cho đủ",
            "size": 31,
            "paragraphs": [
                "**a) Thể thơ.** Bài thơ được viết theo thể thơ **năm chữ** (ngũ ngôn), "
                "có xen một số dòng sáu chữ. Căn cứ: phần lớn các dòng thơ đều có năm chữ, "
                "ngắt nhịp 2/3 hoặc 3/2; các khổ nối tiếp nhau theo mạch cảm xúc chứ không theo một "
                "niêm luật cố định như thơ Đường luật.",
                "**b) Bố cục.** Bài thơ gồm **ba phần**, tương ứng với mạch vận động của cảm xúc:",
                "**Mở đầu** (khổ 1): mùa xuân của thiên nhiên — dòng sông, bông hoa, tiếng chim, và hành động "
                "“tôi đưa tay tôi hứng”.",
                "**Phát triển** (khổ 2–4): mùa xuân của đất nước và con người — người cầm súng, người ra đồng, "
                "niềm tin vào đất nước bốn ngàn năm, rồi lời nguyện “ta làm con chim hót…”. ",
                "**Kết** (khổ 5): trở về với làn điệu dân ca xứ Huế, khép bài thơ bằng âm nhạc quê hương.",
                "> Lưu ý khi viết: nêu thể thơ phải đi kèm căn cứ; nêu bố cục phải đi kèm giới hạn từng phần. "
                "Thiếu một trong hai, câu trả lời chỉ đạt khoảng 0,25 điểm.",
            ],
        },
        narration=(
            "Câu một hỏi hai điều: thể thơ và bố cục. Nhìn vào bài làm tham khảo, các em thấy điều quan "
            "trọng nhất là mỗi ý đều có phần chứng minh đi kèm. Với thể thơ, em không chỉ viết năm chữ, mà "
            "viết: bài thơ được viết theo thể thơ năm chữ, có xen một số dòng sáu chữ, căn cứ là phần lớn "
            "các dòng đều có năm chữ và ngắt nhịp hai ba hoặc ba hai. Chỉ thêm một câu như vậy, em đã cho "
            "người chấm thấy mình hiểu vì sao nó là thơ năm chữ. Với bố cục, đừng kể lại toàn bộ bài thơ. "
            "Hãy chia ba phần và nói rõ mỗi phần gồm những khổ nào, nội dung là gì. Mở đầu là mùa xuân của "
            "thiên nhiên; phát triển là mùa xuân của đất nước và con người, rồi lời nguyện; kết là khổ dân "
            "ca xứ Huế. Một bố cục ba phần như vậy vừa đúng với mạch cảm xúc, vừa dễ nhớ cho người chấm."
        ),
    ))
    S.append(Scene(
        id="03-q1-rubric", kind="rubric", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 1 · CÁCH CHẤM", "right": "0,5 ĐIỂM",
            "title": "Điểm nằm ở đâu trong câu trả lời",
            "heads": ["Ý", "Yêu cầu cần đạt", "Điểm"],
            "rows": [
                {"band": "Thể thơ", "desc": "Gọi đúng tên thể thơ (năm chữ / ngũ ngôn), không cần nhắc “có xen sáu chữ” vẫn được điểm tối đa ý này.", "points": "0,25"},
                {"band": "Căn cứ", "desc": "Nêu được căn cứ hình thức: số chữ mỗi dòng, cách ngắt nhịp, cách gieo vần.", "points": "0,0–0,25"},
                {"band": "Bố cục", "desc": "Chia đúng ba phần theo mạch cảm xúc, giới hạn từng phần bằng số khổ thơ.", "points": "0,25"},
                {"band": "Chất lượng", "desc": "Viết thành câu, không sai chính tả thuật ngữ; nêu ý bố cục quá sơ sài bị trừ.", "points": "—"},
            ],
            "note": "Sai lầm phổ biến: viết “thể thơ năm chữ” mà không có căn cứ, hoặc chia bố cục 2 phần "
                    "(thiên nhiên – con người) mà bỏ khổ cuối.",
        },
        narration=(
            "Cách chấm câu này rất rõ ràng. Nửa điểm chia thành hai ý, mỗi ý một phần tư điểm, cộng thêm "
            "phần căn cứ. Gọi đúng tên thể thơ là được ý thứ nhất. Nêu được căn cứ hình thức — số chữ mỗi "
            "dòng, cách ngắt nhịp, cách gieo vần — là được điểm của phần này. Chia đúng bố cục ba phần, có "
            "giới hạn từng phần bằng số khổ, là được ý thứ hai. Lỗi phổ biến nhất là chia bố cục thành hai "
            "phần: thiên nhiên và con người. Cách chia đó nghe hợp lí nhưng bỏ sót khổ cuối — khổ dân ca "
            "xứ Huế. Một bài thơ tám khổ mà em chỉ nói đến bảy khổ thì người chấm buộc phải trừ điểm. Các "
            "em hãy nhớ: khổ cuối không phải phần phụ, nó là cái khép lại bài thơ."
        ),
    ))
    S.append(Scene(
        id="03-q1-trap", kind="tips", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "BẪY THƯỜNG GẶP", "title": "Bốn lỗi mất điểm ở câu 1", "right": "CẢNH BÁO",
            "items": [
                {"tag": "01", "head": "Đồng nhất thể thơ với thể loại",
                 "body": "“Thơ trữ tình” là thể loại, không phải thể thơ. Đề hỏi thể thơ thì phải trả lời "
                         "thể thơ (năm chữ), không phải thể loại."},
                {"tag": "02", "head": "Nêu thể thơ mà không có căn cứ",
                 "body": "Một nửa điểm của ý này nằm ở phần chứng minh. Thiếu căn cứ là mất nửa ý."},
                {"tag": "03", "head": "Chia bố cục theo số khổ, không theo mạch",
                 "body": "Bố cục ba phần là ba chặng của cảm xúc, không phải ba nhóm khổ bằng nhau."},
                {"tag": "04", "head": "Bỏ quên khổ cuối",
                 "body": "Khổ dân ca xứ Huế là phần kết. Bỏ nó là bố cục sai và mất điểm trình bày."},
            ],
        },
        narration=(
            "Bốn lỗi thường gặp ở câu một. Lỗi thứ nhất: đồng nhất thể thơ với thể loại. Thơ trữ tình là thể "
            "loại; thể thơ là năm chữ. Đề hỏi thể thơ thì trả lời thể thơ. Lỗi thứ hai: nêu thể thơ mà không "
            "có căn cứ, tức là tự bỏ đi một nửa số điểm của ý đó. Lỗi thứ ba: chia bố cục theo số khổ cho "
            "đều nhau, thay vì chia theo mạch cảm xúc. Bố cục là cách bài thơ vận động, không phải phép chia "
            "số học. Lỗi thứ tư: bỏ quên khổ cuối. Rất nhiều bạn viết bố cục hai phần vì nghĩ bài thơ kết "
            "thúc ở “dù là khi tóc bạc”. Nhưng không, sau đó còn một khổ nữa, và chính khổ đó làm nên dấu "
            "ấn quê hương của bài thơ."
        ),
    ))

    # ---------------------------------------------------------------- câu 2
    S.append(_q_scene(exam, "03-q2-paper", 2))
    S.append(Scene(
        id="03-q2-theory", kind="points", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "LÍ THUYẾT CẦN NHỚ", "title": "Nhân vật trữ tình và đối tượng trữ tình",
            "right": "KHÁI NIỆM",
            "items": [
                {"head": "Nhân vật trữ tình",
                 "body": "Người đang bộc lộ cảm xúc, suy nghĩ trong bài thơ. Có thể là “tôi”, “ta”, "
                         "hoặc một cái tôi ẩn sau câu chữ. Không đồng nhất hoàn toàn với tác giả."},
                {"head": "Đối tượng trữ tình",
                 "body": "Cái mà nhân vật trữ tình hướng tới, nói với, nghĩ về: một người, một cảnh, "
                         "một đất nước, một mùa xuân, hoặc chính mình."},
                {"head": "Dấu hiệu nhận biết",
                 "body": "Tìm đại từ nhân xưng (tôi, ta, em, mình…), tìm động từ bộc lộ cảm xúc "
                         "(yêu, nhớ, xin, hứng, dâng…), tìm giới từ chỉ hướng (với, cùng, cho…)."},
            ],
        },
        narration=(
            "Câu hai hỏi về nhân vật trữ tình và đối tượng trữ tình. Hai khái niệm này hay bị lẫn, nên cô "
            "nhấn lại. Nhân vật trữ tình là người đang bộc lộ cảm xúc trong bài thơ. Trong Mùa xuân nho nhỏ, "
            "đó là cái tôi, rồi chuyển thành cái ta, của tác giả — người đang nói. Đối tượng trữ tình là cái "
            "mà người đó hướng tới. Và đây là chỗ tinh tế: đối tượng trong bài thơ này không phải một người, "
            "mà là cả một mùa xuân — mùa xuân của thiên nhiên, của đất nước, và cuối cùng là đời sống. Cách "
            "tìm dấu hiệu rất cơ học: tìm đại từ nhân xưng, tìm động từ chỉ cảm xúc, tìm giới từ chỉ hướng. "
            "Tôi đưa tay tôi hứng — hứng cái gì? Hứng vẻ đẹp. Lặng lẽ dâng cho đời — dâng cho ai? Cho đời. "
            "Chính những giới từ đó chỉ ra đối tượng."
        ),
    ))
    S.append(Scene(
        id="03-q2-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 2 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Xác định đúng, viết gọn, chứng minh bằng ngôn từ",
            "size": 31,
            "paragraphs": [
                "**Nhân vật trữ tình.** Trong bài thơ là một **cái tôi trữ tình** hoá thân vào nhiều hình "
                "thức xưng hô. Ở khổ đầu là **“tôi”** — người trực tiếp cảm nhận mùa xuân (“Tôi đưa tay tôi "
                "hứng”). Từ khổ hai trở đi, “tôi” chuyển thành **“ta”** — không còn là một người riêng lẻ "
                "mà là cái ta chung, vừa là tác giả vừa là cả một thế hệ, cả một dân tộc.",
                "**Đối tượng trữ tình.** Nhân vật trữ tình hướng tới **mùa xuân** — mùa xuân của thiên "
                "nhiên (khổ 1), mùa xuân của đất nước (khổ 2–3), và rộng hơn là **cuộc đời, đời sống** "
                "mà bài thơ gọi bằng hai chữ “cho đời”.",
                "> Diễn đạt gọn: cái tôi trữ tình là người cảm nhận và dâng hiến; đối tượng trữ tình là mùa "
                "xuân và đời sống.",
            ],
        },
        narration=(
            "Đây là một bài làm đầy đủ cho câu hai. Các em thấy có một điểm thú vị: nhân vật trữ tình trong "
            "bài thơ không phải là một người cố định. Khổ đầu là tôi — một người đang trực tiếp cảm nhận. "
            "Từ khổ hai, tôi chuyển thành ta — không còn là một người riêng lẻ nữa, mà là cái ta chung, vừa "
            "là tác giả vừa là cả một thế hệ. Việc nêu được sự chuyển đổi này sẽ khiến câu trả lời vượt lên "
            "mức trung bình. Đối tượng trữ tình thì không chỉ là mùa xuân của thiên nhiên — dòng sông, bông "
            "hoa, tiếng chim — mà còn là mùa xuân của đất nước, và rộng hơn nữa là cuộc đời, đời sống. Hai "
            "chữ cho đời ở khổ bốn chính là chỉ đối tượng bao trùm đó. Cô nhắc lại: không cần viết dài, chỉ "
            "cần viết đúng và có chứng minh bằng ngôn từ trong bài thơ."
        ),
    ))

    # ---------------------------------------------------------------- câu 3
    S.append(_q_scene(exam, "03-q3-paper", 3))
    S.append(Scene(
        id="03-q3-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 3 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Ba hình ảnh, ba giác quan",
            "size": 30,
            "paragraphs": [
                "Khổ thơ đầu gợi thiên nhiên bằng ba hình ảnh, ứng với ba giác quan:",
                "**1. Dòng sông xanh** — cảm nhận bằng **thị giác**. Sắc xanh của nước, nhịp chảy của dòng "
                "sông, được đặt làm cái nền cho bông hoa tím biếc nổi lên.",
                "**2. Bông hoa tím biếc** — cảm nhận bằng **thị giác** (màu sắc) và gợi cảm giác về vẻ đẹp "
                "mong manh, tươi mới của một sự sống đang mở ra.",
                "**3. Tiếng chim chiền chiện** — cảm nhận bằng **thính giác**. Tiếng hót “vang trời” không "
                "chỉ được nghe mà còn được nhìn thấy: “từng giọt long lanh rơi”.",
                "> Có thể bổ sung: “Từng giọt long lanh rơi / Tôi đưa tay tôi hứng” là thị giác – xúc giác "
                "cùng tham gia vào việc cảm nhận tiếng hót, tạo nên thủ pháp chuyển đổi cảm giác.",
            ],
        },
        narration=(
            "Câu ba yêu cầu chỉ ra ba hình ảnh thiên nhiên trong khổ thơ đầu và cho biết chúng được cảm nhận "
            "bằng giác quan nào. Đây là câu dễ nhưng dễ mất điểm nếu kể không đủ ba. Hình ảnh thứ nhất: dòng "
            "sông xanh, cảm nhận bằng thị giác. Hình ảnh thứ hai: bông hoa tím biếc, cũng bằng thị giác, "
            "nhưng nếu em viết thêm nó gợi cảm giác mong manh, tươi mới của sự sống thì câu trả lời sâu hơn. "
            "Hình ảnh thứ ba: tiếng chim chiền chiện, cảm nhận bằng thính giác. Nhưng đừng dừng ở đó. Hãy nói "
            "rằng tiếng hót ấy còn được nhìn thấy: từng giọt long lanh rơi. Giác quan đã đổi vai cho nhau, "
            "và đó chính là thủ pháp chuyển đổi cảm giác, thứ sẽ được hỏi kĩ ở câu bảy. Ở đây, chỉ cần gieo "
            "một hạt giống như vậy là đủ để người chấm thấy em biết mình đang nói về cái gì."
        ),
    ))

    # ---------------------------------------------------------------- câu 4
    S.append(_q_scene(exam, "03-q4-paper", 4))
    S.append(Scene(
        id="03-q4-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 4 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Gọi đúng tên, chỉ đúng dấu hiệu",
            "size": 31,
            "paragraphs": [
                "Hai câu thơ **“Ta làm con chim hót / Ta làm một cành hoa”** sử dụng ba biện pháp tu từ "
                "không thể tách rời:",
                "**1. Điệp cấu trúc** — dấu hiệu: cụm **“Ta làm”** được lặp lại ở đầu hai dòng thơ, tạo "
                "nhịp đều, khẳng định một ý chí thống nhất.",
                "**2. Ẩn dụ** — dấu hiệu: **“con chim”, “cành hoa”** không phải là hình ảnh thật về một "
                "loài chim hay một bông hoa cụ thể, mà tượng trưng cho những điều nhỏ bé, hữu ích, góp vào "
                "đời sống.",
                "**3. Lặp cấu trúc cú pháp “Ta làm + A”** — còn có thể gọi là **phép điệp (điệp ngữ)** với "
                "cùng một từ “làm”, nhấn mạnh sự chủ động tự nguyện của người viết.",
                "> Cách viết an toàn: nêu tên biện pháp → trích từ ngữ làm dấu hiệu → nói vắn tắt tác dụng "
                "trong một câu.",
            ],
        },
        narration=(
            "Câu bốn yêu cầu chỉ ra một biện pháp tu từ trong hai câu Ta làm con chim hót, ta làm một cành "
            "hoa, và nêu dấu hiệu nhận biết. Một câu trả lời an toàn cần ba phần: gọi tên, trích dấu hiệu, "
            "nói tác dụng. Ở đây có ít nhất hai biện pháp, và cả hai đều đúng. Thứ nhất là điệp cấu trúc: "
            "cụm ta làm được lặp lại ở đầu hai dòng, dấu hiệu rất rõ. Thứ hai là ẩn dụ: con chim và cành hoa "
            "không được nói tới như những sự vật thật, mà tượng trưng cho những điều nhỏ bé, hữu ích. Nếu "
            "em nêu cả hai, câu trả lời sẽ đầy đặn hơn yêu cầu. Nhưng nếu chỉ nêu một, hãy nêu điệp cấu trúc, "
            "vì dấu hiệu của nó rõ ràng nhất và khó tranh cãi nhất. Điều quan trọng là không được viết “có "
            "biện pháp tu từ” mà bỏ trống phần dấu hiệu — đó là mất điểm."
        ),
    ))

    # ---------------------------------------------------------------- câu 5
    S.append(_q_scene(exam, "03-q5-paper", 5))
    S.append(Scene(
        id="03-q5-direct", kind="compare", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "PHÂN BIỆT", "title": "Trực tiếp hay gián tiếp?",
            "right": "CÂU 5 · LÍ THUYẾT",
            "col_left": {"title": "Biểu hiện trực tiếp", "items": [
                "Từ ngữ chỉ cảm xúc: yêu, nhớ, buồn, vui, xao xuyến.",
                "Từ cảm thán: ơi, hỡi, chao ôi; dấu chấm than, dấu hỏi tu từ.",
                "Lời tự nhủ, lời nguyện, lời hứa: “Ta làm…”, “Ta xin hát…”.",
                "Giọng điệu có thể nhận ra qua cách xưng hô và cách kết thúc câu.",
            ]},
            "col_right": {"title": "Biểu hiện gián tiếp", "items": [
                "Cảm xúc gửi vào hình ảnh, sự vật, màu sắc, âm thanh.",
                "Cảm xúc gửi vào hành động, cử chỉ: “tôi đưa tay tôi hứng”.",
                "Cảm xúc gửi vào cách chọn chi tiết, cách sắp xếp thời gian.",
                "Người đọc phải suy ra từ hình ảnh chứ không được nói thẳng.",
            ]},
            "verdict": "Câu hỏi chỉ yêu cầu biểu hiện trực tiếp. Dùng một câu để nói rõ: trực tiếp là những gì "
                       "nhà thơ nói ra bằng từ ngữ chỉ cảm xúc, không phải những gì ta suy ra từ hình ảnh.",
        },
        narration=(
            "Câu năm thường bị làm sai vì một lí do rất đơn giản: người viết không phân biệt được trực tiếp "
            "và gián tiếp. Trực tiếp là khi nhà thơ nói thẳng cảm xúc bằng từ ngữ: yêu, nhớ, xao xuyến, ơi, "
            "hỡi, ta xin, ta làm. Gián tiếp là khi cảm xúc được gửi vào hình ảnh, để người đọc tự suy ra. "
            "Khi đề yêu cầu biểu hiện trực tiếp, em chỉ được lấy những gì được nói ra thành lời. Nếu em dẫn "
            "dòng sông xanh hay bông hoa tím biếc, em đã đi sang gián tiếp và có thể mất điểm, dù những hình "
            "ảnh đó có đẹp đến đâu. Vậy nên hãy dùng những câu mở đầu như: trong bài thơ, cảm xúc được bộc "
            "lộ trực tiếp qua các từ ngữ sau; và kết lại bằng một câu nhận xét về giọng điệu. Giọng điệu "
            "không phải một từ, nó là cách nói, và em diễn đạt nó bằng một câu văn."
        ),
    ))
    S.append(Scene(
        id="03-q5-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 5 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Những gì nhà thơ nói ra thành lời",
            "size": 30,
            "paragraphs": [
                "**a) Biểu hiện trực tiếp của tình cảm, cảm xúc:**",
                "**Từ cảm thán và lời gọi** — “Ơi con chim chiền chiện”, “Hót chi mà vang trời”: lời gọi "
                "và lời trách yêu trực tiếp bộc lộ niềm vui trước mùa xuân.",
                "**Từ ngữ trực tiếp chỉ trạng thái** — “xao xuyến”, “hối hả”, “xôn xao”: những từ chỉ cảm "
                "giác tâm hồn, không qua hình ảnh nào khác.",
                "**Lời nguyện, lời tự nhủ** — “Ta làm con chim hót…”, “Ta nhập vào hoà ca…”, “Mùa xuân ta "
                "xin hát…”: nhân vật trữ tình nói thẳng điều mình mong muốn.",
                "**b) Giọng điệu.** Bài thơ mang giọng **trong sáng, chân thành, tha thiết**; ở khổ đầu là "
                "giọng reo vui, háo hức; từ khổ bốn là giọng trầm, lặng lẽ, nguyện cầu.",
                "> Nhận xét nâng cao: chính vì có những lời nguyện trực tiếp ấy mà bài thơ dễ đi vào lòng "
                "người đọc như một lời tâm sự hơn là một bài học.",
            ],
        },
        narration=(
            "Bài làm tham khảo cho câu năm có ba cụm ý. Cụm một là từ cảm thán và lời gọi: Ơi con chim chiền "
            "chiện, hót chi mà vang trời. Cụm hai là những từ ngữ chỉ thẳng trạng thái cảm xúc: xao xuyến, "
            "hối hả, xôn xao. Cụm ba là lời nguyện, lời tự nhủ: ta làm con chim hót, ta xin hát. Ba cụm này "
            "là ba cách bộc lộ trực tiếp khác nhau, và nêu được cả ba sẽ rất chắc chắn. Phần b về giọng điệu "
            "nên có một câu khái quát rồi mới đi vào chi tiết: giọng trong sáng, chân thành, tha thiết; khổ "
            "đầu reo vui háo hức, khổ bốn trầm và nguyện cầu. Câu nhận xét nâng cao — bài thơ đi vào lòng "
            "người như lời tâm sự — là thứ làm nên khác biệt giữa bài nửa điểm và bài nửa điểm nhưng khiến "
            "người chấm nhớ."
        ),
    ))

    # ---------------------------------------------------------------- câu 6
    S.append(_q_scene(exam, "03-q6-paper", 6))
    S.append(Scene(
        id="03-q6-theory", kind="points", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "LÍ THUYẾT CẦN NHỚ", "title": "Đối và nhịp — hai bàn tay của thơ",
            "right": "THI LUẬT",
            "items": [
                {"head": "Phép đối",
                 "body": "Hai vế sóng đôi về cấu trúc và đối lập hoặc tương đồng về ý. Đối ý, đối thanh, "
                         "đối từ loại. Trong bài: người cầm súng / người ra đồng; hối hả / xôn xao; "
                         "tuổi hai mươi / khi tóc bạc."},
                {"head": "Cách ngắt nhịp",
                 "body": "Thơ năm chữ thường ngắt 2/3 (Mọc giữa / dòng sông xanh) hoặc 3/2 (Tất cả / như hối hả). "
                         "Nhịp đều tạo cảm giác trang trọng; nhịp vắt dòng tạo cảm giác dồn nén."},
                {"head": "Tại sao phải nêu tác dụng",
                 "body": "Đề chỉ yêu cầu chỉ ra, nhưng thêm một câu về tác dụng là cách biến câu trả lời "
                         "nửa điểm thành câu trả lời có chiều sâu."},
            ],
        },
        narration=(
            "Câu sáu hỏi về phép đối và cách ngắt nhịp. Đây là câu cần thuật ngữ chính xác. Phép đối là khi "
            "hai vế sóng đôi nhau về cấu trúc và có quan hệ với nhau về ý — khi thì đối lập, khi thì tương "
            "đồng. Trong bài thơ, người cầm súng đối với người ra đồng, hối hả đối với xôn xao, tuổi hai mươi "
            "đối với khi tóc bạc. Nhịp thơ năm chữ thường ngắt hai ba hoặc ba hai. Các em hãy đọc thành tiếng "
            "để nghe: mọc giữa, dòng sông xanh — nhịp hai ba, rất khoan thai. Tất cả, như hối hả — cũng vậy. "
            "Nhưng có chỗ nhịp đổi để diễn tả sự dồn dập. Nêu được nhịp là một chuyện, nêu được vì sao nhịp "
            "ấy lại phù hợp với cảm xúc là chuyện khác, và đó là chuyện của người viết muốn vượt lên mức "
            "trung bình."
        ),
    ))
    S.append(Scene(
        id="03-q6-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "CÂU 6 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Chỉ ra, rồi nói vì sao nó đẹp",
            "size": 30,
            "paragraphs": [
                "**a) Phép đối.** Trong khổ thơ “Mùa xuân người cầm súng… Tất cả như xôn xao”, tác giả dùng "
                "phép đối giữa **“người cầm súng”** và **“người ra đồng”** — hai tư thế của đất nước trong "
                "mùa xuân: **chiến đấu** và **lao động**. Hai vế có cấu trúc giống nhau (người + động từ), "
                "ý tương đồng, cùng mang “lộc” của mùa xuân.",
                "Bên cạnh đó là đối giữa **“hối hả”** và **“xôn xao”** — hai trạng thái tâm hồn, cùng diễn tả "
                "nhịp sống sôi động của cả cộng đồng.",
                "Ở khổ bốn, phép đối hiện ra trong **“Dù là tuổi hai mươi / Dù là khi tóc bạc”**: đối lập giữa "
                "tuổi trẻ và tuổi già, khẳng định khát vọng dâng hiến không giới hạn thời gian.",
                "**b) Cách ngắt nhịp.** Bài thơ chủ yếu ngắt nhịp **2/3** (“Mọc giữa / dòng sông xanh”, "
                "“Lộc giắt / đầy trên lưng”), có chỗ **3/2** (“Tất cả / như hối hả”). Nhịp đều đặn tạo âm "
                "hưởng trong sáng, khoan thai, phù hợp với cảm xúc yêu đời của bài thơ.",
            ],
        },
        narration=(
            "Bài làm này cho câu sáu đi theo hai phần đúng như đề hỏi. Phần a, phép đối. Cặp đối rõ nhất là "
            "người cầm súng và người ra đồng: hai tư thế của đất nước trong mùa xuân, chiến đấu và lao động, "
            "cấu trúc giống nhau, cùng mang lộc. Cặp thứ hai là hối hả và xôn xao: hai trạng thái tâm hồn "
            "cùng diễn tả nhịp sống sôi động. Và cặp thứ ba ở khổ bốn: dù là tuổi hai mươi, dù là khi tóc "
            "bạc — đối lập giữa trẻ và già để khẳng định khát vọng không giới hạn thời gian. Phần b, ngắt "
            "nhịp: chủ yếu hai ba, có chỗ ba hai. Điều đáng chú ý là nhịp đều đặn ấy tạo âm hưởng trong sáng "
            "khoan thai — nói được điều này, câu trả lời của em đã vượt khỏi mức chỉ ra để chạm vào cảm thụ."
        ),
    ))

    # ---------------------------------------------------------------- close
    S.append(Scene(
        id="03-recap", kind="recap", chapter=CHAPTER, section="ĐỌC HIỂU · NHẬN BIẾT",
        params={
            "kicker": "TÓM TẮT CHẶNG 3", "title": "Ba điểm đã nằm trong tay",
            "right": "TỔNG KẾT NHẬN BIẾT",
            "items": [
                {"no": "C1", "title": "Thể thơ + bố cục", "detail": "Năm chữ, căn cứ số chữ; ba phần theo mạch."},
                {"no": "C2", "title": "Nhân vật & đối tượng trữ tình", "detail": "Tôi → ta; mùa xuân → cuộc đời."},
                {"no": "C3", "title": "Ba hình ảnh, ba giác quan", "detail": "Sông, hoa, chim; thị giác – thính giác."},
                {"no": "C4", "title": "Biện pháp tu từ", "detail": "Điệp cấu trúc “Ta làm”; ẩn dụ chim, hoa."},
                {"no": "C5", "title": "Biểu hiện trực tiếp", "detail": "Ơi, hót chi mà, xao xuyến, ta xin."},
                {"no": "C6", "title": "Đối và nhịp", "detail": "Súng/đồng, hối hả/xôn xao; nhịp 2/3."},
            ],
        },
        narration=(
            "Hết chặng thứ ba, các em đã có trong tay ba điểm của phần đọc hiểu. Hãy nhìn lại sáu câu trong "
            "một khung: thể thơ và bố cục; nhân vật và đối tượng trữ tình; ba hình ảnh với ba giác quan; "
            "biện pháp tu từ là điệp cấu trúc và ẩn dụ; biểu hiện trực tiếp là những từ cảm thán, từ trạng "
            "thái và lời nguyện; đối và nhịp là súng với đồng, hối hả với xôn xao, nhịp hai ba. Sáu câu, "
            "sáu túi kiến thức nhỏ. Nhưng điều quan trọng hơn cả là phương pháp: đọc đúng động từ, gọi đúng "
            "tên, trả lời thành câu, và kiểm tra đủ số ý. Chặng tiếp theo sẽ khó hơn: không còn chỉ ra mà "
            "phải lí giải."
        ),
    ))
    return S

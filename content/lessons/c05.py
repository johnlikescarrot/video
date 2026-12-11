"""Chapter 05 — Câu Vận dụng (1,0 điểm): bài học và liên hệ.

The one question where the student's own voice matters. Taught as a five-move
answer so a personal response never becomes vague or preachy.
"""
from video_engine.core import Scene

CHAPTER = "05"
TITLE = "Vận dụng"


def scenes(exam, wpm):
    S = []
    q10 = next(x for x in exam.QUESTIONS if x["no"] == 10)

    S.append(Scene(
        id="05-chapter", kind="chapter", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "no": "05", "kicker": "CHƯƠNG NĂM", "chapter_title": TITLE,
            "title": "Câu Vận dụng",
            "subtitle": "Một điểm duy nhất, nhưng là câu duy nhất trong phần đọc hiểu "
                        "mà người chấm được nghe giọng của chính em.",
            "items": ["Đọc kĩ yêu cầu và ba phần của câu trả lời",
                      "Liên hệ với bài thơ đã học trong Bài 2",
                      "Bài làm mẫu và cách chấm"],
        },
        narration=(
            "Chặng năm, câu vận dụng, một điểm. Đây là câu duy nhất trong phần đọc hiểu mà người chấm được "
            "nghe giọng của chính em, chứ không chỉ nghe em nhắc lại bài thơ. Nhưng chính vì thế, nó cũng là "
            "câu dễ viết lan man nhất. Rất nhiều bạn viết ba trang về bản thân mà không trả lời được yêu cầu "
            "của đề. Trong chương này, chúng ta sẽ biến câu vận dụng thành một cấu trúc năm bước, để phần "
            "cá nhân vẫn đậm mà vẫn đúng, và để mỗi ý đều có chỗ đứng rõ ràng."
        ),
    ))

    S.append(Scene(
        id="05-q10-paper", kind="question", chapter=CHAPTER, section="ĐỌC HIỂU · VẬN DỤNG",
        params={
            "no": q10["no"], "total": "10", "level": q10["level"],
            "points_label": "1,0 ĐIỂM", "prompt": q10["prompt"],
            "timer": f"Thời gian gợi ý: {q10['minutes']} phút · Vận dụng · 1,0 điểm",
            "focus": q10["focus"], "note": q10["note"],
        },
    ))

    S.append(Scene(
        id="05-anatomy", kind="steps", chapter=CHAPTER, section="ĐỌC HIỂU · VẬN DỤNG",
        params={
            "kicker": "NĂM BƯỚC",
            "title": "Cấu trúc một câu vận dụng trọn điểm",
            "right": "PHƯƠNG PHÁP",
            "items": [
                {"title": "Dẫn lại ý thơ bằng một câu ngắn",
                 "body": "Nhắc lại đúng câu thơ hoặc hình ảnh được hỏi, để chứng minh câu trả lời bám sát "
                         "ngữ liệu. Ví dụ: lời nguyện “lặng lẽ dâng cho đời”."},
                {"title": "Phát biểu bài học bằng một câu khẳng định",
                 "body": "Bài học phải cụ thể và có chủ thể. Không viết “cần sống có ích”, "
                         "mà viết “em học được rằng cống hiến không cần chờ đến khi mình lớn”."},
                {"title": "Lí giải vì sao bài học ấy có ý nghĩa với em",
                 "body": "Một câu nối với trải nghiệm thật: một việc nhỏ em đã làm, một thói quen em đã đổi."},
                {"title": "Liên hệ với tác phẩm thơ đã học",
                 "body": "Nêu tên tác phẩm, tác giả, một nét gần gũi về nội dung hoặc cách biểu đạt cảm xúc. "
                         "Không kể lại cả bài."},
                {"title": "Khép bằng một lời tự nhủ",
                 "body": "Câu cuối nên ngắn, mang giọng cá nhân, và nối trở lại với hình ảnh của bài thơ."},
            ],
        },
        narration=(
            "Câu vận dụng có một cấu trúc năm bước. Bước một, dẫn lại ý thơ bằng một câu ngắn, để chứng minh "
            "câu trả lời của em bám sát ngữ liệu. Bước hai, phát biểu bài học bằng một câu khẳng định. Đây là "
            "bước quan trọng nhất, và cũng là bước hay bị làm ẩu nhất. Bài học phải cụ thể và phải có chủ "
            "thể. Đừng viết cần sống có ích, hãy viết em học được rằng cống hiến không cần chờ đến khi mình "
            "lớn. Bước ba, lí giải vì sao bài học ấy có ý nghĩa với em — bằng một câu nối với trải nghiệm "
            "thật. Bước bốn, liên hệ với một tác phẩm thơ đã học trong Bài hai, nêu tên tác phẩm, tác giả, "
            "một nét gần gũi. Bước năm, khép bằng một lời tự nhủ ngắn. Năm bước, năm đến bảy câu, vừa đúng "
            "yêu cầu của đề, vừa đủ để người chấm thấy đây là câu trả lời của một người, không phải của một "
            "cuốn sách."
        ),
    ))

    S.append(Scene(
        id="05-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · VẬN DỤNG",
        params={
            "kicker": "CÂU 10 · BÀI LÀM THAM KHẢO", "right": "1,0 ĐIỂM",
            "title": "Bảy câu, năm bước, một giọng riêng",
            "size": 28,
            "paragraphs": [
                "Lời nguyện **“Một mùa xuân nho nhỏ / Lặng lẽ dâng cho đời”** khiến em nghĩ về những điều nhỏ "
                "bé mà mình có thể làm cho người khác mỗi ngày. Em học được rằng **cống hiến không cần chờ "
                "đến khi mình lớn hay khi mình giỏi**, mà có thể bắt đầu từ hôm nay, bằng những việc rất nhỏ.",
                "Điều ấy có ý nghĩa với em vì em từng nghĩ mình chưa làm được gì cho ai. Nhưng khi giúp một "
                "bạn trong lớp chép lại bài, hay dành buổi chiều dọn giúp mẹ, em nhận ra mình cũng đang dâng "
                "một “mùa xuân nho nhỏ” của riêng mình.",
                "Em liên hệ tới bài thơ **“Vội vàng” của Xuân Diệu** đã học trong Bài 2: nếu Xuân Diệu giục "
                "người ta sống mau, sống gấp vì thời gian trôi, thì Thanh Hải nhắc ta sống chậm rãi mà sâu, "
                "dâng hiến lặng lẽ. Hai giọng thơ khác nhau nhưng cùng một niềm yêu sống tha thiết.",
                "Có lẽ **bài học lớn nhất của bài thơ là sự bình thản**: không cần trở thành ai đó thật lớn, "
                "chỉ cần mỗi ngày dâng một chút gì đó cho đời.",
            ],
        },
        narration=(
            "Đây là bài làm cho câu mười, bảy câu, đủ năm bước. Câu một dẫn lại lời nguyện. Câu hai phát biểu "
            "bài học — cống hiến không cần chờ đến khi mình lớn. Câu ba và bốn là trải nghiệm cá nhân, ngắn "
            "mà thật: giúp bạn chép bài, dọn giúp mẹ. Câu năm là liên hệ với Vội vàng của Xuân Diệu. Chú ý "
            "cách liên hệ: không kể lại bài thơ, chỉ nói một nét gần gũi và một nét khác biệt — Xuân Diệu "
            "giục sống mau, Thanh Hải nhắc sống sâu. Đó chính là liên hệ có hiểu biết. Câu cuối là lời tự "
            "nhủ: không cần trở thành ai đó thật lớn, chỉ cần mỗi ngày dâng một chút gì đó cho đời. Các em có "
            "thể thay Vội vàng bằng bất kì bài thơ nào trong Bài hai mà em thật sự thích — miễn là em nói "
            "được một câu gần gũi thực sự."
        ),
    ))

    S.append(Scene(
        id="05-links", kind="compare", chapter=CHAPTER, section="ĐỌC HIỂU · VẬN DỤNG",
        params={
            "kicker": "LIÊN HỆ", "title": "Liên hệ với Bài 2 — Vẻ đẹp của thơ ca",
            "right": "GỢI Ý TÁC PHẨM",
            "col_left": {"title": "Cùng hướng tới vẻ đẹp sự sống", "items": [
                "Vội vàng — Xuân Diệu: yêu sống tha thiết, sợ thời gian trôi.",
                "Đây thôn Vĩ Dạ — Hàn Mặc Tử: vẻ đẹp trong trẻo, một chút khắc khoải.",
                "Tràng giang — Huy Cận: nỗi buồn mênh mang, tình yêu đất nước.",
            ]},
            "col_right": {"title": "Cách viết phần liên hệ", "items": [
                "Nêu tên tác phẩm và tác giả, một câu ngắn.",
                "Chọn một nét gần gũi, không kể lại toàn bài.",
                "Nếu có khác biệt, nói một câu về khác biệt ấy.",
                "Nối trở lại với bài học của em, đừng bỏ lửng.",
            ]},
            "verdict": "Một điểm liên hệ tốt không cần dài, chỉ cần đúng và có dấu ấn riêng. Người chấm đang tìm "
                       "một dấu hiệu rằng em đã đọc thơ, không phải đã học thuộc bài giải.",
        },
        narration=(
            "Phần liên hệ là nơi nhiều bạn bối rối nhất, vì không biết chọn tác phẩm nào. Bài hai — Vẻ đẹp "
            "của thơ ca — có nhiều lựa chọn. Với Vội vàng của Xuân Diệu, em có thể nói về niềm yêu sống tha "
            "thiết và nỗi sợ thời gian. Với Đây thôn Vĩ Dạ của Hàn Mặc Tử, em có thể nói về vẻ đẹp trong "
            "trẻo kèm một chút khắc khoải. Với Tràng giang của Huy Cận, là nỗi buồn mênh mang và tình yêu đất "
            "nước. Chọn bài nào cũng được, miễn em viết theo bốn bước: nêu tên tác phẩm và tác giả bằng một "
            "câu; chọn một nét gần gũi; nếu có khác biệt thì nói một câu về khác biệt; và nối trở lại với "
            "bài học của mình. Đừng bỏ lửng phần liên hệ, vì người chấm sẽ đọc nó như một dấu hiệu cho biết "
            "em đã thực sự đọc thơ."
        ),
    ))

    S.append(Scene(
        id="05-marking", kind="rubric", chapter=CHAPTER, section="ĐỌC HIỂU · VẬN DỤNG",
        params={
            "kicker": "CÂU 10 · CÁCH CHẤM", "right": "1,0 ĐIỂM",
            "title": "Một điểm được chia như thế nào",
            "heads": ["Tiêu chí", "Yêu cầu cần đạt", "Điểm"],
            "rows": [
                {"band": "Bài học", "desc": "Rút ra được bài học cụ thể, có chủ thể, gắn với lời nguyện của bài thơ.", "points": "0,25"},
                {"band": "Lí giải", "desc": "Nói rõ vì sao bài học ấy có ý nghĩa với bản thân; có trải nghiệm hoặc suy nghĩ riêng.", "points": "0,25"},
                {"band": "Liên hệ", "desc": "Nêu đúng tác phẩm, tác giả và một nét gần gũi về nội dung hoặc cách biểu đạt cảm xúc.", "points": "0,25"},
                {"band": "Diễn đạt", "desc": "Trình bày 5–7 câu, mạch lạc, đúng chính tả; giọng cá nhân tự nhiên, không sáo rỗng.", "points": "0,25"},
            ],
            "note": "Lỗi phổ biến: viết 12–15 câu lan man, bài học chung chung, liên hệ kể lại cả bài thơ đã học.",
        },
        narration=(
            "Cách chấm câu mười chia đều cho bốn tiêu chí, mỗi tiêu chí một phần tư điểm. Bài học phải cụ thể "
            "và gắn với lời nguyện của bài thơ. Lí giải phải nói rõ vì sao bài học ấy có ý nghĩa với bản thân, "
            "có trải nghiệm hoặc suy nghĩ riêng. Liên hệ phải nêu đúng tác phẩm, tác giả và một nét gần gũi. "
            "Diễn đạt phải mạch lạc, từ năm đến bảy câu, giọng tự nhiên, không sáo rỗng. Lỗi phổ biến nhất: "
            "viết quá dài, mười hai đến mười lăm câu, bài học chung chung, và kể lại cả bài thơ đã học. Các "
            "em hãy nhớ: đây là câu một điểm, và đề đã giới hạn năm đến bảy câu. Viết đúng độ dài, đúng cấu "
            "trúc, là một nửa của chiến thắng."
        ),
    ))

    S.append(Scene(
        id="05-recap", kind="recap", chapter=CHAPTER, section="ĐỌC HIỂU · VẬN DỤNG",
        params={
            "kicker": "TÓM TẮT CHẶNG 5", "title": "Điểm số của phần Đọc hiểu",
            "right": "TỔNG KẾT PHẦN I",
            "items": [
                {"no": "C1–C6", "title": "Nhận biết · 3,0 điểm", "detail": "Sáu câu, mỗi câu 0,5 điểm, trả lời trực tiếp."},
                {"no": "C7–C8", "title": "Thông hiểu · 1,0 điểm", "detail": "Hai câu 0,5 điểm, công thức ba tầng."},
                {"no": "C9", "title": "Thông hiểu · 1,0 điểm", "detail": "Cảm hứng và thông điệp, chứng minh bằng hai chi tiết."},
                {"no": "C10", "title": "Vận dụng · 1,0 điểm", "detail": "Năm bước, năm đến bảy câu, một giọng riêng."},
            ],
        },
        narration=(
            "Tổng kết phần một: đọc hiểu, sáu điểm. Sáu câu nhận biết, ba điểm. Hai câu thông hiểu ngắn, một "
            "điểm. Câu chín, một điểm. Câu mười, một điểm. Các em thấy đó, phần đọc hiểu không hề khó nếu "
            "chia nhỏ. Mỗi câu là một kĩ năng nhỏ, và các kĩ năng ấy cộng lại thành sáu điểm. Nhưng còn bốn "
            "điểm nữa, và đó là bốn điểm của phần viết. Chúng ta sẽ đi vào chặng sáu ngay bây giờ, và tôi "
            "báo trước: đây là chặng dài nhất và quan trọng nhất của buổi ôn tập."
        ),
    ))
    return S

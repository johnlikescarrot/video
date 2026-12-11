"""Chapter 08 — Bí kíp: chiến thuật làm bài và những bẫy thường gặp.

Practical exam-room technique compiled from the whole paper: time discipline,
answer shapes, marking psychology, and the traps that cost points silently.
"""
from video_engine.core import Scene

CHAPTER = "08"
TITLE = "Bí kíp"


def scenes(exam, wpm):
    S = []

    S.append(Scene(
        id="08-chapter", kind="chapter", chapter=CHAPTER, section="BÍ KÍP",
        params={
            "no": "08", "kicker": "CHƯƠNG TÁM", "chapter_title": TITLE,
            "title": "Bí kíp: những điều không in trong sách",
            "subtitle": "Mười kĩ thuật nhỏ, một mục tiêu lớn: biến hiểu biết thành điểm số.",
            "items": ["Kĩ thuật đọc đề và quản lí thời gian",
                      "Hình khối câu trả lời theo từng cấp độ",
                      "Những bẫy đề thi giăng sẵn"],
        },
        narration=(
            "Chặng tám: bí kíp. Chương này là những điều không in trong sách giáo khoa, nhưng lại tạo ra khác "
            "biệt lớn trên bài thi. Cô sẽ nói về ba nhóm kĩ thuật. Nhóm thứ nhất: đọc đề và quản lí thời "
            "gian. Nhóm thứ hai: hình khối câu trả lời, nghĩa là viết như thế nào để người chấm nhìn thấy "
            "điểm ngay từ lần đọc đầu tiên. Nhóm thứ ba: những bẫy đề thi thường giăng sẵn. Sau chương này, "
            "các em sẽ chỉ còn một việc: ngồi vào phòng thi mô phỏng và tự làm. Nhưng trước đó, hãy thuộc "
            "lòng ba nhóm kĩ thuật này."
        ),
    ))

    S.append(Scene(
        id="08-time", kind="tips", chapter=CHAPTER, section="BÍ KÍP · THỜI GIAN",
        params={
            "kicker": "KĨ THUẬT ĐỒNG HỒ", "title": "Sáu mốc thời gian trong 90 phút",
            "right": "QUẢN LÍ THỜI GIAN",
            "items": [
                {"tag": "T+00", "head": "8 phút đọc ngữ liệu", "body": "Không viết. Đọc, đánh dấu bằng bút chì, "
                                                                       "viết một câu chủ đề vào lề."},
                {"tag": "T+08", "head": "24 phút cho câu 1–6", "body": "Mỗi câu khoảng 4 phút. Nếu một câu quá 6 phút, "
                                                                       "ghi ý chính rồi đi tiếp."},
                {"tag": "T+32", "head": "16 phút cho câu 7–9", "body": "5 + 5 + 6 phút. Câu 9 là câu điểm lớn, "
                                                                      "không được vội."},
                {"tag": "T+48", "head": "7 phút cho câu 10", "body": "5–7 câu, đủ năm bước, không viết lan."},
                {"tag": "T+55", "head": "30 phút viết bài", "body": "5 phút dàn ý, 25 phút viết. "
                                                                   "Đây là thời gian không được co lại."},
                {"tag": "T+85", "head": "5 phút soát bài", "body": "Chính tả, dẫn chứng, số câu, số ý. "
                                                                  "Đây là 5 phút đáng giá nhất."},
            ],
        },
        narration=(
            "Sáu mốc thời gian, các em hãy chép vào đầu. T cộng không: tám phút đọc ngữ liệu, không viết. T "
            "cộng tám: bắt đầu sáu câu nhận biết, hai mươi tư phút. Mỗi câu khoảng bốn phút; nếu một câu vượt "
            "quá sáu phút, hãy ghi ý chính rồi đi tiếp, vì câu sau cũng có điểm. T cộng ba mươi hai: ba câu "
            "thông hiểu, mười sáu phút. Câu chín là câu điểm lớn, đừng vội. T cộng bốn mươi tám: câu vận "
            "dụng, bảy phút. T cộng năm mươi lăm: bắt đầu viết bài, ba mươi phút, năm phút dàn ý và hai mươi "
            "lăm phút viết. Đây là quãng thời gian không được co lại, dù em còn bao nhiêu câu chưa xong. "
            "T cộng tám mươi lăm: năm phút soát bài. Chính tả, dẫn chứng, số câu, số ý. Năm phút này là năm "
            "phút đáng giá nhất của cả buổi thi."
        ),
    ))

    S.append(Scene(
        id="08-shapes", kind="outline", chapter=CHAPTER, section="BÍ KÍP · HÌNH KHỐI",
        params={
            "kicker": "HÌNH KHỐI CÂU TRẢ LỜI", "right": "VIẾT ĐỂ DỄ CHẤM",
            "title": "Mỗi cấp độ cần một độ dài riêng",
            "columns": [
                {"title": "Câu 0,5 điểm", "items": [
                    "2–4 câu.",
                    "Một câu gọi tên, một câu dẫn chứng, một câu tác dụng.",
                    "Không mở bài, không kết bài.",
                ]},
                {"title": "Câu 1,0 điểm", "items": [
                    "5–7 câu.",
                    "Ba tầng: gọi tên – phân tích – đánh giá.",
                    "Có câu chốt nêu tư tưởng.",
                ]},
                {"title": "Bài 4,0 điểm", "items": [
                    "500–600 chữ.",
                    "Mở – thân (4 luận điểm) – kết.",
                    "Mỗi luận điểm một đoạn, mỗi đoạn một câu chủ đề.",
                ]},
            ],
            "footer": "Nguyên tắc vàng: người chấm đọc nhanh. Hãy để câu chủ đề nằm ở đầu mỗi đoạn, "
                      "vì đó là nơi mắt họ dừng lại.",
        },
        narration=(
            "Hình khối câu trả lời. Mỗi cấp độ điểm cần một độ dài riêng, và viết đúng độ dài là một kĩ thuật "
            "chứ không phải chuyện ngẫu nhiên. Câu nửa điểm: hai đến bốn câu. Một câu gọi tên, một câu dẫn "
            "chứng, một câu tác dụng. Không mở bài, không kết bài, vì viết thừa sẽ loãng ý chính. Câu một "
            "điểm: năm đến bảy câu, ba tầng, có một câu chốt nêu tư tưởng. Bài bốn điểm: năm trăm đến sáu "
            "trăm chữ, mở thân kết, bốn luận điểm, mỗi luận điểm một đoạn. Và đây là nguyên tắc vàng: người "
            "chấm đọc rất nhanh, có thể chỉ vài mươi giây cho một câu. Hãy để câu chủ đề nằm ở đầu mỗi đoạn, "
            "vì đó là nơi mắt họ dừng lại. Một bài có ý hay mà dấu ở cuối đoạn sẽ mất điểm oan, trong khi "
            "một bài có ý bình thường mà nói rõ ngay câu đầu sẽ được điểm đủ."
        ),
    ))

    S.append(Scene(
        id="08-traps", kind="tips", chapter=CHAPTER, section="BÍ KÍP · BẪY ĐỀ",
        params={
            "kicker": "SÁU CÁI BẪY", "title": "Những chỗ đề thi giăng sẵn",
            "right": "ĐỌC KĨ TRƯỚC KHI VIẾT",
            "items": [
                {"tag": "BẪY 1", "head": "“Chỉ ra” bị đọc thành “phân tích”", "body": "Chỉ ra thì trích dẫn ngắn; "
                                                                                       "phân tích mới cần lí giải."},
                {"tag": "BẪY 2", "head": "Hỏi “và” nhưng chỉ trả lời một ý", "body": "Đề hỏi “thể thơ và bố cục” "
                                                                                      "thì phải có cả hai."},
                {"tag": "BẪY 3", "head": "Hỏi số lượng cụ thể", "body": "Đề hỏi “ba hình ảnh” thì phải đếm đủ ba; "
                                                                       "thừa cũng bị trừ nếu không đúng."},
                {"tag": "BẪY 4", "head": "Trực tiếp và gián tiếp", "body": "Câu 5 chỉ hỏi trực tiếp; dẫn hình ảnh "
                                                                          "là lạc sang gián tiếp."},
                {"tag": "BẪY 5", "head": "“Liên hệ” bị hiểu thành “kể lại”", "body": "Liên hệ là nêu một nét gần gũi, "
                                                                                    "không kể cả bài đã học."},
                {"tag": "BẪY 6", "head": "“Thuyết phục” bị viết thành “bàn luận”", "body": "Phải có người nghe, "
                                                                                         "có giọng thân mật, có lời mời."},
            ],
        },
        narration=(
            "Sáu cái bẫy, và cách gỡ. Bẫy một: chỉ ra bị đọc thành phân tích. Đề chỉ ra thì trích dẫn ngắn; "
            "đề phân tích mới cần lí giải. Bẫy hai: đề hỏi và nhưng em chỉ trả lời một ý. Thể thơ và bố cục "
            "là hai ý, phải có cả hai. Bẫy ba: đề hỏi số lượng cụ thể, ví dụ ba hình ảnh, thì phải đếm đủ ba. "
            "Bẫy bốn: câu năm chỉ hỏi biểu hiện trực tiếp; nếu em dẫn hình ảnh thì đã lạc sang gián tiếp. "
            "Bẫy năm: liên hệ bị hiểu thành kể lại tác phẩm đã học. Liên hệ chỉ cần một nét gần gũi. Bẫy sáu: "
            "thuyết phục bị viết thành bàn luận, không có người nghe, không có giọng thân mật, không có lời "
            "mời. Sáu cái bẫy này đều không phải lỗi hiểu bài, mà là lỗi đọc đề. Chỉ cần đọc đề hai lần và "
            "gạch chân động từ, em đã tránh được cả sáu."
        ),
    ))

    S.append(Scene(
        id="08-language", kind="points", chapter=CHAPTER, section="BÍ KÍP · DIỄN ĐẠT",
        params={
            "kicker": "NGÔN NGỮ", "title": "Bốn câu mẫu để mở đầu câu trả lời",
            "right": "CÂU DẪN",
            "items": [
                {"head": "Khi chỉ ra hiện tượng",
                 "body": "“Trong bài thơ, tác giả sử dụng biện pháp […] thể hiện qua hai câu thơ: ‘…’.” "
                         "— Gọn, đủ, không lạc."},
                {"head": "Khi phân tích tác dụng",
                 "body": "“Cách sử dụng […] khiến người đọc hình dung/cảm nhận được […], từ đó thấy được […].” "
                         "— Nối hình thức với hiệu quả."},
                {"head": "Khi nêu cảm hứng",
                 "body": "“Cảm hứng chủ đạo của bài thơ là […]. Điều này được thể hiện rõ qua chi tiết […].” "
                         "— Phát biểu rồi chứng minh."},
                {"head": "Khi liên hệ bản thân",
                 "body": "“Từ hình ảnh/lời thơ ấy, em nghĩ tới […]. Điều đó có ý nghĩa với em vì […].” "
                         "— Có chủ thể, có lí do."},
            ],
        },
        narration=(
            "Bốn câu mẫu để mở đầu câu trả lời, giúp em tiết kiệm thời gian mà vẫn đúng giọng. Khi chỉ ra "
            "hiện tượng: trong bài thơ, tác giả sử dụng biện pháp gì, thể hiện qua hai câu thơ nào. Khi phân "
            "tích tác dụng: cách sử dụng ấy khiến người đọc hình dung được gì, từ đó thấy được gì. Khi nêu "
            "cảm hứng: cảm hứng chủ đạo là gì, điều này được thể hiện rõ qua chi tiết nào. Khi liên hệ bản "
            "thân: từ hình ảnh ấy, em nghĩ tới điều gì; điều đó có ý nghĩa với em vì sao. Bốn câu mẫu này "
            "không phải để học thuộc rồi dùng y nguyên, mà để em có một bộ khung. Trong phòng thi, khi đầu "
            "óc căng thẳng, có một khung để dựa vào là điều rất quý."
        ),
    ))

    S.append(Scene(
        id="08-marks", kind="timeline", chapter=CHAPTER, section="BÍ KÍP · TÂM LÍ",
        params={
            "kicker": "TÂM LÍ NGƯỜI CHẤM",
            "title": "Người chấm đọc bài của em như thế nào",
            "right": "HIỂU ĐỂ VIẾT",
            "rows": [
                {"time": "0–10s", "label": "Đọc câu chủ đề", "detail": "Họ tìm ý chính trước, không đọc từng chữ.", "tone": (127, 200, 176)},
                {"time": "10–30s", "label": "Tìm dẫn chứng", "detail": "Có trích dẫn nguyên văn hay không? Có tên biện pháp?", "tone": (227, 168, 87)},
                {"time": "30–50s", "label": "Kiểm tra đủ ý", "detail": "Đếm số ý so với yêu cầu của đề.", "tone": (227, 168, 87)},
                {"time": "50–70s", "label": "Chấm giọng và sáng tạo", "detail": "Câu chốt có gì riêng? Giọng có thấu hiểu?", "tone": (217, 140, 122)},
            ],
            "note": "Hệ quả thực hành: câu chủ đề ở đầu đoạn, dẫn chứng đặt ngay sau ý, câu chốt để kết đoạn. "
                    "Ba vị trí này quyết định phần lớn số điểm.",
        },
        narration=(
            "Hiểu người chấm đọc bài như thế nào sẽ thay đổi cách em viết. Trong mười giây đầu, họ tìm câu chủ "
            "đề, vì họ cần biết em đang trả lời điều gì. Trong hai mươi giây tiếp theo, họ tìm dẫn chứng: có "
            "trích dẫn nguyên văn không, có tên biện pháp không. Rồi họ đếm số ý so với yêu cầu của đề. Cuối "
            "cùng, họ chấm giọng điệu và sáng tạo: câu chốt có gì riêng, giọng có thấu hiểu. Hệ quả thực hành "
            "rất rõ: câu chủ đề ở đầu đoạn, dẫn chứng đặt ngay sau ý, câu chốt để kết đoạn. Ba vị trí này "
            "quyết định phần lớn số điểm, hơn cả độ dài bài viết. Viết cho người đọc nhanh không phải là viết "
            "tắt, mà là viết rõ."
        ),
    ))

    S.append(Scene(
        id="08-final", kind="checklist", chapter=CHAPTER, section="BÍ KÍP · KIỂM TRA",
        params={
            "kicker": "NĂM PHÚT CUỐI", "right": "TRƯỚC KHI NỘP",
            "title": "Mười điều kiểm tra trong năm phút cuối",
            "items": [
                "Đã ghi số câu cho từng ý chưa? (Câu 1, câu 2… rõ ràng)",
                "Mỗi câu hỏi đã trả lời đúng số ý đề yêu cầu chưa?",
                "Câu 5 có lạc sang biểu hiện gián tiếp không?",
                "Câu 9 có ít nhất hai chi tiết nguyên văn chưa?",
                "Câu 10 có đủ năm bước và liên hệ tác phẩm chưa?",
                "Bài viết có đủ mở – thân – kết, đúng 500–600 chữ chưa?",
                "Bài viết có người nghe (“bạn”) và lời hẹn cuối chưa?",
                "Có lỗi chính tả, lỗi viết tắt, lỗi dùng từ nào không?",
                "Chữ viết có đọc được ở dòng cuối cùng không?",
                "Đã ghi tên, lớp, số báo danh đầy đủ chưa?",
            ],
            "footer": "Nếu còn thời gian, hãy đọc lại câu mở và câu kết của bài viết — đó là hai câu người chấm "
                      "nhớ nhất.",
        },
        narration=(
            "Mười điều kiểm tra trong năm phút cuối. Một: đã ghi số câu cho từng ý chưa. Hai: mỗi câu đã trả "
            "lời đúng số ý đề yêu cầu chưa. Ba: câu năm có lạc sang biểu hiện gián tiếp không. Bốn: câu chín "
            "có ít nhất hai chi tiết nguyên văn chưa. Năm: câu mười có đủ năm bước và có liên hệ tác phẩm "
            "chưa. Sáu: bài viết có đủ mở thân kết, đúng năm trăm đến sáu trăm chữ chưa. Bảy: bài viết có "
            "người nghe và có lời hẹn cuối chưa. Tám: có lỗi chính tả, lỗi viết tắt, lỗi dùng từ không. "
            "Chín: chữ viết có đọc được ở dòng cuối cùng không. Mười: đã ghi tên, lớp, số báo danh đầy đủ "
            "chưa. Mười điều, năm phút, và nếu còn thời gian, hãy đọc lại câu mở và câu kết của bài viết. "
            "Đó là hai câu người chấm nhớ nhất."
        ),
    ))

    S.append(Scene(
        id="08-recap", kind="recap", chapter=CHAPTER, section="BÍ KÍP",
        params={
            "kicker": "TÓM TẮT CHẶNG 8", "title": "Ba nhóm bí kíp",
            "right": "TỔNG KẾT",
            "items": [
                {"no": "01", "title": "Thời gian", "detail": "Sáu mốc: 8 – 24 – 16 – 7 – 30 – 5 phút."},
                {"no": "02", "title": "Hình khối", "detail": "Câu chủ đề đầu đoạn; dẫn chứng sau ý; chốt kết đoạn."},
                {"no": "03", "title": "Bẫy đề", "detail": "Đọc đề hai lần, gạch chân động từ, đếm số ý."},
            ],
        },
        narration=(
            "Tổng kết chặng tám, ba nhóm bí kíp. Nhóm thời gian: sáu mốc, tám, hai mươi tư, mười sáu, bảy, "
            "ba mươi và năm phút. Nhóm hình khối: câu chủ đề ở đầu đoạn, dẫn chứng ngay sau ý, câu chốt kết "
            "đoạn. Nhóm bẫy đề: đọc đề hai lần, gạch chân động từ, đếm số ý. Đây là tất cả những gì cô có thể "
            "truyền cho các em trước khi vào phòng thi. Còn lại là của các em. Và chặng tiếp theo chính là "
            "lúc các em dùng nó: chín mươi phút thật, trước một tờ đề thật, không có lời giải bên cạnh."
        ),
    ))
    return S

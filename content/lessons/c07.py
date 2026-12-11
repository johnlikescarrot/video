"""Chapter 07 — Bài mẫu: đọc trọn một bài viết và tự chấm.

A complete 600-word model essay is read aloud in full, then taken apart
sentence by sentence: what each move does, why it earns the mark, and where a
weaker essay would have failed.
"""
from video_engine.core import Scene

CHAPTER = "07"
TITLE = "Bài mẫu"

ESSAY = [
    ("Mở bài",
     "Tối thứ năm tuần trước, mình ngồi cùng bạn ở bàn học cuối lớp. Bạn mở sách, xếp bút ngay ngắn, "
     "rồi cầm điện thoại lên — mười phút. Rồi hai mươi phút. Đến khi mẹ gọi về, trang giấy vẫn trắng. "
     "Bạn cười: “Mai làm cũng được.” Mình viết bài này không phải để trách bạn, mà vì mình tin bạn xứng "
     "đáng với một cách học nhẹ nhàng hơn thói quen trì hoãn ấy."),
    ("Thân bài 1 — biểu hiện",
     "Thói quen ấy có nhiều biểu hiện rất quen. Đó là việc để bài tập đến sát hạn mới bắt đầu; là học bài "
     "trước giờ kiểm tra vài tiếng, mắt dán vào trang giấy mà đầu không nhớ gì; là mở sách ra, rồi lại "
     "mở điện thoại, tự nhủ “chỉ năm phút thôi”; là cảm giác tội lỗi xuất hiện vào mười một giờ đêm. "
     "Không ai trong chúng ta xa lạ với những buổi tối như thế."),
    ("Thân bài 2 — nguyên nhân",
     "Nhưng trì hoãn không phải là lười. Mình tin nó bắt đầu từ ba lí do rất người. Thứ nhất, nỗi sợ thất "
     "bại: ta sợ mở sách ra mà không hiểu, nên ta không mở. Thứ hai, sự quá tải: bài nhiều quá, ta không "
     "biết bắt đầu từ đâu, nên ta bắt đầu từ việc dễ nhất — lướt điện thoại. Thứ ba, niềm tin rằng mình "
     "còn nhiều thời gian: tuổi mười sáu làm ta tưởng ngày mai là vô hạn. Hiểu được ba lí do này, ta thôi "
     "tự trách mình là kẻ lười biếng."),
    ("Thân bài 3 — hệ quả",
     "Cái giá của thói quen này không đến ngay, nhưng nó đến. Kiến thức hổng dần: hôm nay không hiểu một "
     "bài, tuần sau không hiểu ba bài, đến cuối kì cả chương trở thành khoảng trống. Căng thẳng tăng lên: "
     "học sát giờ khiến tim đập nhanh hơn, trí nhớ kém đi, và bài kiểm tra không còn phản ánh điều ta "
     "biết. Điều đáng nói nhất là lòng tự trọng. Mỗi lần tự hứa “mai mình sẽ làm” rồi lại không làm, ta "
     "mất một chút niềm tin vào chính mình. Nhiều bạn không nhận ra mình đang tự nói với mình bằng một "
     "giọng nghiêm khắc hơn cả thầy cô."),
    ("Thân bài 4 — giải pháp",
     "Thay đổi không cần bắt đầu bằng một cuộc cách mạng. Nó có thể bắt đầu bằng một tờ giấy nhỏ: liệt kê "
     "ba việc, chia mỗi việc thành hai mươi lăm phút, và chỉ làm một phiên. Bạn không cần kỉ luật sắt; "
     "bạn cần một khởi đầu đủ nhỏ để không sợ. Nếu cần, hãy nhờ mẹ hoặc một người bạn nhắc; cho phép mình "
     "được nghỉ khi mệt; và tự thưởng một điều nhỏ mỗi khi hoàn thành. Những cách này không làm ta mạnh "
     "hơn ngay lập tức, nhưng chúng làm ta bắt đầu."),
    ("Kết bài",
     "Mình biết bạn có thể sợ rằng mình đang khuyên những điều sáo rỗng. Nhưng mình chỉ muốn nói một điều: "
     "mỗi lần bạn bắt đầu, bạn đang chứng minh với chính mình rằng mình không phải người mà mình sợ. "
     "Tối nay, mình học hai mươi lăm phút. Bạn cùng học với mình nhé?"),
]


def scenes(exam, wpm):
    S = []

    S.append(Scene(
        id="07-chapter", kind="chapter", chapter=CHAPTER, section="VIẾT",
        params={
            "no": "07", "kicker": "CHƯƠNG BẢY", "chapter_title": TITLE,
            "title": "Bài mẫu: đọc và tự chấm",
            "subtitle": "Sáu trăm chữ, đọc trọn từ đầu đến cuối, rồi bóc từng đoạn để xem "
                        "mỗi câu đang làm nhiệm vụ gì.",
            "items": ["Đọc trọn bài viết mẫu", "Bóc từng đoạn: nhiệm vụ và hiệu quả",
                      "Tự chấm bằng bảng tiêu chí 4 điểm"],
        },
        narration=(
            "Chặng bảy: bài mẫu. Cô sẽ đọc cho các em nghe trọn một bài viết khoảng sáu trăm chữ, đúng đề "
            "bài, đúng độ dài. Các em có thể vừa nghe vừa đọc trên màn hình. Sau khi đọc xong, chúng ta sẽ "
            "quay lại bóc từng đoạn: đoạn này làm nhiệm vụ gì, câu này kiếm điểm ở đâu, và nếu thay bằng một "
            "cách viết kém hơn thì bài sẽ mất gì. Cuối cùng, chúng ta tự chấm bài mẫu bằng chính bảng tiêu "
            "chí bốn điểm. Đây là cách học hiệu quả nhất: đọc một bài tốt, rồi hiểu vì sao nó tốt."
        ),
    ))

    S.append(Scene(
        id="07-essay1", kind="model", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "BÀI MẪU · ĐOẠN 1–2", "right": "MỞ BÀI & BIỂU HIỆN",
            "title": "Đề: thuyết phục bạn từ bỏ thói quen trì hoãn việc học",
            "size": 27,
            "paragraphs": [
                "**Mở bài.** " + ESSAY[0][1],
                "**Thân bài 1 — biểu hiện.** " + ESSAY[1][1],
            ],
        },
        narration=(
            "Bài mẫu. Mở bài. Tối thứ năm tuần trước, mình ngồi cùng bạn ở bàn học cuối lớp. Bạn mở sách, xếp "
            "bút ngay ngắn, rồi cầm điện thoại lên, mười phút. Rồi hai mươi phút. Đến khi mẹ gọi về, trang "
            "giấy vẫn trắng. Bạn cười: mai làm cũng được. Mình viết bài này không phải để trách bạn, mà vì "
            "mình tin bạn xứng đáng với một cách học nhẹ nhàng hơn thói quen trì hoãn ấy. "
            "Thân bài, đoạn một, biểu hiện. Thói quen ấy có nhiều biểu hiện rất quen. Đó là việc để bài tập "
            "đến sát hạn mới bắt đầu; là học bài trước giờ kiểm tra vài tiếng, mắt dán vào trang giấy mà đầu "
            "không nhớ gì; là mở sách ra, rồi lại mở điện thoại, tự nhủ chỉ năm phút thôi; là cảm giác tội "
            "lỗi xuất hiện vào mười một giờ đêm. Không ai trong chúng ta xa lạ với những buổi tối như thế."
        ),
        hold=3,
    ))

    S.append(Scene(
        id="07-essay2", kind="model", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "BÀI MẪU · ĐOẠN 3–4", "right": "NGUYÊN NHÂN & HỆ QUẢ",
            "title": "Hai đoạn làm nên chiều sâu của bài",
            "size": 26,
            "paragraphs": [
                "**Thân bài 2 — nguyên nhân.** " + ESSAY[2][1],
                "**Thân bài 3 — hệ quả.** " + ESSAY[3][1],
            ],
        },
        narration=(
            "Thân bài, đoạn hai, nguyên nhân. Nhưng trì hoãn không phải là lười. Mình tin nó bắt đầu từ ba lí "
            "do rất người. Thứ nhất, nỗi sợ thất bại: ta sợ mở sách ra mà không hiểu, nên ta không mở. Thứ "
            "hai, sự quá tải: bài nhiều quá, ta không biết bắt đầu từ đâu, nên ta bắt đầu từ việc dễ nhất, "
            "lướt điện thoại. Thứ ba, niềm tin rằng mình còn nhiều thời gian: tuổi mười sáu làm ta tưởng "
            "ngày mai là vô hạn. Hiểu được ba lí do này, ta thôi tự trách mình là kẻ lười biếng. "
            "Thân bài, đoạn ba, hệ quả. Cái giá của thói quen này không đến ngay, nhưng nó đến. Kiến thức "
            "hổng dần: hôm nay không hiểu một bài, tuần sau không hiểu ba bài, đến cuối kì cả chương trở "
            "thành khoảng trống. Căng thẳng tăng lên: học sát giờ khiến tim đập nhanh hơn, trí nhớ kém đi, "
            "và bài kiểm tra không còn phản ánh điều ta biết. Điều đáng nói nhất là lòng tự trọng. Mỗi lần "
            "tự hứa mai mình sẽ làm rồi lại không làm, ta mất một chút niềm tin vào chính mình. Nhiều bạn "
            "không nhận ra mình đang tự nói với mình bằng một giọng nghiêm khắc hơn cả thầy cô."
        ),
        hold=3,
    ))

    S.append(Scene(
        id="07-essay3", kind="model", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "BÀI MẪU · ĐOẠN 5–6", "right": "GIẢI PHÁP & KẾT",
            "title": "Kết thúc bằng một lời hẹn",
            "size": 27,
            "paragraphs": [
                "**Thân bài 4 — giải pháp.** " + ESSAY[4][1],
                "**Kết bài.** " + ESSAY[5][1],
            ],
        },
        narration=(
            "Thân bài, đoạn bốn, giải pháp. Thay đổi không cần bắt đầu bằng một cuộc cách mạng. Nó có thể bắt "
            "đầu bằng một tờ giấy nhỏ: liệt kê ba việc, chia mỗi việc thành hai mươi lăm phút, và chỉ làm một "
            "phiên. Bạn không cần kỉ luật sắt; bạn cần một khởi đầu đủ nhỏ để không sợ. Nếu cần, hãy nhờ mẹ "
            "hoặc một người bạn nhắc; cho phép mình được nghỉ khi mệt; và tự thưởng một điều nhỏ mỗi khi "
            "hoàn thành. Những cách này không làm ta mạnh hơn ngay lập tức, nhưng chúng làm ta bắt đầu. "
            "Kết bài. Mình biết bạn có thể sợ rằng mình đang khuyên những điều sáo rỗng. Nhưng mình chỉ muốn "
            "nói một điều: mỗi lần bạn bắt đầu, bạn đang chứng minh với chính mình rằng mình không phải "
            "người mà mình sợ. Tối nay, mình học hai mươi lăm phút. Bạn cùng học với mình nhé?"
        ),
        hold=5,
    ))

    S.append(Scene(
        id="07-anatomy", kind="points", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "BÓC BÀI MẪU", "title": "Mỗi đoạn đang làm nhiệm vụ gì",
            "right": "PHÂN TÍCH",
            "items": [
                {"head": "Mở bài · 78 chữ",
                 "body": "Một cảnh thật, một câu nêu vấn đề, một câu mở cửa đồng cảm. Không định nghĩa, "
                         "không danh ngôn. Nhiệm vụ: làm người đọc dừng lại."},
                {"head": "Biểu hiện · 90 chữ",
                 "body": "Bốn biểu hiện cụ thể, tăng dần về cảm xúc, kết bằng một câu khái quát. "
                         "Nhiệm vụ: làm người đọc thấy mình trong bài."},
                {"head": "Nguyên nhân · 110 chữ",
                 "body": "Ba lí do rất người, mỗi lí do một câu, rồi một câu đổi góc nhìn. "
                         "Nhiệm vụ: chuyển từ phán xét sang thấu hiểu."},
                {"head": "Hệ quả · 130 chữ",
                 "body": "Ba tầng: kiến thức, cảm xúc, lòng tự trọng. Tầng ba được nhấn mạnh bằng một câu "
                         "rất riêng. Nhiệm vụ: tạo rung động."},
                {"head": "Giải pháp · 105 chữ",
                 "body": "Một cách làm cụ thể, một câu giải tỏa nỗi sợ, vài gợi ý đời thường. "
                         "Nhiệm vụ: làm người đọc thấy khả thi."},
                {"head": "Kết bài · 62 chữ",
                 "body": "Một câu thấu hiểu, một câu khẳng định, một lời hẹn. Nhiệm vụ: mời người đọc hành động."},
            ],
        },
        narration=(
            "Bây giờ bóc bài mẫu. Mở bài bảy mươi tám chữ, làm một nhiệm vụ: làm người đọc dừng lại. Đoạn "
            "biểu hiện chín mươi chữ, bốn biểu hiện cụ thể, nhiệm vụ: làm người đọc thấy mình trong bài. Đoạn "
            "nguyên nhân một trăm mười chữ, ba lí do rất người, nhiệm vụ: chuyển từ phán xét sang thấu hiểu. "
            "Đoạn hệ quả một trăm ba mươi chữ, ba tầng, nhiệm vụ: tạo rung động. Đoạn giải pháp một trăm lẻ "
            "năm chữ, một cách làm cụ thể, nhiệm vụ: làm người đọc thấy khả thi. Kết bài sáu mươi hai chữ, "
            "một lời hẹn, nhiệm vụ: mời người đọc hành động. Chú ý tỉ lệ: mỗi đoạn đều có một nhiệm vụ riêng, "
            "không đoạn nào lặp đoạn nào. Đó là điều làm nên một bài viết mạch lạc — không phải câu chữ hoa "
            "mĩ, mà là sự phân công rõ ràng."
        ),
    ))

    S.append(Scene(
        id="07-score", kind="rubric", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "TỰ CHẤM", "right": "4,0 ĐIỂM",
            "title": "Chấm bài mẫu bằng bảng tiêu chí của bản đặc tả",
            "heads": ["Tiêu chí", "Mức đạt được", "Điểm"],
            "rows": [
                {"band": "Xác định vấn đề", "desc": "Đúng thói quen cần từ bỏ, đúng đối tượng là một người bạn, đúng mục đích thuyết phục.", "points": "1,0"},
                {"band": "Hệ thống luận điểm", "desc": "Bốn luận điểm rõ: biểu hiện, nguyên nhân, hệ quả, giải pháp; mạch lạc, không trùng lặp.", "points": "1,0"},
                {"band": "Lí lẽ và bằng chứng", "desc": "Lí lẽ sắc bén, bằng chứng gần gũi, tiêu biểu; mỗi luận điểm đều được chứng minh.", "points": "1,0"},
                {"band": "Giọng điệu và sáng tạo", "desc": "Cảm thông, tôn trọng, không áp đặt; có yếu tố biểu cảm và lời hẹn cụ thể; giọng riêng.", "points": "1,0"},
            ],
            "note": "Bài mẫu đạt 4,0. Chú ý: điểm thứ tư không phải phần thưởng cho sự hoa mĩ, mà cho sự "
                    "thấu hiểu và tính khả thi — đúng như mục Vận dụng của bản đặc tả.",
        },
        narration=(
            "Chấm bài mẫu bằng bốn tiêu chí, mỗi tiêu chí một điểm. Tiêu chí một, xác định vấn đề: đúng thói "
            "quen, đúng đối tượng là một người bạn, đúng mục đích thuyết phục. Tiêu chí hai, hệ thống luận "
            "điểm: bốn luận điểm rõ ràng, mạch lạc, không trùng lặp. Tiêu chí ba, lí lẽ và bằng chứng: mỗi "
            "luận điểm đều được chứng minh bằng cái gì đó cụ thể. Tiêu chí bốn, giọng điệu và sáng tạo: cảm "
            "thông, tôn trọng, không áp đặt, có lời hẹn cụ thể. Bài mẫu đạt bốn điểm. Nhưng cô muốn nhấn "
            "mạnh: điểm thứ tư không phải phần thưởng cho sự hoa mĩ. Nó dành cho sự thấu hiểu và tính khả "
            "thi. Một bài viết giản dị mà người đọc tin và làm theo, sẽ được điểm cao hơn một bài viết cầu "
            "kì mà người đọc chỉ gật đầu rồi gấp lại."
        ),
    ))

    S.append(Scene(
        id="07-rewrite", kind="compare", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "VIẾT LẠI", "title": "Cùng một ý, hai cách viết",
            "right": "ĐỐI CHIẾU CÂU",
            "col_left": {"title": "Cách viết nhạt", "items": [
                "“Trì hoãn là một thói quen xấu cần loại bỏ.”",
                "“Mỗi người cần có kỉ luật để thành công.”",
                "“Chúng ta phải thay đổi ngay hôm nay.”",
                "“Trì hoãn gây ra nhiều hậu quả nghiêm trọng.”",
            ]},
            "col_right": {"title": "Cách viết có sức nặng", "items": [
                "“Mình tin trì hoãn không phải là lười; nó là nỗi sợ được giấu dưới một nụ cười.”",
                "“Bạn không cần kỉ luật sắt; bạn cần một khởi đầu đủ nhỏ để không sợ.”",
                "“Tối nay, mình học hai mươi lăm phút. Bạn cùng học với mình nhé?”",
                "“Mỗi lần tự hứa mai mình sẽ làm rồi lại không làm, ta mất một chút niềm tin vào chính mình.”",
            ]},
            "verdict": "Khác biệt không nằm ở từ ngữ đẹp, mà ở chỗ câu văn có một người đang nói và một người "
                       "đang nghe hay không. Hãy đọc to câu mình vừa viết: nếu nó nghe như một khẩu hiệu, viết lại.",
        },
        narration=(
            "Đây là phần cô thích nhất của chương này: cùng một ý, hai cách viết. Bên trái là bốn câu nhạt: trì "
            "hoãn là một thói quen xấu cần loại bỏ; mỗi người cần có kỉ luật để thành công; chúng ta phải thay "
            "đổi ngay hôm nay; trì hoãn gây ra nhiều hậu quả nghiêm trọng. Không câu nào sai. Nhưng cũng không "
            "câu nào khiến người đọc muốn làm gì. Bên phải là bốn câu có sức nặng: trì hoãn là nỗi sợ được "
            "giấu dưới một nụ cười; bạn không cần kỉ luật sắt, chỉ cần một khởi đầu đủ nhỏ; tối nay mình học "
            "hai mươi lăm phút, bạn cùng học nhé; mỗi lần thất hứa với chính mình, ta mất một chút niềm tin. "
            "Khác biệt không nằm ở từ ngữ đẹp, mà ở chỗ câu văn có một người đang nói và một người đang nghe "
            "hay không. Mẹo thực hành: đọc to câu mình vừa viết. Nếu nó nghe như một khẩu hiệu, hãy viết lại."
        ),
    ))

    S.append(Scene(
        id="07-recap", kind="recap", chapter=CHAPTER, section="VIẾT · BÀI MẪU",
        params={
            "kicker": "TÓM TẮT CHẶNG 7", "title": "Điều đáng nhớ nhất của bài mẫu",
            "right": "TỔNG KẾT",
            "items": [
                {"no": "01", "title": "Mở bằng cảnh", "detail": "Một buổi tối cụ thể, không định nghĩa."},
                {"no": "02", "title": "Nói nguyên nhân trước khi nói giải pháp", "detail": "Thấu hiểu là điều kiện để được nghe."},
                {"no": "03", "title": "Ba tầng hệ quả", "detail": "Kiến thức – cảm xúc – lòng tự trọng."},
                {"no": "04", "title": "Kết bằng lời hẹn", "detail": "“Tối nay, mình học hai mươi lăm phút.”"},
            ],
        },
        narration=(
            "Tóm tắt chặng bảy bằng bốn điều. Một: mở bằng một cảnh, không bằng định nghĩa. Hai: nói nguyên "
            "nhân trước khi nói giải pháp, vì thấu hiểu là điều kiện để được nghe. Ba: hệ quả nên có ba tầng, "
            "và tầng lòng tự trọng là tầng tạo được rung động. Bốn: kết bằng một lời hẹn cụ thể. Bốn điều "
            "này, các em có thể áp dụng ngay cho bài viết của mình trong phòng thi. Ở chặng tiếp theo, chúng "
            "ta sẽ rời khỏi bài mẫu để đến với những kĩ thuật thực chiến: mẹo làm bài, quản lí thời gian, và "
            "những bẫy mà đề thi đã giăng sẵn."
        ),
    ))
    return S

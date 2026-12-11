"""Chapter 02 — Trang thơ: đọc trọn Mùa xuân nho nhỏ.

The chapter reads the poem as an experience before it is examined: the author
and the moment, the text poem by poem, the movement from spring outside to
spring inside a life, and finally the gestures that hold the whole poem
together.
"""
from video_engine.core import Scene

CHAPTER = "02"
TITLE = "Trang thơ"


def scenes(exam, wpm):
    S = []
    poem = exam.POEM

    S.append(Scene(
        id="02-chapter", kind="chapter", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "no": "02", "kicker": "CHƯƠNG HAI",
            "chapter_title": TITLE,
            "title": "Trang thơ: Mùa xuân nho nhỏ",
            "subtitle": "Một bài thơ tám khổ, viết năm 1980, và một câu hỏi giản dị: "
                        "một đời người có thể dâng cho đời điều gì?",
            "items": ["Tác giả và hoàn cảnh ra đời", "Đọc trọn văn bản theo từng khổ",
                      "Sơ đồ mạch cảm xúc và tín hiệu nghệ thuật"],
        },
        narration=(
            "Chúng ta sang chặng thứ hai: trang thơ. Trước khi mổ xẻ bài thơ bằng câu hỏi, "
            "em cần đọc nó như một người đọc. Mùa xuân nho nhỏ của Thanh Hải dài tám khổ, "
            "ra đời năm một chín tám mươi, khi tác giả đang nằm trên giường bệnh. Bài thơ không "
            "kể một câu chuyện, nó gửi một lời nhắn: một đời người có thể dâng cho đời điều gì? "
            "Trong chương này, chúng ta đi qua ba bước: thứ nhất, biết ai viết và viết trong hoàn cảnh "
            "nào; thứ hai, đọc trọn bài thơ theo từng khổ, để cảm xúc được đi liền mạch; thứ ba, "
            "vẽ lại mạch vận động của bài thơ và những tín hiệu nghệ thuật mà đề thi sẽ hỏi."
        ),
    ))

    S.append(Scene(
        id="02-author", kind="points", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "TÁC GIẢ",
            "title": "Thanh Hải: giọng thơ của dải đất miền Trung",
            "right": "TIỂU SỬ NGẮN",
            "items": [
                {"head": "Đôi dòng",
                 "body": "Thanh Hải (1930–1980), tên khai sinh Phạm Bá Ngoãn, sinh tại Phong Điền, "
                         "Thừa Thiên Huế. Thơ ông trong sáng, đằm thắm, đậm chất Huế."},
                {"head": "Hay viết về",
                 "body": "Dải đất miền Trung đầy nắng gió, con người lao động, và khát vọng sống đẹp, "
                         "sống có ích. Ông là người có mặt trong cuộc kháng chiến trường kì."},
                {"head": "Hoàn cảnh ra đời",
                 "body": "Mùa xuân nho nhỏ viết tháng 11 năm 1980, đúng mùa đông cuối cùng của đời ông. "
                         "Ông mất một tháng sau đó. Bài thơ vì thế là lời dặn lại."},
                {"head": "Vì sao điều này quan trọng",
                 "body": "Biết hoàn cảnh, ta hiểu vì sao giọng thơ trầm, dịu, như nâng niu từng giây sống."},
            ],
        },
        narration=(
            "Thanh Hải là nhà thơ của dải đất miền Trung. Ông sinh năm một chín ba mươi ở Phong Điền, "
            "Thừa Thiên Huế, và mất năm một chín tám mươi. Thơ ông trong sáng, đằm thắm, đậm chất Huế, "
            "hay viết về nắng gió quê hương và khát vọng sống đẹp. Chi tiết cần nhớ nhất là hoàn cảnh "
            "ra đời của bài thơ: tháng mười một năm một chín tám mươi, khi tác giả đang nằm trên giường "
            "bệnh, chỉ một tháng trước khi ông qua đời. Một người biết mình sắp phải rời khỏi cuộc sống "
            "mà vẫn viết về mùa xuân. Chính sự nghịch lí đẹp ấy làm nên giọng thơ: không bi lụy, chỉ "
            "dịu dàng và khẩn thiết. Khi trả lời các câu hỏi về giọng điệu, em có thể dùng chi tiết này "
            "như một điểm tựa để lí giải."
        ),
    ))

    S.append(Scene(
        id="02-poem1", kind="passage", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "VĂN BẢN · KHỔ 1–2",
            "title": poem["title"], "author": poem["author"], "right": "MÙA XUÂN NGOÀI KIA",
            "stanzas": poem["stanzas"][0:2], "start_num": 1,
            "side_title": "ĐÁNH DẤU KHI ĐỌC",
            "side_items": [
                "Dòng sông xanh, bông hoa tím biếc, tiếng chim chiền chiện: ba nét chấm phá của mùa xuân.",
                "“Tôi đưa tay tôi hứng” — chuyển đổi cảm giác: giọt sương thành giọt âm thanh.",
                "“Lộc” — ẩn dụ cho sức sống mùa xuân đang tuôn chảy vào cuộc đời.",
            ],
        },
        narration=(
            "Khổ thơ đầu tiên mở ra một bức tranh thật nhỏ. Mọc giữa dòng sông xanh, một bông hoa tím "
            "biếc. Ơi con chim chiền chiện, hót chi mà vang trời. Chỉ ba nét chấm phá: một dòng sông, "
            "một bông hoa, một tiếng chim. Nhưng chú ý tới màu sắc: xanh của nước, tím của hoa — hai "
            "màu lạnh, dịu, tạo nên vẻ bình yên rất riêng. Rồi tác giả không tả tiếng chim, mà gọi nó: "
            "Ơi con chim chiền chiện, hót chi mà vang trời. Câu thơ như một lời trách yêu. Đến hai câu "
            "cuối khổ: Từng giọt long lanh rơi, tôi đưa tay tôi hứng. Từng giọt ấy có thể là giọt sương, "
            "cũng có thể là giọt âm thanh. Nhưng hành động hứng biến người đọc thành người muốn giữ lại "
            "vẻ đẹp đang rơi. Đây là chỗ đề thi sẽ hỏi về biện pháp chuyển đổi cảm giác — hãy nhớ hình "
            "ảnh này. Sang khổ hai, mùa xuân mở rộng ra đất nước: mùa xuân người cầm súng, mùa xuân "
            "người ra đồng. Lộc giắt đầy trên lưng, lộc trải dài nương mạ. Lộc ở đây không còn là lá non "
            "của cây, mà là sự sống, là may mắn, là thành quả. Nó giắt trên lưng người lính và trải dài "
            "trên nương của người nông dân. Hai câu thơ đặt hai kiểu người cạnh nhau: người bảo vệ "
            "và người xây dựng. Cả hai đều mang trong mình một mùa xuân."
        ),
    ))

    S.append(Scene(
        id="02-poem2", kind="passage", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "VĂN BẢN · KHỔ 3–5",
            "title": poem["title"], "author": poem["author"], "right": "MÙA XUÂN TRONG LÒNG NGƯỜI",
            "stanzas": poem["stanzas"][2:4], "start_num": 3,
            "side_title": "ĐÁNH DẤU KHI ĐỌC",
            "side_items": [
                "“Đất nước bốn ngàn năm / Vất vả và gian lao” — nhìn lịch sử bằng con mắt lắng lại.",
                "“Đất nước như vì sao / Cứ đi lên phía trước” — so sánh khẳng định niềm tin.",
                "“Ta làm…” lặp lại — lời nguyện tự biến mình thành những gì nhỏ bé, hữu ích.",
                "“Mùa xuân nho nhỏ” — hình ảnh trung tâm, kết tinh của cả bài thơ.",
            ],
        },
        narration=(
            "Khổ ba là một khổ thơ hiếm hoi nhìn lịch sử. Đất nước bốn ngàn năm, vất vả và gian lao. "
            "Hai câu thơ như một cái thở dài, nhưng không phải thở dài chán nản, mà là sự lắng lại trước "
            "những gì dân tộc đã đi qua. Rồi cái thở dài ấy được tiếp bằng một câu ngẩng mặt: Đất nước "
            "như vì sao, cứ đi lên phía trước. So sánh đất nước với vì sao, và động từ cứ đi lên, tạo nên "
            "một niềm tin không lí lẽ nào bẻ gãy được. Khổ bốn trở về với ngôi thứ nhất, nhưng lần này "
            "là Ta — không phải tôi nữa. Ta làm con chim hót, ta làm một cành hoa, ta nhập vào hoà ca, "
            "một nốt trầm xao xuyến. Hãy để ý sự khiêm nhường: con chim, cành hoa, một nốt trầm. Không ai "
            "trong số đó là to lớn. Nhưng cả ba đều cần thiết cho bản hoà ca. Và rồi hình ảnh trung tâm "
            "xuất hiện: Một mùa xuân nho nhỏ, lặng lẽ dâng cho đời, dù là tuổi hai mươi, dù là khi tóc bạc. "
            "Mùa xuân vốn là cái vô cùng lớn, ở đây được thu nhỏ lại bằng hai chữ nho nhỏ. Chính cái thu "
            "nhỏ ấy làm cho ước nguyện trở nên khả thi với mọi người, ở mọi lứa tuổi. Đây là hình ảnh "
            "đẹp nhất, và cũng là nơi đề thi đặt trọng tâm."
        ),
    ))

    S.append(Scene(
        id="02-poem3", kind="verse", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "KHỔ CUỐI", "right": "LỜI DẶN",
            "size": 58,
            "lines": ["Mùa xuân ta xin hát", "Câu Nam ai, Nam bình",
                      "Nước non ngàn dặm mình", "Nước non ngàn dặm tình",
                      "Nhịp phách tiền đất Huế"],
            "source": "Mùa xuân nho nhỏ — Thanh Hải, 1980",
            "note": "Khổ thơ cuối trở về làn điệu dân ca Huế: câu Nam ai, Nam bình, nhịp phách tiền. "
                    "Bài thơ khép lại bằng âm nhạc của quê hương, như một lời tạm biệt nhẹ nhàng.",
        },
        narration=(
            "Khổ thơ cuối rất đặc biệt, nhiều bạn khi làm bài thường bỏ qua. Bài thơ không kết thúc "
            "bằng một lời khẳng định to tát, mà bằng một câu hát: Mùa xuân ta xin hát, câu Nam ai, "
            "Nam bình. Đó là hai làn điệu dân ca của xứ Huế. Rồi hai câu: Nước non ngàn dặm mình, "
            "nước non ngàn dặm tình. Từ mình được lặp lại, nhưng đổi nghĩa: mình là thân mình, và "
            "mình cũng là tình nghĩa. Câu thơ như vòng tay ôm trọn đất nước. Kết lại bằng nhịp phách "
            "tiền đất Huế — ba tiếng cuối làm bài thơ rung lên như một phách nhạc. Các em có thể dùng "
            "chi tiết này khi cần chứng minh rằng tình yêu quê hương trong bài thơ không chung chung, "
            "mà rất cụ thể, có địa chỉ, có âm sắc."
        ),
        hold=6,
    ))

    S.append(Scene(
        id="02-movement", kind="timeline", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "MẠCH CẢM XÚC",
            "title": "Bốn bước vận động của bài thơ",
            "right": "SƠ ĐỒ MẠCH THƠ",
            "rows": [
                {"time": "KHỔ 1", "label": "Mùa xuân của thiên nhiên",
                 "detail": "Dòng sông, bông hoa, tiếng chim; con người đưa tay hứng vẻ đẹp.",
                 "tone": (127, 200, 176)},
                {"time": "KHỔ 2–3", "label": "Mùa xuân của đất nước",
                 "detail": "Người cầm súng, người ra đồng; lịch sử bốn ngàn năm và niềm tin đi lên.",
                 "tone": (227, 168, 87)},
                {"time": "KHỔ 4–5", "label": "Mùa xuân của mỗi người",
                 "detail": "Ta làm con chim, cành hoa, nốt trầm; mùa xuân nho nhỏ dâng cho đời.",
                 "tone": (217, 140, 122)},
                {"time": "KHỔ 6", "label": "Mùa xuân của quê hương",
                 "detail": "Câu Nam ai, Nam bình; nhịp phách tiền đất Huế — khép lại bằng âm nhạc.",
                 "tone": (168, 140, 190)},
            ],
            "note": "Mạch thơ đi từ cái nhìn ra ngoài, tới cái nhìn vào lịch sử, rồi vào chính mình, "
                    "và cuối cùng trở về quê hương. Càng về sau, cái tôi càng nhỏ lại, còn tình yêu càng lớn ra.",
        },
        narration=(
            "Nếu phải vẽ bài thơ thành một đường, cô sẽ vẽ bốn bước như thế này. Bước một, mùa xuân của "
            "thiên nhiên: tác giả nhìn ra ngoài, thấy sông, thấy hoa, thấy chim, và đưa tay hứng vẻ đẹp. "
            "Bước hai, mùa xuân của đất nước: cái nhìn mở rộng ra chiến sĩ, nông dân, và cả bốn ngàn năm "
            "lịch sử. Bước ba, mùa xuân của mỗi người: cái nhìn quay vào trong, tác giả tự nguyện làm con "
            "chim, cành hoa, nốt trầm. Bước bốn, mùa xuân của quê hương: bài thơ khép lại bằng câu hát "
            "dân ca xứ Huế. Các em thấy quy luật chưa? Càng về sau, cái tôi càng nhỏ lại — từ tôi đưa tay "
            "hứng, đến ta làm con chim, đến một nốt trầm — trong khi tình yêu càng lớn ra, từ một bông hoa "
            "đến bốn ngàn năm đất nước. Đây là mạch cảm xúc mà câu chín sẽ hỏi em về cảm hứng chủ đạo."
        ),
    ))

    S.append(Scene(
        id="02-signals", kind="compare", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "TÍN HIỆU NGHỆ THUẬT",
            "title": "Hai nhóm tín hiệu đề thi sẽ hỏi",
            "right": "SO SÁNH",
            "col_left": {"title": "Ở cấp độ hình ảnh", "items": [
                "Dòng sông xanh, bông hoa tím biếc — màu sắc chấm phá.",
                "Từng giọt long lanh rơi — chuyển đổi cảm giác.",
                "Lộc giắt đầy trên lưng — ẩn dụ sự sống.",
                "Mùa xuân nho nhỏ — ẩn dụ, biểu tượng.",
            ]},
            "col_right": {"title": "Ở cấp độ giọng điệu", "items": [
                "Ơi, hót chi mà — từ cảm thán, giọng trách yêu.",
                "Ta làm… lặp cấu trúc — lời nguyện.",
                "Dù là… dù là — điệp cấu trúc, khẳng định.",
                "Lặng lẽ dâng — giọng trầm, khiêm nhường.",
            ]},
            "verdict": "Khi phân tích, luôn nối tín hiệu với hiệu quả: hình ảnh làm ta thấy, giọng điệu làm ta nghe. "
                       "Một câu trả lời tốt cần cả hai.",
        },
        narration=(
            "Đề thi sẽ không hỏi em những điều quá xa lạ. Nó hỏi về hai nhóm tín hiệu. Nhóm thứ nhất nằm "
            "ở hình ảnh: dòng sông xanh, bông hoa tím biếc, từng giọt long lanh, lộc, và mùa xuân nho nhỏ. "
            "Nhóm thứ hai nằm ở giọng điệu: từ Ơi, từ hót chi mà, cấu trúc ta làm được lặp lại, cấu trúc "
            "dù là… dù là, và hai chữ lặng lẽ. Khi làm bài, điều quan trọng không phải là kể tên được "
            "những tín hiệu này, mà là nối chúng với hiệu quả: hình ảnh giúp người đọc thấy, giọng điệu "
            "giúp người đọc nghe. Một câu trả lời đủ ý luôn có cả hai vế. Ví dụ, đừng chỉ viết bài thơ "
            "dùng ẩn dụ lộc, mà hãy viết ẩn dụ lộc khiến người đọc hình dung sức sống mùa xuân như một "
            "vật hữu hình có thể mang theo, có thể gieo xuống."
        ),
    ))

    S.append(Scene(
        id="02-firstread", kind="steps", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "kicker": "CÁCH ĐỌC LẦN ĐẦU",
            "title": "Ba việc làm trong 8 phút đọc ngữ liệu",
            "right": "TRONG PHÒNG THI",
            "items": [
                {"title": "Đọc trọn một lượt, không dừng lại",
                 "body": "Đọc to bằng mắt, từ đầu đến cuối, để câu thơ đi liền mạch. "
                         "Chưa cần hiểu hết, chỉ cần cảm được giọng."},
                {"title": "Đánh dấu bằng bút chì",
                 "body": "Gạch chân hình ảnh lạ, khoanh tròn từ ngữ chỉ cảm xúc, đánh dấu chỗ lặp cấu trúc. "
                         "Đây sẽ là dẫn chứng của em."},
                {"title": "Trả lời câu hỏi nhanh: bài thơ nói về cái gì?",
                 "body": "Một câu duy nhất, viết vào lề: “Mùa xuân và ước nguyện dâng hiến”. "
                         "Câu đó sẽ là la bàn cho cả bài làm."},
            ],
        },
        narration=(
            "Vậy trong tám phút đọc ngữ liệu, em nên làm gì? Ba việc, đúng ba việc. Việc thứ nhất: đọc "
            "trọn một lượt, không dừng lại để phân tích. Đọc bằng mắt, nhưng hãy đọc thành tiếng trong "
            "đầu, để nhịp thơ đi vào mình trước đã. Việc thứ hai: cầm bút chì, gạch chân những hình ảnh "
            "lạ, khoanh tròn những từ chỉ cảm xúc, đánh dấu những chỗ cấu trúc được lặp lại. Những vết "
            "bút chì đó chính là kho dẫn chứng của em cho cả mười câu hỏi. Việc thứ ba: tự trả lời bằng "
            "một câu duy nhất — bài thơ này nói về cái gì? Với Mùa xuân nho nhỏ, câu trả lời có thể là: "
            "mùa xuân và ước nguyện dâng hiến. Viết câu đó ra lề giấy. Nó sẽ là la bàn cho mọi câu trả "
            "lời phía sau, giúp em không bị lạc khi phân tích một chi tiết nhỏ."
        ),
    ))
    return S

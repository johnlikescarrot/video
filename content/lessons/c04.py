"""Chapter 04 — Ba câu Thông hiểu (2,0 điểm).

The shift from naming to explaining. Each question is taught as a reasoning
pattern: what the marker looks for, how to build the sentence, and what a
distinction-level answer adds.
"""
from video_engine.core import Scene

CHAPTER = "04"
TITLE = "Thông hiểu"


def _q_scene(exam, scene_id, no, extra_note=""):
    q = next(x for x in exam.QUESTIONS if x["no"] == no)
    return Scene(
        id=scene_id, kind="question", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "no": q["no"], "total": "10", "level": q["level"],
            "points_label": f"{str(q['points']).replace('.', ',')} ĐIỂM",
            "prompt": q["prompt"],
            "timer": f"Thời gian gợi ý: {q['minutes']} phút · Thông hiểu · "
                     f"{str(q['points']).replace('.', ',')} điểm",
            "focus": q["focus"],
            "note": q["note"] + extra_note,
        },
    )


def scenes(exam, wpm):
    S = []

    S.append(Scene(
        id="04-chapter", kind="chapter", chapter=CHAPTER, section="ĐỌC HIỂU",
        params={
            "no": "04", "kicker": "CHƯƠNG BỐN", "chapter_title": TITLE,
            "title": "Ba câu Thông hiểu",
            "subtitle": "Từ chỗ chỉ ra cái đang có, em phải giải thích vì sao nó ở đó, "
                        "và nó làm nên điều gì.",
            "items": ["Câu 7 · chuyển đổi cảm giác", "Câu 8 · ý nghĩa ẩn dụ của “lộc”",
                      "Câu 9 · cảm hứng và thông điệp"],
        },
        narration=(
            "Chặng bốn: ba câu thông hiểu, hai điểm. Nếu phần nhận biết hỏi cái gì, thì phần thông hiểu hỏi "
            "vì sao và như thế nào. Ba câu này là nơi phân loại học sinh rõ nhất, vì chúng đòi em phải có "
            "một lập luận, dù ngắn. Câu bảy về một hình ảnh chuyển đổi cảm giác, câu tám về ý nghĩa của một "
            "ẩn dụ, câu chín về cảm hứng và thông điệp của cả bài thơ. Cả ba đều có chung một cấu trúc trả "
            "lời: gọi tên hiện tượng, phân tích cách nó được tạo ra, rồi nói nó tác động đến người đọc như "
            "thế nào. Cô gọi cấu trúc ấy là công thức ba tầng, và chúng ta sẽ dùng nó suốt chương này."
        ),
    ))

    S.append(Scene(
        id="04-formula", kind="steps", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "CÔNG THỨC BA TẦNG",
            "title": "Một câu trả lời thông hiểu đủ ý gồm những gì",
            "right": "PHƯƠNG PHÁP",
            "items": [
                {"title": "Tầng 1 — Gọi tên hiện tượng",
                 "body": "Nêu chính xác hiện tượng ngôn từ: biện pháp gì, hình ảnh gì, từ ngữ nào. "
                         "Đây là phần “biết” nằm trong câu hỏi “hiểu”."},
                {"title": "Tầng 2 — Phân tích cách tạo nghĩa",
                 "body": "Chỉ ra hiện tượng ấy hoạt động ra sao: nghĩa đen là gì, nghĩa chuyển là gì, "
                         "nó gợi ra không gian, thời gian, âm thanh hay trạng thái nào."},
                {"title": "Tầng 3 — Nói tác động tới người đọc",
                 "body": "Khẳng định hiệu quả: người đọc thấy gì, cảm gì, hiểu thêm điều gì về nhân vật "
                         "trữ tình hoặc về tư tưởng của bài thơ."},
            ],
        },
        narration=(
            "Công thức ba tầng, chúng ta đi từng tầng. Tầng một, gọi tên hiện tượng. Đây là phần biết nằm "
            "trong câu hỏi hiểu. Nếu em không gọi đúng tên, toàn bộ phần phân tích phía sau sẽ không có chỗ "
            "bám. Tầng hai, phân tích cách tạo nghĩa. Đây là trái tim của câu trả lời. Em phải chỉ ra hiện "
            "tượng ấy hoạt động như thế nào: nghĩa đen của nó là gì, nghĩa chuyển là gì, nó gợi ra không "
            "gian nào, thời gian nào, âm thanh hay trạng thái cảm xúc nào. Tầng ba, nói tác động tới người "
            "đọc. Đừng bỏ qua tầng này, vì đây là nơi em chứng minh mình thực sự cảm được văn bản chứ không "
            "chỉ thuộc bài giải. Ba tầng, ba câu là đủ cho một câu nửa điểm. Với câu một điểm, mỗi tầng sẽ "
            "được mở rộng thành hai đến ba câu."
        ),
    ))

    # ---------------------------------------------------------------- câu 7
    S.append(_q_scene(exam, "04-q7-paper", 7))
    S.append(Scene(
        id="04-q7-theory", kind="points", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "KHÁI NIỆM", "title": "Chuyển đổi cảm giác là gì",
            "right": "CÂU 7 · LÍ THUYẾT",
            "items": [
                {"head": "Định nghĩa",
                 "body": "Là biện pháp dùng từ ngữ của giác quan này để miêu tả cảm nhận của giác quan khác. "
                         "Ở đây: âm thanh (thính giác) được tả như một vật thể rơi, long lanh (thị giác)."},
                {"head": "Dấu hiệu trong bài",
                 "body": "“Từng giọt long lanh rơi” — giọt là đơn vị của chất lỏng, long lanh là ánh sáng, "
                         "rơi là chuyển động; nhưng đối tượng được tả lại là tiếng chim."},
                {"head": "Tác dụng",
                 "body": "Cảm xúc trở nên cụ thể, có thể chạm vào. Người đọc không chỉ nghe mùa xuân mà "
                         "nhìn thấy, cầm nắm được mùa xuân."},
            ],
        },
        narration=(
            "Câu bảy hỏi về hai câu thơ: từng giọt long lanh rơi, tôi đưa tay tôi hứng. Để làm câu này, trước "
            "hết cần hiểu chuyển đổi cảm giác là gì. Đó là khi nhà thơ dùng từ ngữ của một giác quan để miêu "
            "tả cảm nhận của một giác quan khác. Âm thanh của tiếng chim vốn thuộc về thính giác, nhưng ở "
            "đây nó được tả bằng những từ của thị giác và xúc giác: giọt là đơn vị của chất lỏng, long lanh "
            "là ánh sáng, rơi là chuyển động, và hứng là hành động của bàn tay. Hai câu thơ vì thế làm được "
            "một việc rất khó: biến cái vô hình thành cái hữu hình. Người đọc không chỉ nghe thấy mùa xuân, "
            "mà như nhìn thấy nó, và có thể đỡ lấy nó trong lòng bàn tay. Từ đó, một tác dụng thứ hai hiện "
            "ra: thái độ của nhân vật trữ tình. Hứng là hành động của người biết quý một vẻ đẹp đang rơi "
            "mất, muốn giữ nó lại."
        ),
    ))
    S.append(Scene(
        id="04-q7-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "CÂU 7 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Một hình ảnh, hai câu thơ, bốn tác dụng",
            "size": 29,
            "paragraphs": [
                "Hai câu thơ sử dụng thủ pháp **chuyển đổi cảm giác**: tiếng chim (âm thanh, thính giác) được "
                "miêu tả như **“từng giọt long lanh rơi”** — có hình khối (giọt), có ánh sáng (long lanh), có "
                "chuyển động (rơi), và có thể **“hứng”** bằng bàn tay.",
                "**Tác dụng thứ nhất — cụ thể hoá vẻ đẹp.** Mùa xuân vốn vô hình, qua thủ pháp này trở nên "
                "hữu hình, có thể nhìn, có thể chạm. Người đọc như được cùng nhân vật trữ tình nâng niu mùa "
                "xuân trong lòng bàn tay.",
                "**Tác dụng thứ hai — thể hiện thái độ.** Động từ **“hứng”** cho thấy nhân vật trữ tình không "
                "đứng ngoài chiêm ngưỡng mà chủ động đón nhận, giữ gìn vẻ đẹp đang rơi. Đó là thái độ trân "
                "trọng, nâng niu sự sống.",
                "**Tác dụng thứ ba — tạo nhạc điệu.** Nhịp thơ chậm lại ở hai chữ “rơi”, “hứng”, như một "
                "khoảng lặng để người đọc cảm nhận trọn vẹn khoảnh khắc mùa xuân ngưng đọng.",
                "> Câu chốt nên viết: qua hai câu thơ, Thanh Hải cho thấy một tâm hồn yêu đời đến mức muốn "
                "giữ lại cả những gì mong manh nhất của mùa xuân.",
            ],
        },
        narration=(
            "Đây là bài làm cho câu bảy. Các em thấy nó đi theo công thức ba tầng, nhưng tầng ba được mở "
            "rộng thành ba tác dụng. Thứ nhất, cụ thể hoá vẻ đẹp: mùa xuân vô hình trở nên hữu hình, có thể "
            "nhìn, có thể chạm. Thứ hai, thể hiện thái độ: động từ hứng cho thấy nhân vật chủ động đón nhận, "
            "giữ gìn. Thứ ba, tạo nhạc điệu: nhịp thơ chậm lại ở hai chữ rơi và hứng, như một khoảng lặng. "
            "Và câu chốt — một tâm hồn yêu đời đến mức muốn giữ lại cả những gì mong manh nhất — là câu mà "
            "người chấm sẽ nhớ. Một mẹo nhỏ: khi viết câu chốt, hãy dùng một cụm từ khái quát về con người "
            "chứ không quay lại miêu tả hình ảnh lần nữa. Câu chốt là nơi em nói về tác giả, về tư tưởng, "
            "không phải về cái giọt."
        ),
    ))

    # ---------------------------------------------------------------- câu 8
    S.append(_q_scene(exam, "04-q8-paper", 8))
    S.append(Scene(
        id="04-q8-theory", kind="points", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "ẨN DỤ", "title": "Chữ “lộc” đi qua ba tầng nghĩa",
            "right": "CÂU 8 · LÍ THUYẾT",
            "items": [
                {"head": "Tầng nghĩa 1 — thực",
                 "body": "Lộc là chồi non, lá non của cây mùa xuân. Nghĩa thực: sự sống đang nảy ra, "
                         "tươi mới, non tơ."},
                {"head": "Tầng nghĩa 2 — chuyển",
                 "body": "Lộc giắt trên lưng người lính, trải trên nương mạ: lộc trở thành may mắn, thành quả, "
                         "thành sự sống mà người ta mang theo và gieo xuống."},
                {"head": "Tầng nghĩa 3 — biểu tượng",
                 "body": "Lộc là mùa xuân của đất nước: chiến đấu giữ mùa xuân, lao động làm ra mùa xuân — "
                         "hai nhiệm vụ song song của một dân tộc."},
            ],
        },
        narration=(
            "Câu tám hỏi về hình ảnh lộc và hai kiểu người: người cầm súng và người ra đồng. Chữ lộc là một "
            "trong những chữ hay nhất của bài thơ, vì nó đi qua ba tầng nghĩa. Tầng thứ nhất là nghĩa thực: "
            "lộc là chồi non, lá non của cây khi mùa xuân đến. Tầng thứ hai là nghĩa chuyển: lộc giắt trên "
            "lưng người lính, lộc trải trên nương mạ — lộc trở thành may mắn, thành quả, thành cái mà người "
            "ta mang theo mình và gieo xuống đất. Tầng thứ ba là nghĩa biểu tượng: lộc là mùa xuân của đất "
            "nước, là sự sống mà mỗi người đang góp phần bảo vệ hoặc làm ra. Hai kiểu người vì thế không đối "
            "lập, mà song hành: chiến đấu để giữ mùa xuân, lao động để làm ra mùa xuân. Câu trả lời đạt điểm "
            "cao là câu nói được chính điều đó: hai tư thế, một mùa xuân."
        ),
    ))
    S.append(Scene(
        id="04-q8-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "CÂU 8 · BÀI LÀM THAM KHẢO", "right": "0,5 ĐIỂM",
            "title": "Hai tư thế, một mùa xuân",
            "size": 29,
            "paragraphs": [
                "Hình ảnh **“lộc”** là một ẩn dụ được dùng với hai tầng nghĩa. Nghĩa thực: lộc là chồi non, "
                "sự sống mới của mùa xuân. Nghĩa chuyển: lộc là **may mắn, thành quả, sức sống** mà con người "
                "mang theo và gieo xuống trong lao động, chiến đấu.",
                "Hai kiểu người **“người cầm súng”** và **“người ra đồng”** đặt cạnh nhau tạo nên một **phép "
                "đối về tư thế**: người chiến đấu bảo vệ đất nước và người lao động xây dựng đất nước. Hai "
                "công việc khác nhau nhưng chung một mục đích — giữ gìn và làm nên mùa xuân của dân tộc.",
                "Hai câu tiếp **“Tất cả như hối hả / Tất cả như xôn xao”** khái quát nhịp sống của cả cộng "
                "đồng: khẩn trương, rộn ràng, tràn đầy sức sống.",
                "> Kết luận: mùa xuân trong khổ thơ không chỉ là mùa của trời đất mà là mùa của **con người "
                "đang sống và làm việc vì đất nước**.",
            ],
        },
        narration=(
            "Bài làm câu tám đi từ hình ảnh tới con người, rồi tới cả cộng đồng. Phần đầu nói về hai tầng "
            "nghĩa của lộc: nghĩa thực là chồi non, nghĩa chuyển là may mắn, thành quả, sức sống. Phần hai "
            "nói về phép đối giữa hai tư thế: người cầm súng bảo vệ, người ra đồng xây dựng. Chú ý cách diễn "
            "đạt: hai công việc khác nhau nhưng chung một mục đích. Đó là cách tránh hiểu lầm rằng tác giả "
            "đặt hai kiểu người để so sánh hơn kém. Phần ba khái quát bằng hai câu thơ hối hả, xôn xao: nhịp "
            "sống của cả cộng đồng. Và câu kết luận làm sáng tỏ điều quan trọng nhất: mùa xuân trong khổ thơ "
            "là mùa của con người đang sống và làm việc vì đất nước. Câu kết luận ấy chính là câu trả lời "
            "cho câu hỏi gợi cho em hiểu gì."
        ),
    ))

    # ---------------------------------------------------------------- câu 9
    S.append(_q_scene(exam, "04-q9-paper", 9))
    S.append(Scene(
        id="04-q9-theory", kind="points", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "KHÁI NIỆM", "title": "Cảm hứng, chủ đề, tư tưởng, thông điệp",
            "right": "CÂU 9 · LÍ THUYẾT",
            "items": [
                {"head": "Cảm hứng chủ đạo",
                 "body": "Nguồn cảm xúc lớn nhất chi phối toàn bài. Ở đây: niềm say mê, nâng niu mùa xuân "
                         "và khát vọng dâng hiến. Một bài thơ có thể có nhiều cảm hứng, nhưng có một cảm hứng chủ đạo."},
                {"head": "Chủ đề",
                 "body": "Vấn đề bài thơ đặt ra. Ở đây: vẻ đẹp của mùa xuân và lẽ sống cống hiến của con người."},
                {"head": "Tư tưởng & thông điệp",
                 "body": "Điều tác giả muốn nhắn gửi: hãy sống có ích, dâng hiến những gì nhỏ bé nhất, "
                         "dù ở tuổi nào — vì mùa xuân của mỗi người góp vào mùa xuân chung của đất nước."},
            ],
        },
        narration=(
            "Câu chín là câu quan trọng nhất của phần thông hiểu: một điểm, và hỏi về cảm hứng chủ đạo cùng "
            "thông điệp của bài thơ. Bốn thuật ngữ dễ bị lẫn: cảm hứng, chủ đề, tư tưởng, thông điệp. "
            "Cảm hứng là nguồn cảm xúc lớn nhất chi phối toàn bài — ở đây là niềm say mê, nâng niu mùa xuân "
            "và khát vọng dâng hiến. Chủ đề là vấn đề bài thơ đặt ra — vẻ đẹp của mùa xuân và lẽ sống cống "
            "hiến. Tư tưởng và thông điệp là điều tác giả muốn nhắn gửi: hãy sống có ích, dâng hiến những gì "
            "nhỏ bé nhất, dù ở tuổi nào. Đề yêu cầu lí giải bằng ít nhất hai chi tiết, nên em không được chỉ "
            "phát biểu suông. Hãy chọn hai chi tiết thật rõ: một là hình ảnh mùa xuân nho nhỏ, hai là lời "
            "nguyện ta làm con chim hót. Hai chi tiết này vừa chứng minh cảm hứng, vừa chứng minh thông điệp, "
            "và chúng đủ sức nâng câu trả lời từ một điểm trung bình lên một điểm trọn vẹn."
        ),
    ))
    S.append(Scene(
        id="04-q9-answer", kind="model", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "CÂU 9 · BÀI LÀM THAM KHẢO", "right": "1,0 ĐIỂM",
            "title": "Phát biểu, rồi chứng minh bằng hai chi tiết",
            "size": 28,
            "paragraphs": [
                "**Cảm hứng chủ đạo** của bài thơ là **niềm say mê và nâng niu vẻ đẹp của mùa xuân, cùng khát "
                "vọng dâng hiến của con người**. Từ cảm hứng ấy, tác giả gửi tới người đọc **thông điệp**: "
                "hãy sống có ích, dâng cho đời những gì nhỏ bé nhất của mình, không kể tuổi tác.",
                "**Chi tiết 1 — hình ảnh “mùa xuân nho nhỏ”.** Mùa xuân vốn vô cùng lớn, được thu nhỏ lại bằng "
                "hai chữ “nho nhỏ”. Cách nói ấy khiến ước nguyện trở nên **khả thi với mọi người**: không cần "
                "làm việc lớn, chỉ cần dâng một mùa xuân nhỏ của riêng mình.",
                "**Chi tiết 2 — lời nguyện “Ta làm con chim hót… một nốt trầm xao xuyến”.** Hàng loạt hình ảnh "
                "nhỏ bé (con chim, cành hoa, nốt trầm) khẳng định **thái độ khiêm nhường** nhưng chân thành; "
                "chính cái nhỏ bé làm nên vẻ đẹp của sự cống hiến.",
                "**Chi tiết bổ sung — khổ thơ cuối** đưa bài thơ về với dân ca xứ Huế, cho thấy tình yêu mùa "
                "xuân gắn bó với tình yêu quê hương, đất nước.",
                "> Nhận xét: thông điệp của bài thơ có sức thuyết phục không phải vì to tát, mà vì **được "
                "người sắp từ giã cuộc đời viết ra như một lời dặn nhẹ nhàng**.",
            ],
        },
        narration=(
            "Bài làm câu chín có bốn phần. Phần một phát biểu cảm hứng và thông điệp. Phần hai chứng minh "
            "bằng chi tiết mùa xuân nho nhỏ: mùa xuân vốn vô cùng lớn, thu nhỏ lại bằng hai chữ nho nhỏ, và "
            "chính cái thu nhỏ ấy làm ước nguyện trở nên khả thi với mọi người. Phần ba chứng minh bằng lời "
            "nguyện ta làm con chim hót: một chuỗi hình ảnh nhỏ bé, khiêm nhường mà chân thành. Phần bốn là "
            "chi tiết bổ sung — khổ dân ca xứ Huế — cho thấy tình yêu mùa xuân gắn với tình yêu quê hương. "
            "Cuối cùng là câu nhận xét: thông điệp có sức thuyết phục vì được một người sắp từ giã cuộc đời "
            "viết ra như một lời dặn nhẹ nhàng. Câu nhận xét này nối câu chín với câu một và câu hai — hoàn "
            "cảnh sáng tác và nhân vật trữ tình — và đó là dấu hiệu của một bài làm biết nhìn cả văn bản."
        ),
    ))
    S.append(Scene(
        id="04-q9-trap", kind="compare", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "PHÂN BIỆT", "title": "Cảm hứng khác thông điệp ở đâu",
            "right": "CÂU 9 · CẢNH BÁO",
            "col_left": {"title": "Cách viết dễ mất điểm", "items": [
                "Nêu cảm hứng bằng một từ: “cảm hứng yêu nước”.",
                "Phát biểu thông điệp chung chung: “hãy sống đẹp”.",
                "Không có chi tiết nào trong văn bản.",
                "Kể lại nội dung bài thơ thay vì lí giải.",
            ]},
            "col_right": {"title": "Cách viết được điểm cao", "items": [
                "Nêu cảm hứng bằng một câu có nội dung cụ thể.",
                "Phát biểu thông điệp gắn với hình ảnh của bài thơ.",
                "Mỗi ý đều có dẫn chứng nguyên văn.",
                "Lí giải: vì sao chi tiết ấy chứng minh cho ý ấy.",
            ]},
            "verdict": "Đề yêu cầu “lí giải bằng ít nhất hai chi tiết”. Một bài không có chi tiết là một bài "
                       "không trả lời đúng yêu cầu, dù phát biểu có hay đến đâu.",
        },
        narration=(
            "Trước khi rời chương này, cô muốn chỉ ra hai cách viết rất khác nhau cho cùng một câu hỏi. Cách "
            "thứ nhất, cách dễ mất điểm: nêu cảm hứng bằng một từ, phát biểu thông điệp chung chung, không "
            "có chi tiết nào trong văn bản, và kể lại nội dung bài thơ. Cách thứ hai, cách được điểm cao: nêu "
            "cảm hứng bằng một câu có nội dung cụ thể, phát biểu thông điệp gắn với hình ảnh của bài thơ, mỗi "
            "ý đều có dẫn chứng nguyên văn, và lí giải vì sao chi tiết ấy chứng minh cho ý ấy. Khác biệt giữa "
            "hai cách không nằm ở độ dài, mà ở chỗ có lí giải hay không. Đề đã yêu cầu rõ: lí giải bằng ít "
            "nhất hai chi tiết. Không có chi tiết là không trả lời đúng yêu cầu, dù phát biểu có hay đến đâu."
        ),
    ))

    S.append(Scene(
        id="04-recap", kind="recap", chapter=CHAPTER, section="ĐỌC HIỂU · THÔNG HIỂU",
        params={
            "kicker": "TÓM TẮT CHẶNG 4", "title": "Hai điểm của sự lí giải",
            "right": "TỔNG KẾT THÔNG HIỂU",
            "items": [
                {"no": "C7", "title": "Chuyển đổi cảm giác", "detail": "Âm thanh thành giọt; hứng là thái độ nâng niu."},
                {"no": "C8", "title": "Ẩn dụ “lộc”", "detail": "Chồi non → may mắn → mùa xuân của đất nước."},
                {"no": "C9", "title": "Cảm hứng & thông điệp", "detail": "Say mê mùa xuân; sống có ích, dâng hiến nhỏ bé."},
            ],
        },
        narration=(
            "Hết chặng bốn, các em có thêm hai điểm. Ba câu, ba kĩ năng: câu bảy dạy em cách phân tích một "
            "thủ pháp và đi tới thái độ của nhân vật trữ tình; câu tám dạy em bóc một ẩn dụ qua nhiều tầng "
            "nghĩa; câu chín dạy em phát biểu một tư tưởng rồi chứng minh nó bằng chi tiết. Ba kĩ năng này "
            "sẽ được dùng lại ở phần viết, khi em phải thuyết phục người khác bằng lí lẽ và bằng chứng. Còn "
            "bây giờ, chúng ta sang câu cuối của phần đọc hiểu: câu vận dụng, nơi em được nói bằng giọng của "
            "chính mình."
        ),
    ))
    return S

"""Chapter 06 — Viết: nghị luận thuyết phục từ bỏ một thói quen (4,0 điểm).

The biggest single chunk of the paper gets the biggest single chunk of the
film: the genre, the prompt analysis, the choosing of a topic, the five-move
architecture, the rhetoric of persuasion, the common failures, and a full
step-by-step build of one essay.
"""
from video_engine.core import Scene

CHAPTER = "06"
TITLE = "Viết"


def scenes(exam, wpm):
    S = []
    w = exam.WRITING

    S.append(Scene(
        id="06-chapter", kind="chapter", chapter=CHAPTER, section="VIẾT",
        params={
            "no": "06", "kicker": "CHƯƠNG SÁU", "chapter_title": TITLE,
            "title": "Viết: thuyết phục một người bạn",
            "subtitle": "Bốn điểm. Một bài văn. Và một điều kiện khó nhất: người đọc phải thay đổi.",
            "items": ["Kiểu bài và đặc điểm của văn thuyết phục",
                      "Chọn vấn đề và dựng hệ thống luận điểm",
                      "Nghệ thuật viết thuyết phục: lí lẽ, bằng chứng, giọng điệu"],
        },
        narration=(
            "Chặng sáu: phần viết. Bốn điểm, gần một nửa số điểm của bài thi, và chỉ một câu. Đề yêu cầu "
            "viết một bài nghị luận thuyết phục một người bạn từ bỏ thói quen trì hoãn việc học. Nghe đơn "
            "giản, nhưng có một điều kiện ẩn khiến bài này khó hơn phần đọc hiểu rất nhiều: bài viết không "
            "chỉ để chứng minh em hiểu, mà để người đọc thay đổi. Một bài văn hay mà không thuyết phục được "
            "ai là một bài văn thất bại. Trong chương này, chúng ta đi qua bốn bước lớn: hiểu kiểu bài, chọn "
            "vấn đề và dựng luận điểm, viết thuyết phục bằng lí lẽ và giọng điệu, và cuối cùng là dựng một "
            "bài văn hoàn chỉnh từ đầu đến cuối."
        ),
    ))

    S.append(Scene(
        id="06-prompt", kind="question", chapter=CHAPTER, section="VIẾT",
        params={
            "no": w["no"], "total": "11", "level": "VD", "points_label": "4,0 ĐIỂM",
            "prompt": w["prompt"],
            "timer": "Thời gian gợi ý: 35 phút · Vận dụng · 4,0 điểm",
            "focus": "Đây là câu duy nhất của phần Viết — đừng viết dở dang",
            "note": w["note"],
            "size": 44,
        },
        narration=(
            "Đây là đề bài, và cô muốn các em đọc nó chậm, từng chữ. Viết bài văn nghị luận, khoảng năm trăm "
            "đến sáu trăm chữ, thuyết phục một người bạn từ bỏ thói quen trì hoãn việc học. Có bốn chi tiết "
            "cần gạch chân. Một: bài văn nghị luận, không phải kể chuyện, không phải tản văn. Hai: khoảng "
            "năm trăm đến sáu trăm chữ, nghĩa là phải đủ ý nhưng không được dài dòng. Ba: thuyết phục một "
            "người bạn — một người, chứ không phải một nhóm, không phải xã hội. Bốn: từ bỏ thói quen trì "
            "hoãn việc học — một thói quen, không phải một tính cách. Bốn chi tiết ấy quy định toàn bộ cách "
            "viết, và chỉ cần bỏ qua một chi tiết là bài viết lạc đề."
        ),
    ))

    S.append(Scene(
        id="06-genre", kind="compare", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "KIỂU BÀI", "title": "Thuyết phục khác bàn luận ở đâu",
            "right": "HIỂU ĐÚNG YÊU CẦU",
            "col_left": {"title": "Văn bàn luận (dễ lạc)", "items": [
                "Mục đích: chứng minh mình hiểu vấn đề.",
                "Giọng điệu: khách quan, đứng ngoài, nhiều khái niệm.",
                "Bằng chứng: số liệu, dẫn chứng lớn, mang tính khảo sát.",
                "Kết bài: khẳng định lại vấn đề đã bàn.",
            ]},
            "col_right": {"title": "Văn thuyết phục (đúng yêu cầu)", "items": [
                "Mục đích: khiến người đọc thay đổi hành vi.",
                "Giọng điệu: gần gũi, thấu hiểu, có “bạn” và “mình”.",
                "Bằng chứng: chuyện thật, gần, có thể đã xảy ra với người đọc.",
                "Kết bài: một lời mời, một lời hẹn cụ thể.",
            ]},
            "verdict": "Khác biệt lớn nhất nằm ở đích đến: bài bàn luận dừng ở việc hiểu, bài thuyết phục "
                       "phải đi tới việc làm. Hãy viết như đang ngồi cùng bạn, không như đang đứng giảng.",
        },
        narration=(
            "Vì sao cần phân biệt thuyết phục với bàn luận? Vì đề này đã bị lạc ở chính chỗ đó. Văn bàn luận "
            "nhằm chứng minh mình hiểu vấn đề: giọng khách quan, đứng ngoài, nhiều khái niệm, bằng chứng là "
            "số liệu, kết bài khẳng định lại vấn đề. Văn thuyết phục nhằm khiến người đọc thay đổi hành vi: "
            "giọng gần gũi, thấu hiểu, có bạn và mình, bằng chứng là những chuyện thật gần, và kết bài là "
            "một lời mời cụ thể. Sự khác biệt lớn nhất nằm ở đích đến: bài bàn luận dừng ở việc hiểu, còn "
            "bài thuyết phục phải đi tới việc làm. Vì thế, hãy viết như đang ngồi cùng bạn, không như đang "
            "đứng trên bục giảng. Đây là một thay đổi nhỏ về giọng điệu nhưng tạo ra khác biệt rất lớn về "
            "điểm số."
        ),
    ))

    S.append(Scene(
        id="06-topic", kind="points", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "CHỌN VẤN ĐỀ", "title": "Một thói quen cụ thể đáng từ bỏ",
            "right": "GỢI Ý CHỌN ĐỀ",
            "items": [
                {"head": "Trì hoãn việc học",
                 "body": "Luôn để bài tập đến sát hạn, học bài trước giờ kiểm tra vài tiếng, "
                         "mở sách ra rồi cầm điện thoại lên. Đây là thói quen phổ biến nhất và dễ viết nhất."},
                {"head": "Học đối phó",
                 "body": "Học chỉ để qua bài kiểm tra, học thuộc mà không hiểu, chép bài của bạn. "
                         "Cũng là thói quen cần từ bỏ, nhưng nặng hơn về mặt nhận thức."},
                {"head": "Lối sống “để mai làm”",
                 "body": "Một biến thể rộng hơn của trì hoãn: để mọi việc đến ngày mai, kể cả việc nhà, "
                         "việc giúp mẹ, lời hứa với bạn bè."},
                {"head": "Cách chọn an toàn",
                 "body": "Chọn một thói quen, một biểu hiện rõ, một cách khắc phục cụ thể. "
                         "Càng hẹp càng dễ sâu; càng rộng càng dễ loãng."},
            ],
        },
        narration=(
            "Bước tiếp theo: chọn vấn đề. Đề đã cho sẵn một vấn đề, thói quen trì hoãn việc học, nhưng em "
            "vẫn phải chọn cách hiểu nó cụ thể. Cách an toàn nhất là chọn một thói quen, một biểu hiện rõ, "
            "một cách khắc phục cụ thể. Ví dụ trì hoãn việc học có thể hiểu là luôn để bài tập đến sát hạn, "
            "học bài trước giờ kiểm tra vài tiếng, hoặc mở sách ra rồi cầm điện thoại lên. Đó là ba biểu "
            "hiện khác nhau của cùng một thói quen, và em chỉ cần chọn một hoặc hai để phân tích sâu. Có "
            "những thói quen khác cũng đáng từ bỏ, như học đối phó hay để mai làm. Nhưng cô khuyên các em "
            "bám sát đề: trì hoãn việc học là vấn đề rộng nhất mà gần gũi nhất, và nó đủ chất liệu cho năm "
            "trăm chữ. Càng hẹp càng dễ sâu; càng rộng càng dễ loãng."
        ),
    ))

    S.append(Scene(
        id="06-architecture", kind="timeline", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "KIẾN TRÚC BÀI VIẾT",
            "title": "Năm chặng của một bài thuyết phục",
            "right": "BỐ CỤC 3 PHẦN",
            "rows": [
                {"time": "MỞ", "label": "Đặt vấn đề bằng sự đồng cảm",
                 "detail": "Nói với bạn bằng một quan sát thật: “Mình thấy cậu hay mở sách rồi lại cầm điện thoại.”",
                 "tone": (127, 200, 176)},
                {"time": "THÂN 1", "label": "Nêu biểu hiện của thói quen",
                 "detail": "Miêu tả cụ thể, đời thường, để bạn thấy mình trong đó.",
                 "tone": (227, 168, 87)},
                {"time": "THÂN 2", "label": "Phân tích nguyên nhân",
                 "detail": "Vì sao bạn trì hoãn? Nỗi sợ thất bại, sự quá tải, hay cám dỗ của điện thoại?",
                 "tone": (227, 168, 87)},
                {"time": "THÂN 3", "label": "Chỉ ra hệ quả",
                 "detail": "Cái giá phải trả: kiến thức hổng, căng thẳng sát hạn, lòng tự trọng giảm.",
                 "tone": (217, 140, 122)},
                {"time": "THÂN 4 → KẾT", "label": "Đề xuất cách từ bỏ, khép bằng lời hẹn",
                 "detail": "Một hai cách làm được ngay: chia nhỏ việc, đặt lịch 25 phút, nhờ gia đình nhắc.",
                 "tone": (168, 140, 190)},
            ],
            "note": "Ba phần mở – thân – kết là bắt buộc. Bốn luận điểm thân bài là đủ cho 500–600 chữ; "
                    "đừng nhồi thêm luận điểm thứ năm để rồi mỗi ý chỉ có một câu.",
        },
        narration=(
            "Đây là kiến trúc năm chặng mà cô khuyên các em dùng. Mở bài: đặt vấn đề bằng sự đồng cảm, "
            "không bằng định nghĩa. Ví dụ: mình thấy cậu hay mở sách ra rồi lại cầm điện thoại lên. Chỉ một "
            "câu như vậy, người đọc đã thấy mình trong đó. Thân bài có bốn luận điểm, và thứ tự rất quan "
            "trọng. Luận điểm một: nêu biểu hiện của thói quen, miêu tả thật cụ thể, đời thường. Luận điểm "
            "hai: phân tích nguyên nhân. Vì sao bạn ấy trì hoãn? Có thể vì sợ thất bại, vì quá tải, hoặc vì "
            "cám dỗ của điện thoại. Luận điểm ba: chỉ ra hệ quả, cái giá phải trả — kiến thức hổng, căng "
            "thẳng sát hạn, lòng tự trọng giảm. Luận điểm bốn: đề xuất cách từ bỏ, nhưng phải là cách làm "
            "được ngay, không phải lời khuyên chung chung. Kết bài: khép bằng một lời hẹn cụ thể. Năm chặng, "
            "mỗi chặng khoảng hai mươi phút suy nghĩ và vài câu viết — vừa đủ năm trăm chữ."
        ),
    ))

    S.append(Scene(
        id="06-rhetoric", kind="points", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "NGHỆ THUẬT THUYẾT PHỤC",
            "title": "Bốn động tác làm nên một giọng thuyết phục",
            "right": "GIỌNG ĐIỆU",
            "items": [
                {"head": "1 · Thấu hiểu trước, phê phán sau",
                 "body": "Thừa nhận lí do khiến bạn trì hoãn: “Mình hiểu, vì đôi khi bài khó quá khiến ta "
                         "chỉ muốn bấm điện thoại cho khuây.” Hiểu là điều kiện để được nghe."},
                {"head": "2 · Dùng “mình” và “bạn”, không dùng “ta”",
                 "body": "Ngôi thứ hai số ít biến bài viết thành một cuộc trò chuyện. "
                         "“Ta cần từ bỏ thói quen” nghe như khẩu hiệu; “mình mong bạn thử một lần” nghe như thật."},
                {"head": "3 · Đưa bằng chứng gần, không bằng chứng lớn",
                 "body": "Một câu chuyện của một người bạn, một lần tự mình trì hoãn rồi hối hận, "
                         "một con số nhỏ trong lớp: gần hơn mọi con số vĩ mô."},
                {"head": "4 · Giải tỏa tâm lí e ngại",
                 "body": "Dự đoán điều người đọc sợ: “Bạn có thể nghĩ mình không đủ kỉ luật. "
                         "Nhưng bạn không cần kỉ luật sắt, chỉ cần một cách bắt đầu nhỏ hơn.”"},
            ],
        },
        narration=(
            "Có bốn động tác làm nên một giọng thuyết phục. Thứ nhất: thấu hiểu trước, phê phán sau. Hãy thừa "
            "nhận lí do khiến bạn trì hoãn, ví dụ: mình hiểu, vì đôi khi bài khó quá khiến ta chỉ muốn bấm "
            "điện thoại cho khuây. Bạn chỉ nghe được ta khi cảm thấy ta hiểu bạn. Thứ hai: dùng mình và bạn, "
            "không dùng ta. Ngôi thứ hai số ít biến bài viết thành một cuộc trò chuyện. Thứ ba: đưa bằng "
            "chứng gần, không bằng chứng lớn. Một câu chuyện của một người bạn, một lần tự mình trì hoãn rồi "
            "hối hận, gần hơn mọi con số vĩ mô. Thứ tư: giải tỏa tâm lí e ngại. Hãy dự đoán điều người đọc "
            "sợ, và trả lời nó trước khi họ kịp nói ra. Ví dụ: bạn có thể nghĩ mình không đủ kỉ luật, nhưng "
            "bạn không cần kỉ luật sắt, chỉ cần một cách bắt đầu nhỏ hơn. Bốn động tác này chính là phần "
            "được mô tả trong mục Vận dụng của bản đặc tả."
        ),
    ))

    S.append(Scene(
        id="06-outline", kind="outline", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "DÀN Ý ĐẦY ĐỦ", "right": "500–600 CHỮ",
            "title": "Dàn ý bài viết về thói quen trì hoãn",
            "columns": [
                {"title": "Mở bài", "items": [
                    "Dẫn một quan sát thật về việc trì hoãn của bạn.",
                    "Nêu thói quen cần từ bỏ: trì hoãn việc học.",
                    "Bày tỏ sự đồng cảm, khẳng định mong muốn cùng bạn thay đổi.",
                ]},
                {"title": "Thân bài · 4 luận điểm", "items": [
                    "Biểu hiện: để bài sát hạn, học muộn, mở sách rồi cầm điện thoại.",
                    "Nguyên nhân: sợ thất bại, quá tải, cám dỗ điện thoại, thiếu kế hoạch.",
                    "Hệ quả: kiến thức hổng, căng thẳng sát hạn, giảm tự tin.",
                    "Giải pháp: chia nhỏ việc, đặt lịch 25 phút, nhờ người nhắc, tự thưởng.",
                ]},
                {"title": "Kết bài", "items": [
                    "Khẳng định thay đổi nhỏ có thể bắt đầu ngay hôm nay.",
                    "Một lời hẹn cụ thể với bạn: cùng học 25 phút tối nay.",
                    "Câu cuối mang giọng thân mật, không giáo điều.",
                ]},
            ],
            "footer": "Tỉ lệ chữ gợi ý: mở bài 60–80 chữ · thân bài 380–450 chữ · kết bài 50–70 chữ. "
                      "Tổng 500–600 chữ.",
        },
        narration=(
            "Đây là dàn ý đầy đủ, và cô muốn các em chép lại nó vào vở trước buổi thi. Mở bài ba ý: dẫn một "
            "quan sát thật, nêu thói quen cần từ bỏ, bày tỏ sự đồng cảm và mong muốn cùng thay đổi. Thân bài "
            "bốn luận điểm: biểu hiện, nguyên nhân, hệ quả, giải pháp. Kết bài ba ý: khẳng định thay đổi nhỏ "
            "có thể bắt đầu ngay, một lời hẹn cụ thể, và một câu cuối thân mật. Về tỉ lệ chữ: mở bài sáu "
            "mươi đến tám mươi chữ, thân bài ba trăm tám mươi đến bốn trăm năm mươi chữ, kết bài năm mươi "
            "đến bảy mươi chữ. Tổng lại đúng năm trăm đến sáu trăm chữ như đề yêu cầu. Đừng coi nhẹ con số "
            "này. Một bài một nghìn chữ không được thêm điểm, nhưng lại mất thời gian và dễ mắc lỗi diễn "
            "đạt. Dàn ý này là bộ khung, và trong phòng thi, em chỉ việc lắp câu vào."
        ),
    ))

    S.append(Scene(
        id="06-build1", kind="model", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "DỰNG BÀI · PHẦN MỞ", "right": "80 CHỮ",
            "title": "Mở bài: bắt đầu bằng một quan sát, không bằng định nghĩa",
            "size": 30,
            "paragraphs": [
                "Có một buổi tối, mình ngồi học cùng bạn ở bàn cuối lớp. Bạn mở sách ra, xếp bút ngay ngắn, "
                "rồi cầm điện thoại lên — mười phút. Rồi hai mươi phút. Đến khi mẹ gọi về, trang giấy vẫn "
                "trắng. Bạn cười: “Mai làm cũng được.” Mình viết bài này không phải để trách bạn, mà vì "
                "**mình tin bạn xứng đáng với một cách học nhẹ nhàng hơn** thói quen trì hoãn ấy.",
                "> Nhận xét: mở bài dài 78 chữ. Nó không định nghĩa trì hoãn, không trích danh ngôn. "
                "Nó kể một cảnh, rồi nêu vấn đề, rồi mở cửa cho sự đồng cảm.",
            ],
        },
        narration=(
            "Bây giờ chúng ta dựng bài, bắt đầu từ mở bài. Hãy để ý: mở bài này không định nghĩa trì hoãn, "
            "không trích danh ngôn, không mở bằng một câu khái quát. Nó kể một cảnh. Có một buổi tối, mình "
            "ngồi học cùng bạn ở bàn cuối lớp. Bạn mở sách ra, xếp bút ngay ngắn, rồi cầm điện thoại lên. "
            "Mười phút. Rồi hai mươi phút. Đến khi mẹ gọi về, trang giấy vẫn trắng. Bạn cười: mai làm cũng "
            "được. Chỉ một đoạn như vậy, người đọc đã thấy mình trong đó. Rồi câu cuối nêu rõ lập trường: "
            "mình viết bài này không phải để trách bạn, mà vì mình tin bạn xứng đáng với một cách học nhẹ "
            "nhàng hơn. Bảy mươi tám chữ. Đúng độ dài, đúng giọng, và mở đúng cửa cho sự đồng cảm."
        ),
    ))

    S.append(Scene(
        id="06-build2", kind="model", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "DỰNG BÀI · THÂN BÀI", "right": "BIỂU HIỆN & NGUYÊN NHÂN",
            "title": "Hai luận điểm đầu: thấy mình, hiểu mình",
            "size": 27,
            "paragraphs": [
                "**Thói quen ấy có nhiều biểu hiện rất quen.** Đó là việc để bài tập đến sát hạn mới bắt đầu; "
                "là học bài trước giờ kiểm tra vài tiếng, mắt dán vào trang giấy mà đầu không nhớ gì; là mở "
                "sách ra, rồi lại mở điện thoại, và tự nhủ “chỉ năm phút thôi”; là cảm giác tội lỗi xuất "
                "hiện vào mười một giờ đêm.",
                "**Nhưng trì hoãn không phải là lười.** Mình tin nó bắt đầu từ ba lí do rất người. Thứ nhất, "
                "**nỗi sợ thất bại**: ta sợ mở sách ra mà không hiểu, nên ta không mở. Thứ hai, **sự quá "
                "tải**: bài nhiều quá, ta không biết bắt đầu từ đâu, nên ta bắt đầu từ việc dễ nhất — lướt "
                "điện thoại. Thứ ba, **niềm tin rằng mình còn nhiều thời gian**: tuổi mười sáu làm ta tưởng "
                "ngày mai là vô hạn.",
                "> Nhận xét: hai đoạn, khoảng 220 chữ. Đoạn một mô tả để bạn thấy mình; đoạn hai phân tích "
                "để bạn thấy mình được hiểu, không bị phán xét.",
            ],
        },
        narration=(
            "Hai luận điểm đầu của thân bài. Đoạn một: thói quen ấy có nhiều biểu hiện rất quen. Để bài tập "
            "đến sát hạn mới bắt đầu; học trước giờ kiểm tra vài tiếng mà đầu không nhớ gì; mở sách ra rồi "
            "lại mở điện thoại, tự nhủ chỉ năm phút thôi; và cảm giác tội lỗi xuất hiện vào mười một giờ "
            "đêm. Bốn biểu hiện, bốn cảnh rất thật. Đoạn hai là bước ngoặt của bài viết: trì hoãn không phải "
            "là lười. Ba lí do rất người: nỗi sợ thất bại, sự quá tải, và niềm tin rằng mình còn nhiều thời "
            "gian. Ba lí do này quan trọng vì chúng biến bài viết từ phán xét thành thấu hiểu. Và khi người "
            "đọc cảm thấy được hiểu, họ mới nghe phần còn lại. Đây chính là vận dụng kĩ năng phân tích "
            "nguyên nhân mà bản đặc tả yêu cầu."
        ),
    ))

    S.append(Scene(
        id="06-build3", kind="model", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "DỰNG BÀI · HỆ QUẢ", "right": "CÁI GIÁ",
            "title": "Luận điểm ba: nói cái giá mà không dọa nạt",
            "size": 28,
            "paragraphs": [
                "**Cái giá của thói quen này không đến ngay, nhưng nó đến.** Kiến thức hổng dần: hôm nay "
                "không hiểu một bài, tuần sau không hiểu ba bài, đến cuối kì thì cả chương trở thành một "
                "khoảng trống. Căng thẳng tăng lên: học sát giờ khiến tim đập nhanh hơn, trí nhớ kém đi, "
                "và bài kiểm tra không phản ánh điều ta biết.",
                "Điều đáng nói nhất là **lòng tự trọng**. Mỗi lần tự hứa “mai mình sẽ làm” rồi lại không "
                "làm, ta mất một chút niềm tin vào chính mình. Nhiều bạn không nhận ra mình đang tự nói "
                "với mình bằng một giọng nghiêm khắc hơn cả thầy cô.",
                "> Nhận xét: hệ quả được nói theo ba tầng — kiến thức, cảm xúc, lòng tự trọng. Tầng thứ ba "
                "là chỗ tạo được rung động, vì nó nói điều người đọc chưa từng gọi tên.",
            ],
        },
        narration=(
            "Luận điểm ba, và đây là chỗ dễ làm hỏng bài nhất. Nói hệ quả rất dễ biến thành dọa nạt: nếu bạn "
            "không học, bạn sẽ trượt, bạn sẽ hỏng. Cách viết này tránh điều đó bằng ba tầng. Tầng một: kiến "
            "thức hổng dần — hôm nay một bài, tuần sau ba bài, cuối kì cả chương trống. Tầng hai: căng "
            "thẳng, vì học sát giờ khiến tim đập nhanh, trí nhớ kém. Tầng ba, và đây là tầng quan trọng "
            "nhất: lòng tự trọng. Mỗi lần tự hứa mai mình sẽ làm rồi lại không làm, ta mất một chút niềm tin "
            "vào chính mình. Câu cuối của đoạn — nhiều bạn đang tự nói với mình bằng giọng nghiêm khắc hơn cả "
            "thầy cô — là câu làm người đọc dừng lại. Nói cái giá mà không dọa nạt, đó là cả một nghệ thuật."
        ),
    ))

    S.append(Scene(
        id="06-build4", kind="model", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "DỰNG BÀI · GIẢI PHÁP & KẾT", "right": "LÀM ĐƯỢC NGAY",
            "title": "Luận điểm bốn và kết bài: một lời hẹn nhỏ",
            "size": 27,
            "paragraphs": [
                "**Thay đổi không cần bắt đầu bằng một cuộc cách mạng.** Nó có thể bắt đầu bằng một tờ giấy "
                "nhỏ: liệt kê ba việc, chia mỗi việc thành hai mươi lăm phút, và chỉ làm một phiên. Bạn "
                "không cần kỉ luật sắt; bạn cần một khởi đầu đủ nhỏ để không sợ. Nếu cần, hãy nhờ mẹ hoặc "
                "một người bạn nhắc; xin phép mình được phép nghỉ khi mệt; và tự thưởng một điều nhỏ mỗi "
                "khi hoàn thành.",
                "Mình biết bạn có thể sợ rằng mình đang khuyên những điều sáo rỗng. Nhưng mình chỉ muốn nói "
                "một điều: **mỗi lần bạn bắt đầu, bạn đang chứng minh với chính mình rằng mình không phải "
                "người mà mình sợ**. Tối nay, mình học hai mươi lăm phút. Bạn cùng học với mình nhé?",
                "> Nhận xét: kết bài dài 62 chữ, kết bằng một câu hỏi mời gọi. Đây là điều một bài bàn luận "
                "không bao giờ làm được, và cũng là dấu hiệu rõ nhất của văn thuyết phục.",
            ],
        },
        narration=(
            "Luận điểm bốn và kết bài. Thay đổi không cần bắt đầu bằng một cuộc cách mạng. Nó có thể bắt đầu "
            "bằng một tờ giấy nhỏ: liệt kê ba việc, chia mỗi việc thành hai mươi lăm phút, và chỉ làm một "
            "phiên. Bạn không cần kỉ luật sắt, bạn cần một khởi đầu đủ nhỏ để không sợ. Câu này là câu quan "
            "trọng nhất của phần giải pháp, vì nó giải tỏa đúng tâm lí e ngại mà ta đã dự đoán. Rồi đến kết "
            "bài, chỉ sáu mươi hai chữ: mỗi lần bạn bắt đầu, bạn đang chứng minh với chính mình rằng mình "
            "không phải người mà mình sợ. Tối nay, mình học hai mươi lăm phút. Bạn cùng học với mình nhé? "
            "Kết bằng một câu hỏi mời gọi — điều một bài bàn luận không bao giờ làm được, và cũng là dấu hiệu "
            "rõ nhất cho thấy đây là văn thuyết phục."
        ),
    ))

    S.append(Scene(
        id="06-errors", kind="tips", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "LỖI CẦN TRÁNH", "title": "Sáu lỗi làm mất điểm bài viết",
            "right": "CẢNH BÁO",
            "items": [
                {"tag": "01", "head": "Lạc sang văn bàn luận",
                 "body": "Viết như một bài nghị luận xã hội khô khan, không có người nghe, không có lời mời."},
                {"tag": "02", "head": "Giọng lên lớp",
                 "body": "“Ta phải…”, “ai cũng biết…”, “đừng bao giờ…” — người đọc sẽ đóng cửa lại."},
                {"tag": "03", "head": "Thiếu luận điểm nguyên nhân",
                 "body": "Chỉ kể biểu hiện rồi đề xuất giải pháp, bỏ qua vì sao bạn trì hoãn."},
                {"tag": "04", "head": "Bằng chứng sáo rỗng",
                 "body": "Danh ngôn, số liệu vô căn cứ, chuyện “một người bạn” không rõ ai."},
                {"tag": "05", "head": "Quá dài hoặc quá ngắn",
                 "body": "Dưới 400 chữ là thiếu ý; trên 700 chữ là loãng và dễ sai chính tả."},
                {"tag": "06", "head": "Không có lời hẹn",
                 "body": "Kết bài bằng câu khẳng định chung chung thay vì một lời mời cụ thể."},
            ],
        },
        narration=(
            "Sáu lỗi làm mất điểm bài viết. Lỗi một: lạc sang văn bàn luận — viết khô khan, không có người "
            "nghe, không có lời mời. Lỗi hai: giọng lên lớp — ta phải, ai cũng biết, đừng bao giờ. Người "
            "đọc sẽ đóng cửa lại ngay. Lỗi ba: thiếu luận điểm nguyên nhân, chỉ kể biểu hiện rồi đề xuất giải "
            "pháp. Lỗi bốn: bằng chứng sáo rỗng, danh ngôn, số liệu vô căn cứ, chuyện một người bạn không rõ "
            "ai. Lỗi năm: quá dài hoặc quá ngắn. Dưới bốn trăm chữ là thiếu ý; trên bảy trăm chữ là loãng và "
            "dễ sai chính tả. Lỗi sáu: không có lời hẹn ở kết bài. Sáu lỗi này, các em có thể tự kiểm tra "
            "bài mình trong ba phút cuối. Chỉ cần đọc lại và hỏi: bài mình có mắc lỗi nào trong sáu lỗi này "
            "không? Nếu có, sửa ngay, vì mỗi lỗi tương ứng với một phần tư điểm."
        ),
    ))

    S.append(Scene(
        id="06-recap", kind="recap", chapter=CHAPTER, section="VIẾT",
        params={
            "kicker": "TÓM TẮT CHẶNG 6", "title": "Bốn điểm của phần Viết",
            "right": "TỔNG KẾT",
            "items": [
                {"no": "01", "title": "Đúng kiểu bài", "detail": "Thuyết phục, không bàn luận; có người nghe."},
                {"no": "02", "title": "Đúng cấu trúc", "detail": "Mở – thân – kết; bốn luận điểm thân bài."},
                {"no": "03", "title": "Đúng giọng", "detail": "Mình và bạn; thấu hiểu trước, đề xuất sau."},
                {"no": "04", "title": "Đúng độ dài", "detail": "500–600 chữ; mở 60–80, thân 380–450, kết 50–70."},
            ],
        },
        narration=(
            "Tổng kết chặng sáu. Bốn điểm của phần viết nằm ở bốn chữ đúng. Đúng kiểu bài: thuyết phục, không "
            "phải bàn luận, có người nghe. Đúng cấu trúc: mở, thân, kết, với bốn luận điểm ở thân bài. Đúng "
            "giọng: mình và bạn, thấu hiểu trước, đề xuất sau. Đúng độ dài: năm trăm đến sáu trăm chữ. Bốn "
            "chữ đúng ấy là tấm bản đồ để em không bị lạc trong ba mươi lăm phút viết bài. Ở chặng tiếp "
            "theo, chúng ta sẽ đọc trọn một bài viết mẫu hoàn chỉnh, rồi tự chấm nó bằng bảng tiêu chí. Đó là "
            "cách tốt nhất để chuẩn bị cho chính bài viết của mình."
        ),
    ))
    return S

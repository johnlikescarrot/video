"""Bài viết 4,0 điểm — phần 2: dàn ý chi tiết và bài mẫu đọc chậm."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("writing2", "Viết · Dàn ý & bài mẫu", 15, [
    divider(
        "15", "Dàn ý và bài mẫu",
        "Một bài viết 4,0 điểm được dựng từ một dàn ý 5 phần. Khi dàn ý đã chắc, viết chỉ còn là việc chọn câu chữ — "
        "và câu chữ có thể học được.",
        ["Dàn ý 5 phần", "Mở bài 3 kiểu", "Thân bài từng đoạn", "Bài mẫu đầy đủ"],
        kicker="Chặng sáu · Viết 4,0 điểm", progress=0.4, header_right="DÀN Ý",
        narration=(
            "Một bài viết bốn điểm được dựng từ một dàn ý năm phần. Khi dàn ý đã chắc, viết chỉ còn là việc chọn câu chữ — "
            "và câu chữ có thể học được. Trong chặng này, ta dựng dàn ý chi tiết cho đề thuyết phục bạn từ bỏ thói quen trì hoãn, "
            "rồi đọc chậm một bài mẫu đầy đủ, khoảng năm trăm năm mươi chữ."
        ),
    ),
    steps(
        "Dàn ý 5 phần — khung xương của bài viết",
        [{"t": "Mở bài", "d": "Một tình huống bạn ấy thấy đúng về mình → nêu vấn đề: thói quen trì hoãn → mục đích: cùng nhau thay đổi.", "tag": "~70 chữ"},
         {"t": "Biểu hiện", "d": "Ba biểu hiện cụ thể: để bài sát hạn, nói “mai làm”, học đối phó. Mỗi biểu hiện một câu.", "tag": "~110 chữ"},
         {"t": "Nguyên nhân", "d": "Hai nguyên nhân: sợ thất bại (trì hoãn để khỏi phải thử) và không có điểm bắt đầu rõ ràng.", "tag": "~110 chữ"},
         {"t": "Hệ quả", "d": "Hai hệ quả: kiến thức hổng dần; lo lắng tăng lên dù thời gian trôi qua.", "tag": "~110 chữ"},
         {"t": "Giải pháp + kết", "d": "Ba cách khả thi (chia nhỏ, đặt giờ bắt đầu, có người cùng học) + lời mời nhẹ, khích lệ.", "tag": "~140 chữ"}],
        note="Năm phần, khoảng 540 chữ. Đây là dàn ý em có thể dùng lại cho bất kỳ đề “từ bỏ một thói quen” nào.",
        note_label="Dùng lại", progress=0.402, header_right="DÀN Ý 5 PHẦN",
        narration=(
            "Dàn ý năm phần, khung xương của bài viết. Mở bài khoảng bảy mươi chữ: một tình huống bạn ấy thấy đúng về mình, "
            "rồi nêu vấn đề là thói quen trì hoãn, rồi mục đích là cùng nhau thay đổi. "
            "Biểu hiện khoảng một trăm mười chữ: ba biểu hiện cụ thể — để bài sát hạn, nói mai làm, học đối phó; mỗi biểu hiện một câu. "
            "Nguyên nhân khoảng một trăm mười chữ: hai nguyên nhân — sợ thất bại, vì trì hoãn để khỏi phải thử; và không có điểm bắt đầu rõ ràng. "
            "Hệ quả khoảng một trăm mười chữ: kiến thức hổng dần, và lo lắng tăng lên dù thời gian trôi qua. "
            "Giải pháp và kết khoảng một trăm bốn mươi chữ: ba cách khả thi — chia nhỏ, đặt giờ bắt đầu, có người cùng học — "
            "rồi một lời mời nhẹ, khích lệ. Năm phần, khoảng năm trăm bốn mươi chữ."
        ),
    ),
    explain(
        "Ba kiểu mở bài — và kiểu nào hợp với đề này",
        body=["Mở bài chiếm ít chữ nhưng quyết định ấn tượng đầu. Với đề thuyết phục một người bạn, có ba kiểu mở thường dùng."],
        numbered=[
            "**Kiểu tình huống (khuyên dùng):** kể lại một cảnh bạn ấy đang trì hoãn — “Tối qua, mình thấy bạn vẫn còn mở vở, nhưng mắt đã dán vào điện thoại.”",
            "**Kiểu đặt câu hỏi:** “Có bao giờ bạn tự hứa ‘mai làm’ rồi để đến sáng hôm sau mới nhớ ra không?” — hỏi nhẹ, không chất vấn.",
            "**Kiểu trích dẫn:** mở bằng một câu nói ngắn về thời gian — chỉ dùng khi em chắc chắn nguồn.",
        ],
        callout={"label": "Kiểu không nên dùng",
                 "text": "“Trong xã hội ngày nay, vấn đề trì hoãn đang trở nên phổ biến…” — câu mở sáo, không có bạn ấy trong đó, "
                         "và đặt người đọc vào vị trí bị giảng bài."},
        aside={"label": "Cấu trúc mở bài", "bullets": [
            "1 câu tình huống",
            "1 câu nêu thói quen",
            "1 câu nêu mục đích",
            "→ 3 câu, ~70 chữ"]},
        kicker="Mở bài", progress=0.404, header_right="MỞ BÀI",
        narration=(
            "Ba kiểu mở bài, và kiểu nào hợp với đề này. Mở bài chiếm ít chữ nhưng quyết định ấn tượng đầu. "
            "Kiểu tình huống, khuyên dùng: kể lại một cảnh bạn ấy đang trì hoãn — tối qua, mình thấy bạn vẫn còn mở vở, "
            "nhưng mắt đã dán vào điện thoại. Kiểu đặt câu hỏi: có bao giờ bạn tự hứa mai làm rồi để đến sáng hôm sau "
            "mới nhớ ra không — hỏi nhẹ, không chất vấn. Kiểu trích dẫn: mở bằng một câu nói ngắn về thời gian, "
            "chỉ dùng khi em chắc chắn nguồn. Kiểu không nên dùng: trong xã hội ngày nay, vấn đề trì hoãn đang trở nên phổ biến — "
            "câu mở sáo, không có bạn ấy trong đó."
        ),
    ),
    explain(
        "Thân bài — **biểu hiện** viết thế nào cho cụ thể",
        body=["Đoạn biểu hiện là chỗ dễ viết chung chung nhất. Cách tránh: mỗi biểu hiện phải có **một tình huống**, "
              "**một thời điểm**, và nếu được, **một chi tiết nghe được/thấy được**."],
        bullets=[
            "**Để bài tập đến sát hạn:** “bài tập về nhà nằm trong cặp đến chín giờ tối bạn mới mở ra”.",
            "**Nói “mai làm”:** “mỗi lần định bắt đầu, bạn lại nói câu ấy — và câu ấy đã thành một thói quen nhỏ.”",
            "**Học đối phó:** “bạn học trong ba mươi phút trước giờ kiểm tra, rồi quên gần hết sau một tuần”.",
        ],
        callout={"label": "Dấu hiệu của một biểu hiện tốt",
                 "text": "Người đọc có thể **hình dung**. Nếu câu của em có thể thay bằng bất kỳ học sinh nào, nó chưa đủ cụ thể."},
        kicker="Biểu hiện", progress=0.406, header_right="BIỂU HIỆN",
        narration=(
            "Thân bài, đoạn biểu hiện viết thế nào cho cụ thể. Đoạn biểu hiện là chỗ dễ viết chung chung nhất. "
            "Cách tránh: mỗi biểu hiện phải có một tình huống, một thời điểm, và nếu được, một chi tiết nghe được hoặc thấy được. "
            "Để bài tập đến sát hạn: bài tập về nhà nằm trong cặp đến chín giờ tối bạn mới mở ra. "
            "Nói mai làm: mỗi lần định bắt đầu, bạn lại nói câu ấy — và câu ấy đã thành một thói quen nhỏ. "
            "Học đối phó: bạn học trong ba mươi phút trước giờ kiểm tra, rồi quên gần hết sau một tuần. "
            "Dấu hiệu của một biểu hiện tốt: người đọc có thể hình dung. Nếu câu của em có thể thay bằng bất kỳ học sinh nào, nó chưa đủ cụ thể."
        ),
    ),
    explain(
        "Nguyên nhân và hệ quả — **hai cặp đối xứng**",
        body=["Đoạn nguyên nhân và đoạn hệ quả thường được viết rời rạc. Cách làm cho bài chặt hơn: đặt chúng thành hai cặp đối xứng, "
              "mỗi cặp đi từ nguyên nhân đến hệ quả."],
        numbered=[
            "**Cặp 1: sợ thất bại → trốn tránh.** Trì hoãn là cách để khỏi phải thử — vì nếu không thử, mình chưa thất bại. Hệ quả: càng trì hoãn, càng sợ.",
            "**Cặp 2: không có điểm bắt đầu → mất trật tự.** Bài quá lớn, không biết bắt đầu từ đâu, nên chọn… không bắt đầu. Hệ quả: kiến thức hổng dần, lo lắng tăng.",
            "**Cặp 3 (nếu còn chỗ): so sánh với bạn bè → tự ti.** Hệ quả: học trong sợ hãi, học để bằng người khác, không để hiểu.",
        ],
        callout={"label": "Một câu nối cho cả hai đoạn",
                 "text": "“Trì hoãn không phải một sự lười biếng — nó là một cách tự vệ, và cách tự vệ ấy lại gây ra điều mình sợ nhất.”"},
        kicker="Nguyên nhân & hệ quả", progress=0.408, header_right="NGUYÊN NHÂN",
        narration=(
            "Nguyên nhân và hệ quả — hai cặp đối xứng. Đoạn nguyên nhân và đoạn hệ quả thường được viết rời rạc. "
            "Cách làm cho bài chặt hơn: đặt chúng thành hai cặp đối xứng, mỗi cặp đi từ nguyên nhân đến hệ quả. "
            "Cặp một: sợ thất bại dẫn đến trốn tránh. Trì hoãn là cách để khỏi phải thử, vì nếu không thử, mình chưa thất bại. "
            "Hệ quả: càng trì hoãn, càng sợ. Cặp hai: không có điểm bắt đầu dẫn đến mất trật tự. Bài quá lớn, "
            "không biết bắt đầu từ đâu, nên chọn không bắt đầu. Hệ quả: kiến thức hổng dần, lo lắng tăng. "
            "Một câu nối cho cả hai đoạn: trì hoãn không phải một sự lười biếng — nó là một cách tự vệ, "
            "và cách tự vệ ấy lại gây ra điều mình sợ nhất."
        ),
    ),
    explain(
        "Giải pháp — **ba cách khả thi**, không phải ba lời khuyên",
        body=["Giải pháp chỉ thuyết phục nếu nó **có thể làm ngay trong tuần này**. Ba cách dưới đây đều nhỏ, rõ, và đo được."],
        bullets=[
            "**Chia nhỏ đến mức không thể từ chối:** “thay vì ngồi hai tiếng, bạn bắt đầu bằng mười phút, chỉ một trang vở”.",
            "**Đặt giờ bắt đầu, không đặt giờ kết thúc:** “bảy giờ ba mươi tối, mình đặt điện thoại ở phòng khác và mở vở ra thôi”.",
            "**Có người cùng bắt đầu:** “mình và bạn hẹn nhau mười phút đầu, chỉ mười phút, rồi ai làm việc nấy”.",
        ],
        callout={"label": "Câu kết mẫu",
                 "text": "“Mình không muốn bạn thay đổi vì mình nói. Mình chỉ muốn bạn thử một lần: mười phút tối nay. "
                         "Nếu bạn thấy nhẹ hơn — thì tuần sau mình lại thử tiếp cùng nhau.”"},
        aside={"label": "Ba cách", "bullets": [
            "Chia nhỏ: 10 phút",
            "Đặt giờ bắt đầu",
            "Hẹn cùng bắt đầu"]},
        kicker="Giải pháp", progress=0.41, header_right="GIẢI PHÁP",
        narration=(
            "Giải pháp — ba cách khả thi, không phải ba lời khuyên. Giải pháp chỉ thuyết phục nếu nó có thể làm ngay trong tuần này. "
            "Chia nhỏ đến mức không thể từ chối: thay vì ngồi hai tiếng, bạn bắt đầu bằng mười phút, chỉ một trang vở. "
            "Đặt giờ bắt đầu, không đặt giờ kết thúc: bảy giờ ba mươi tối, mình đặt điện thoại ở phòng khác và mở vở ra thôi. "
            "Có người cùng bắt đầu: mình và bạn hẹn nhau mười phút đầu, chỉ mười phút, rồi ai làm việc nấy. "
            "Câu kết mẫu: mình không muốn bạn thay đổi vì mình nói; mình chỉ muốn bạn thử một lần, mười phút tối nay. "
            "Nếu bạn thấy nhẹ hơn, thì tuần sau mình lại thử tiếp cùng nhau."
        ),
    ),
    explain(
        "Bài mẫu đầy đủ — 560 chữ, đọc chậm từng đoạn",
        body=[
            "**Mở bài.** Tối qua, mình thấy bạn vẫn còn mở vở trên bàn, nhưng mắt đã dán vào màn hình điện thoại. "
            "Mình không nghĩ bạn lười — mình nghĩ bạn đang mệt, và đang trì hoãn một việc mà bạn biết là phải làm. "
            "Bài viết này không phải lời nhắc, mà là một lời mời: mình muốn cùng bạn thử từ bỏ thói quen ấy, bắt đầu từ tối nay.",
            "**Biểu hiện.** Thói quen ấy có ba dấu hiệu rất quen. Thứ nhất, bài tập về nhà nằm trong cặp đến chín giờ tối bạn mới mở ra. "
            "Thứ hai, mỗi lần định bắt đầu, bạn lại nói “mai làm” — và câu ấy đã thành một thói quen nhỏ, dễ nói hơn “bắt đầu bây giờ”. "
            "Thứ ba, bạn học đối phó: ba mươi phút trước giờ kiểm tra, rồi quên gần hết sau một tuần.",
            "**Nguyên nhân.** Nhưng trì hoãn không phải là lười. Thường thì nó bắt đầu từ sợ thất bại: nếu chưa thử, mình chưa thất bại. "
            "Và nó cũng bắt đầu từ việc không có điểm bắt đầu rõ ràng: bài quá lớn, không biết cầm cái gì trước, nên mình chọn… không cầm gì cả.",
            "**Hệ quả.** Cái khó là sợ hãi ấy lại lớn lên theo thời gian. Càng trì hoãn, kiến thức càng hổng, và bạn càng thấy mình tụt lại — "
            "nên bạn càng sợ bắt đầu. Đó là một vòng tròn, và nó chỉ dừng lại khi mình bước vào, dù chỉ một bước nhỏ.",
            "**Giải pháp.** Vì thế, mình đề nghị ba việc, đều nhỏ và làm được ngay. Một, chia nhỏ đến mức không thể từ chối: mười phút, "
            "một trang vở, không hơn. Hai, đặt giờ bắt đầu thay vì giờ kết thúc: bảy giờ ba mươi, mình đặt điện thoại ở phòng khác và mở vở ra thôi. "
            "Ba, có người cùng bắt đầu: mình hẹn bạn mười phút đầu, chỉ mười phút, rồi ai làm việc nấy.",
            "**Kết bài.** Mình không muốn bạn thay đổi vì mình nói. Mình chỉ muốn bạn thử một lần: mười phút tối nay. "
            "Nếu bạn thấy nhẹ hơn, tuần sau mình lại thử tiếp cùng nhau. Bởi điều mình muốn không phải một người bạn học siêng hơn, "
            "mà một người bạn thấy việc học nhẹ hơn — và thấy mình không phải đi một mình.",
        ],
        kicker="Bài mẫu", progress=0.412, header_right="MẪU ĐẦY ĐỦ",
        narration=(
            "Bài mẫu đầy đủ, năm trăm sáu mươi chữ, đọc chậm từng đoạn. "
            "Mở bài. Tối qua, mình thấy bạn vẫn còn mở vở trên bàn, nhưng mắt đã dán vào màn hình điện thoại. "
            "Mình không nghĩ bạn lười — mình nghĩ bạn đang mệt, và đang trì hoãn một việc mà bạn biết là phải làm. "
            "Bài viết này không phải lời nhắc, mà là một lời mời: mình muốn cùng bạn thử từ bỏ thói quen ấy, bắt đầu từ tối nay. "
            "Biểu hiện. Thói quen ấy có ba dấu hiệu rất quen. Thứ nhất, bài tập về nhà nằm trong cặp đến chín giờ tối bạn mới mở ra. "
            "Thứ hai, mỗi lần định bắt đầu, bạn lại nói mai làm — và câu ấy đã thành một thói quen nhỏ, dễ nói hơn bắt đầu bây giờ. "
            "Thứ ba, bạn học đối phó: ba mươi phút trước giờ kiểm tra, rồi quên gần hết sau một tuần. "
            "Nguyên nhân. Nhưng trì hoãn không phải là lười. Thường thì nó bắt đầu từ sợ thất bại: nếu chưa thử, mình chưa thất bại. "
            "Và nó cũng bắt đầu từ việc không có điểm bắt đầu rõ ràng: bài quá lớn, không biết cầm cái gì trước, nên mình chọn không cầm gì cả. "
            "Hệ quả. Cái khó là sợ hãi ấy lại lớn lên theo thời gian. Càng trì hoãn, kiến thức càng hổng, và bạn càng thấy mình tụt lại — "
            "nên bạn càng sợ bắt đầu. Đó là một vòng tròn, và nó chỉ dừng lại khi mình bước vào, dù chỉ một bước nhỏ. "
            "Giải pháp. Vì thế, mình đề nghị ba việc, đều nhỏ và làm được ngay. Một, chia nhỏ đến mức không thể từ chối: mười phút, "
            "một trang vở, không hơn. Hai, đặt giờ bắt đầu thay vì giờ kết thúc: bảy giờ ba mươi, mình đặt điện thoại ở phòng khác "
            "và mở vở ra thôi. Ba, có người cùng bắt đầu: mình hẹn bạn mười phút đầu, chỉ mười phút, rồi ai làm việc nấy. "
            "Kết bài. Mình không muốn bạn thay đổi vì mình nói. Mình chỉ muốn bạn thử một lần: mười phút tối nay. "
            "Nếu bạn thấy nhẹ hơn, tuần sau mình lại thử tiếp cùng nhau. Bởi điều mình muốn không phải một người bạn học siêng hơn, "
            "mà một người bạn thấy việc học nhẹ hơn — và thấy mình không phải đi một mình."
        ),
        size=25,
    ),
    quote(
        "Một bài văn thuyết phục hay không ở chỗ nó có **một người nghe** — không phải một người bị giảng.",
        "NGUYÊN TẮC",
        note="Đọc lại bài mẫu: từ đầu đến cuối, chỉ có “mình” và “bạn”. Không có “giới trẻ”, không có “xã hội ngày nay”.",
        kicker="Chốt hạ", progress=0.416, header_right="CHỐT",
        narration=(
            "Một bài văn thuyết phục hay không ở chỗ nó có một người nghe — không phải một người bị giảng. "
            "Đọc lại bài mẫu: từ đầu đến cuối, chỉ có mình và bạn. Không có giới trẻ, không có xã hội ngày nay. "
            "Hãy thử viết lại mở bài của em bằng hai chữ mình và bạn."
        ),
        size=48,
    ),
], summary="Viết 2/3: dàn ý 5 phần, mở bài, biểu hiện/nguyên nhân/hệ quả, bài mẫu 560 chữ.")

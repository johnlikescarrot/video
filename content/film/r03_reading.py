"""Reel 3 — read the poem closely: three passes, form, images, movement."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, poem, quote, S, steps, table

STANZAS = [
    ["Mưa vừa khép cửa ngoài hiên,", "Mầm non nghiêng giọt, trời lên sắc ngà."],
    ["Mẹ hong một nhánh hương hoa,", "Bàn tay thơm đất đi qua tháng ngày."],
    ["Con nghe ngõ nhỏ đầy mây,", "Tiếng chim khâu nắng vào cây trước nhà."],
    ["Bậc thềm còn đọng phù sa,", "Dấu chân ai mở lối xa dịu dàng."],
    ["Mai dù gió cuốn mây ngàn,", "Xin gìn một hạt bình an trong lòng."],
]

REEL = Reel("reading", "Đọc ngữ liệu", 3, [
    divider(
        "03", "Đọc ngữ liệu",
        "Ba lượt đọc cho một bài thơ tám câu: lượt nghe để cảm, lượt nhìn để thấy, "
        "lượt hỏi để hiểu. Mỗi lượt có một việc phải làm.",
        ["Lượt nghe · cảm âm điệu", "Lượt nhìn · thấy hình ảnh", "Lượt hỏi · nối mạch cảm xúc"],
        kicker="Chặng ba · Đọc kĩ", progress=0.05, header_right="BA LƯỢT ĐỌC",
        narration=(
            "Bây giờ chúng ta đọc kĩ bài thơ. Một bài thơ chỉ có tám câu, nhưng đọc kĩ cần ba lượt. "
            "Lượt thứ nhất, nghe để cảm âm điệu. Lượt thứ hai, nhìn để thấy hình ảnh. "
            "Lượt thứ ba, hỏi để hiểu mạch cảm xúc. Ba lượt này biến việc đọc thành việc làm, "
            "và mỗi lượt để lại một dấu vết trên trang giấy của em."
        ),
    ),
    poem(
        "BẬC THỀM SAU MƯA",
        STANZAS,
        author="Ngữ liệu biên soạn cho đề luyện tập · thể lục bát biến thể",
        kicker="Lượt nghe",
        marginalia="Đọc to, chậm.\nNghe chỗ ngân của vần.\nĐừng vội hiểu nghĩa.",
        caption="Đọc trọn một lượt, không dừng lại ở từ khó.",
        progress=0.055, header_right="TOÀN VĂN",
        narration=(
            "Lượt nghe. Em hãy đọc to, chậm, trọn bài thơ. "
            "Mưa vừa khép cửa ngoài hiên, mầm non nghiêng giọt, trời lên sắc ngà. "
            "Mẹ hong một nhánh hương hoa, bàn tay thơm đất đi qua tháng ngày. "
            "Con nghe ngõ nhỏ đầy mây, tiếng chim khâu nắng vào cây trước nhà. "
            "Bậc thềm còn đọng phù sa, dấu chân ai mở lối xa dịu dàng. "
            "Mai dù gió cuốn mây ngàn, xin gìn một hạt bình an trong lòng. "
            "Đọc một lượt, không dừng ở từ khó. Chỉ cần nghe chỗ ngân của vần, "
            "chỗ lắng của nhịp, và cảm giác êm như lời ru mà bài thơ mang lại."
        ),
        size=34, tail=1.3,
    ),
    explain(
        "Lượt nhìn — ba tầng hình ảnh xếp lên nhau",
        body=["Bài thơ đi từ **ngoài hiên** vào **trong nhà**, rồi từ **nhà** ra **ngõ**, "
              "và cuối cùng dừng ở **trong lòng**. Đó không phải một danh sách hình ảnh rời rạc, "
              "mà là một đường đi của cái nhìn: từ thiên nhiên, qua bàn tay mẹ, đến tâm hồn người con."],
        numbered=[
            "**Tầng thiên nhiên sau mưa:** mưa khép cửa, mầm non nghiêng giọt, trời sắc ngà, ngõ nhỏ đầy mây, phù sa trên bậc thềm.",
            "**Tầng bàn tay con người:** mẹ hong hương hoa, bàn tay thơm đất đi qua tháng ngày, dấu chân ai mở lối.",
            "**Tầng tâm hồn:** con nghe, tiếng chim khâu nắng, và lời nhắn cuối cùng — xin gìn một hạt bình an.",
        ],
        callout={"label": "Mẹo đọc thơ ngắn",
                 "text": "Đếm số hình ảnh, rồi **xếp chúng theo không gian**. Một bài thơ ngắn thường "
                         "có một đường đi — tìm được đường đi ấy là tìm được mạch cảm xúc."},
        aside={"label": "Dấu vết để lại", "bullets": [
            "Gạch chân mọi động từ: khép, hong, đi, nghe, khâu, mở.",
            "Khoanh các từ chỉ nơi chốn: hiên, nhà, ngõ, thềm, lòng.",
            "Đánh dấu câu chốt: câu thơ mang lời nhắn."]},
        kicker="Lượt nhìn", progress=0.06, header_right="HÌNH ẢNH",
        narration=(
            "Lượt nhìn. Bài thơ không có nhiều hình ảnh, nhưng các hình ảnh xếp lên nhau thành ba tầng. "
            "Tầng thứ nhất là thiên nhiên sau mưa: mưa vừa khép cửa, mầm non nghiêng giọt, trời lên sắc ngà, "
            "ngõ nhỏ đầy mây, phù sa còn đọng trên bậc thềm. Tầng thứ hai là bàn tay con người: mẹ hong hương hoa, "
            "bàn tay thơm đất, dấu chân ai mở lối. Tầng thứ ba là tâm hồn: con nghe, tiếng chim khâu nắng, "
            "và lời nhắn cuối cùng. Mẹo nhỏ: hãy đếm số hình ảnh rồi xếp chúng theo không gian. "
            "Đường đi ấy chính là mạch cảm xúc của bài thơ."
        ),
    ),
    explain(
        "Lượt hỏi — mạch cảm xúc đi từ đâu đến đâu",
        body=["Cảm xúc trong bài không đứng yên. Nó **lắng lại** ở hai dòng đầu, **ấm lên** khi bàn tay mẹ xuất hiện, "
              "**mở ra** cùng tiếng chim và con ngõ, rồi **chùng xuống** thành một lời nhắn ở khổ cuối."],
        bullets=[
            "Khổ 1 — **tĩnh**: mưa vừa tạnh, không gian sạch, sáng, như vừa được lau lại.",
            "Khổ 2 — **ấm**: bàn tay mẹ làm việc nhỏ, nhưng đi qua được tháng ngày.",
            "Khổ 3 — **mở**: con nghe, ngõ đầy mây, tiếng chim làm sống lại cây trước nhà.",
            "Khổ 4 — **xa**: dấu chân mở một lối xa, dịu dàng — nỗi nhớ bắt đầu.",
            "Khổ 5 — **giữ**: xin gìn một hạt bình an, một mong ước nhỏ mà bền.",
        ],
        aside={"label": "Câu hỏi tự đặt", "bullets": [
            "Bài thơ kết thúc bằng từ nào? Vì sao là “lòng”?",
            "Nếu bỏ khổ 2, bài thơ mất gì?",
            "Hình ảnh nào xuất hiện hai lần trong bài?"]},
        callout={"label": "Đọc được mạch, viết được bài",
                 "text": "Mọi câu hỏi thông hiểu đều bắt đầu từ mạch cảm xúc này. Trả lời được "
                         "“cảm xúc đi từ đâu đến đâu”, em có sẵn khung cho ba câu 2 điểm."},
        kicker="Lượt hỏi", progress=0.065, header_right="MẠCH CẢM XÚC",
        narration=(
            "Lượt hỏi. Cảm xúc trong bài không đứng yên. Hai dòng đầu, cảm xúc lắng lại: không gian sau mưa "
            "sạch và sáng như vừa được lau. Khổ hai, cảm xúc ấm lên khi bàn tay mẹ xuất hiện — một việc nhỏ, "
            "nhưng đi qua được tháng ngày. Khổ ba mở ra: con nghe, ngõ đầy mây, tiếng chim làm sống lại cây trước nhà. "
            "Khổ bốn đẩy cái nhìn ra xa bằng dấu chân mở một lối xa dịu dàng. Và khổ cuối chùng xuống thành một lời nhắn: "
            "xin gìn một hạt bình an. Từ tĩnh, đến ấm, đến mở, đến xa, rồi giữ — đó là mạch của bài thơ. "
            "Đọc được mạch này, em đã có khung cho mọi câu hỏi thông hiểu."
        ),
    ),
    table(
        "Nhìn hình thức: bài thơ được làm bằng gì?",
        ["Yếu tố", "Biểu hiện trong bài", "Gợi điều gì"],
        [["Thể thơ", "Lục bát biến thể: cặp 6–8 là trục, có dòng ngắt 7 chữ", "Giọng kể êm, gần lời ru"],
         ["Vần", "hiên – lên, hoa – qua, mây – cây, sa – xa, ngàn – an", "Vần chân nối các khổ thành một mạch"],
         ["Nhịp", "Chủ yếu nhịp chẵn 2/2/2, 4/4; có chỗ ngắt 3/4", "Nhịp đều như bước chân trên thềm"],
         ["Đối", "Bàn tay thơm đất / đi qua tháng ngày", "Cái hữu hình nâng đỡ cái vô hình"],
         ["Nhân hóa", "Tiếng chim khâu nắng vào cây", "Sự vật làm việc của người"]],
        colw=[0.16, 0.5, 0.34],
        kicker="Công cụ", progress=0.07, header_right="HÌNH THỨC",
        narration=(
            "Nhìn hình thức. Bài thơ được làm bằng lục bát biến thể: cặp sáu, tám là trục, và một số dòng được ngắt "
            "thành bảy chữ. Vần chân nối các khổ thành một mạch: hiên với lên, hoa với qua, mây với cây, sa với xa, "
            "ngàn với an. Nhịp chủ yếu là nhịp chẵn hai, hai, hai hoặc bốn, bốn, đều như bước chân trên thềm. "
            "Có một phép đối rất đẹp: bàn tay thơm đất, đi qua tháng ngày — cái hữu hình nâng đỡ cái vô hình. "
            "Và có một hình ảnh nhân hóa sẽ là trung tâm của câu bảy: tiếng chim khâu nắng vào cây. "
            "Nhìn hình thức như vậy, em đã có sẵn chất liệu cho sáu câu nhận biết."
        ),
    ),
    compare(
        "Hai cách đọc một câu thơ",
        [{"h": "Đọc nghĩa", "sub": "Câu trả lời dừng ở đây thì mới đủ điểm biết",
          "accent": (91, 107, 120),
          "items": ["Hiểu sự việc: mưa tạnh, mầm non nghiêng giọt, trời sáng màu ngà.",
                    "Trả lời được câu hỏi: bài thơ nói về điều gì?",
                    "Chạm tầng thông tin: ai, làm gì, ở đâu, khi nào."]},
         {"h": "Đọc vẻ đẹp", "sub": "Câu trả lời cần tới đây mới đủ điểm hiểu",
          "accent": (166, 64, 43),
          "items": ["Hiểu cách nói: *khép cửa*, *khâu nắng* — vật được trao hành động của người.",
                    "Trả lời được câu hỏi: cách nói ấy gợi thêm điều gì?",
                    "Chạm tầng thẩm mĩ: một hành động nhỏ làm sự vật sống dậy."]}],
        kicker="Kĩ năng", progress=0.075, header_right="HAI CÁCH ĐỌC",
        narration=(
            "Trước khi vào câu hỏi, ta phân biệt hai cách đọc một câu thơ. Đọc nghĩa là hiểu sự việc và trả lời câu hỏi "
            "bài thơ nói về điều gì. Đọc vẻ đẹp là hiểu cách nói và trả lời câu hỏi cách nói ấy gợi thêm điều gì. "
            "Câu hỏi nhận biết chỉ cần đọc nghĩa; câu hỏi thông hiểu bắt buộc phải đọc vẻ đẹp. "
            "Nhiều bạn mất điểm không phải vì không biết, mà vì đọc nghĩa ở một câu hỏi đòi đọc vẻ đẹp."
        ),
        compact=True,
    ),
], summary="Ba lượt đọc bài thơ: nghe, nhìn, hỏi — kèm bảng hình thức.")

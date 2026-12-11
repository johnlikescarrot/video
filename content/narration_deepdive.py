"""Deep-dive companion pages for every reading question.

Each question gets one or two extra pages that go past the model answer:
what the marker is looking for, a second way to open the answer, the exact
wording worth memorising, and a check question. This is the part that keeps
the lesson honest over a long running time instead of padding.
"""
from __future__ import annotations


DEEPDIVES: dict[int, list[dict]] = {
    1: [
        {"kind": "bullets", "eyebrow": "CÂU 1 · ĐÀO SÂU",
         "title": "Ba cách nói về thể thơ, ba mức điểm",
         "items": [
             "Mức 1 — chỉ nêu: “bài thơ viết theo thể thơ năm chữ”",
             "Mức 2 — nêu kèm căn cứ: “mỗi câu năm chữ, toàn bài sáu khổ”",
             "Mức 3 — nêu kèm nhận xét: thể năm chữ gần với dân ca miền Trung, nhịp 2/3 và 3/2",
             "Điểm tối đa: đủ thể thơ + bố cục, mỗi ý có dẫn chứng hình thức",
         ],
         "narration": (
             "Tôi muốn chỉ cho các em thấy ba mức của cùng một câu trả lời, để các em tự chọn mình đang "
             "viết ở mức nào. Mức thấp nhất là chỉ nêu: bài thơ viết theo thể thơ năm chữ. Mức này đúng "
             "nhưng chỉ đạt khoảng một nửa số điểm của ý thể thơ, vì đề yêu cầu xác định, và xác định thì "
             "cần căn cứ. Mức thứ hai là nêu kèm căn cứ: mỗi câu thơ đều có năm chữ, toàn bài gồm sáu "
             "khổ. Đây là mức an toàn, đủ điểm. Mức thứ ba, dành cho những em muốn lấy trọn điểm và tạo "
             "ấn tượng: nêu kèm một nhận xét ngắn rằng thể thơ năm chữ rất gần với dân ca miền Trung, và "
             "nhịp thơ chủ yếu là hai trên ba hoặc ba trên hai. Chỉ thêm một câu như vậy, nhưng nó cho "
             "thấy các em không học vẹt. Các em lưu ý: đây là câu không phẩy năm điểm, nên câu trả lời "
             "không nên dài quá nửa trang. Chỉ cần ba câu, nhưng mỗi câu phải có việc của nó."
         )},
        {"kind": "statement", "eyebrow": "CÂU 1 · TỰ KIỂM TRA",
         "title": "Bỏ sách, viết trong 90 giây: thể thơ và bố cục của Mùa xuân nho nhỏ.",
         "support": "Nếu chỉ nêu tên thể thơ, bạn đang bỏ mất một nửa điểm của ý đó.",
         "narration": (
             "Bây giờ các em hãy dừng video và tự viết. Đề bài rất ngắn: thể thơ và bố cục của bài thơ "
             "Mùa xuân nho nhỏ. Các em có chín mươi giây. Hãy viết ra giấy như đang thi thật, có mở đầu "
             "bằng cách nhắc lại đề, có dẫn chứng, có kết. Khi viết xong, hãy tự chấm theo ba mức tôi "
             "vừa trình bày: có nêu thể thơ chưa, có nêu căn cứ chưa, có nhận xét chưa, có đủ bốn phần "
             "bố cục chưa. Đây là cách ôn tập có hiệu quả nhất, vì tay các em nhớ tốt hơn tai các em rất "
             "nhiều. Nếu các em đang nghe video lần đầu, hãy làm bài tập này ngay bây giờ. Chín mươi giây "
             "là đủ để biết mình còn thiếu gì."
         )},
    ],
    2: [
        {"kind": "bullets", "eyebrow": "CÂU 2 · CÁCH CHỌN HÌNH ẢNH",
         "title": "Đừng liệt kê mười hình ảnh. Hãy chọn bốn, và nói sâu bốn.",
         "items": [
             "Nhóm 1 — hình ảnh thiên nhiên: hoa tím biếc, dòng sông xanh, giọt long lanh",
             "Nhóm 2 — hình ảnh con người: người cầm súng, người ra đồng, lộc",
             "Nhóm 3 — hình ảnh khái quát: đất nước như vì sao",
             "Nhóm 4 — hình ảnh biểu tượng: mùa xuân nho nhỏ, nốt trầm xao xuyến",
         ],
         "narration": (
             "Với câu hỏi chỉ ra từ ngữ, hình ảnh tiêu biểu, rất nhiều em liệt kê cả chục hình ảnh rồi "
             "dừng. Cách làm ấy không sai, nhưng nó không được điểm cao, vì đề yêu cầu nêu tác dụng và "
             "mười hình ảnh thì không thể nói sâu được hình ảnh nào. Tôi đề nghị một cách khác: chọn bốn "
             "hình ảnh theo bốn nhóm, mỗi nhóm một đại diện, và với mỗi hình ảnh, viết trọn một câu về "
             "tác dụng. Nhóm một là hình ảnh thiên nhiên: hoa tím biếc trên dòng sông xanh, cho thấy một "
             "bức tranh mùa xuân trong trẻo và hòa sắc. Nhóm hai là hình ảnh con người: người cầm súng và "
             "người ra đồng với lộc, cho thấy mùa xuân của lao động và bảo vệ. Nhóm ba là hình ảnh khái "
             "quát: đất nước như vì sao, cho thấy niềm tin vào tương lai. Nhóm bốn là hình ảnh biểu tượng: "
             "mùa xuân nho nhỏ và nốt trầm, cho thấy khát vọng cống hiến. Bốn nhóm ấy cũng là bốn chặng "
             "cảm xúc của bài thơ. Khi câu trả lời có cấu trúc, người chấm đọc rất nhanh và thấy ngay là "
             "bạn hiểu bài, chứ không phải học thuộc."
         )},
        {"kind": "compare", "eyebrow": "CÂU 2 · TRƯỚC VÀ SAU KHI SỬA",
         "title": "Cùng một ý, hai cách viết, hai mức điểm",
         "left_title": "Cách viết yếu",
         "left_items": [
             "“Bài thơ có nhiều hình ảnh đẹp như bông hoa, dòng sông, con chim”",
             "“Những hình ảnh này làm bài thơ hay hơn, sinh động hơn”",
             "Không trích dẫn, không gắn với tư tưởng của bài",
         ],
         "right_title": "Cách viết ăn điểm",
         "right_items": [
             "“Hình ảnh ‘một bông hoa tím biếc’ giữa ‘dòng sông xanh’ gợi bức tranh mùa xuân hài hòa sắc màu”",
             "“Đặt sau đảo ngữ ‘mọc’, hình ảnh ấy trở thành một sự sống đang vươn lên”",
             "“Từ đó, tác giả thể hiện tình yêu thiên nhiên và mở ra mạch cảm xúc của cả bài”",
         ],
         "narration": (
             "Tôi đưa ra một cặp so sánh để các em thấy rõ sự khác biệt. Bên trái là cách viết rất phổ "
             "biến: bài thơ có nhiều hình ảnh đẹp như bông hoa, dòng sông, con chim, và những hình ảnh này "
             "làm bài thơ hay hơn, sinh động hơn. Cách viết này có ba lỗi: một là liệt kê mà không phân "
             "tích, hai là nêu tác dụng bằng câu chung chung, ba là không gắn với tư tưởng của bài. Bên "
             "phải là cách viết ăn điểm: hình ảnh một bông hoa tím biếc giữa dòng sông xanh gợi bức tranh "
             "mùa xuân hài hòa sắc màu; đặt sau đảo ngữ mọc, hình ảnh ấy trở thành một sự sống đang vươn "
             "lên; từ đó, tác giả thể hiện tình yêu thiên nhiên và mở ra mạch cảm xúc của cả bài. Các em "
             "thấy khác biệt chưa? Cách thứ hai chỉ dùng ba câu, nhưng mỗi câu đều làm một việc: gọi tên, "
             "phân tích, khái quát. Đây là công thức tôi muốn các em học thuộc: gọi tên, phân tích, khái "
             "quát. Ba bước, cho mọi hình ảnh, ở mọi câu hỏi."
         )},
    ],
    3: [
        {"kind": "bullets", "eyebrow": "CÂU 3 · TỪ VẦN ĐẾN NHẠC ĐIỆU",
         "title": "Vần và nhịp không phải kỹ thuật khô khan — chúng là cảm xúc",
         "items": [
             "Vần bằng kéo dài: “bình — mình — tình” tạo âm hưởng ngân nga, đằm thắm",
             "Vần trắc đóng lại: “hát” và “Huế” ở hai đầu khổ cuối như hai nhịp phách",
             "Nhịp 2/3 nhấn vào chủ thể: “Mọc / giữa dòng sông xanh”",
             "Nhịp 3/2 nhấn vào đối tượng: “Mùa xuân / người cầm súng”",
         ],
         "narration": (
             "Câu hỏi về vần và nhịp thường bị coi là khô khan, nên tôi muốn chỉ ra rằng chúng chính là "
             "cảm xúc. Hãy nhìn khổ cuối. Ba chữ bình, mình, tình nối tiếp nhau, đều là thanh bằng. Thanh "
             "bằng thì mở, thì ngân, thì kéo dài. Đọc lên, các em sẽ thấy giọng mình tự động chậm lại và "
             "ngân nga. Đó không phải ngẫu nhiên, đó là tác dụng của vần bằng. Ngược lại, chữ hát ở câu "
             "đầu khổ cuối và chữ Huế ở câu kết đều là thanh trắc. Thanh trắc thì đóng, thì dứt. Và ở vị "
             "trí đầu và cuối khổ, chúng hoạt động như hai nhịp phách, đúng như hình ảnh nhịp phách tiền "
             "đất Huế. Về nhịp, một câu năm chữ có thể ngắt hai trên ba hoặc ba trên hai, và sự lựa chọn "
             "ấy thay đổi chỗ nhấn. Mọc, giữa dòng sông xanh: nhịp hai trên ba, nhấn vào chữ mọc, tức là "
             "nhấn vào hành động của sự sống. Mùa xuân, người cầm súng: nhịp ba trên hai, nhấn vào mùa "
             "xuân, tức là nhấn vào đối tượng. Các em thấy không: nhịp không chỉ là cách đọc, nhịp là cách "
             "tác giả chọn cho chúng ta nhìn vào đâu."
         )},
        {"kind": "statement", "eyebrow": "CÂU 3 · MỘT BẪY NHỎ",
         "title": "Đề dùng chữ “phân tích”, không phải “chỉ ra”. Đừng dừng ở việc liệt kê.",
         "support": "Vần + nhịp → nhạc điệu → cảm xúc. Chuỗi ba bước này là câu trả lời hoàn chỉnh.",
         "narration": (
             "Có một bẫy nhỏ mà rất nhiều em sập vào ở câu này. Đề dùng chữ phân tích, chứ không phải chỉ "
             "ra. Chỉ ra thì dừng ở việc liệt kê vần nào, nhịp nào. Phân tích thì phải đi thêm hai bước: "
             "vần và nhịp ấy tạo ra nhạc điệu gì, và nhạc điệu ấy góp phần thể hiện cảm xúc gì. Vì vậy, "
             "câu trả lời hoàn chỉnh luôn có chuỗi ba bước: vần và nhịp, rồi nhạc điệu, rồi cảm xúc. Ví "
             "dụ: bài thơ gieo vần chân linh hoạt, nhịp hai trên ba và ba trên hai luân phiên, tạo nên "
             "một nhạc điệu trong sáng, gần gũi với dân ca, và nhạc điệu ấy góp phần thể hiện sự biến đổi "
             "của mạch cảm xúc, từ say sưa đến hối hả, từ trầm lắng đến thiết tha. Một câu như vậy là đủ "
             "cho điểm tối đa của câu không phẩy năm điểm này, và nó chỉ dài khoảng bốn dòng. Các em hãy "
             "học chuỗi ba bước ấy, vì nó dùng được cho mọi câu hỏi về hình thức nghệ thuật trong thơ."
         )},
    ],
    4: [
        {"kind": "compare", "eyebrow": "CÂU 4 · PHÂN BIỆT HAI KHÁI NIỆM",
         "title": "Nhân vật trữ tình là người nói. Đối tượng trữ tình là người được nói tới.",
         "left_title": "Nhân vật trữ tình",
         "left_items": [
             "Là chủ thể đang bộc lộ cảm xúc trong bài thơ",
             "Dấu hiệu: đại từ “tôi”, “ta”; lời tự nhủ, lời nguyện",
             "Ở đây: cái tôi của nhà thơ trước mùa xuân và cuộc đời",
         ],
         "right_title": "Đối tượng trữ tình",
         "right_items": [
             "Là cái được hướng tới, được bộc lộ cảm xúc về",
             "Dấu hiệu: những gì được miêu tả, được ca ngợi, được dâng tặng",
             "Ở đây: mùa xuân, đất nước, con người, cuộc đời",
         ],
         "narration": (
             "Câu bốn là câu lí thuyết, và cách an toàn nhất là nắm chắc sự phân biệt giữa hai khái niệm. "
             "Nhân vật trữ tình là người đang nói, đang bộc lộ cảm xúc trong bài thơ. Đối tượng trữ tình "
             "là cái mà cảm xúc ấy hướng tới. Một cách nhớ rất đơn giản: nhân vật trữ tình trả lời câu "
             "hỏi ai đang nói, đối tượng trữ tình trả lời câu hỏi nói về ai, nói về cái gì. Trong bài "
             "thơ này, nhân vật trữ tình là cái tôi của nhà thơ, và dấu hiệu rõ nhất là đại từ tôi ở khổ "
             "một và ta từ khổ bốn trở đi. Đối tượng trữ tình là mùa xuân, nhưng là mùa xuân ở nhiều "
             "tầng: mùa xuân thiên nhiên, mùa xuân đất nước, mùa xuân của cuộc đời rộng lớn. Các em lưu ý "
             "một điều: đừng nhầm nhân vật trữ tình với tác giả theo nghĩa tiểu sử. Nhân vật trữ tình là "
             "hình tượng người nói trong bài thơ, dù nó mang rất nhiều nét của tác giả. Khi viết, hãy nói "
             "cái tôi trữ tình của nhà thơ, chứ đừng chỉ nói tác giả Thanh Hải. Chỉ một chữ thôi, nhưng nó "
             "cho thấy các em hiểu lí thuyết."
         )},
        {"kind": "bullets", "eyebrow": "CÂU 4 · ĐÀO SÂU THÊM",
         "title": "Vì sao “tôi” chuyển thành “ta” — và điều đó nói gì về đối tượng trữ tình",
         "items": [
             "“Tôi” ở khổ 1: cái tôi cá nhân đứng trước thiên nhiên, đắm say, ngây ngất",
             "“Ta” từ khổ 4: cái ta đã hòa vào cộng đồng, mang khát vọng chung",
             "Đối tượng cũng mở rộng: từ mùa xuân thiên nhiên đến mùa xuân đất nước",
             "Kết luận: đại từ chuyển đổi là dấu vết của một hành trình tư tưởng",
         ],
         "narration": (
             "Có một chi tiết mà nếu đưa vào câu bốn, bài làm sẽ nổi bật hẳn. Đó là sự chuyển đổi đại từ "
             "nhân xưng, và mối liên hệ của nó với đối tượng trữ tình. Ở khổ một, nhân vật trữ tình xưng "
             "tôi, và đối tượng là mùa xuân thiên nhiên, rất cụ thể, rất gần: một bông hoa, một dòng sông, "
             "một con chim. Đến khổ bốn, nhân vật trữ tình xưng ta, và đối tượng cũng mở rộng ra: không "
             "còn là một bông hoa, mà là cả cuộc đời, cả đất nước, cả nhân dân. Sự chuyển đổi đại từ vì "
             "vậy không chỉ là chuyện ngữ pháp. Nó là dấu vết của một hành trình tư tưởng, từ cái riêng "
             "đến cái chung, từ cảm nhận đến dâng hiến. Khi trả lời câu bốn, nếu các em chỉ nêu được nhân "
             "vật trữ tình và đối tượng trữ tình thì đủ điểm cơ bản. Nhưng nếu các em thêm được một câu về "
             "sự vận động này, đó là điểm cộng cho mức hiểu, dù đây là câu mức biết."
         )},
    ],
    5: [
        {"kind": "bullets", "eyebrow": "CÂU 5 · TRỰC TIẾP VÀ GIÁN TIẾP",
         "title": "Đề hỏi “trực tiếp” — đừng trả lời bằng hình ảnh gián tiếp",
         "items": [
             "Trực tiếp: “Ơi”, “hót chi”, “ta xin hát” — lời bộc lộ thẳng cảm xúc",
             "Trực tiếp: “ta làm”, “ta nhập”, “lặng lẽ dâng” — lời tự nguyện",
             "Gián tiếp (không dùng cho câu này): mùa xuân nho nhỏ, nốt trầm, giọt long lanh",
             "Nếu lỡ nêu gián tiếp, cần gắn lại với cảm xúc mà nó thể hiện",
         ],
         "narration": (
             "Câu năm có một chữ rất quan trọng trong đề: trực tiếp. Rất nhiều em trả lời bằng những hình "
             "ảnh gián tiếp như mùa xuân nho nhỏ hay nốt trầm, và mất điểm dù phân tích hay. Trực tiếp có "
             "nghĩa là những chỗ nhân vật trữ tình nói thẳng cảm xúc của mình, không gửi vào hình ảnh. "
             "Trong bài thơ này, đó là những từ cảm thán như ơi và chi trong ơi con chim chiền chiện, hót "
             "chi mà vang trời; những lời nguyện như ta làm, ta nhập; những lời tự nhủ như lặng lẽ dâng; "
             "và lời hát mùa xuân ta xin hát. Những chỗ ấy là trực tiếp, vì cảm xúc được nói ra bằng chính "
             "lời của người nói. Mùa xuân nho nhỏ hay nốt trầm là gián tiếp, vì cảm xúc được gửi vào hình "
             "ảnh để người đọc tự hiểu. Các em cần phân biệt hai loại này. Tuy vậy, nếu trong bài các em "
             "đã trót nêu một hình ảnh gián tiếp, cách chữa là gắn nó lại với cảm xúc mà nó thể hiện: ví "
             "dụ, hình ảnh nốt trầm gián tiếp thể hiện khát vọng cống hiến thầm lặng. Nhưng tốt nhất là "
             "bám đúng chữ trực tiếp và trích dẫn những từ ngữ cụ thể."
         )},
        {"kind": "bullets", "eyebrow": "CÂU 5 · GIỌNG ĐIỆU QUA SÁU KHỔ",
         "title": "Một bài thơ, năm giọng điệu",
         "items": [
             "Khổ 1 — say sưa, ngây ngất trước vẻ đẹp thiên nhiên",
             "Khổ 2 — phấn chấn, hối hả trước nhịp sống đất nước",
             "Khổ 3 — trầm lắng, tự hào khi nghĩ về bốn ngàn năm",
             "Khổ 4–5 — thiết tha, khẩn khoản trong lời nguyện",
             "Khổ 6 — ngân nga, đằm thắm trong lời ca xứ Huế",
         ],
         "narration": (
             "Về giọng điệu, tôi muốn các em nhớ một điều: bài thơ này không có một giọng, mà có năm "
             "giọng. Khổ một là giọng say sưa, ngây ngất trước vẻ đẹp của thiên nhiên, thể hiện ở những "
             "từ cảm thán và ở cử chỉ hứng. Khổ hai là giọng phấn chấn, hối hả, thể hiện ở những từ láy "
             "hối hả, xôn xao và ở nhịp thơ nhanh. Khổ ba là giọng trầm lắng, tự hào, thể hiện ở cách nói "
             "về bốn ngàn năm vất vả gian lao. Khổ bốn và khổ năm là giọng thiết tha, khẩn khoản, thể hiện "
             "ở những lời nguyện lặp lại. Khổ sáu là giọng ngân nga, đằm thắm, thể hiện ở chuỗi vần bằng "
             "và ở lời hát. Nếu các em liệt kê được năm giọng này, kèm một dẫn chứng cho mỗi giọng, các em "
             "đã có một câu trả lời ở mức cao nhất cho một câu chỉ không phẩy năm điểm. Và một mẹo nhỏ: "
             "khi kết câu, hãy viết rằng sự đa dạng của giọng điệu cho thấy mạch cảm xúc của bài thơ phong "
             "phú, đồng thời tất cả các giọng ấy đều thống nhất ở một sắc thái chân thành, trong trẻo, "
             "không khoa trương."
         )},
    ],
    6: [
        {"kind": "bullets", "eyebrow": "CÂU 6 · BA BIỆN PHÁP DỄ NHẦM NHẤT",
         "title": "Phân biệt nhân hóa — so sánh — ẩn dụ bằng một câu hỏi",
         "items": [
             "So sánh: có từ “như”, “là”, “tựa” hoặc hai vế đặt cạnh nhau",
             "Nhân hóa: sự vật được gọi hoặc hành động như con người",
             "Ẩn dụ: chỉ có hình ảnh, tên gọi thực được hiểu ngầm",
             "Ví dụ trong bài: “Ơi con chim…” → nhân hóa; “Đất nước như vì sao” → so sánh; “nốt trầm” → ẩn dụ",
         ],
         "narration": (
             "Ở câu sáu, có ba biện pháp học sinh hay gọi sai tên: nhân hóa, so sánh và ẩn dụ. Tôi đưa ra "
             "một cách phân biệt rất nhanh. So sánh thì có từ nối hoặc có hai vế đặt cạnh nhau, như đất "
             "nước như vì sao, hoặc tất cả như hối hả. Thấy chữ như là thấy so sánh. Nhân hóa thì sự vật "
             "được gọi hoặc được hành động như con người, như ơi con chim chiền chiện, gọi con chim bằng "
             "tiếng ơi như gọi một người bạn. Ẩn dụ thì chỉ có hình ảnh, tên gọi thật được hiểu ngầm, như "
             "nốt trầm, hay lộc, hay mùa xuân nho nhỏ. Đây là một câu hỏi chỉ không phẩy năm điểm, nên các "
             "em không cần phân tích sâu, nhưng các em cần gọi đúng tên. Một em gọi nhân hóa là so sánh sẽ "
             "mất nửa điểm của biện pháp ấy, và nếu sai hai lần thì mất nửa điểm của cả câu. Vì vậy, hãy "
             "dành ba mươi giây trong phòng thi để tự kiểm tra: mình đã gọi đúng tên chưa."
         )},
        {"kind": "statement", "eyebrow": "CÂU 6 · CÁCH TRÌNH BÀY",
         "title": "Không cần viết đoạn văn. Hãy viết thành danh sách có dẫn chứng.",
         "support": "Biện pháp — tên gọi → dẫn chứng nguyên văn → một câu nêu hiệu quả. Ba cột, không hơn.",
         "narration": (
             "Về cách trình bày câu sáu, tôi muốn các em đừng cố viết thành một đoạn văn dài. Đề chỉ cho "
             "không phẩy năm điểm, và yêu cầu là kể tên kèm ví dụ. Cách trình bày tốt nhất là một danh "
             "sách, mỗi dòng một biện pháp, theo ba phần: tên biện pháp, dẫn chứng nguyên văn, và một câu "
             "ngắn nêu hiệu quả. Ví dụ: ẩn dụ, với hình ảnh mùa xuân nho nhỏ, gợi khát vọng cống hiến "
             "khiêm nhường. Nhân hóa, với câu ơi con chim chiền chiện, gọi con chim như gọi một người "
             "bạn. Điệp ngữ, với cụm ta làm, nhấn mạnh khát vọng tha thiết. Ba phần ấy đủ cho mỗi dòng, "
             "và người chấm có thể đếm điểm dễ dàng. Một lưu ý cuối: hãy trích dẫn đúng nguyên văn, kể cả "
             "dấu chấm, dấu phẩy trong câu thơ. Trích dẫn sai không chỉ mất điểm ở câu này mà còn tạo ấn "
             "tượng không tốt cho cả bài."
         )},
    ],
    7: [
        {"kind": "compare", "eyebrow": "CÂU 7 · BA TẦNG CỦA CÂU TRẢ LỜI",
         "title": "Giá trị thẩm mĩ và tác dụng biểu đạt — hai thứ khác nhau",
         "left_title": "Giá trị thẩm mĩ",
         "left_items": [
             "Trả lời: hình ảnh ấy đẹp ở chỗ nào?",
             "Vẻ đẹp khiêm nhường của “nho nhỏ”, “lặng lẽ”",
             "Tương phản cái nhỏ bé với mùa xuân lớn",
         ],
         "right_title": "Tác dụng biểu đạt",
         "right_items": [
             "Trả lời: hình ảnh ấy biểu đạt được điều gì?",
             "Khát vọng cống hiến kín đáo, tinh tế",
             "Kết nối mùa xuân thiên nhiên — đất nước — cuộc đời",
         ],
         "narration": (
             "Câu bảy yêu cầu hai thứ mà nhiều em gộp làm một: giá trị thẩm mĩ và tác dụng biểu đạt. Hai "
             "thứ này khác nhau, và người chấm cho điểm riêng. Giá trị thẩm mĩ trả lời câu hỏi: hình ảnh "
             "ấy đẹp ở chỗ nào. Với mùa xuân nho nhỏ, cái đẹp nằm ở sự khiêm nhường của hai từ nho nhỏ và "
             "lặng lẽ, và ở sự tương phản giữa cái nhỏ bé của mùa xuân riêng với cái lớn lao của mùa xuân "
             "chung. Tác dụng biểu đạt trả lời câu hỏi: hình ảnh ấy nói lên được điều gì. Với mùa xuân "
             "nho nhỏ, nó biểu đạt khát vọng cống hiến một cách kín đáo, tinh tế, tránh được sự khoa "
             "trương; và nó còn kết nối ba tầng mùa xuân trong bài thành một chỉnh thể. Các em hãy viết "
             "thành hai đoạn nhỏ, mỗi đoạn một câu hỏi. Đừng gộp lại thành một đoạn, vì khi gộp, các em sẽ "
             "vô tình bỏ mất một trong hai thứ, và mất một nửa điểm."
         )},
        {"kind": "bullets", "eyebrow": "CÂU 7 · CÁCH GỌI TÊN BIỆN PHÁP",
         "title": "“Mùa xuân nho nhỏ” là ẩn dụ, nhưng ẩn dụ kiểu gì?",
         "items": [
             "Là ẩn dụ, vì không có vế so sánh, tên gọi thật được hiểu ngầm",
             "Là biểu tượng, vì hình ảnh ấy còn mang nghĩa khái quát về lẽ sống",
             "Là nhãn tự, vì nó xuất hiện trong nhan đề và được lặp lại",
             "Cách viết an toàn: “ẩn dụ — biểu tượng cho khát vọng cống hiến”",
         ],
         "narration": (
             "Một chi tiết nhỏ về cách gọi tên mà các em có thể dùng để ghi điểm. Mùa xuân nho nhỏ là ẩn "
             "dụ, vì không có vế so sánh, tên gọi thật được hiểu ngầm. Nhưng nó còn là biểu tượng, vì "
             "hình ảnh ấy mang nghĩa khái quát về lẽ sống, về cách con người dâng hiến phần đẹp nhất của "
             "mình cho cuộc đời. Và nó là nhãn tự, vì nó xuất hiện ngay trong nhan đề và được lặp lại "
             "trong bài, như một điểm sáng thu hút toàn bộ ánh nhìn. Ba cách gọi ấy không loại trừ nhau, "
             "mà bổ sung cho nhau. Cách viết an toàn nhất là: mùa xuân nho nhỏ là một ẩn dụ, đồng thời là "
             "biểu tượng cho khát vọng cống hiến. Chỉ một câu như vậy, nhưng nó cho thấy các em có vốn "
             "thuật ngữ, chứ không chỉ có cảm nhận. Và trong một câu hỏi mức hiểu, vốn thuật ngữ chính là "
             "thứ người chấm tìm kiếm đầu tiên."
         )},
    ],
    8: [
        {"kind": "two_col", "eyebrow": "CÂU 8 · BA TRẠNG THÁI CẢM XÚC",
         "title": "Chọn ba trạng thái, mỗi trạng thái một dẫn chứng",
         "left_title": "Trạng thái 1–2",
         "left_items": [
             "Say mê trước thiên nhiên: “Ơi”, “hót chi”, “tôi đưa tay tôi hứng”",
             "Tự hào về đất nước: “Tất cả như hối hả”, “Đất nước như vì sao”",
         ],
         "right_title": "Trạng thái 3",
         "right_items": [
             "Khát vọng cống hiến: “Ta làm”, “Ta nhập”, “Lặng lẽ dâng”",
             "Kết câu: cả ba đều bắt nguồn từ tình yêu cuộc sống, quê hương, đất nước",
         ],
         "narration": (
             "Câu tám là câu mở nhất, nên cách tốt nhất là tự giới hạn. Tôi đề nghị chọn ba trạng thái "
             "cảm xúc, không hơn. Trạng thái thứ nhất là niềm say mê rung động trước thiên nhiên, với dẫn "
             "chứng là những từ cảm thán và cử chỉ hứng. Trạng thái thứ hai là niềm tự hào tin tưởng vào "
             "đất nước, với dẫn chứng là điệp ngữ tất cả như và hình ảnh đất nước như vì sao. Trạng thái "
             "thứ ba là khát vọng cống hiến, với dẫn chứng là những lời nguyện và hình ảnh nho nhỏ, lặng "
             "lẽ. Và các em nên kết bằng một câu khái quát: cả ba trạng thái đều bắt nguồn từ một tình yêu "
             "cuộc sống tha thiết, một tình yêu quê hương sâu sắc. Khi có cấu trúc ba trạng thái rõ ràng, "
             "câu trả lời của các em sẽ gọn, đọc lên thấy mạch lạc, và người chấm có thể cho điểm từng "
             "phần một cách dễ dàng. Câu hỏi mở không có nghĩa là trả lời tùy tiện. Câu hỏi mở nghĩa là "
             "các em được chọn cách tổ chức, miễn là có một cách tổ chức rõ ràng."
         )},
        {"kind": "statement", "eyebrow": "CÂU 8 · CHỮ “LÍ GIẢI”",
         "title": "Đề đòi chữ “vì sao”, không phải chữ “gì”.",
         "support": "“Tác giả buồn” là kể. “Tác giả buồn vì…” mới là lí giải.",
         "narration": (
             "Tôi muốn dừng lại ở chữ lí giải trong đề bài, vì nó là chìa khóa của cả câu. Kể cảm xúc là "
             "việc của mức biết. Lí giải cảm xúc là việc của mức hiểu, và nó đòi chữ vì sao. Tác giả buồn "
             "là kể. Tác giả buồn vì hình ảnh ấy gợi đến điều gì, vì ngôn từ ấy mang sắc thái gì, vì cấu "
             "trúc ấy tạo ra âm hưởng gì — đó mới là lí giải. Với bài thơ này, lí giải nằm ở ba chỗ. Một, "
             "ở các từ ngữ gợi cảm xúc và cảm giác, như long lanh, ngây ngất, thênh thang. Hai, ở các biện "
             "pháp tu từ, vì chúng định hình cách cảm xúc được truyền đi. Ba, ở cách tổ chức bài thơ, vì "
             "trật tự các khổ chính là trật tự cảm xúc. Vì vậy, khi viết câu tám, sau mỗi dẫn chứng hãy "
             "luôn thêm một câu bắt đầu bằng vì hoặc cho thấy rằng. Đó là câu trả lời cho chữ lí giải, và "
             "đó cũng là câu ăn điểm."
         )},
        {"kind": "bullets", "eyebrow": "CÂU 8 · MỐI LIÊN HỆ CẢM XÚC — TƯ TƯỞNG",
         "title": "Cảm xúc vận động, và tư tưởng vận động theo",
         "items": [
             "Từ cảm nhận cái đẹp → đến nhận ra cái lớn lao → đến muốn dâng hiến",
             "Cảm xúc đi từ cá nhân đến cộng đồng",
             "Tư tưởng đi từ thưởng thức đến trách nhiệm",
             "Đây là mạch ngầm giúp trả lời cả câu 8, câu 9 và câu 10",
         ],
         "narration": (
             "Có một mạch ngầm nối câu tám, câu chín và câu mười, và nếu các em nắm được nó, cả ba câu sẽ "
             "dễ hơn nhiều. Đó là sự vận động của cảm xúc kéo theo sự vận động của tư tưởng. Bài thơ bắt "
             "đầu từ cảm nhận cái đẹp: một bông hoa, một dòng sông, một con chim. Rồi từ cái đẹp cụ thể ấy, "
             "nhân vật trữ tình nhận ra cái lớn lao: mùa xuân của đất nước, bốn ngàn năm lịch sử. Và từ "
             "cái lớn lao ấy, nhân vật trữ tình đi đến một mong muốn: dâng hiến phần nhỏ bé của mình. Cảm "
             "xúc đi từ cá nhân đến cộng đồng, và tư tưởng đi từ thưởng thức đến trách nhiệm. Khi viết câu "
             "tám, các em trả lời về cảm xúc. Khi viết câu chín, các em trả lời về tư tưởng. Khi viết câu "
             "mười, các em trả lời về điều mình học được từ tư tưởng ấy. Ba câu, ba tầng của cùng một "
             "mạch. Nếu các em viết câu tám và câu chín bằng những câu khái quát giống nhau, các em đang "
             "bỏ phí một cấu trúc rất đẹp mà đề đã tạo sẵn."
         )},
    ],
    9: [
        {"kind": "bullets", "eyebrow": "CÂU 9 · BỐN KHÁI NIỆM, BỐN CÂU",
         "title": "Đừng viết một đoạn. Hãy viết bốn câu, mỗi câu một khái niệm.",
         "items": [
             "Câu 1 — Cảm hứng chủ đạo: nguồn cảm xúc xuyên suốt khiến tác giả viết",
             "Câu 2 — Chủ đề: vấn đề lớn mà bài thơ đặt ra",
             "Câu 3 — Tư tưởng: quan điểm, cách nhìn mà tác giả gửi vào bài",
             "Câu 4 — Thông điệp: lời nhắn gửi trực tiếp đến người đọc",
         ],
         "narration": (
             "Câu chín là câu một điểm, và đây là cách tôi khuyên các em trình bày: bốn câu, mỗi câu một "
             "khái niệm. Câu một nói về cảm hứng chủ đạo, tức là nguồn cảm xúc xuyên suốt khiến tác giả "
             "viết bài thơ. Câu hai nói về chủ đề, tức là vấn đề lớn mà bài thơ đặt ra. Câu ba nói về tư "
             "tưởng, tức là quan điểm, cách nhìn mà tác giả gửi vào bài. Câu bốn nói về thông điệp, tức là "
             "lời nhắn gửi trực tiếp đến người đọc. Tại sao phải chia thành bốn câu? Vì đề nêu bốn khái "
             "niệm, và người chấm tìm đủ bốn. Nếu các em viết một đoạn văn dài, rất dễ các em chỉ nói được "
             "hai trong bốn, hoặc nói lẫn lộn. Còn khi chia thành bốn câu rõ ràng, các em không thể bỏ sót, "
             "và người chấm có thể đánh dấu từng câu. Một câu một điểm, bốn câu, mỗi câu hai dòng. Đó là "
             "cách trả lời gọn và chắc nhất cho câu này."
         )},
        {"kind": "compare", "eyebrow": "CÂU 9 · PHÂN BIỆT NHANH",
         "title": "Cảm hứng khác chủ đề ở đâu? Thông điệp khác tư tưởng ở đâu?",
         "left_title": "Cặp 1 — cảm hứng / chủ đề",
         "left_items": [
             "Cảm hứng: cái thôi thúc nhà thơ cầm bút (mùa xuân, khát vọng cống hiến)",
             "Chủ đề: cái bài thơ nói về (vẻ đẹp của mùa xuân và con người biết sống đẹp)",
         ],
         "right_title": "Cặp 2 — tư tưởng / thông điệp",
         "right_items": [
             "Tư tưởng: cách nhìn của tác giả (ý nghĩa đời người nằm ở việc hòa cái riêng vào cái chung)",
             "Thông điệp: lời gửi tới người đọc (hãy sống như một mùa xuân nho nhỏ)",
         ],
         "narration": (
             "Tôi muốn các em phân biệt hai cặp khái niệm, vì đây là chỗ hay lẫn nhất. Cặp thứ nhất: cảm "
             "hứng và chủ đề. Cảm hứng là cái thôi thúc nhà thơ cầm bút. Ở đây là cảm hứng về mùa xuân và "
             "khát vọng cống hiến. Chủ đề là cái bài thơ nói về. Ở đây là vẻ đẹp của mùa xuân và vẻ đẹp "
             "của con người biết sống đẹp. Cảm hứng là động lực, chủ đề là nội dung. Cặp thứ hai: tư tưởng "
             "và thông điệp. Tư tưởng là cách nhìn của tác giả, được phát biểu gián tiếp trong bài: ý nghĩa "
             "của đời người nằm ở việc hòa cái riêng vào cái chung. Thông điệp là lời gửi trực tiếp tới "
             "người đọc: hãy sống như một mùa xuân nho nhỏ. Tư tưởng là của tác giả, thông điệp là dành "
             "cho người đọc. Các em có thể nhớ bằng một câu: cảm hứng là vì sao viết, chủ đề là viết về "
             "cái gì, tư tưởng là nghĩ gì, thông điệp là muốn người đọc làm gì. Bốn câu hỏi, bốn khái "
             "niệm, không lẫn được nữa."
         )},
    ],
    10: [
        {"kind": "bullets", "eyebrow": "CÂU 10 · CÔNG THỨC BA BƯỚC",
         "title": "Bài học — trải nghiệm — liên hệ. Không có bước nào được bỏ.",
         "items": [
             "Bước 1: nêu một bài học cụ thể, không phải khẩu hiệu chung",
             "Bước 2: gắn với một trải nghiệm hoặc một thay đổi của chính mình",
             "Bước 3: liên hệ với một tác phẩm trong Bài 2, chỉ ra điểm gần gũi",
             "Nhớ: phần liên hệ chiếm ít nhất một nửa số điểm của câu này",
         ],
         "narration": (
             "Câu mười là câu phân loại, và tôi đưa ra công thức ba bước để các em không bao giờ bỏ sót. "
             "Bước thứ nhất: nêu một bài học cụ thể, không phải khẩu hiệu chung. Bài học chung là phải "
             "yêu cuộc sống. Bài học cụ thể là mỗi người đều có thể góp phần làm cho tập thể trọn vẹn hơn, "
             "bằng những việc nhỏ, và điều đó không đòi hỏi mình phải nổi bật. Bước thứ hai: gắn bài học "
             "ấy với một trải nghiệm hoặc một thay đổi của chính mình, càng cụ thể càng tốt. Bước thứ ba: "
             "liên hệ với một tác phẩm trong Bài hai, và chỉ ra điểm gần gũi về nội dung hoặc cách biểu "
             "đạt cảm xúc. Tôi muốn các em ghi nhớ một con số: phần liên hệ chiếm ít nhất một nửa số điểm "
             "của câu này. Nghĩa là nếu các em bỏ phần liên hệ, các em mất ít nhất nửa điểm, dù bài học "
             "viết hay đến đâu. Trong một đề chỉ có mười điểm, nửa điểm là rất nhiều."
         )},
        {"kind": "bullets", "eyebrow": "CÂU 10 · CÁCH CHỌN TÁC PHẨM ĐỂ LIÊN HỆ",
         "title": "Chọn một tác phẩm trong Bài 2 và nói đúng điểm gần gũi",
         "items": [
             "Chọn tác phẩm gần nhất về nội dung: cùng ca ngợi vẻ đẹp cuộc sống",
             "Hoặc gần nhất về cách biểu đạt: cùng dùng hình ảnh thiên nhiên để gửi tình cảm",
             "Nêu một điểm giống, có thể thêm một điểm khác",
             "Đừng kể lại tác phẩm — chỉ ra điểm gần gũi trong một câu",
         ],
         "narration": (
             "Về cách chọn tác phẩm để liên hệ, tôi có ba lời khuyên. Thứ nhất, hãy chọn tác phẩm gần "
             "nhất về nội dung hoặc về cách biểu đạt. Nếu chọn về nội dung, hãy chọn một bài thơ cùng ca "
             "ngợi vẻ đẹp của cuộc sống và con người. Nếu chọn về cách biểu đạt, hãy chọn một bài thơ dùng "
             "hình ảnh thiên nhiên để gửi gắm tình cảm. Thứ hai, chỉ cần nêu một điểm giống, và nếu đủ thời "
             "gian thì thêm một điểm khác. Điều quan trọng là phải chỉ ra cụ thể, chứ không chỉ kể tên. "
             "Thứ ba, đừng kể lại tác phẩm ấy. Người chấm đã biết tác phẩm, các em không cần tóm tắt. Các "
             "em cần chỉ ra điểm gần gũi, trong một câu. Ví dụ: tác phẩm ấy cũng lấy hình ảnh thiên nhiên "
             "để gửi gắm tình yêu cuộc sống, và cũng có một giọng điệu thiết tha, trong trẻo. Một câu như "
             "vậy là đủ, miễn là nó đúng và nó gắn với văn bản."
         )},
    ],
}

"""Part IX — slow reading: the model essay, the six answers and the whole poem,
read paragraph by paragraph, with the spoken paragraph lit on screen.

This is the part a learner rewinds. Long dwell time per slide is honest here:
the voice really does read the text, and the highlight really does track it.
"""
from .kit import scene, read_scene, practice

CHAPTERS = []

E = [
    "Có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết: thức khuya để lướt điện thoại. Chúng ta biết nó không tốt. "
    "Vậy mà sáng hôm sau, chúng ta vẫn hứa tối nay sẽ ngủ sớm. Mình không viết bài này để trách ai. Mình viết vì mình đã từng thức đến "
    "hai giờ sáng, và mình hiểu cảm giác ấy. Nhưng mình cũng biết một cách để thoát ra — và mình muốn chia sẻ với các bạn.",

    "Thói quen ấy bắt đầu rất nhẹ nhàng. Sau một ngày dài, chúng ta nằm xuống, định ngủ, rồi cầm điện thoại lên với một lí do chính đáng: "
    "chỉ xem mười phút thôi. Mười phút ấy trôi qua rất nhanh. Một video ngắn dẫn đến một video ngắn khác, một tin nhắn dẫn đến một cuộc "
    "trò chuyện. Khi ngẩng lên, đã hơn một giờ sáng. Ngày hôm sau, chúng ta dậy muộn, uể oải, và tự hứa sẽ khác đi. Nhưng tối đến, "
    "chiếc điện thoại lại ở đó, và vòng lặp lại bắt đầu.",

    "Thói quen này không ồn ào như những thói quen xấu khác. Nó không có cảnh báo, không có mùi, không có vị. Nó chỉ lặng lẽ lấy đi "
    "giấc ngủ của chúng ta, đêm này qua đêm khác. Và giấc ngủ là nền của mọi thứ khác: trí nhớ, tâm trạng, sức khoẻ. Khi ngủ không đủ, "
    "trí nhớ giảm, khả năng tập trung kém đi, và tâm trạng trở nên cáu kỉnh. Một buổi sáng uể oải có thể làm hỏng cả một ngày học.",

    "Thứ hai, thói quen này chiếm thời gian của chính mình. Một giờ lướt điện thoại mỗi tối là bảy giờ mỗi tuần, và ba mươi giờ mỗi "
    "tháng. Ba mươi giờ ấy đủ để học một kỹ năng mới, đủ để đọc một cuốn sách, đủ để dành cho những người mình yêu. Khi nhìn con số ấy, "
    "mình mới thấy mình đã tiêu bao nhiêu thời gian cho một thứ không đem lại gì ngoài sự mệt mỏi.",

    "Thứ ba, thói quen này làm mờ đi ranh giới giữa nghỉ ngơi và tiêu thụ. Chúng ta tưởng mình đang nghỉ, nhưng thực ra đang làm việc "
    "cho một thuật toán. Không ai trong chúng ta đã chọn điều đó. Chúng ta chỉ lỡ tay, rồi lỡ quen. Và cái gì đã thành quen thì rất khó "
    "bỏ, không phải vì nó tốt, mà vì nó dễ.",

    "Vậy từ bỏ bằng cách nào? Mình không khuyên các em vứt điện thoại đi. Cách ấy không bền, vì điện thoại là một phần của cuộc sống "
    "hiện đại. Mình khuyên ba bước nhỏ. Bước một: đặt điện thoại ra khỏi giường một bước chân. Chỉ một bước chân, nhưng đủ để bạn không "
    "với tới nó trong vô thức. Bước hai: bật chế độ màu ấm sau mười giờ tối, để mắt và cơ thể hiểu rằng ngày đã kết thúc. "
    "Bước ba: hẹn giờ tắt ứng dụng, và tự thưởng cho mình một buổi sáng không mệt mỏi vào hôm sau.",

    "Ba bước này nhỏ, nhưng nhỏ là điều kiện để bền. Thay đổi lớn thường bắt đầu từ những thay đổi nhỏ đến mức ta không thấy sợ. "
    "Có thể đêm đầu tiên bạn sẽ lại cầm điện thoại lên. Không sao. Hãy thử lại đêm sau. Điều quan trọng không phải là không bao giờ "
    "thất bại, mà là không bỏ cuộc sau một lần thất bại.",

    "Mình biết có những đêm các em sẽ lại cầm điện thoại lên. Mình cũng vậy. Nhưng mình tin rằng mỗi buổi sáng tỉnh dậy mà không mệt, "
    "chúng ta sẽ có thêm một lí do để tiếp tục. Thay đổi không cần lớn. Chỉ cần bắt đầu từ tối nay. Các bạn có muốn thử cùng mình không?",
]

POEM = [
    "Trong làn nắng ửng: khói mơ tan,\nĐôi mái nhà tranh lấm tấm vàng.\nSột soạt gió trêu tà áo biếc,\nTrên giàn thiên lý – bóng xuân sang.",
    "Sóng cỏ xanh tươi gợn tới trời,\nBao cô thôn nữ hát trên đồi;\nNgày mai trong đám xuân xanh ấy,\nCó kẻ theo chồng bỏ cuộc chơi.",
    "Tiếng ca vắt vẻo lưng chừng núi,\nHổn hển như lời của nước mây,\nThầm thì với ai ngồi dưới trúc,\nNghe ra ý vị và thơ ngây.",
    "Khách xa, gặp lúc mùa xuân chín,\nLòng trí bâng khuâng sực nhớ làng:\n“– Chị ấy, năm nay còn gánh thóc,\nDọc bờ sông trắng nắng chang chang?”",
]

# ------------------------------------------------------------------ IX.1 essay
CHAPTERS.append(("ĐỌC CHẬM · BÀI MẪU", "09 · Bài mẫu đọc chậm", [
    scene("section",
          "Chặng này là chặng đọc chậm. Mình sẽ đọc trọn một bài văn mẫu, từng đoạn một, và đoạn đang đọc sẽ sáng lên trên màn hình. "
          "Các em có thể vừa nghe vừa nhìn chữ, hoặc vừa nghe vừa ghi chú. Đây là cách học viết hiệu quả nhất: nghe một bài văn được đọc "
          "đúng nhịp, rồi bắt chước nhịp ấy. Bài có tám đoạn: mở bài, năm đoạn thân bài, và kết bài.",
          layout="section", section_no="VIII", kicker="PHẦN VIII · ĐỌC CHẬM",
          title="BÀI MẪU · ĐỌC CHẬM",
          subtitle="8 đoạn · mở bài → thân bài → kết bài",
          body="Đoạn đang đọc sẽ sáng lên. Nghe một lượt, rồi nghe lại để ghi chú câu chủ đề và bằng chứng.",
          points="Nghe · Nhìn · Bắt chước"),

    read_scene("read", E[0:1],
               lead="Chúng ta bắt đầu với mở bài. Mình đọc chậm để các em nghe nhịp câu, và để ý cách người viết tự giới thiệu mình là "
                    "một người trong cuộc, không phải một người đứng ngoài phán xét.",
               label="Mở bài", layout="read", kicker="BÀI MẪU · MỞ BÀI", size=40),
    read_scene("read", E[1:2],
               lead="Đoạn thứ hai. Câu chủ đề nằm ngay câu đầu: thói quen ấy bắt đầu rất nhẹ nhàng. Rồi người viết kể một chuỗi hành động "
                    "rất cụ thể, từ cầm điện thoại lên đến hơn một giờ sáng. Để ý: không có một lời trách nào, chỉ có một vòng lặp được "
                    "miêu tả chân thực.",
               label="Thân bài 1", layout="read", kicker="BÀI MẪU · THÂN BÀI 1", size=35),
    read_scene("read", E[2:3],
               lead="Đoạn thứ ba mở rộng sang hệ quả. Câu chủ đề: thói quen này không ồn ào như những thói quen xấu khác. Người viết so "
                    "sánh sự thầm lặng của nó với những thói quen xấu có cảnh báo rõ ràng, rồi chỉ ra cái mất lớn nhất: giấc ngủ.",
               label="Thân bài 2a", layout="read", kicker="BÀI MẪU · THÂN BÀI 2", size=35),
    read_scene("read", E[3:4],
               lead="Đoạn thứ tư là chỗ đắt nhất về lập luận. Người viết đổi đơn vị thời gian: một giờ mỗi tối thành bảy giờ mỗi tuần, "
                    "rồi ba mươi giờ mỗi tháng. Một phép tính nhỏ làm cho mất mát trở nên hữu hình. Các em hãy học cách đổi đơn vị này, "
                    "nó rất hữu ích trong bài thuyết phục.",
               label="Thân bài 2b", layout="read", kicker="BÀI MẪU · PHÉP TÍNH", size=35),
    read_scene("read", E[4:5],
               lead="Đoạn thứ năm kết thúc phần lí do bằng một ý sâu: ranh giới giữa nghỉ ngơi và tiêu thụ bị mờ đi. Câu chốt rất ngắn và "
                    "rất đáng nhớ: chúng ta chỉ lỡ tay, rồi lỡ quen. Câu ngắn có nhịp, dễ nhớ, đặt đúng chỗ sẽ tạo ấn tượng.",
               label="Thân bài 2c", layout="read", kicker="BÀI MẪU · CÂU CHỐT", size=35),
    read_scene("read", E[5:6],
               lead="Đoạn thứ sáu là phần cách từ bỏ. Ba bước nhỏ, mỗi bước một hành động cụ thể. Để ý: người viết từ chối một giải pháp "
                    "cực đoan là vứt điện thoại đi, vì nó không bền. Đây là cách hóa giải tâm lí e ngại của người đọc: đề xuất điều khả thi, "
                    "không đề xuất điều anh hùng.",
               label="Thân bài 3", layout="read", kicker="BÀI MẪU · CÁCH TỪ BỎ", size=33),
    read_scene("read", E[6:7],
               lead="Đoạn thứ bảy chuẩn bị cho kết bài bằng cách thừa nhận khả năng thất bại. Người viết không hứa rằng sẽ thành công ngay, "
                    "mà nói: có thể đêm đầu tiên bạn sẽ lại cầm điện thoại lên, không sao. Sự chân thật này làm cho lời khuyên đáng tin hơn.",
               label="Chuẩn bị kết", layout="read", kicker="BÀI MẪU · THỪA NHẬN", size=34),
    read_scene("read", E[7:8],
               lead="Và đây là kết bài. Ba câu cuối rất ngắn. Câu thứ nhất thừa nhận giới hạn. Câu thứ hai khích lệ bằng một hình ảnh cụ thể: "
                    "buổi sáng tỉnh dậy mà không mệt. Câu thứ ba là một câu hỏi mời gọi: các bạn có muốn thử cùng mình không. "
                    "Kết bài không lặp lại mở bài, nó mở ra một hành động.",
               label="Kết bài", layout="read", kicker="BÀI MẪU · KẾT BÀI", size=40),
]))

# ------------------------------------------------------------------ IX.2 answers
ANSWERS = [
    (1, "Câu 1 · Thể thơ",
     "Hướng dẫn trả lời câu một. Mình đọc đáp án theo kiểu bài thi, sau đó đọc thêm một phiên bản ngắn hơn để các em thấy có nhiều cách viết.",
     ["Bài thơ Mùa xuân chín được viết theo thể thơ bảy chữ, mỗi dòng bảy tiếng, ngắt nhịp bốn ba. Đây là thể thơ quen thuộc của thơ mới, "
      "vừa giữ được nhạc điệu truyền thống vừa phá vỡ niêm luật chặt chẽ của Đường thi.",
      "Cách viết gọn hơn: bài thơ thuộc thể thất ngôn, mỗi dòng bảy chữ, mỗi khổ bốn dòng, ngắt nhịp bốn ba, vần chân gieo ở cuối dòng."]),
    (2, "Câu 2 · Hình ảnh",
     "Câu hai, đáp án về các hình ảnh thiên nhiên trong khổ một. Mình đọc thành hai nhóm để các em thấy cách tổ chức câu trả lời.",
     ["Những từ ngữ, hình ảnh tiêu biểu miêu tả thiên nhiên trong khổ thơ thứ nhất gồm hai nhóm. Nhóm thứ nhất là ánh sáng và màu sắc: "
      "làn nắng ửng, khói mơ tan, đôi mái nhà tranh lấm tấm vàng. Nhóm thứ hai là chuyển động và hương sắc: sột soạt gió trêu tà áo biếc, "
      "giàn thiên lý, bóng xuân sang.",
      "Cách viết gọn: các hình ảnh tiêu biểu là nắng ửng, khói mơ tan, mái nhà tranh lấm tấm vàng, gió trêu tà áo biếc, giàn thiên lý "
      "và bóng xuân sang."]),
    (3, "Câu 3 · Nhân hoá",
     "Câu ba, đáp án về biện pháp nhân hoá. Đây là câu mình đọc chậm nhất, vì cách triển khai quan trọng hơn nội dung.",
     ["Trong hai câu thơ, tác giả sử dụng biện pháp nhân hoá qua hai từ trêu và sang. Gió được gán hành động trêu, như một đứa trẻ "
      "tinh nghịch; bóng xuân được gán hành động sang, như một vị khách bước vào sân. Cách nhân hoá ấy làm cho thiên nhiên có hồn, có "
      "tình ý, gợi được sự tươi vui duyên dáng của buổi sớm mùa xuân.",
      "Hiệu quả cảm xúc: cách nhân hoá này cho thấy tác giả yêu thiên nhiên đến mức nhìn thấy trong gió và mùa xuân những sinh thể sống "
      "động, gần gũi như con người. Đó là một tình yêu tinh tế, không ồn ào."]),
    (4, "Câu 4 · Cảm hứng",
     "Câu bốn, đáp án về cảm hứng chủ đạo và hai vẻ của bức tranh. Mình đọc đủ hai vế để các em thấy cấu trúc trả lời.",
     ["Cảm hứng chủ đạo của bài thơ là tình yêu thiên nhiên, làng quê hoà với nỗi nhớ quê của kẻ xa xứ. Bài thơ là một bức tranh mùa "
      "xuân vừa tươi sáng vừa man mác. Vẻ tươi sáng đến từ những hình ảnh rực rỡ và âm thanh sống động: nắng ửng, mái tranh vàng, sóng cỏ "
      "tới trời, tiếng hát trên đồi. Vẻ man mác đến từ những câu thơ báo trước chia ly và từ nỗi nhớ của khách xa.",
      "Câu thơ có kẻ theo chồng bỏ cuộc chơi đặt một nốt trầm ngay giữa niềm vui. Và câu hỏi cuối bài, về người chị gánh thóc bên bờ sông "
      "trắng nắng, để lại một khoảng lặng. Chính khoảng lặng ấy làm cho bài thơ không chỉ đẹp mà còn sâu."]),
    (5, "Câu 5 · Dấu câu",
     "Câu năm, đáp án về dấu gạch đầu dòng và dấu ngoặc kép. Mình đọc cả phần chỉ ra và phần phân tích, vì đề yêu cầu hai việc.",
     ["Trong khổ thơ cuối, dấu gạch đầu dòng đánh dấu lời trích dẫn của nhân vật trữ tình, còn dấu ngoặc kép bao trọn câu hỏi tu từ về "
      "người chị. Hai dấu câu này có tác dụng tạo ra một tầng giọng mới: từ giọng kể chuyển sang giọng tự vấn. Nhờ đó, nỗi nhớ của khách "
      "xa hiện lên như một lời nói đang được thốt ra, chứ không phải một trạng thái trừu tượng.",
      "Hiệu quả thứ hai là nhấn mạnh khoảng cách giữa người đi và làng quê. Câu hỏi không có câu trả lời, và chính sự để ngỏ ấy làm cho "
      "nỗi nhớ day dứt hơn."]),
    (6, "Câu 6 · Bài học",
     "Câu sáu là câu vận dụng nên không có đáp án duy nhất. Mình đọc hai phiên bản để các em thấy cách triển khai trong năm đến bảy câu.",
     ["Từ bài thơ, em rút ra bài học về việc nâng niu những khoảnh khắc bình thường của cuộc sống. Mùa xuân chín cho thấy vẻ đẹp không ở "
      "đâu xa, mà ở ngay một buổi sáng có nắng ửng và khói mơ tan. Nhưng bài thơ cũng dạy rằng cái đẹp ấy chín rồi sẽ chuyển, nên ta cần "
      "biết nhìn kỹ khi còn có thể. Với em, bài học ấy có nghĩa là dành thời gian cho những người thân, như gọi điện cho bà mỗi tuần, và "
      "biết ơn những điều nhỏ bé đang có.",
      "Bài học thứ hai mà em thấy tâm đắc: nỗi nhớ quê không phải là dấu hiệu của sự yếu đuối, mà là một phần của con người. Khách xa "
      "trong bài thơ nhớ làng, và chính nỗi nhớ ấy làm cho ông ta trở nên đầy đủ hơn. Với em, điều này nhắc mình đừng quên cội nguồn, "
      "dù sau này có đi đâu xa."]),
]

for n, label, lead, paras in ANSWERS:
    CHAPTERS.append((f"ĐỌC CHẬM · CÂU {n}", f"09 · Đáp án đọc chậm {n}", [
        read_scene("read", paras, lead=lead, label=label, layout="read",
                   kicker=f"ĐÁP ÁN · CÂU {n} · ĐỌC CHẬM", size=35),
        scene("numbered",
              f"Bây giờ chúng ta rút ra cấu trúc của đáp án câu {n} để các em có thể áp dụng cho câu khác. Mỗi đáp án đều có ba phần: "
              "trả lời trực tiếp, dẫn chứng, và đánh giá ngắn. Ba phần ấy giống nhau ở mọi câu, chỉ khác nhau về nội dung. "
              "Hãy nhớ cấu trúc này như một cái khung.",
              label=f"Cấu trúc đáp án {n}", layout="numbered", kicker=f"CẤU TRÚC · CÂU {n}",
              blocks=[{"label": "01", "text": "**Trả lời trực tiếp:** câu đầu tiên phải trả lời đúng động từ của đề."},
                      {"label": "02", "text": "**Dẫn chứng:** trích ngắn từ ngữ liệu, đặt trong ngoặc kép, chỉ rõ vị trí."},
                      {"label": "03", "text": "**Đánh giá ngắn:** một câu nói về hiệu quả hoặc ý nghĩa, thể hiện sự hiểu bài."}]),
    ]))

# ------------------------------------------------------------------ IX.3 poem
CHAPTERS.append(("ĐỌC CHẬM · BÀI THƠ", "09 · Bài thơ đọc chậm", [
    scene("advice",
          "Chặng đọc chậm cuối cùng dành cho bài thơ. Có một kỹ thuật rất cũ nhưng hiệu quả: đọc ba lần, mỗi lần tìm một thứ khác. "
          "Lần một, tìm hình ảnh. Lần hai, tìm cảm xúc. Lần ba, tìm nghề thuật. Khi đọc theo ba lớp ấy, các em sẽ thấy bài thơ dày lên. "
          "Mình sẽ đọc ba lần, chậm, và dừng lại ở những chỗ đáng dừng.",
          layout="advice", kicker="PHƯƠNG PHÁP ĐỌC",
          headline="Đọc ba lần, mỗi lần một lớp.",
          body="Lần 1: hình ảnh. Lần 2: cảm xúc. Lần 3: nghệ thuật. Ba lớp ấy làm nên độ chín của bài thơ."),
    read_scene("read", POEM,
               lead="Lần đọc thứ nhất, lớp hình ảnh. Mình đọc cả bốn khổ, chậm. Hãy để ý mỗi khổ có bao nhiêu hình ảnh, và hình ảnh nào lặp lại.",
               label="Lần 1 · Hình ảnh", layout="read", kicker="ĐỌC LẦN 1 · HÌNH ẢNH", size=32),
    read_scene("read", POEM,
               lead="Lần đọc thứ hai, lớp cảm xúc. Mình đọc lại, và sau mỗi khổ, dừng lại một chút để cảm nhận cảm xúc chuyển động như thế nào.",
               label="Lần 2 · Cảm xúc", layout="read", kicker="ĐỌC LẦN 2 · CẢM XÚC", size=32),
    read_scene("read", POEM,
               lead="Lần đọc thứ ba, lớp nghệ thuật. Lần này mình đọc chậm hơn, và các em hãy đánh dấu bằng mắt những chữ đắt: ửng, tan, "
                    "trêu, sang, gợn, vắt vẻo, hổn hển, thầm thì, sực, chang chang. Mười chữ, mười điểm sáng của bài thơ.",
               label="Lần 3 · Nghệ thuật", layout="read", kicker="ĐỌC LẦN 3 · NGHỆ THUẬT", size=32),
    practice(6, "Đọc lại bài thơ một lần nữa và ghi ra **ba chữ đắt nhất** với em, kèm một câu lí do cho mỗi chữ.",
             ["Ba chữ, không nhiều hơn.", "Mỗi chữ có một câu lí do.",
              "Lí do phải gắn với nghệ thuật, không chỉ cảm xúc."],
             narration="Sáu phút cuối của chặng đọc chậm: hãy đọc lại bài thơ và chọn ba chữ đắt nhất với em. "
                       "Đây là bài tập nhỏ nhưng rất hiệu quả: khi biết chọn chữ, các em sẽ biết viết câu phân tích.",
             kicker="PHIẾU · BA CHỮ ĐẮT"),
]))

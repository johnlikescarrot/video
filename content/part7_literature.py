"""PR #7 — Văn học mở rộng: tác giả, thời đại, ngữ liệu so sánh, và các bài
tập liên hệ. Đây là chặng làm sâu phần "Hiểu" và "Vận dụng"."""
from .kit import scene, practice

CHAPTERS = []


def compare_block(title, kicker, left, right, narration_cmp):
    return scene("columns", narration_cmp, label=title, layout="columns",
                 kicker=kicker, cols=[
                     {"head": left[0], "body": left[1], "color": "#C9A227"},
                     {"head": right[0], "body": right[1], "color": "#7FB069"},
                 ])


CHAPTERS.append(("TÁC GIẢ", "07 · Hàn Mặc Tử · Cuộc đời", [
    scene("section",
          "Chúng ta đã đọc bài thơ. Bây giờ hãy hiểu con người đã viết nó. Phần này không có trong đề, nhưng nó là nền cho mọi câu hỏi cảm hứng và liên hệ. "
          "Hàn Mặc Tử sống chỉ hai mươi tám năm, nhưng để lại một trong những di sản thơ mãnh liệt nhất của văn học Việt Nam thế kỷ hai mươi. "
          "Cuộc đời ông có ba chặng: chặng tuổi trẻ đầy ánh sáng, chặng bệnh tật và đau đớn, và chặng cuối cùng là những vần thơ siêu thực, "
          "nơi trăng, máu và hồn hoà vào nhau.",
          layout="section", section_no="VI", kicker="PHẦN VI · TÁC GIẢ",
          title="HÀN MẶC TỬ",
          subtitle="1912–1940 · Cuộc đời · Sự nghiệp · Phong cách",
          body="Hiểu con người để hiểu vì sao bài thơ vừa tươi sáng vừa man mác.",
          points="Tuổi trẻ · Bệnh tật · Di sản"),
    scene("numbered",
          "Cuộc đời Hàn Mặc Tử có thể chia thành ba chặng để dễ nhớ. Chặng một, từ một chín mười hai đến khoảng một chín ba sáu: tuổi trẻ, học giỏi, làm báo, "
          "yêu và làm thơ. Đây là thời kỳ Mùa xuân chín ra đời. Chặng hai, từ một chín ba sáu: phát bệnh, lui về Quy Nhơn và Phan Thiết, sống trong đau đớn. "
          "Chặng ba, những năm cuối, ông viết những bài thơ điên loạn, siêu thực, nổi tiếng nhất. Ba chặng này giải thích vì sao thơ ông có hai mặt: "
          "ánh sáng và bóng tối. Mùa xuân chín thuộc mặt ánh sáng, nhưng ngay trong ánh sáng đã có một nỗi buồn biết trước.",
          layout="numbered", kicker="BA CHẶNG CUỘC ĐỜI",
          blocks=[{"label": "1912", "text": "**Sinh** tại Lệ Mỹ, Đồng Hới; tên thật Nguyễn Trọng Trí; sau sống nhiều năm ở Quy Nhơn."},
                  {"label": "1932–36", "text": "**Tuổi trẻ rực rỡ:** học giỏi, làm báo, in thơ, yêu. Mùa xuân chín ra đời trong khoảng này."},
                  {"label": "1936", "text": "**Phát bệnh phong**, lui về sống ẩn dật; thơ chuyển sang đau đớn và siêu thực."},
                  {"label": "1940", "text": "**Mất** tại trại phong Quy Hoà, hai mươi tám tuổi, để lại một di sản thơ khổng lồ."}]),
    scene("columns",
          "Hãy đặt Mùa xuân chín bên cạnh những bài thơ nổi tiếng nhất của ông để thấy nó đứng ở đâu. Đây thôn Vĩ Dạ là một bức thư tình gửi một người con gái xứ Huế, "
          "vừa trong trẻo vừa day dứt. Đây thôn Vĩ Dạ viết sau khi ông đã biết bệnh. Còn Mùa xuân chín là một trong những bài trong trẻo nhất, "
          "ít bóng tối nhất, và vì thế nó đại diện cho chặng ánh sáng. Khi đề hỏi về cảm hứng, hiểu được vị trí này giúp các em lí giải chính xác hơn.",
          layout="columns", kicker="VỊ TRÍ CỦA BÀI THƠ",
          cols=[{"head": "Mùa xuân chín", "body": "Trong trẻo, tươi sáng, nỗi buồn nhẹ như khói. Đại diện cho chặng ánh sáng của Hàn Mặc Tử.", "color": "#C9A227"},
                {"head": "Đây thôn Vĩ Dạ", "body": "Trong trẻo nhưng day dứt hơn, viết sau khi bệnh. Vẫn còn ánh sáng, nhưng có nỗi chia lìa.", "color": "#7FB069"},
                {"head": "Thơ điên – cuối đời", "body": "Siêu thực, dữ dội, trăng, máu, hồn. Không còn tươi sáng theo nghĩa thông thường.", "color": "#C9705A"}]),
    scene("advice",
          "Một lời cảnh báo khi viết về Hàn Mặc Tử. Nhiều học sinh, vì biết ông mất vì bệnh phong ở tuổi hai mươi tám, nên gán cho Mùa xuân chín một nỗi buồn bi kịch, "
          "hoặc đọc bài thơ như một lời tiên tri về cái chết. Điều đó không sai về mặt cảm xúc, nhưng nó không có trong ngữ liệu của đề. "
          "Khi làm bài, chỉ phân tích những gì bài thơ hiển hiện. Nỗi buồn trong bài thơ là nỗi nhớ làng của kẻ xa xứ, không phải bi kịch của bệnh tật. "
          "Hãy phân biệt giữa kiến thức về tác giả và bằng chứng của văn bản.",
          layout="advice", kicker="CẢNH BÁO",
          headline="Đừng đọc bài thơ bằng tiểu sử.",
          body="Nỗi buồn trong Mùa xuân chín là nỗi nhớ quê của “khách xa”, không phải bi kịch bệnh tật. Chỉ phân tích những gì có trong bốn khổ của ngữ liệu."),
]))

CHAPTERS.append(("THỜI ĐẠI", "07 · Thơ mới · Di sản", [
    scene("section",
          "Mùa xuân chín là một sản phẩm của thời đại. Hiểu Thơ mới ra đời trong phản ứng nào, chống lại cái gì, và giành lại điều gì, "
          "sẽ giúp các em trả lời câu hỏi về cảm hứng và câu hỏi liên hệ một cách có chiều sâu. Chúng ta sẽ đi qua ba ý: Thơ mới chống lại Đường luật ở điểm nào, "
          "Thơ mới giành lại cái tôi như thế nào, và Mùa xuân chín kết hợp hai dòng thơ mới ra sao.",
          layout="section", section_no="VI", kicker="PHẦN VI · THỜI ĐẠI",
          title="THƠ MỚI",
          subtitle="1932–1945 · Chống luật · Giành cái tôi · Mở ngôn ngữ",
          body="Đặt bài thơ trong phong trào để hiểu vì sao nó dùng thể bảy chữ mà vẫn khác Đường thi.",
          points="Phản kháng · Cái tôi · Ngôn ngữ"),
    scene("columns",
          "Thơ mới chống lại Đường luật ở ba điểm. Một: bỏ niêm luật, bỏ đối chặt. Hai: bỏ số câu cố định, cho phép khổ thơ tự do. "
          "Ba: đưa ngôn ngữ đời thường và cái tôi cá nhân vào thơ. Mùa xuân chín đứng ở giữa hai bờ: nó giữ nền bảy chữ và nhịp bốn ba của truyền thống, "
          "nhưng số khổ tự do, vần linh hoạt, và cái tôi trữ tình rất mới. Chính sự đứng giữa này làm nên vẻ đẹp riêng của bài thơ: "
          "nó vừa cổ điển vừa hiện đại, vừa như dân ca vừa như thơ tượng trưng.",
          layout="columns", kicker="THƠ MỚI CHỐNG GÌ",
          cols=[{"head": "Chống niêm luật", "body": "Bỏ đối chặt, bỏ bằng trắc nghiêm ngặt; câu thơ co duỗi theo cảm xúc.", "color": "#7FB069"},
                {"head": "Chống khuôn khổ", "body": "Số câu, số khổ tự do; khổ bốn dòng không còn là luật mà là lựa chọn.", "color": "#D9A441"},
                {"head": "Giành cái tôi", "body": "Cái tôi trữ tình được nói to: buồn, yêu, nhớ, đau, không còn phải giấu sau điển tích.", "color": "#C9705A"}]),
    scene("numbered",
          "Các em có thể dùng ba cặp so sánh sau cho bất kỳ câu hỏi liên hệ nào. Cặp một: Mùa xuân chín và Vội vàng, cùng mùa xuân, khác nhịp điệu. "
          "Cặp hai: Mùa xuân chín và Đây thôn Vĩ Dạ, cùng tác giả, khác sắc thái. Cặp ba: Mùa xuân chín và Mùa xuân nho nhỏ, cùng chủ đề mùa xuân, khác thế hệ. "
          "Với mỗi cặp, hãy nhớ một điểm giống và một điểm khác, kèm một dẫn chứng. Chỉ cần ba cặp này, các em đã đủ để trả lời mọi câu hỏi liên hệ "
          "mà đề có thể ra.",
          layout="numbered", kicker="BA CẶP SO SÁNH",
          blocks=[{"label": "01", "text": "**Mùa xuân chín / Vội vàng:** cùng mùa xuân, khác nhịp — chậm, ngân vs. nhanh, gấp; khác thái độ — biết ơn vs. tham lam sống."},
                  {"label": "02", "text": "**Mùa xuân chín / Đây thôn Vĩ Dạ:** cùng tác giả, cùng nỗi nhớ; khác đối tượng — nhớ một làng vs. nhớ một người, một khu vườn."},
                  {"label": "03", "text": "**Mùa xuân chín / Mùa xuân nho nhỏ:** cùng mùa xuân; khác thế hệ — thơ mới tiền chiến vs. thơ kháng chiến; khác cái tôi — cô đơn vs. hoà vào cộng đồng."}]),
    scene("columns",
          "Hãy cùng so sánh Mùa xuân chín với Vội vàng của Xuân Diệu, cặp so sánh quan trọng nhất. Cả hai bài đều về mùa xuân, đều dùng thể bảy chữ, "
          "đều là thơ mới. Nhưng Vội vàng mở bằng giục giã: tôi muốn tắt nắng đi, cho màu đừng nhạt mất. Còn Mùa xuân chín mở bằng một bức tranh tĩnh: "
          "trong làn nắng ửng, khói mơ tan. Xuân Diệu sợ thời gian trôi nên muốn níu; Hàn Mặc Tử biết thời gian trôi nên ngồi ngắm. Hai thái độ, "
          "hai vẻ đẹp. Nếu đề hỏi so sánh, các em có thể dùng chính cặp này.",
          layout="columns", kicker="SO SÁNH CHI TIẾT",
          cols=[{"head": "Mùa xuân chín", "body": "Mở bằng bức tranh tĩnh, nhịp chậm, ngân. Thái độ: ngắm, nâng niu, nhớ. Từ khoá: “chín”, “sang”, “sực”.", "color": "#C9A227"},
                {"head": "Vội vàng", "body": "Mở bằng lời giục giã, nhịp nhanh, gấp. Thái độ: níu, ôm, sợ mất. Từ khoá: “tắt nắng”, “buộc gió”, “vội”.", "color": "#7FB069"}]),
    scene("advice",
          "Một mẹo khi trả lời câu hỏi liên hệ: đừng kể lại tác phẩm được liên hệ. Giám khảo không cần biết em thuộc Vội vàng hay không, "
          "họ cần biết em có thấy được điểm giống và khác không. Vì vậy cấu trúc trả lời nên là: một câu nêu điểm giống, một câu nêu điểm khác, "
          "một câu lí giải vì sao lại khác nhau như vậy. Ba câu là đủ cho một câu hỏi liên hệ một điểm. Đừng viết cả đoạn phân tích tác phẩm kia.",
          layout="advice", kicker="MẸO",
          headline="Ba câu cho một câu hỏi liên hệ.",
          body="Một câu nêu điểm giống · một câu nêu điểm khác · một câu lí giải vì sao khác. Không kể lại tác phẩm được liên hệ; giám khảo đã biết tác phẩm đó."),
]))

CHAPTERS.append(("NGỮ LIỆU MỞ RỘNG", "07 · Đọc thêm", [
    scene("section",
          "Phần này dành cho các em muốn đọc thêm để viết sâu hơn. Chúng ta sẽ đọc một vài đoạn thơ và một bài thơ ngắn cùng chủ đề, "
          "rồi so sánh cách các tác giả xử lý chủ đề mùa xuân và nỗi nhớ. Đây không phải nội dung bắt buộc của đề, nhưng nó sẽ làm cho câu trả lời của các em có chiều sâu hơn. "
          "Và nếu đề năm sau ra một bài thơ khác, các em đã có sẵn một hệ thống so sánh.",
          layout="section", section_no="VI", kicker="PHẦN VI · MỞ RỘNG",
          title="ĐỌC THÊM",
          subtitle="Ba bài thơ · Ba cách xử lý mùa xuân",
          body="Không bắt buộc, nhưng đọc thêm sẽ giúp câu trả lời có chiều sâu và giúp các em linh hoạt khi đề đổi ngữ liệu.",
          points="Vội vàng · Đây thôn Vĩ Dạ · Mùa xuân nho nhỏ"),
    scene("quote",
          "Bài thứ nhất, trích Vội vàng của Xuân Diệu. Mình đọc bốn câu đầu. Tôi muốn tắt nắng đi, cho màu đừng nhạt mất. Tôi muốn buộc gió lại, "
          "cho hương đừng bay đi. Các em nghe thấy không: hai câu đầu là ước muốn bất khả thi, hai câu sau là một khát vọng. "
          "Xuân Diệu dùng động từ rất mạnh: tắt, buộc. Ông không ngắm mùa xuân như Hàn Mặc Tử, ông muốn giữ nó trong tay. "
          "Đó là thái độ của người sợ thời gian, và chính nỗi sợ ấy tạo nên vẻ đẹp của Vội vàng.",
          label="Vội vàng", layout="quote", kicker="ĐỌC THÊM · VỘI VÀNG",
          quote="Tôi muốn tắt nắng đi\nCho màu đừng nhạt mất;\nTôi muốn buộc gió lại\nCho hương đừng bay đi.",
          size=40, attribution="— Xuân Diệu, Vội vàng (1938)"),
    scene("quote",
          "Bài thứ hai, Đây thôn Vĩ Dạ, cũng của Hàn Mặc Tử. Sao anh không về chơi thôn Vĩ? Nhìn nắng hàng cau nắng mới lên. Vườn ai mướt quá xanh như ngọc. "
          "Lá trúc che ngang mặt chữ điền. Bốn câu, một câu hỏi và ba hình ảnh. Câu hỏi ở đầu, như một lời mời, nhưng cũng là một lời trách nhẹ. "
          "Nắng ở đây là nắng mới lên, khác với nắng ửng của Mùa xuân chín. Nếu nắng ửng là nắng sắp sáng hẳn, thì nắng mới lên là nắng vừa chạm. "
          "Hai bài thơ của cùng một tác giả, hai khoảnh khắc của buổi sáng, hai sắc thái của nỗi nhớ.",
          label="Đây thôn Vĩ Dạ", layout="quote", kicker="ĐỌC THÊM · ĐÂY THÔN VĨ DẠ",
          quote="Sao anh không về chơi thôn Vĩ?\nNhìn nắng hàng cau nắng mới lên.\nVườn ai mướt quá xanh như ngọc\nLá trúc che ngang mặt chữ điền.",
          size=38, attribution="— Hàn Mặc Tử, Đây thôn Vĩ Dạ (1938)"),
    scene("quote",
          "Bài thứ ba, Mùa xuân nho nhỏ của Thanh Hải. Mọc giữa dòng sông xanh, một bông hoa tím biếc. Ơi con chim chiền chiện, hót chi mà vang trời. "
          "Từng giọt long lanh rơi, tôi đưa tay tôi hứng. Các em thấy một thái độ khác hẳn: người viết đưa tay ra hứng từng giọt mùa xuân. "
          "Không phải ngắm, không phải níu, mà là hứng, đón nhận. Thanh Hải viết bài này trong bệnh viện, vài tuần trước khi mất. "
          "Mùa xuân ở đây không còn là mùa của một cá nhân, mà là mùa của đất nước, của cộng đồng. Đây là cặp so sánh thứ ba: khác thế hệ, khác cái tôi.",
          label="Mùa xuân nho nhỏ", layout="quote", kicker="ĐỌC THÊM · MÙA XUÂN NHO NHỎ",
          quote="Mọc giữa dòng sông xanh\nMột bông hoa tím biếc.\nƠi con chim chiền chiện\nHót chi mà vang trời.\nTừng giọt long lanh rơi\nTôi đưa tay tôi hứng.",
          size=38, attribution="— Thanh Hải, Mùa xuân nho nhỏ (1980)"),
    scene("grid",
          "Tổng hợp ba bài thơ trong một bảng. Mùa xuân chín: ngắm, chậm, biết ơn. Vội vàng: níu, gấp, tham lam sống. Đây thôn Vĩ Dạ: nhớ, man mác, day dứt. "
          "Mùa xuân nho nhỏ: hứng, hoà vào cộng đồng. Bốn thái độ, bốn từ khoá. Khi đề hỏi liên hệ với một tác phẩm đã học, các em chỉ cần chọn một trong ba bài này "
          "và dùng đúng từ khoá. Đó là cách trả lời nhanh và chính xác.",
          layout="grid", kicker="BẢNG TỔNG HỢP", cols=2,
          cells=[{"label": "Mùa xuân chín", "text": "Ngắm · chậm · biết ơn · nhớ làng. Từ khoá: chín, sang, sực.", "color": "#C9A227"},
                 {"label": "Vội vàng", "text": "Níu · gấp · tham lam sống · sợ thời gian. Từ khoá: tắt nắng, buộc gió.", "color": "#7FB069"},
                 {"label": "Đây thôn Vĩ Dạ", "text": "Nhớ · man mác · day dứt · lời trách nhẹ. Từ khoá: sao anh không về.", "color": "#8FB3FF"},
                 {"label": "Mùa xuân nho nhỏ", "text": "Hứng · hoà vào cộng đồng · đất nước. Từ khoá: hứng, nho nhỏ, dâng.", "color": "#C9705A"}]),
    practice(10, "Viết một đoạn **8–10 câu** so sánh Mùa xuân chín với một trong ba bài vừa đọc, làm rõ một điểm giống và một điểm khác.",
             ["Nêu rõ hai bài được so sánh.", "Một điểm giống, có dẫn chứng ở cả hai bài.",
              "Một điểm khác, có dẫn chứng ở cả hai bài.", "Một câu lí giải nguyên nhân khác nhau."],
             narration="Phiếu luyện tập: mười hai phút để viết một đoạn so sánh. Hãy chọn bài mà em thấy gần gũi nhất, "
                       "và tập trung vào một điểm giống, một điểm khác. Đừng cố nói hết mọi thứ, hãy nói sâu một điều.",
             kicker="PHIẾU · ĐOẠN SO SÁNH"),
]))

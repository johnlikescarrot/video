"""PR #2 — the poem, read closely: context, stanza-by-stanza reading, craftsmanship."""
from .kit import scene, practice

CHAPTERS = []

# ------------------------------------------------------------------ context
CHAPTERS.append(("BỐI CẢNH", "02 · Bối cảnh & tác giả", [
    scene("section",
          "Chúng ta bắt đầu phần hai bằng việc đặt bài thơ vào bối cảnh của nó. "
          "Muốn hiểu Mùa xuân chín, các em cần biết ba thứ: một là phong trào Thơ mới đang làm gì vào năm một chín ba hai đến một chín bốn lăm; "
          "hai là Hàn Mặc Tử đứng ở đâu trong phong trào ấy; ba là bài thơ này ra đời trong hoàn cảnh nào. "
          "Chỉ mất mười phút cho phần này, nhưng nó sẽ giúp các em trả lời tốt hơn câu hỏi cảm hứng và câu hỏi liên hệ ở phần sau.",
          section_no="II", kicker="PHẦN HAI · ĐỌC HIỂU",
          title="BỐI CẢNH RA ĐỜI",
          subtitle="Thơ mới 1932–1945 · Hàn Mặc Tử · tập Nắng xuân (1937)",
          body="Đặt bài thơ vào đúng thời đại và đúng con người, mọi hình ảnh sẽ sáng nghĩa hơn.",
          points="Thơ mới · Tác giả · Tập thơ"),
    scene("numbered",
          "Thơ mới ra đời năm một chín ba hai với sự kiện Phan Khôi công bố bài Tình già trên báo Phụ nữ tân văn. "
          "Phong trào kéo dài đến năm một chín bốn lăm, làm thay đổi cách người Việt làm thơ: bỏ niêm luật chặt chẽ, giải phóng cái tôi, "
          "đưa ngôn ngữ đời thường vào thơ. Có ba dòng chính: dòng lãng mạn với Thế Lữ, Xuân Diệu, Hàn Mặc Tử; dòng tượng trưng với Bích Khê, "
          "và dòng thơ mới mang âm hưởng dân ca. Bài thơ của chúng ta thuộc dòng lãng mạn, nhưng nó lại rất gần với dân ca ở nhịp điệu.",
          kicker="BỐI CẢNH · THƠ MỚI",
          blocks=[{"label": "1932", "text": "**Mốc mở đầu:** Phan Khôi công bố “Tình già”, đánh dấu sự ra đời của Thơ mới trên văn đàn."},
                  {"label": "1932–1945", "text": "**Mười ba năm** giải phóng thi ca: bỏ niêm luật, giải phóng cái tôi, đưa đời thường vào thơ."},
                  {"label": "Ba dòng", "text": "**Lãng mạn** (Thế Lữ, Xuân Diệu, Hàn Mặc Tử) — **Tượng trưng** (Bích Khê) — **Dân ca, bình dân**."},
                  {"label": "Mùa xuân chín", "text": "Thuộc dòng lãng mạn, nhưng nhịp điệu và chất liệu rất gần dân ca Bình Định – Quảng Nam."}]),
    scene("quote",
          "Trước khi đọc tiếp, mình muốn các em nghe lại bốn khổ thơ của ngữ liệu, lần này chậm hơn, để cảm nhận độ chín của từng chữ. "
          "Trong làn nắng ửng: khói mơ tan. Đôi mái nhà tranh lấm tấm vàng. Sột soạt gió trêu tà áo biếc. Trên giàn thiên lý, bóng xuân sang. "
          "Sóng cỏ xanh tươi gợn tới trời. Bao cô thôn nữ hát trên đồi. Ngày mai trong đám xuân xanh ấy, có kẻ theo chồng, bỏ cuộc chơi. "
          "Tiếng ca vắt vẻo lưng chừng núi. Hổn hển như lời của nước mây. Thầm thì với ai ngồi dưới trúc. Nghe ra ý vị và thơ ngây. "
          "Khách xa, gặp lúc mùa xuân chín. Lòng trí bâng khuâng sực nhớ làng. Chị ấy, năm nay còn gánh thóc. Dọc bờ sông trắng nắng chang chang?",
          kicker="NGỮ LIỆU · BỐN KHỔ TRONG ĐỀ",
          quote="Trong làn nắng ửng: khói mơ tan,\nĐôi mái nhà tranh lấm tấm vàng.\n"
                "Sột soạt gió trêu tà áo biếc,\nTrên giàn thiên lý – bóng xuân sang.\n\n"
                "Sóng cỏ xanh tươi gợn tới trời,\nBao cô thôn nữ hát trên đồi;\n"
                "Ngày mai trong đám xuân xanh ấy,\nCó kẻ theo chồng bỏ cuộc chơi.\n\n"
                "Tiếng ca vắt vẻo lưng chừng núi,\nHổn hển như lời của nước mây,\n"
                "Thầm thì với ai ngồi dưới trúc,\nNghe ra ý vị và thơ ngây.\n\n"
                "Khách xa, gặp lúc mùa xuân chín,\nLòng trí bâng khuâng sực nhớ làng:\n"
                "“– Chị ấy, năm nay còn gánh thóc,\nDọc bờ sông trắng nắng chang chang?”",
          size=30, attribution="— Hàn Mặc Tử, Mùa xuân chín (bản trong đề kiểm tra)"),
    scene("advice",
          "Có một điều rất quan trọng các em cần nhớ về ngữ liệu: bản trong đề chỉ gồm bốn khổ. "
          "Bài thơ đầy đủ của Hàn Mặc Tử có tám khổ, nhưng đề kiểm tra trích bốn khổ để vừa thời gian đọc. "
          "Khi làm bài, các em chỉ được trích và phân tích trong bốn khổ này. Nếu các em nhớ bản đầy đủ và trích một câu nằm ngoài ngữ liệu, "
          "bài làm có thể bị đánh giá là không bám văn bản. Đây là lỗi rất nhỏ nhưng mất điểm rất lớn.",
          kicker="LƯU Ý NGỮ LIỆU",
          headline="Chỉ trích trong bốn khổ của đề.",
          body="Bản đầy đủ có tám khổ; ngữ liệu trong đề gồm khổ 1–4. Mọi dẫn chứng khi làm bài phải nằm trong phạm vi bốn khổ này."),
    scene("numbered",
          "Tập Nắng xuân được xuất bản năm một chín ba bảy, khi Hàn Mặc Tử đang sống những năm cuối cùng của đời mình. "
          "Tên tập thơ đã nói lên tinh thần của nó: nắng, xuân, một thứ ánh sáng tươi trẻ và mong manh. "
          "Trong tập này có những bài rất nổi tiếng như Mùa xuân chín, Đây thôn Vĩ Dạ, Hàn Mặc Tử viết về quê hương, về tình yêu, "
          "về cái đẹp, nhưng luôn có một nốt buồn phía sau. Cái buồn ấy không phải là bi quan; đó là sự tỉnh thức về thời gian và chia ly. "
          "Đọc Mùa xuân chín, các em sẽ thấy đúng cấu trúc tinh thần này: tươi sáng trên bề mặt, man mác ở tầng sâu.",
          kicker="TÁC PHẨM · NẮNG XUÂN",
          blocks=[{"label": "01", "text": "**Nhan đề:** “Nắng” và “xuân” — ánh sáng và mùa sinh trưởng, hai chất liệu chính của tập thơ."},
                  {"label": "02", "text": "**Tinh thần:** tươi trẻ nhưng mong manh; đẹp nhưng biết mình đang mất."},
                  {"label": "03", "text": "**Cùng tập thơ:** Đây thôn Vĩ Dạ, Mùa xuân chín và nhiều bài thơ tình nổi tiếng khác."},
                  {"label": "04", "text": "**Đọc đúng:** cảm nhận trước, phân tích sau — đừng vội gán cho bài thơ một nỗi buồn bi kịch không có trong ngữ liệu."}]),
]))

# ------------------------------------------------------------------ stanza by stanza
STANZAS = [
    ("KHỔ 1 · ÁNH SÁNG MỞ MÙA",
     ["Trong làn nắng ửng: khói mơ tan,", "Đôi mái nhà tranh lấm tấm vàng.",
      "Sột soạt gió trêu tà áo biếc,", "Trên giàn thiên lý – bóng xuân sang."],
     "Khổ thơ thứ nhất có bốn câu, mỗi câu là một nét vẽ. Câu một mở bằng ánh nắng. Câu hai hạ xuống mái nhà. "
     "Câu ba đưa gió vào. Câu bốn kết bằng bóng xuân. Chúng ta sẽ đọc từng câu và dừng ở những chữ đắt nhất. "
     "Trước hết, nắng không phải nắng vàng, mà nắng ửng: ngọn nắng đang chuyển sang màu hồng, như ai đó vừa thổi vào buổi sáng. "
     "Khói mơ tan gợi một làn khói mỏng đến mức gần như không còn là khói. Chữ tan ở cuối câu làm bức tranh vừa mở ra đã nhẹ đi.",
     "Khổ 1 · câu 1–2",
     [{"label": "01", "text": "**“nắng ửng”:** không phải nắng vàng mà là ngọn nắng đang hồng lên — buổi sáng vừa được thắp."},
      {"label": "02", "text": "**“khói mơ tan”:** khói mỏng như mơ và tan rất nhanh; chữ “tan” làm câu thơ nhẹ hẫng."},
      {"label": "03", "text": "**“lấm tấm vàng”:** nắng đậu thành hạt trên mái rơm; từ láy khiến người đọc nhìn được từng hạt."},
      {"label": "04", "text": "**Tương phản mềm:** khói tan ở trên, nắng đọng ở dưới — một câu thơ có hai hướng chuyển động."}]),
    ("KHỔ 1 · GIÓ & MÙA XUÂN",
     ["Trong làn nắng ửng: khói mơ tan,", "Đôi mái nhà tranh lấm tấm vàng.",
      "Sột soạt gió trêu tà áo biếc,", "Trên giàn thiên lý – bóng xuân sang."],
     "Hai câu sau của khổ một mới thật sự làm bài thơ sống. Sột soạt là âm thanh rất nhỏ, nhỏ đến mức các em phải lắng nghe. "
     "Gió trêu tà áo biếc: gió không thổi, gió trêu. Một chữ trêu biến gió thành đứa trẻ tinh nghịch, biến tà áo thành đối tượng của một trò đùa. "
     "Rồi câu bốn: trên giàn thiên lý, bóng xuân sang. Mùa xuân không hiện ra như một khối, mà như một cái bóng bước qua sân. "
     "Đó là cách miêu tả mùa xuân tinh tế nhất trong thơ mới Việt Nam: mùa xuân có bước chân.",
     "Khổ 1 · câu 3–4",
     [{"label": "01", "text": "**“sột soạt”:** âm thanh nửa thực nửa tưởng, chỉ đủ để biết có chuyển động."},
      {"label": "02", "text": "**“trêu”:** nhân hoá gió thành đứa trẻ; tạo không khí tươi vui, duyên dáng."},
      {"label": "03", "text": "**“tà áo biếc”:** sắc xanh non của mùa xuân; cũng có thể là áo của người con gái trong vườn."},
      {"label": "04", "text": "**“bóng xuân sang”:** mùa xuân đi như một người khách — động từ “sang” làm cả bài thơ chuyển động."}]),
    ("KHỔ 2 · SỨC XUÂN LAN RỘNG",
     ["Sóng cỏ xanh tươi gợn tới trời,", "Bao cô thôn nữ hát trên đồi;",
      "Ngày mai trong đám xuân xanh ấy,", "Có kẻ theo chồng bỏ cuộc chơi."],
     "Khổ hai mở không gian. Từ mái nhà, tầm mắt bay ra đồi cỏ. Sóng cỏ xanh tươi gợn tới trời: cỏ không phẳng mà gợn như sóng, "
     "và sóng ấy chạm trời. Một chữ gợn làm cả triền đồi chuyển động. Rồi con người xuất hiện: bao cô thôn nữ hát trên đồi. "
     "Hai câu đầu của khổ hai là niềm vui trọn vẹn. Nhưng hai câu sau đổi giọng: ngày mai trong đám xuân xanh ấy, có kẻ theo chồng bỏ cuộc chơi. "
     "Chữ ngày mai làm tất cả chùng xuống. Xuân xanh không chỉ là mùa, mà là tuổi xanh của các cô gái. Và trong đám xuân ấy, một người sẽ rời cuộc chơi.",
     "Khổ 2 · vui và chùng",
     [{"label": "01", "text": "**“sóng cỏ … gợn tới trời”:** ẩn dụ chuyển đổi cảm giác; cỏ thành sóng, tầm mắt mở đến chân trời."},
      {"label": "02", "text": "**“xanh tươi”** đặt cạnh **“gợn”:** sắc xanh không tĩnh mà đang lan, đang thở."},
      {"label": "03", "text": "**“bao cô thôn nữ hát”:** con người hoà vào thiên nhiên; tiếng hát làm bức tranh có âm thanh."},
      {"label": "04", "text": "**“ngày mai … theo chồng, bỏ cuộc chơi”:** câu thơ báo trước chia ly; giọng chùng xuống, mở ra tầng cảm xúc thứ hai."}]),
    ("KHỔ 3 · ÂM THANH LÊN CAO",
     ["Tiếng ca vắt vẻo lưng chừng núi,", "Hổn hển như lời của nước mây,",
      "Thầm thì với ai ngồi dưới trúc", "Nghe ra ý vị và thơ ngây."],
     "Khổ ba là khổ của âm thanh. Tiếng ca vắt vẻo lưng chừng núi: tiếng hát không đứng yên, nó treo lơ lửng giữa lưng chừng núi. "
     "Từ vắt vẻo là một từ rất Hàn Mặc Tử: nó tạo ra độ cao và độ chông chênh cùng lúc. Rồi hổn hển như lời của nước mây: "
     "âm thanh hạ xuống, mang hơi thở. Đến câu ba, thầm thì với ai ngồi dưới trúc: âm thanh chui vào bóng trúc, thì thầm. "
     "Các em thấy một đường đi: từ trên cao, xuống hơi thở, rồi vào bóng râm. Cuối cùng, nghe ra ý vị và thơ ngây: người nghe không chỉ nghe tiếng, mà nghe ra cả hồn của mùa xuân.",
     "Khổ 3 · ba độ của âm thanh",
     [{"label": "01", "text": "**“vắt vẻo”:** tiếng ca treo lơ lửng — tạo độ cao, độ chênh vênh, rất đặc trưng Hàn Mặc Tử."},
      {"label": "02", "text": "**“hổn hển”:** âm thanh có hơi thở; nước mây như một sinh thể đang nói."},
      {"label": "03", "text": "**“thầm thì”:** âm thanh hạ xuống, gần gũi; người nghe bước vào cuộc trò chuyện."},
      {"label": "04", "text": "**“ý vị và thơ ngây”:** kết quả của việc nghe — không chỉ nghe tiếng mà hiểu được hồn của mùa xuân."}]),
    ("KHỔ 4 · KHÁCH XA NHỚ LÀNG",
     ["Khách xa, gặp lúc mùa xuân chín,", "Lòng trí bâng khuâng sực nhớ làng:",
      "“– Chị ấy, năm nay còn gánh thóc", "Dọc bờ sông trắng nắng chang chang?”"],
     "Khổ bốn là khổ quyết định. Một nhân vật mới xuất hiện: khách xa. Người này không ở trong bức tranh, mà đứng ngoài nhìn vào. "
     "Gặp lúc mùa xuân chín: chín là độ cuối, độ ngọt nhất, và cũng là lúc sắp rụng. Lòng trí bâng khuâng sực nhớ làng: chữ sực là chữ mạnh nhất của khổ thơ. "
     "Nỗi nhớ không đến từ từ, nó bật lên. Rồi dấu gạch đầu dòng và dấu ngoặc kép mở ra một câu hỏi: Chị ấy, năm nay còn gánh thóc, dọc bờ sông trắng nắng chang chang? "
     "Câu hỏi không có câu trả lời. Và chính cái không trả lời được ấy làm nên nỗi nhớ.",
     "Khổ 4 · nỗi nhớ bật lên",
     [{"label": "01", "text": "**“khách xa”:** nhân vật trữ tình xuất hiện trực tiếp, đứng ngoài bức tranh, là người nhớ."},
      {"label": "02", "text": "**“mùa xuân chín”:** độ cuối của mùa — đẹp nhất và cũng gần tàn nhất; chữ “chín” gánh cả nhan đề."},
      {"label": "03", "text": "**“sực nhớ làng”:** “sực” là động từ mạnh, nỗi nhớ bật lên không báo trước."},
      {"label": "04", "text": "**Dấu gạch đầu dòng + ngoặc kép:** biến lời kể thành lời thoại nội tâm; câu hỏi tu từ để ngỏ."}]),
]

for title, lines, narration, kicker, blocks in STANZAS:
    CHAPTERS.append(("ĐỌC TỪNG KHỔ", "02 · " + title.replace(" · ", " — ").title(), [
        scene("recitation", narration, kicker="ĐỌC · " + title.split(" · ")[0],
              lines=lines, active=0, numbered=True),
        scene("numbered", narration, kicker="PHÂN TÍCH · " + kicker, blocks=blocks),
    ]))

# ------------------------------------------------------------------ craft
CHAPTERS.append(("NGHỆ THUẬT", "02 · Tay nghề của bài thơ", [
    scene("section",
          "Bây giờ chúng ta rời khỏi việc đọc từng khổ và nhìn toàn bài như một người thợ nhìn một sản phẩm. "
          "Bài thơ hay ở đâu, và tại sao hay? Chúng ta sẽ đi qua năm phương diện: thể thơ và nhịp điệu, hệ thống hình ảnh, "
          "cách dùng từ loại, biện pháp tu từ, và cấu trúc cảm xúc của toàn bài. "
          "Đây là những kiến thức sẽ dùng lại ở câu ba, câu bốn và câu năm của đề.",
          section_no="II", kicker="PHẦN HAI · NGHỆ THUẬT",
          title="TAY NGHỀ CỦA BÀI THƠ",
          subtitle="Nhịp · Hình ảnh · Từ loại · Tu từ · Cấu trúc cảm xúc",
          body="Nhìn bài thơ như một người thợ nhìn sản phẩm: mỗi chi tiết đều có lí do tồn tại.",
          points="Nhịp điệu · Hình ảnh · Tu từ"),
    scene("columns",
          "Trước hết là thể thơ và nhịp điệu. Bài thơ viết theo thể bảy chữ, nhưng nhịp không đều. "
          "Câu mở đầu ngắt 4/3: trong làn nắng ửng, khói mơ tan. Câu thứ ba lại ngắt 3/4: sột soạt gió trêu, tà áo biếc. "
          "Sự co duỗi ấy làm cho câu thơ có hơi thở. Vần chân cũng rất linh hoạt: tan, vàng, sang ở khổ một; trời, đồi, chơi ở khổ hai. "
          "Các em hãy để ý: vần ang ở khổ một là vần mở, tạo cảm giác ngân; vần ơi ở khổ hai là vần trầm, tạo cảm giác chùng xuống đúng chỗ câu thơ chuyển buồn. "
          "Đó không phải ngẫu nhiên. Đó là kỹ thuật.",
          kicker="NHỊP & VẦN",
          cols=[{"head": "Nhịp co duỗi", "body": "Chủ yếu 4/3 nhưng biến đổi linh hoạt (3/4, 2/5). Nhịp thay đổi theo cảm xúc, không theo khuôn.", "color": "#C9A227"},
                {"head": "Vần linh hoạt", "body": "Khổ 1: tan – vàng – sang (vần ang, mở, ngân). Khổ 2: trời – đồi – chơi (vần ơi, trầm, chùng).", "color": "#7FB069"},
                {"head": "Vì sao quan trọng", "body": "Vần và nhịp ở đây mang nghĩa: chúng đổi đúng lúc cảm xúc đổi từ vui sang buồn.", "color": "#D9A441"}]),
    scene("numbered",
          "Thứ hai là hệ thống hình ảnh. Bài thơ có ba nhóm hình ảnh chính. Nhóm ánh sáng: nắng ửng, bóng xuân, nắng chang chang. "
          "Nhóm màu sắc: vàng của mái tranh, biếc của tà áo, xanh của cỏ, trắng của bờ sông. Nhóm chuyển động: tan, sang, gợn, theo, bỏ, vắt vẻo, gánh. "
          "Ba nhóm này tạo nên một bức tranh vừa rực rỡ vừa có nhịp. Đặc biệt, màu sắc cuối bài chuyển sang trắng: bờ sông trắng nắng chang chang. "
          "Từ vàng, biếc, xanh đến trắng là một hành trình ánh sáng: càng về cuối càng chói, và càng chói càng gợi nhớ.",
          kicker="HỆ THỐNG HÌNH ẢNH",
          blocks=[{"label": "01", "text": "**Ánh sáng:** nắng ửng → bóng xuân → nắng chang chang (tăng dần độ chói)."},
                  {"label": "02", "text": "**Màu sắc:** vàng (mái tranh) → biếc (áo) → xanh (cỏ) → trắng (bờ sông) — một dải màu đi từ ấm đến chói."},
                  {"label": "03", "text": "**Chuyển động:** tan, sang, gợn, theo, bỏ, vắt vẻo, gánh — bài thơ không có một khung hình tĩnh nào."},
                  {"label": "04", "text": "**Ý nghĩa:** càng về cuối càng chói là càng gần chia ly; ánh sáng trắng của bờ sông là ánh sáng của ký ức."}]),
    scene("columns",
          "Thứ ba là cách dùng từ loại. Hàn Mặc Tử rất mạnh ở động từ và từ láy. Hãy đếm: trêu, sang, gợn, theo, bỏ, vắt vẻo, hổn hển, thầm thì, sực, gánh. "
          "Mười động từ trong mười sáu dòng. Động từ làm cho bài thơ chuyển động liên tục. Từ láy thì làm cho câu thơ có da thịt: lấm tấm, sột soạt, vắt vẻo, hổn hển, thầm thì, bâng khuâng. "
          "Mỗi từ láy là một lần người đọc được chạm vào âm thanh. Nếu các em phải chọn một đặc điểm để nói về phong cách Hàn Mặc Tử trong bài này, hãy chọn: "
          "bài thơ được viết bằng động từ và bằng âm thanh.",
          kicker="TỪ LOẠI",
          cols=[{"head": "Động từ", "body": "trêu – sang – gợn – theo – bỏ – vắt vẻo – hổn hển – thầm thì – sực – gánh. Bài thơ chuyển động không ngừng.", "color": "#C9A227"},
                {"head": "Từ láy", "body": "lấm tấm – sột soạt – vắt vẻo – hổn hển – thầm thì – bâng khuâng – chang chang. Mỗi từ là một lần chạm vào âm thanh.", "color": "#7FB069"}]),
    scene("numbered",
          "Thứ tư là biện pháp tu từ. Bài thơ dùng nhân hoá rất nhiều: gió trêu, xuân sang. Dùng ẩn dụ: sóng cỏ, bóng xuân, mùa xuân chín. "
          "Dùng chuyển đổi cảm giác: hổn hển như lời của nước mây. Dùng câu hỏi tu từ ở cuối bài. Và đặc biệt, dùng dấu câu như một phương tiện nghệ thuật: "
          "dấu hai chấm mở ra lời nói, dấu gạch đầu dòng đánh dấu lời thoại, dấu ngoặc kép bao trọn câu hỏi. "
          "Khi làm câu ba và câu năm, các em hãy nhớ: đừng chỉ gọi tên biện pháp, hãy chỉ ra biện pháp ấy nằm ở chữ nào, và nó tạo ra hiệu quả gì.",
          kicker="BIỆN PHÁP TU TỪ",
          blocks=[{"label": "01", "text": "**Nhân hoá:** “gió trêu”, “bóng xuân sang” — thiên nhiên có tình ý, có bước chân."},
                  {"label": "02", "text": "**Ẩn dụ:** “sóng cỏ”, “bóng xuân”, “mùa xuân chín” — những so sánh ngầm làm câu thơ có chiều sâu."},
                  {"label": "03", "text": "**Chuyển đổi cảm giác:** “hổn hển như lời của nước mây” — nghe bằng mắt, nhìn bằng tai."},
                  {"label": "04", "text": "**Dấu câu như nghệ thuật:** hai chấm, gạch đầu dòng, ngoặc kép — dựng lời nói và tạo tầng giọng."}]),
    scene("numbered",
          "Cuối cùng là cấu trúc cảm xúc của toàn bài. Nếu các em vẽ một đường cong, nó sẽ đi thế này: khổ một là khởi đầu tươi sáng và tĩnh; "
          "khổ hai mở rộng không gian và vui; cuối khổ hai bắt đầu chùng xuống; khổ ba là âm thanh dày lên rồi lắng lại; khổ bốn là nỗi nhớ bật lên. "
          "Đường cong này có một điểm đặc biệt: nó không đi xuống thành bi kịch, mà dừng lại ở một câu hỏi. Chính câu hỏi để ngỏ làm cho bài thơ không kết thúc. "
          "Khi gặp câu hỏi về cảm hứng chủ đạo, các em có thể dùng cấu trúc này để lí giải: bài thơ vừa tươi sáng vừa man mác, vì tươi sáng là bề mặt còn man mác là độ sâu.",
          kicker="CẤU TRÚC CẢM XÚC",
          blocks=[{"label": "01", "text": "**Khổ 1 — mở, tĩnh:** ánh sáng, khói, mái tranh; gió trêu; bóng xuân bước vào."},
                  {"label": "02", "text": "**Khổ 2 — mở rộng, vui rồi chùng:** sóng cỏ tới trời, tiếng hát; rồi “ngày mai… theo chồng, bỏ cuộc chơi”."},
                  {"label": "03", "text": "**Khổ 3 — dày lên rồi lắng:** vắt vẻo → hổn hển → thầm thì; âm thanh đi vào bóng trúc."},
                  {"label": "04", "text": "**Khổ 4 — bật lên:** “sực nhớ làng”, câu hỏi tu từ; bài thơ dừng ở chỗ để ngỏ, không kết thúc."}]),
]))

CATALOG = """
Thư viện ngữ liệu song song: (1) Mùa xuân chín — Hàn Mặc Tử; (2) Vội vàng — Xuân Diệu;
(3) Đây thôn Vĩ Dạ — Hàn Mặc Tử; (4) Tràng giang — Huy Cận; (5) Mùa xuân nho nhỏ — Thanh Hải.
Dùng các bài này để luyện câu hỏi liên hệ và so sánh.
"""

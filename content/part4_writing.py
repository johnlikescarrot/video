"""PR #4 — Phần II: the 4,0-point persuasive essay, taught from zero to a full essay.

Flow: task → what the marker wants → choosing a topic (5 worked topics) →
the three-part skeleton → demonstrative paragraphs → rhetoric (ethos/pathos/logos)
→ evidence → tone → a fully read model essay → annotation → self-marking rubric
→ timed practice (outline, paragraph, full essay).
"""
from . import exam
from .kit import scene, practice

CHAPTERS = []

# ---------------------------------------------------------------- opener
CHAPTERS.append(("PHẦN II · VIẾT", "04 · Viết · Mở đầu", [
    scene("section",
          "Chúng ta đến phần hai của đề, phần viết, bốn điểm, chiếm bốn mươi phần trăm bài thi. Đây là phần dễ mất điểm nhất, "
          "và cũng là phần có thể luyện nhanh nhất nếu các em biết cấu trúc. Trong ba mươi phút tới, mình sẽ cùng các em đi từ đề bài đến một bài văn hoàn chỉnh: "
          "chọn vấn đề, lập dàn ý, viết từng đoạn, chọn giọng điệu, và tự chấm. Cuối phần này, các em sẽ viết một bài đầy đủ trong thời gian thật.",
          layout="section", section_no="IV", kicker="PHẦN IV · VIẾT",
          title="BÀI VĂN THUYẾT PHỤC",
          subtitle="Nghị luận xã hội · 4,0 điểm · ~35 phút",
          body="Yêu cầu của đề: thuyết phục người khác từ bỏ một thói quen hay một quan niệm chưa phù hợp trong đời sống giới trẻ.",
          points="Biết 1,0 · Hiểu 1,0 · Vận dụng 2,0"),
    scene("question",
          "Đây là đề bài chính thức của phần viết. Mình đọc nguyên văn. Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm "
          "chưa phù hợp trong đời sống giới trẻ hiện nay. Bốn cụm từ cần gạch chân: thuyết phục, từ bỏ, một thói quen hay một quan niệm, "
          "và trong đời sống giới trẻ hiện nay. Bốn cụm từ này là bốn ràng buộc mà bài làm phải đáp ứng.",
          label="Đề bài", num="Phần II", text=exam.WRITING_TASK["text"], tag="Vận dụng",
          points="4,0 điểm", dots=(1, 1), kicker="PHẦN II · VIẾT"),
    scene("grid",
          "Hãy phân tích đề theo bốn ràng buộc. Ràng buộc một: thuyết phục, nghĩa là bài viết phải có người nghe, phải có đại từ nhân xưng, phải có giọng nói. "
          "Ràng buộc hai: từ bỏ, nghĩa là phải nói rõ cái gì cần bỏ và bỏ bằng cách nào. Ràng buộc ba: một thói quen hay một quan niệm, nghĩa là được chọn, nhưng phải cụ thể. "
          "Ràng buộc bốn: trong đời sống giới trẻ hiện nay, nghĩa là bằng chứng phải thời sự và gần gũi. Bốn ràng buộc này chính là bốn tiêu chí chấm điểm ở mức Biết. "
          "Thiếu một ràng buộc là mất một phần điểm.",
          layout="grid", kicker="PHÂN TÍCH ĐỀ", cols=2,
          cells=[{"label": "Thuyết phục", "text": "Có người nghe cụ thể, có đại từ “chúng ta”, “các bạn”, có giọng nói chứ không phải bài thuyết trình khô khan.", "color": "#7FB069"},
                 {"label": "Từ bỏ", "text": "Phải chỉ ra cái cần bỏ, vì sao bỏ, và bỏ bằng cách nào. Không chỉ nêu tác hại chung chung.", "color": "#D9A441"},
                 {"label": "Một thói quen / quan niệm", "text": "Chọn một vấn đề cụ thể, có biểu hiện rõ. “Nghiện mạng xã hội” là quá rộng; “lướt điện thoại trước giờ ngủ” là vừa.", "color": "#C9705A"},
                 {"label": "Giới trẻ hiện nay", "text": "Bằng chứng gần gũi, thời sự: lớp học, nhóm chat, video ngắn, áp lực đồng trang lứa.", "color": "#8FB3FF"}]),
    scene("numbered",
          "Trước khi viết, hãy hiểu bốn điểm được chia thế nào. Một điểm cho mức Biết: đúng kiểu bài, xác định đúng vấn đề, đủ ba phần. "
          "Một điểm cho mức Hiểu: hệ thống luận điểm rõ ràng, lí lẽ mạch lạc, bằng chứng xác thực. Hai điểm cho mức Vận dụng: giọng điệu thuyết phục, bằng chứng tích cực, "
          "hóa giải tâm lí e ngại, và có yếu tố biểu cảm. Nhìn vào đây, các em thấy một điều rất quan trọng: hai điểm lớn nhất nằm ở mức Vận dụng. "
          "Nghĩa là bài văn đúng khuôn mẫu chỉ được khoảng hai điểm. Muốn được bốn điểm, bài phải có giọng và có sự tinh tế.",
          layout="numbered", kicker="BỐN ĐIỂM ĐƯỢC CHIA THẾ NÀO",
          blocks=[{"label": "1,0", "text": "**Biết:** đúng kiểu bài nghị luận thuyết phục, xác định đúng vấn đề, đủ bố cục ba phần."},
                  {"label": "1,0", "text": "**Hiểu:** hệ thống luận điểm rõ (biểu hiện – lí do – cách từ bỏ), lí lẽ sắc bén, bằng chứng xác thực."},
                  {"label": "2,0", "text": "**Vận dụng:** giọng điệu cảm thông và tôn trọng, bằng chứng tích cực, dự đoán và hóa giải e ngại, yếu tố biểu cảm, cá tính riêng."},
                  {"label": "!", "text": "**Cảnh báo:** đúng khuôn mà không có giọng thì dừng ở khoảng 2 điểm. Muốn 4 điểm, phải viết như đang nói với một người."}]),
]))

# ---------------------------------------------------------------- choosing a topic
TOPICS = [
    ("Trì hoãn",
     "thói quen trì hoãn, luôn để việc đến sát hạn",
     "Mình biết rất nhiều bạn, kể cả mình, có một câu thần chú: còn kịp mà. Bài tập còn ba ngày, còn kịp. Bài luận còn một đêm, "
     "vẫn kịp. Và rồi đến đêm cuối cùng, chúng ta thức đến ba giờ sáng, làm trong hoảng loạn, và tự nhủ lần sau sẽ khác. "
     "Nhưng lần sau lại y như lần trước. Trì hoãn không phải là lười. Trì hoãn là một cách trì hoãn nỗi sợ: sợ bài mình không đủ tốt, "
     "nên chưa bắt đầu thì nó còn hoàn hảo. Cách thoát ra không phải là kỷ luật thép, mà là bắt đầu bằng một hành động nhỏ đến mức không thể từ chối: "
     "mở file, viết câu đầu tiên, làm mười lăm phút rồi được nghỉ. Khi đã bắt đầu, nỗi sợ mất đi một nửa.",
     [("Mở bài", "“Còn kịp mà” – câu thần chú của một thế hệ."),
      ("Biểu hiện", "Để việc đến sát hạn; làm trong hoảng loạn; lặp lại lời hứa."),
      ("Lí do cần bỏ", "Chất lượng giảm, stress tăng, cơ hội bị mất vì trượt hạn."),
      ("Cách bỏ", "Bắt đầu bằng 15 phút; chia nhỏ; hẹn giờ; báo cáo cho một người bạn.")]),
    ("Sống ảo",
     "quan niệm rằng cuộc sống trên mạng quan trọng hơn cuộc sống thật",
     "Có một câu nói mà mình nghe rất nhiều: không đăng thì coi như không xảy ra. Đi ăn, đi chơi, đi học, việc đầu tiên không phải là tận hưởng, "
     "mà là tìm góc chụp. Chúng ta sống để đăng, và đăng để được công nhận. Nhưng có một sự thật đau lòng: những lượt thích không giữ được ai. "
     "Nếu các em thử một tuần không đăng gì và xem mình còn thấy vui không, các em sẽ hiểu mình đang sống cho ai. "
     "Từ bỏ quan niệm sống ảo không phải là xóa mạng xã hội. Đó là trả lại cho mạng xã hội đúng vai trò của nó: một công cụ, không phải một thước đo giá trị.",
     [("Mở bài", "“Không đăng thì coi như không xảy ra” – một quan niệm đang lớn lên."),
      ("Biểu hiện", "Chụp ảnh trước khi tận hưởng; so sánh mình với hình ảnh đã chỉnh sửa."),
      ("Lí do cần bỏ", "Lo âu, mất kết nối thật, giá trị bản thân bị đo bằng lượt thích."),
      ("Cách bỏ", "Một tuần không đăng; giới hạn giờ dùng; chọn ba người bạn thật để dành thời gian.")]),
    ("Điện thoại trước giờ ngủ",
     "thói quen lướt điện thoại trước khi ngủ",
     "Mỗi tối, chúng ta làm một việc giống nhau: nằm xuống, định ngủ, rồi cầm điện thoại lên. Mười phút, hai mươi phút, rồi một giờ. "
     "Sáng hôm sau, chúng ta uể oải, cáu kỉnh, và lại hứa tối nay sẽ khác. Thói quen này đặc biệt nguy hiểm vì nó không ồn ào. "
     "Nó không giống như hút thuốc hay uống rượu, những thứ có cảnh báo rõ ràng. Nó lặng lẽ lấy đi giấc ngủ, và giấc ngủ là nền của mọi thứ khác: "
     "trí nhớ, tâm trạng, sức khoẻ. Từ bỏ nó không cần một cuộc cách mạng, chỉ cần một centimet: đặt điện thoại ra xa giường một bước chân.",
     [("Mở bài", "Một hành động quen thuộc mỗi tối, rất khó nhận ra là có hại."),
      ("Biểu hiện", "“Chỉ mười phút” rồi một giờ; kiểm tra điện thoại ngay khi tỉnh dậy."),
      ("Lí do cần bỏ", "Mất ngủ, giảm trí nhớ, lo âu, buổi sáng bị lấy đi."),
      ("Cách bỏ", "Sạc ngoài phòng ngủ; chế độ màu ấm sau 22 giờ; báo thức bằng đồng hồ riêng.")]),
    ("Học để thi",
     "quan niệm học chỉ để thi, thi xong là bỏ",
     "Từ nhỏ, chúng ta được dạy rằng học để thi. Điểm cao là thành công, điểm thấp là thất bại. Nhưng có một câu hỏi mà ít người hỏi: "
     "sau kỳ thi, chúng ta còn giữ được gì? Có những kiến thức chúng ta học thuộc trong một đêm và quên trong một tuần. "
     "Nếu học chỉ để thi, thì tri thức là thứ dùng một lần rồi bỏ, giống như một tờ giấy nháp. Nhưng tri thức thật là thứ ở lại và thay đổi cách ta nhìn thế giới. "
     "Từ bỏ quan niệm học để thi không có nghĩa là coi thường điểm số. Đó là đặt điểm số vào đúng chỗ: một dấu mốc, không phải đích đến.",
     [("Mở bài", "Câu hỏi: sau kỳ thi, chúng ta còn giữ được gì?"),
      ("Biểu hiện", "Học thuộc một đêm; thi xong là quên; chỉ học môn có điểm cao."),
      ("Lí do cần bỏ", "Tri thức dùng một lần; mất khả năng học suốt đời; học trở nên vô nghĩa."),
      ("Cách bỏ", "Học cách đặt câu hỏi; ghi chú bằng lời mình; áp dụng một điều vào thực tế.")]),
    ("Ngại hỏi",
     "thói quen ngại hỏi, sợ bị đánh giá là chậm",
     "Trong lớp, có một khoảng lặng rất đặc biệt: sau khi thầy cô hỏi có ai chưa hiểu không, và không ai giơ tay. "
     "Không phải vì tất cả đều hiểu, mà vì không ai muốn là người đầu tiên thừa nhận mình chưa hiểu. Chúng ta sợ một câu hỏi làm mình trông ngốc, "
     "nhưng quên rằng không hỏi thì sẽ ngốc thật. Đây là một thói quen đặc biệt phí phạm, vì chi phí để hỏi gần như bằng không, "
     "còn chi phí để giữ lỗ hổng kiến thức là rất lớn. Cách từ bỏ rất đơn giản: mỗi tuần, đặt một câu hỏi thật. Chỉ một thôi, và hỏi to.",
     [("Mở bài", "Khoảng lặng trong lớp khi thầy cô hỏi “có ai chưa hiểu không”."),
      ("Biểu hiện", "Biết mình chưa hiểu nhưng không giơ tay; gật đầu cho qua chuyện."),
      ("Lí do cần bỏ", "Lỗ hổng kiến thức tích tụ; sợ hỏi lại càng sợ học; mất cơ hội học từ người khác."),
      ("Cách bỏ", "Mỗi tuần một câu hỏi to; hỏi sau giờ; viết câu hỏi ra giấy trước khi hỏi.")]),
]

for i, (name, topic, narration, skeleton) in enumerate(TOPICS):
    CHAPTERS.append((f"CHỌN VẤN ĐỀ · {name.upper()}", f"04 · Vấn đề {i+1}: {name}", [
        scene("advice",
              f"Vấn đề thứ {i+1} mà mình gợi ý: {topic}. " + narration +
              " Với vấn đề này, các em có thể dùng ngay cho đề thi. Nhưng hãy nhớ: chọn vấn đề mình thật sự hiểu, "
              "vì giám khảo sẽ thấy sự chân thật trong từng câu.",
              label=name, layout="advice", kicker=f"VẤN ĐỀ {i+1} · GỢI Ý",
              headline=name, body=narration[:600]),
        scene("quote",
              f"Và đây là một mở bài mẫu cho vấn đề {name.lower()}. Mình đọc để các em nghe giọng. " + narration[:300] +
              " Các em chú ý: mở bài này không phán xét ai, nó bắt đầu bằng một quan sát mà người đọc thấy quen, "
              "rồi mới đề nghị thay đổi. Hãy học cách đặt vấn đề, đừng học thuộc lòng câu chữ.",
              label=f"Mẫu mở bài – {name}", layout="quote", kicker=f"MẪU · {name.upper()}",
              quote=narration, size=30 if len(narration) < 700 else 26,
              attribution=f"Mở bài tham khảo · {name}"),
        scene("numbered",
              f"Đây là dàn ý bốn bước cho vấn đề {name.lower()}. " +
              " ".join(f"{a}: {b}." for a, b in skeleton) +
              " Các em thấy không: mỗi vấn đề đều đi theo một khung giống nhau. Chính vì vậy các em chỉ cần học một khung, "
              "rồi áp vào bất kỳ thói quen hay quan niệm nào.",
              label=f"Dàn ý – {name}", layout="numbered",
              kicker=f"DÀN Ý · {name.upper()}",
              blocks=[{"label": f"{j+1:02d}", "text": f"**{a}:** {b}"} for j, (a, b) in enumerate(skeleton)]),
    ]))

# ---------------------------------------------------------------- skeleton & craft
CHAPTERS.append(("KỸ NĂNG VIẾT", "04 · Kỹ năng viết", [
    scene("section",
          "Bây giờ chúng ta vào phần kỹ năng. Có năm kỹ năng tạo nên một bài thuyết phục bốn điểm: dựng mở bài, dựng thân bài, chọn lí lẽ, chọn bằng chứng, "
          "và chọn giọng điệu. Mình sẽ dạy từng kỹ năng bằng cách đọc một ví dụ, rồi phân tích vì sao ví dụ ấy hiệu quả. "
          "Các em hãy viết theo, từng đoạn một, và đừng cố viết cả bài trong một lần.",
          layout="section", section_no="IV", kicker="PHẦN IV · KỸ NĂNG",
          title="NĂM KỸ NĂNG",
          subtitle="Mở bài · Thân bài · Lí lẽ · Bằng chứng · Giọng điệu",
          body="Mỗi kỹ năng có một công thức và một ví dụ mẫu. Học công thức, rồi viết lại bằng lời của mình.",
          points="Công thức · Ví dụ · Luyện tập"),
    scene("numbered",
          "Kỹ năng thứ nhất: mở bài. Một mở bài thuyết phục có bốn câu. Câu một: một quan sát hoặc một tình huống cụ thể. "
          "Câu hai: nêu vấn đề, thói quen hay quan niệm cần từ bỏ. Câu ba: thừa nhận vì sao người ta làm vậy, đây là câu tạo thiện cảm. "
          "Câu bốn: nêu mục đích của bài viết. Bốn câu, không hơn. Nhiều bạn viết cả đoạn văn dài dẫn dắt từ thời cổ đại, "
          "trong khi giám khảo chỉ cần biết em có nắm được vấn đề và có biết cách nói với người đọc hay không.",
          layout="numbered", kicker="KỸ NĂNG 1 · MỞ BÀI",
          blocks=[{"label": "01", "text": "**Quan sát:** một tình huống cụ thể, gần gũi: “còn kịp mà”, “chỉ mười phút thôi”."},
                  {"label": "02", "text": "**Nêu vấn đề:** gọi tên thói quen hoặc quan niệm cần từ bỏ, rõ ràng, không chung chung."},
                  {"label": "03", "text": "**Thừa nhận:** hiểu vì sao người ta làm vậy. Câu này tạo thiện cảm và mở đường cho phần sau."},
                  {"label": "04", "text": "**Mục đích:** nói rõ bài viết muốn gì: cùng nhau thay đổi, cùng thử một cách khác."}]),
    scene("quote",
          "Đây là một mở bài mẫu, mình đọc chậm. Mình muốn các em nghe bốn câu và nhận ra bốn câu ấy khớp với bốn bước vừa học. "
          "Câu một, quan sát: có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết, thức khuya để lướt điện thoại. "
          "Câu hai, nêu vấn đề: chúng ta biết nó không tốt, vậy mà sáng hôm sau chúng ta vẫn hứa tối nay sẽ ngủ sớm. "
          "Câu ba, thừa nhận: mình không viết bài này để trách ai, mình viết vì mình đã từng thức đến hai giờ sáng, và mình hiểu cảm giác ấy. "
          "Câu bốn, mục đích: nhưng mình cũng biết một cách để thoát ra, và mình muốn chia sẻ với các bạn. "
          "Bốn câu, bốn bước, và bài văn bắt đầu bằng sự đồng cảm chứ không phải bằng lời phán xét.",
          label="Mở bài mẫu", layout="quote", kicker="MẪU · MỞ BÀI",
          quote="Có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết: thức khuya để lướt điện thoại. Chúng ta biết nó không tốt. Vậy mà sáng hôm sau, chúng ta vẫn hứa tối nay sẽ ngủ sớm.\n\nMình không viết bài này để trách ai. Mình viết vì mình đã từng thức đến hai giờ sáng, và mình hiểu cảm giác ấy. Nhưng mình cũng biết một cách để thoát ra — và mình muốn chia sẻ với các bạn.",
          size=36, attribution="Mở bài tham khảo · đủ bốn bước"),
    scene("numbered",
          "Kỹ năng thứ hai: thân bài. Thân bài có ba luận điểm, mỗi luận điểm là một đoạn văn. Luận điểm một, biểu hiện: thói quen này diễn ra thế nào? "
          "Hãy miêu tả chân thực, không phán xét. Luận điểm hai, lí do cần từ bỏ: nó ảnh hưởng đến điều gì? Bản thân, học tập, sức khoẻ, các mối quan hệ. "
          "Luận điểm ba, cách từ bỏ: làm thế nào để bỏ? Cụ thể, từng bước nhỏ, khả thi. Mỗi đoạn văn bắt đầu bằng một câu chủ đề, "
          "sau đó là lí lẽ, rồi bằng chứng, rồi kết đoạn bằng một câu định hướng. Ba đoạn, ba bước, không thừa không thiếu.",
          layout="numbered", kicker="KỸ NĂNG 2 · THÂN BÀI",
          blocks=[{"label": "B1", "text": "**Biểu hiện:** thói quen diễn ra thế nào trong đời sống? Miêu tả chân thực, có chi tiết, không phán xét."},
                  {"label": "B2", "text": "**Lí do cần từ bỏ:** ảnh hưởng tới sức khoẻ, học tập, quan hệ, cơ hội. Phân tích, không chỉ liệt kê."},
                  {"label": "B3", "text": "**Cách từ bỏ:** từng bước nhỏ, khả thi, có thể làm ngay trong tuần này. Dự đoán và hóa giải tâm lí e ngại."},
                  {"label": "KB", "text": "**Kết bài:** khẳng định lại, khích lệ, mời gọi cùng thay đổi. Không lặp lại mở bài."}]),
    scene("columns",
          "Kỹ năng thứ ba: lí lẽ. Một lí lẽ tốt có ba phần: khẳng định, giải thích, và hệ quả. Ví dụ: khẳng định, thức khuya lướt điện thoại làm giảm chất lượng giấc ngủ. "
          "Giải thích, ánh sáng xanh từ màn hình làm cơ thể hiểu lầm là còn ban ngày, nên giảm hormone gây buồn ngủ. "
          "Hệ quả, sáng hôm sau, trí nhớ giảm, tâm trạng cáu kỉnh, và ta cần cà phê để tỉnh. Ba phần này làm cho lí lẽ có sức nặng, "
          "thay vì chỉ nói chung chung là có hại. Khi viết, hãy tự kiểm tra: lí lẽ của mình có phần giải thích chưa, hay chỉ dừng ở khẳng định?",
          layout="columns", kicker="KỸ NĂNG 3 · LÍ LẼ",
          cols=[{"head": "Khẳng định", "body": "Nêu rõ điều mình tin là đúng. Một câu, không vòng vo.", "color": "#7FB069"},
                {"head": "Giải thích", "body": "Vì sao điều đó đúng? Cơ chế, nguyên nhân, cách nó xảy ra. Đây là phần tạo chiều sâu.", "color": "#D9A441"},
                {"head": "Hệ quả", "body": "Nếu vậy thì điều gì xảy ra? Hệ quả với người trong cuộc, với người xung quanh.", "color": "#C9705A"}]),
    scene("numbered",
          "Kỹ năng thứ tư: bằng chứng. Có bốn loại bằng chứng mà các em có thể dùng mà không cần bịa số liệu. Loại một, trải nghiệm cá nhân: "
          "em đã từng thế nào, em đã thay đổi ra sao. Loại hai, quan sát trong lớp, trong nhóm bạn: những gì em thấy hằng ngày. "
          "Loại ba, câu chuyện của người khác: một bạn đã bỏ được thói quen, một anh chị đã thay đổi. Loại bốn, kiến thức phổ thông: "
          "những điều em biết về giấc ngủ, về trí nhớ, về tâm lý. Bốn loại này đều xác thực nếu em kể đúng. Và hãy ưu tiên bằng chứng tích cực, "
          "vì nó chứng minh vấn đề và đồng thời khích lệ người đọc.",
          layout="numbered", kicker="KỸ NĂNG 4 · BẰNG CHỨNG",
          blocks=[{"label": "01", "text": "**Trải nghiệm cá nhân:** ngắn, thật, có chi tiết. Không kể lể dài dòng."},
                  {"label": "02", "text": "**Quan sát trong lớp, trong nhóm:** cái mà người đọc cũng thấy, nên dễ đồng cảm."},
                  {"label": "03", "text": "**Câu chuyện của người khác:** một tấm gương cụ thể, có tên tình huống, không cần tên thật."},
                  {"label": "04", "text": "**Kiến thức phổ thông:** về giấc ngủ, trí nhớ, tâm lý — nói chắc, không bịa số."}]),
    scene("advice",
          "Mình muốn nói thêm về một lỗi mà rất nhiều bài văn thuyết phục mắc phải: viết bằng khẩu hiệu. "
          "Khẩu hiệu là những câu đúng nhưng không có gì để bàn: chúng ta phải sống có ích, chúng ta phải yêu quê hương, "
          "chúng ta phải từ bỏ thói quen xấu. Những câu ấy không sai, nhưng chúng không thuyết phục ai, vì người đọc đã biết từ trước. "
          "Thuyết phục bắt đầu từ chỗ khác: một câu chuyện cụ thể, một con số bất ngờ, một chi tiết mà người đọc chưa để ý. "
          "Hãy thay mỗi khẩu hiệu bằng một hình ảnh. Thay “phải sống có ích” bằng “ba mươi giờ mỗi tháng của bạn đang ở đâu”. "
          "Thay “hãy yêu quê hương” bằng “lần cuối bạn gọi cho bà là khi nào”. Cụ thể luôn thắng trừu tượng.",
          label="Tránh khẩu hiệu", layout="advice", kicker="KỸ NĂNG · CỤ THỂ HOÁ",
          headline="Cụ thể luôn thắng trừu tượng.",
          body="Thay “phải sống có ích” bằng “ba mươi giờ mỗi tháng của bạn đang ở đâu”. Thay “hãy yêu quê hương” bằng “lần cuối bạn gọi cho bà là khi nào”. Mỗi khẩu hiệu nên được thay bằng một hình ảnh."),
    scene("columns",
          "Kỹ năng thứ năm: giọng điệu. Đây là kỹ năng quyết định hai điểm Vận dụng. Có ba giọng cần tránh và ba giọng nên dùng. "
          "Giọng cần tránh: giọng phán xét, giọng hô hào, giọng giảng bài. Giọng nên dùng: giọng đồng cảm, giọng chia sẻ, giọng mời gọi. "
          "Cách kiểm tra rất đơn giản: đọc bài lên thành tiếng. Nếu nghe như một bài diễn văn, hãy viết lại. Nếu nghe như một người bạn đang nói chuyện, "
          "đó là giọng đúng. Hãy nhớ: người ta thay đổi vì được hiểu, không phải vì bị mắng.",
          layout="columns", kicker="KỸ NĂNG 5 · GIỌNG ĐIỆU",
          cols=[{"head": "Tránh", "body": "Phán xét (“các bạn thật vô trách nhiệm”), hô hào (“hãy từ bỏ ngay!”), giảng bài (“như chúng ta đã biết…”).", "color": "#C9705A"},
                {"head": "Dùng", "body": "Đồng cảm (“mình cũng từng…”), chia sẻ (“mình đã thử…”), mời gọi (“hay là tối nay chúng ta thử…”).", "color": "#7FB069"},
                {"head": "Kiểm tra", "body": "Đọc lên thành tiếng. Nếu nghe như diễn văn, viết lại. Nếu nghe như nói chuyện với một người bạn, giữ lại.", "color": "#D9A441"}]),
]))

# ---------------------------------------------------------------- full model essay
ESSAY = [
    ("Mở bài",
     "Có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết: thức khuya để lướt điện thoại. Chúng ta biết nó không tốt. "
     "Vậy mà sáng hôm sau, chúng ta vẫn hứa tối nay sẽ ngủ sớm. Mình không viết bài này để trách ai. Mình viết vì mình đã từng thức đến hai giờ sáng, "
     "và mình hiểu cảm giác ấy. Nhưng mình cũng biết một cách để thoát ra — và mình muốn chia sẻ với các bạn."),
    ("Thân bài 1 · Biểu hiện",
     "Thói quen ấy bắt đầu rất nhẹ nhàng. Sau một ngày dài, chúng ta nằm xuống, định ngủ, rồi cầm điện thoại lên với một lí do chính đáng: "
     "chỉ xem mười phút thôi. Mười phút ấy trôi qua rất nhanh. Một video ngắn dẫn đến một video ngắn khác, một tin nhắn dẫn đến một cuộc trò chuyện. "
     "Khi ngẩng lên, đã hơn một giờ sáng. Ngày hôm sau, chúng ta dậy muộn, uể oải, và tự hứa sẽ khác đi. Nhưng tối đến, chiếc điện thoại lại ở đó, "
     "và vòng lặp lại bắt đầu. Thói quen này không ồn ào như những thói quen xấu khác. Nó không có cảnh báo, không có mùi, không có vị. "
     "Nó chỉ lặng lẽ lấy đi giấc ngủ của chúng ta, đêm này qua đêm khác."),
    ("Thân bài 2 · Lí do cần từ bỏ",
     "Vì sao chúng ta cần từ bỏ nó? Trước hết, vì giấc ngủ là nền của mọi thứ khác. Khi ngủ không đủ, trí nhớ giảm, khả năng tập trung kém đi, "
     "và tâm trạng trở nên cáu kỉnh. Một buổi sáng uể oải có thể làm hỏng cả một ngày học. Thứ hai, vì thói quen này chiếm thời gian của chính mình. "
     "Một giờ lướt điện thoại mỗi tối là bảy giờ mỗi tuần, và ba mươi giờ mỗi tháng. Ba mươi giờ ấy đủ để học một kỹ năng mới, "
     "đủ để đọc một cuốn sách, đủ để dành cho những người mình yêu. Thứ ba, vì nó làm mờ đi ranh giới giữa nghỉ ngơi và tiêu thụ. "
     "Chúng ta tưởng mình đang nghỉ, nhưng thực ra đang làm việc cho một thuật toán. Không ai trong chúng ta đã chọn điều đó. "
     "Chúng ta chỉ lỡ tay, rồi lỡ quen."),
    ("Thân bài 3 · Cách từ bỏ",
     "Vậy từ bỏ bằng cách nào? Mình không khuyên các em vứt điện thoại đi. Cách ấy không bền, vì điện thoại là một phần của cuộc sống hiện đại. "
     "Mình khuyên ba bước nhỏ. Bước một: đặt điện thoại ra khỏi giường một bước chân. Chỉ một bước chân, nhưng đủ để bạn không với tới nó trong vô thức. "
     "Bước hai: bật chế độ màu ấm sau mười giờ tối, để mắt và cơ thể hiểu rằng ngày đã kết thúc. Bước ba: hẹn giờ tắt ứng dụng, "
     "và tự thưởng cho mình một buổi sáng không mệt mỏi vào hôm sau. Ba bước này nhỏ, nhưng nhỏ là điều kiện để bền. Thay đổi lớn "
     "thường bắt đầu từ những thay đổi nhỏ đến mức ta không thấy sợ."),
    ("Kết bài",
     "Mình biết có những đêm các em sẽ lại cầm điện thoại lên. Mình cũng vậy. Nhưng mình tin rằng mỗi buổi sáng tỉnh dậy mà không mệt, "
     "chúng ta sẽ có thêm một lí do để tiếp tục. Thay đổi không cần lớn. Chỉ cần bắt đầu từ tối nay. Các bạn có muốn thử cùng mình không?"),
]

def _annotation(part):
    mapping = {
        "Mở bài": [("01", "**Câu 1 – quan sát:** “Có một thói quen mà rất nhiều bạn trẻ chúng ta đều biết” — kéo người đọc vào bằng sự quen thuộc."),
                   ("02", "**Câu 3 – thừa nhận:** “Mình không viết bài này để trách ai” — tạo thiện cảm, hạ thấp phòng vệ."),
                   ("03", "**Đại từ:** “chúng ta”, “mình”, “các bạn” — người đọc được mời vào cuộc trò chuyện, không bị đứng ngoài.")],
        "Thân bài 1 · Biểu hiện": [("01", "**Miêu tả cụ thể:** “chỉ xem mười phút thôi”, “hơn một giờ sáng” — chi tiết làm cho vấn đề có hình."),
                                    ("02", "**Không phán xét:** tả vòng lặp, không gọi ai là lười. Chính vì vậy người đọc thấy mình được hiểu."),
                                    ("03", "**So sánh:** “không ồn ào như những thói quen xấu khác” — làm nổi bật sự nguy hiểm thầm lặng.")],
        "Thân bài 2 · Lí do cần từ bỏ": [("01", "**Ba lí lẽ:** sức khoẻ – thời gian – ranh giới nghỉ ngơi/tiêu thụ. Ba lí lẽ, không trùng nhau."),
                                          ("02", "**Phép tính:** “một giờ mỗi tối là ba mươi giờ mỗi tháng” — biến trừu tượng thành con số dễ thấy."),
                                          ("03", "**Câu chốt:** “Chúng ta chỉ lỡ tay, rồi lỡ quen” — câu ngắn, có nhịp, đáng nhớ.")],
        "Thân bài 3 · Cách từ bỏ": [("01", "**Không lên gân:** “Mình không khuyên các em vứt điện thoại đi” — đề xuất thực tế, khả thi."),
                                      ("02", "**Ba bước nhỏ:** rời giường – màu ấm – hẹn giờ. Ba hành động cụ thể, ai cũng làm được."),
                                      ("03", "**Hóa giải e ngại:** “nhỏ là điều kiện để bền” — trả lời trước câu “khó lắm” của người đọc.")],
        "Kết bài": [("01", "**Thừa nhận giới hạn:** “có những đêm các em sẽ lại cầm điện thoại lên” — chân thật, không hứa hẹn viển vông."),
                    ("02", "**Câu khích lệ:** “Thay đổi không cần lớn” — nhắc lại ý nhỏ mà bền, tạo nhịp kết."),
                    ("03", "**Mời gọi:** câu hỏi “Các bạn có muốn thử cùng mình không?” — biến người đọc thành người cùng làm.")],
    }
    return [{"label": a, "text": b} for a, b in mapping[part]]



for i, (part, text) in enumerate(ESSAY):
    CHAPTERS.append((f"BÀI MẪU · {part.upper()}", f"04 · Bài mẫu {i+1}: {part}", [
        scene("quote",
              f"Bài văn mẫu, phần {part.lower()}. Mình đọc chậm để các em nghe nhịp và giọng. " +
              "Trong khi nghe, các em hãy để ý: mỗi đoạn có một câu chủ đề không, có lí lẽ không, có bằng chứng không.",
              label=part, layout="quote", kicker=f"BÀI MẪU · {part.upper()}",
              quote=text, size=30 if len(text) < 900 else 26,
              attribution=f"Bài mẫu · {part}"),
        scene("numbered",
              f"Bây giờ chúng ta chú thích phần {part.lower()} vừa đọc. " +
              "Câu mở đoạn làm nhiệm vụ gì, câu giữa mang lí lẽ nào, câu kết để lại ấn tượng gì. " +
              "Các em hãy tập thói quen chú thích bài mẫu: gạch chân câu chủ đề, đánh dấu lí lẽ, khoanh bằng chứng. "
              "Khi đã quen đọc như một người viết, các em sẽ viết nhanh hơn rất nhiều.",
              label=f"Chú thích {part}", layout="numbered",
              kicker=f"CHÚ THÍCH · {part.upper()}",
              blocks=_annotation(part)),
        scene("advice",
              f"Một bài tập nhỏ cho phần {part.lower()}. Hãy che đoạn văn mẫu lại và tự viết lại phần này bằng lời của em, "
              "giữ nguyên cấu trúc nhưng đổi hình ảnh và ví dụ. Ví dụ, nếu bài mẫu viết về thức khuya, em có thể viết về trì hoãn, "
              "về học để thi, hoặc về một thói quen của chính em. Cách học tốt nhất là viết lại, không phải đọc lại. "
              "Sau khi viết, hãy so sánh với bài mẫu: em giữ được gì, em thay đổi gì, và vì sao.",
              label=f"Viết lại {part}", layout="advice", kicker=f"BÀI TẬP · {part.upper()}",
              headline="Viết lại bằng lời của em.",
              body="Che bài mẫu, viết lại phần này với vấn đề của riêng em. Giữ cấu trúc, đổi hình ảnh. So sánh sau khi viết để thấy mình đã học được gì."),
    ]))

# ---------------------------------------------------------------- self-marking + practice
CHAPTERS.append(("TỰ CHẤM & LUYỆN", "04 · Tự chấm & luyện viết", [
    scene("section",
          "Đây là phần cuối của chặng viết, và là phần quan trọng nhất: các em sẽ tự chấm bài của mình, rồi viết một bài hoàn chỉnh trong thời gian thật. "
          "Tự chấm là kỹ năng của người học giỏi. Khi biết thang điểm, các em sẽ biết mình đang thiếu gì. Chúng ta sẽ đi qua bảng tiêu chí, "
          "sau đó là ba phiếu luyện: một dàn ý, một đoạn thân bài, và một bài đầy đủ.",
          layout="section", section_no="IV", kicker="PHẦN IV · TỰ CHẤM",
          title="TỰ CHẤM & LUYỆN",
          subtitle="Bảng tiêu chí · Ba phiếu luyện · Bài đầy đủ",
          body="Mục tiêu: viết được một bài 4,0 điểm trong 35 phút, có giọng điệu và bằng chứng.",
          points="Tiêu chí · Dàn ý · Bài đầy đủ"),
    scene("grid",
          "Bảng tiêu chí tự chấm có tám dòng. Dòng một: đúng kiểu bài thuyết phục. Dòng hai: đúng vấn đề, cụ thể. Dòng ba: đủ ba phần. "
          "Dòng bốn: ba luận điểm rõ. Dòng năm: có lí lẽ giải thích, không chỉ khẳng định. Dòng sáu: có bằng chứng gần gũi. "
          "Dòng bảy: có cách từ bỏ cụ thể. Dòng tám: giọng điệu đồng cảm, có đại từ nói với người đọc. Mỗi dòng một điểm, tổng tám, "
          "quy đổi thành bốn điểm bài thi. Hãy dùng bảng này để chấm bài của mình sau mỗi lần viết.",
          layout="grid", kicker="BẢNG TỰ CHẤM", cols=4,
          cells=[{"label": "1", "text": "Đúng kiểu bài thuyết phục", "color": "#7FB069"},
                 {"label": "2", "text": "Vấn đề cụ thể, đúng giới trẻ", "color": "#7FB069"},
                 {"label": "3", "text": "Đủ ba phần rõ ràng", "color": "#D9A441"},
                 {"label": "4", "text": "Ba luận điểm mạch lạc", "color": "#D9A441"},
                 {"label": "5", "text": "Lí lẽ có giải thích", "color": "#D9A441"},
                 {"label": "6", "text": "Bằng chứng gần gũi, xác thực", "color": "#C9705A"},
                 {"label": "7", "text": "Cách từ bỏ cụ thể, khả thi", "color": "#C9705A"},
                 {"label": "8", "text": "Giọng đồng cảm, có người nghe", "color": "#C9705A"}]),
    practice(10, "Lập **dàn ý đầy đủ** cho một trong năm vấn đề đã học (hoặc vấn đề của em). Ghi rõ mở bài, ba luận điểm, kết bài.",
             ["Mở bài đủ bốn bước.", "Ba luận điểm: biểu hiện – lí do – cách bỏ.",
              "Mỗi luận điểm có một bằng chứng dự kiến.", "Kết bài có lời mời gọi."],
             narration="Phiếu thứ nhất: mười phút để các em lập một dàn ý đầy đủ. Đừng viết thành văn, chỉ ghi ý. "
                       "Mục tiêu là có một bộ xương chắc, rồi mới viết thịt. Hãy bấm giờ và làm thật.",
             kicker="PHIẾU 1 · DÀN Ý"),
    practice(12, "Viết **đoạn thân bài số 2** (lí do cần từ bỏ) cho dàn ý vừa lập. Đoạn 8–12 câu, có ba lí lẽ và ít nhất một bằng chứng.",
             ["Câu chủ đề nêu rõ lí do cần bỏ.", "Ba lí lẽ khác nhau, không trùng.",
              "Một bằng chứng cụ thể, gần gũi.", "Câu kết đoạn định hướng sang phần cách bỏ."],
             narration="Phiếu thứ hai: mười hai phút cho một đoạn thân bài. Đây là đoạn quan trọng nhất của bài, vì nó chứng minh vì sao phải thay đổi. "
                       "Hãy viết chậm, kiểm tra từng lí lẽ xem có phần giải thích chưa.",
             kicker="PHIẾU 2 · ĐOẠN THÂN BÀI"),
    practice(35, "Viết **trọn bài văn** (mở bài, thân bài, kết bài) cho đề chính thức, trong 35 phút — đúng thời gian thi.",
             ["Mở bài bốn bước.", "Ba luận điểm, mỗi luận điểm một đoạn.",
              "Bằng chứng cụ thể, tích cực.", "Giọng điệu đồng cảm, có đại từ.",
              "Kết bài khích lệ, mời gọi."],
             narration="Và đây là phiếu cuối cùng: ba mươi lăm phút để viết trọn một bài văn, đúng thời gian thi. "
                       "Mình sẽ để đồng hồ chạy và im lặng. Các em hãy viết như đang trong phòng thi thật. "
                       "Khi hết giờ, hãy tự chấm bằng bảng tám dòng. Hẹn gặp lại các em ở phần ôn nhanh sau khi viết xong.",
             kicker="PHIẾU 3 · BÀI ĐẦY ĐỦ"),
    scene("advice",
          "Sau khi viết xong, hãy tự chấm và ghi lại ba điều. Một: điều gì mình làm tốt nhất. Hai: điều gì mình còn yếu nhất. "
          "Ba: lần sau mình sẽ thay đổi gì. Ba điều này quan trọng hơn điểm số, vì chúng tạo ra một vòng lặp tiến bộ. "
          "Một bài viết lại, sửa từ ba điều ấy, sẽ tốt hơn mười bài viết mới mà không nhìn lại. Đó là cách người viết giỏi lên.",
          layout="advice", kicker="SAU KHI VIẾT",
          headline="Ba điều ghi lại sau mỗi bài.",
          body="(1) Điều làm tốt nhất. (2) Điều còn yếu nhất. (3) Lần sau thay đổi gì. Một bài sửa tốt hơn mười bài viết mới mà không nhìn lại."),
]))

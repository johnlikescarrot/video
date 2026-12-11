"""PR #8 — Hỏi đáp nhanh: 24 câu hỏi học sinh hay hỏi, trả lời ngắn gọn,
kèm một chặng "những hiểu nhầm thường gặp" về bài thơ và về kỹ năng làm bài."""
from .kit import scene, practice

CHAPTERS = []

FAQ = [
    ("Bài thơ có tám khổ, đề chỉ trích bốn khổ — em có được dẫn khổ 5–8 không?",
     "Không. Khi làm bài, mọi dẫn chứng phải nằm trong ngữ liệu của đề, tức bốn khổ đầu. "
     "Dẫn ngoài ngữ liệu có thể bị coi là không bám văn bản, và giám khảo sẽ không đối chiếu được với đề. "
     "Nếu em thuộc cả bài, hãy giữ phần ngoài cho câu hỏi mở rộng, đừng đưa vào câu phân tích."),
    ("Thể thơ bảy chữ và thơ tự do khác nhau ở đâu?",
     "Bảy chữ là mỗi dòng có đúng bảy tiếng. Tự do là số tiếng mỗi dòng có thể thay đổi. Mùa xuân chín có số khổ linh hoạt, "
     "cách gieo vần tự do, nhưng mỗi dòng vẫn đúng bảy chữ. Vì vậy nó là thơ mới bảy chữ, không phải thơ tự do. "
     "Đây là lỗi phân loại phổ biến nhất ở câu một."),
    ("Nhân hoá và ẩn dụ khác nhau thế nào, khi nào gọi cái nào?",
     "Nhân hoá là gán hành động, tính cách của người cho vật: gió trêu, xuân sang. Ẩn dụ là gọi tên sự vật này bằng tên sự vật khác "
     "dựa trên nét tương đồng: sóng cỏ (cỏ gợn như sóng). Một câu có thể có cả hai. Khi gọi tên, hãy gọi theo biện pháp nổi bật nhất, "
     "và nêu biện pháp kia như một lớp phụ. Đừng gọi nhầm vì thấy hình ảnh đẹp."),
    ("Câu hỏi 'chỉ ra' và 'phân tích' khác nhau thế nào?",
     "Chỉ ra là liệt kê đúng, không cần lí giải: câu hai hỏi chỉ ra hình ảnh. Phân tích là phải giải thích cách hoạt động và hiệu quả: "
     "câu ba hỏi phân tích tác dụng. Viết phân tích cho câu chỉ ra thì mất thời gian; viết chỉ ra cho câu phân tích thì mất điểm. "
     "Đọc đúng động từ yêu cầu là bước đầu tiên của mọi câu."),
    ("Làm thế nào để viết câu 6 đúng 5–7 câu mà vẫn đủ ý?",
     "Dùng công thức bốn phần: một câu nêu bài học, hai câu lí giải gắn với hình ảnh bài thơ, một đến hai câu liên hệ bản thân, "
     "một câu kết. Tổng cộng năm đến sáu câu. Viết xong, đếm lại. Nếu quá bảy câu, gạch bớt những câu trùng ý. "
     "Giám khảo đếm câu, nên đừng để mất điểm vì viết dài."),
    ("Có nên chép lại đề bài vào bài làm không?",
     "Không cần, và không nên. Chép đề tốn thời gian và không có điểm. Thay vào đó, hãy mở đầu bằng một câu trả lời trực tiếp. "
     "Ví dụ với câu một, viết ngay: bài thơ được viết theo thể thơ bảy chữ. Đó là câu trả lời, không phải câu dẫn."),
    ("Sai chính tả có bị trừ điểm không?",
     "Có, nhưng không trừ riêng từng lỗi. Sai chính tả nhiều sẽ ảnh hưởng đến điểm diễn đạt, đặc biệt ở phần viết. "
     "Hãy dành năm phút cuối để đọc lại và sửa. Ba lỗi cần chú ý nhất: dấu hỏi và dấu ngã, l và n, và cách viết hoa tên tác phẩm."),
    ("Phần viết có được dùng gạch đầu dòng không?",
     "Không nên. Gạch đầu dòng làm bài văn mất tính liền mạch, và giám khảo sẽ thấy đó là dàn ý chứ không phải bài viết. "
     "Hãy viết thành đoạn văn, mỗi luận điểm một đoạn, có câu chủ đề. Gạch đầu dòng chỉ dùng ở giấy nháp khi lập dàn ý."),
    ("Nếu em không biết bắt đầu bài văn thế nào thì sao?",
     "Dùng mở bài bốn câu đã học: quan sát, nêu vấn đề, thừa nhận, mục đích. Câu quan sát có thể là một câu nói quen thuộc, "
     "một tình huống trong lớp, hoặc một câu hỏi. Đừng bắt đầu bằng định nghĩa hay trích dẫn danh ngôn nếu em không chắc. "
     "Một mở bài giản dị mà đúng còn hơn một mở bài hoa mỹ mà lạc."),
    ("Có được dùng trải nghiệm cá nhân trong bài thuyết phục không?",
     "Được, và nên dùng, nếu nó ngắn và liên quan. Một câu như mình đã từng thức đến hai giờ sáng làm bài văn có sức nặng hơn "
     "một đoạn lý thuyết. Nhưng đừng kể lể dài. Trải nghiệm chỉ nên chiếm một đến hai câu, làm bằng chứng cho một lí lẽ."),
    ("Tại sao câu 4 lại hỏi 'vì sao'? Em chỉ cần nêu cảm hứng có được không?",
     "Không đủ. Đề có hai vế: nêu cảm hứng và vì sao vừa tươi sáng vừa man mác. Nếu chỉ nêu cảm hứng, em mất ít nhất nửa điểm. "
     "Hãy trả lời đủ hai vế, mỗi vế có dẫn chứng. Vế thứ hai là chỗ phân loại học sinh, nên nó quan trọng hơn vế thứ nhất."),
    ("Dấu ngoặc kép trong khổ cuối có phải là trích dẫn từ tác phẩm khác không?",
     "Không. Đó là lời của nhân vật trữ tình, một câu hỏi tu từ. Dấu ngoặc kép ở đây có chức năng như dấu trích dẫn lời nói, "
     "không phải trích dẫn văn bản. Nếu em viết đây là trích dẫn từ tác phẩm khác, đó là lỗi kiến thức."),
    ("Có cần học thuộc cả bài thơ không?",
     "Không cần thuộc cả tám khổ. Nhưng nên thuộc sáu câu chủ chốt trong bốn khổ của đề: câu mở đầu, câu gió trêu áo biếc, "
     "câu sóng cỏ, câu có kẻ theo chồng, câu tiếng ca vắt vẻo, và câu chị ấy gánh thóc. Sáu câu ấy đủ cho mọi dẫn chứng."),
    ("Em viết bài văn chỉ được 2,5 điểm, làm sao lên 3,5?",
     "Thường là thiếu hai thứ: giọng điệu và cách từ bỏ. Đúng khuôn mẫu chỉ được khoảng hai điểm. Muốn lên 3,5, hãy thêm "
     "đại từ nói với người đọc (chúng ta, các bạn), thêm một câu thừa nhận ở mở bài, và thêm một phần cách từ bỏ cụ thể. "
     "Ba thay đổi nhỏ, nhưng chúng tác động trực tiếp vào hai điểm Vận dụng."),
    ("Có nên đọc lại bài sau khi viết xong không?",
     "Bắt buộc. Năm phút rà soát là năm phút quý nhất. Hãy đọc từ đầu đến cuối, đếm số câu câu 6, kiểm tra bố cục ba phần của bài viết, "
     "sửa lỗi chính tả, và thay các từ lặp. Đừng viết thêm ý mới — chỉ sửa những gì đã có."),
    ("Nếu hết thời gian mà chưa viết xong bài văn thì sao?",
     "Hãy viết câu kết ngay, dù thân bài chưa đủ ba luận điểm. Một bài có kết bài vẫn được tính là đủ bố cục; một bài bỏ dở giữa câu "
     "sẽ mất điểm cấu trúc. Trong phòng thi, hãy luôn để dành hai phút cho kết bài."),
    ("Làm sao phân biệt được 'cảm hứng' và 'chủ đề'?",
     "Chủ đề là cái bài thơ nói về: mùa xuân và nỗi nhớ quê. Cảm hứng là trạng thái cảm xúc chi phối bài thơ: yêu thiên nhiên, "
     "nâng niu cái đẹp, man mác nhớ quê. Chủ đề trả lời câu hỏi viết về cái gì; cảm hứng trả lời câu hỏi viết bằng tâm trạng nào. "
     "Đề hỏi cảm hứng, nên câu trả lời phải có từ chỉ cảm xúc."),
    ("Có nên trích dẫn thơ trong bài văn thuyết phục không?",
     "Chỉ khi nó thật sự liên quan. Một câu thơ có thể làm bài văn đẹp hơn, nhưng nó không thay thế được lí lẽ. "
     "Nếu trích, hãy trích ngắn và giải thích ngay vì sao nó liên quan đến vấn đề em đang thuyết phục. "
     "Đừng trích để trang trí."),
    ("Bài văn thuyết phục có cần số liệu không?",
     "Không bắt buộc. Nếu em có số liệu thật, hãy dùng. Nếu không, hãy dùng trải nghiệm, quan sát, câu chuyện, và kiến thức phổ thông. "
     "Tuyệt đối không bịa số liệu. Một con số bịa có thể làm mất uy tín của cả bài."),
    ("Em sợ nhất câu 6 vì không biết viết gì. Có cách nào không?",
     "Có. Hãy chuẩn bị sẵn ba bài học cho ba chủ đề: khoảnh khắc, cội nguồn, và con người. Với mỗi bài học, viết sẵn một câu lí giải "
     "và một liên hệ bản thân. Khi vào phòng thi, em chỉ cần chọn bài học phù hợp nhất với đề và điền vào khung. "
     "Sự chuẩn bị biến câu khó thành câu dễ."),
    ("Nếu đề cho một bài thơ khác thì em làm thế nào?",
     "Kỹ năng không đổi. Hãy làm đúng quy trình: xác định thể thơ, tìm hình ảnh, tìm biện pháp tu từ, xác định cảm hứng, rồi rút bài học. "
     "Bảy dạng câu hỏi trong sổ tay áp dụng cho mọi bài thơ. Đó là lí do mình dạy dạng câu hỏi chứ không chỉ dạy đáp án."),
    ("Làm sao để không bị lạc đề ở phần viết?",
     "Trước khi viết, hãy viết một câu chốt vấn đề ra giấy nháp và dán mắt vào nó. Mỗi đoạn, tự hỏi: đoạn này có phục vụ câu chốt không? "
     "Nếu không, cắt. Lạc đề thường xảy ra vì người viết muốn nói nhiều thứ, không phải vì họ không biết viết."),
    ("Có nên học thuộc bài mẫu không?",
     "Không nên học thuộc nguyên văn. Hãy học khung và học cách diễn đạt. Giám khảo nhận ra bài học thuộc rất nhanh, và nó thường lệch đề. "
     "Cách tốt nhất là học khung, rồi viết lại bằng lời của mình với vấn đề của mình."),
    ("Thời gian 90 phút có đủ không?",
     "Đủ, nếu em phân bổ đúng. Năm phút đọc đề, bốn mươi lăm phút đọc hiểu, ba mươi lăm phút viết, năm phút rà soát. "
     "Người mất thời gian thường là người viết quá dài ở câu nửa điểm, hoặc dừng lại sửa từng câu khi đang viết bài. "
     "Hãy viết liền mạch, sửa sau."),
]

CHAPTERS.append(("HỎI ĐÁP", "08 · Hỏi đáp nhanh", [
    scene("section",
          "Chặng này là phần hỏi đáp. Mình đã tập hợp hai mươi bốn câu hỏi mà học sinh hay hỏi nhất khi ôn bài thơ này và kỹ năng làm bài. "
          "Mỗi câu trả lời ngắn, đi thẳng vào vấn đề. Các em có thể nghe liền, hoặc dừng ở câu mình cần. "
          "Nếu câu nào đã rõ, hãy bỏ qua. Nếu câu nào chưa, hãy nghe lại lần hai và ghi chú.",
          layout="section", section_no="VII", kicker="PHẦN VII · HỎI ĐÁP",
          title="HỎI ĐÁP NHANH",
          subtitle="24 câu hỏi học sinh hay hỏi nhất",
          body="Mỗi câu trả lời đi thẳng vào vấn đề. Dừng ở câu em cần, bỏ qua câu em đã rõ.",
          points="24 câu · câu trả lời ngắn · ghi chú"),
]))

# Split 24 questions into 6 chapters of 4, each with 4 QA scenes + a summary.
for chunk_start in range(0, len(FAQ), 4):
    chunk = FAQ[chunk_start:chunk_start + 4]
    label = f"08 · Hỏi đáp {chunk_start // 4 + 1}"
    scenes = []
    for k, (q, a) in enumerate(chunk, start=1):
        scenes.append(scene("advice", f"Hỏi: {q} Đáp: {a}",
                            label=f"Hỏi {chunk_start + k}", layout="advice",
                            kicker=f"HỎI ĐÁP · {chunk_start + k}/24",
                            headline=q, body=a))
    scenes.append(scene("numbered",
                        "Bốn câu vừa rồi tóm lại trong bốn dòng. " +
                        " ".join(f"{k}. {q[:90]} — {a[:120]}" for k, (q, a) in enumerate(chunk, start=1)) +
                        " Nếu các em thấy bốn dòng này đủ, hãy ghi chú nhanh và đi tiếp. Nếu chưa, nghe lại phần hỏi đáp tương ứng.",
                        label="Tóm lại", layout="numbered",
                        kicker=f"TÓM LẠI · {label[7:].upper()}",
                        blocks=[{"label": f"{k:02d}", "text": f"**{q}** — {a[:160]}"}
                                for k, (q, a) in enumerate(chunk, start=1)]))
    CHAPTERS.append(("HỎI ĐÁP", label, scenes))

CHAPTERS.append(("HIỂU NHẦM", "08 · Hiểu nhầm thường gặp", [
    scene("advice",
          "Trước khi kết thúc chặng hỏi đáp, mình muốn điểm năm hiểu nhầm hay gặp nhất về bài thơ này. Hiểu nhầm thứ nhất: cho rằng mùa xuân chín "
          "là một bài thơ buồn. Không sai hoàn toàn, nhưng nó buồn một cách nhẹ nhàng, không bi kịch. Hiểu nhầm thứ hai: cho rằng khách xa là tác giả. "
          "Đây là nhân vật trữ tình, có thể là tác giả, nhưng cũng có thể là một cái tôi hư cấu. Hiểu nhầm thứ ba: cho rằng câu hỏi cuối bài là câu hỏi thật. "
          "Đó là câu hỏi tu từ. Hiểu nhầm thứ tư: cho rằng mùa xuân chín là mùa xuân tàn. Chín là độ ngọt nhất, chưa tàn, nhưng sắp chuyển. "
          "Hiểu nhầm thứ năm: cho rằng bài thơ chỉ tả cảnh. Nó có ba tầng: cảnh, người, tâm trạng.",
          layout="advice", kicker="NĂM HIỂU NHẦM",
          headline="Sửa năm hiểu nhầm trước khi thi.",
          body="(1) Bài thơ không bi kịch, chỉ man mác. (2) “Khách xa” là nhân vật trữ tình, không chắc là tác giả. (3) Câu hỏi cuối là tu từ. (4) “Chín” là độ ngọt nhất, chưa tàn. (5) Bài thơ có ba tầng: cảnh – người – tâm trạng."),
    scene("grid",
          "Bây giờ là bảng so sánh đúng sai để các em tự kiểm tra lần cuối. Đúng: bài thơ viết theo thể bảy chữ. Đúng: biện pháp nổi bật là nhân hoá. "
          "Đúng: cảm hứng là yêu thiên nhiên và nhớ quê. Sai: bài thơ viết theo thể tự do. Sai: nhân vật trữ tình là các cô thôn nữ. "
          "Sai: câu hỏi cuối bài có câu trả lời trong bài. Hãy dùng bảng này như một lần tự kiểm tra nhanh trước khi đóng bộ phim.",
          layout="grid", kicker="ĐÚNG / SAI", cols=2,
          cells=[{"label": "Đúng", "text": "Thể thơ bảy chữ, tám khổ (bản đầy đủ); ngữ liệu trong đề: bốn khổ.", "color": "#7FB069"},
                 {"label": "Đúng", "text": "Biện pháp nổi bật: nhân hoá (“trêu”, “sang”).", "color": "#7FB069"},
                 {"label": "Đúng", "text": "Cảm hứng: yêu thiên nhiên, làng quê hoà với nỗi nhớ quê.", "color": "#7FB069"},
                 {"label": "Sai", "text": "“Bài thơ viết theo thể thơ tự do.”", "color": "#C9705A"},
                 {"label": "Sai", "text": "“Nhân vật trữ tình là các cô thôn nữ.” (Họ là đối tượng miêu tả.)", "color": "#C9705A"},
                 {"label": "Sai", "text": "“Câu hỏi cuối bài được trả lời ngay trong bài.” (Câu hỏi tu từ, để ngỏ.)", "color": "#C9705A"}]),
    practice(6, "Viết lại **ba hiểu nhầm** em từng mắc (hoặc dễ mắc nhất), và câu trả lời đúng cho mỗi hiểu nhầm.",
             ["Mỗi hiểu nhầm một dòng.", "Ghi rõ vì sao hiểu nhầm.",
              "Ghi câu trả lời đúng kèm dẫn chứng."],
             narration="Sáu phút cuối: hãy viết lại ba hiểu nhầm em từng mắc và câu trả lời đúng. "
                       "Đây là cách tốt nhất để không mắc lại trong phòng thi.",
             kicker="PHIẾU · BA HIỂU NHẦM"),
]))

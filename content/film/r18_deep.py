"""Đọc kỹ năm khổ — soi từng khổ: hình ảnh, biện pháp, cảm xúc.

Đây là chặng "đọc sâu": mỗi khổ thơ được mổ xẻ theo cùng một quy trình
bốn bước, để em có thể tự làm với bất kỳ khổ thơ nào trong đề.
"""
from __future__ import annotations

from .common import Reel, compare, divider, explain, poem, question, quote, S, steps, table

REEL = Reel("deep", "Đọc kỹ năm khổ", 18, [
    divider(
        "18", "Đọc kỹ năm khổ",
        "Phần đọc hiểu không hỏi em “bài thơ nói gì”, mà hỏi em **thấy gì trong từng chữ**. "
        "Chặng này soi từng khổ bằng một quy trình bốn bước, lặp lại năm lần — cho đến khi nó thành phản xạ.",
        ["Quy trình 4 bước", "Khổ 1 · mưa và mầm", "Khổ 2 · bàn tay mẹ", "Khổ 3 · mây và chim", "Khổ 4–5 · bậc thềm, hạt bình an"],
        kicker="Chặng tám · Đọc sâu", progress=0.47, header_right="NĂM KHỔ",
        narration=(
            "Phần đọc hiểu không hỏi em bài thơ nói gì, mà hỏi em thấy gì trong từng chữ. "
            "Chặng này soi từng khổ bằng một quy trình bốn bước, lặp lại năm lần, cho đến khi nó thành phản xạ. "
            "Bốn bước ấy là: một, tìm hình ảnh; hai, gọi tên biện pháp; ba, nói cảm xúc; bốn, nối với chủ đề. "
            "Khi em làm được bốn bước này với một khổ, em làm được với cả bài — và với mọi bài thơ khác."
        ),
    ),
    steps(
        "Quy trình 4 bước — áp cho bất kỳ khổ thơ nào",
        [{"t": "Bước 1 · Hình ảnh", "d": "Gạch chân những từ chỉ sự vật, hiện tượng: mưa, hiên, mầm, giọt, trời… Mỗi khổ thường có 3–5 hình ảnh.", "tag": "nhìn"},
         {"t": "Bước 2 · Biện pháp", "d": "Hỏi: sự vật có hành động của người không? Có từ nào được dùng phi nghĩa đen không? Đó là nhân hóa, ẩn dụ.", "tag": "gọi tên"},
         {"t": "Bước 3 · Cảm xúc", "d": "Hỏi: hình ảnh ấy làm em thấy gì — ấm, lặng, gần, thương? Một tính từ là đủ; đừng viết “rất đẹp”.", "tag": "cảm nhận"},
         {"t": "Bước 4 · Nối chủ đề", "d": "Hỏi: khổ này góp gì vào mạch chung — mẹ, quê, bình an? Đây là câu trả lời cho câu 9.", "tag": "nối"}],
        note="Bốn bước, khoảng ba phút cho một khổ. Làm đủ bốn bước, câu trả lời tự có cấu trúc — và người chấm thấy em biết mình đang nói gì.",
        note_label="Thời gian", progress=0.472, header_right="4 BƯỚC",
        narration=(
            "Quy trình bốn bước, áp cho bất kỳ khổ thơ nào. Bước một, hình ảnh: gạch chân những từ chỉ sự vật, hiện tượng — "
            "mưa, hiên, mầm, giọt, trời; mỗi khổ thường có ba đến năm hình ảnh. Bước hai, biện pháp: hỏi sự vật có hành động của người không, "
            "có từ nào được dùng phi nghĩa đen không; đó là nhân hóa hoặc ẩn dụ. Bước ba, cảm xúc: hỏi hình ảnh ấy làm em thấy gì — "
            "ấm, lặng, gần, thương; một tính từ là đủ, đừng viết rất đẹp. Bước bốn, nối chủ đề: hỏi khổ này góp gì vào mạch chung — "
            "mẹ, quê, bình an; đây chính là câu trả lời cho câu chín. Bốn bước, khoảng ba phút cho một khổ."
        ),
    ),
    poem(
        "Khổ 1",
        [["Mưa vừa khép cửa ngoài hiên", "Mầm non nghiêng giọt, trời lên sắc ngà."]],
        author="Hình ảnh mở đầu — cơn mưa vừa tạnh",
        marginalia="Mưa không còn rơi. Chỉ còn cái ẩm và cái lặng của nó ở lại trên hiên.",
        kicker="Khổ 1", progress=0.474, header_right="1/5",
        narration=(
            "Khổ thứ nhất. Mưa vừa khép cửa ngoài hiên. Mầm non nghiêng giọt, trời lên sắc ngà. "
            "Hãy đọc hai dòng này thật chậm. Có một chuyển động vừa dứt, và một chuyển động khác vừa bắt đầu."
        ),
        size=64, center=True,
    ),
    explain(
        "Khổ 1 — mưa là một người vừa khép cửa",
        body=["**Hình ảnh.** Mưa, cửa, hiên, mầm non, giọt, trời, sắc ngà. Tất cả đều nhỏ, đều ở gần, đều thuộc về một khoảng sân.",
              "**Biện pháp.** “Mưa vừa **khép** cửa” là nhân hóa. Mưa không tự khép cửa, nhưng động từ ấy khiến cơn mưa thành một người "
              "vừa làm xong việc của mình — nhẹ, kín, rồi rút lui. “Mầm non **nghiêng** giọt” cũng vậy: mầm non như một đứa trẻ nghiêng đầu.",
              "**Cảm xúc.** Câu thơ làm ta thấy **yên**. Không còn tiếng mưa, chỉ còn cái ẩm và cái lặng của nó để lại.",
              "**Nối chủ đề.** Mở đầu bằng một chuyển động nhẹ: bài thơ sẽ đi bằng những bước nhỏ như thế, chứ không bằng hình ảnh lớn."],
        callout={"label": "Một câu có thể dùng ngay",
                 "text": "“Mưa được nhân hóa qua động từ **khép**, khiến cơn mưa thành một người vừa khép cửa rất nhẹ — "
                         "trời đất vì thế mà yên tĩnh, tươi mới sau cơn mưa.”"},
        kicker="Khổ 1", progress=0.476, header_right="PHÂN TÍCH",
        narration=(
            "Khổ một — mưa là một người vừa khép cửa. Hình ảnh: mưa, cửa, hiên, mầm non, giọt, trời, sắc ngà; tất cả đều nhỏ, "
            "đều ở gần, đều thuộc về một khoảng sân. Biện pháp: mưa vừa khép cửa là nhân hóa. Mưa không tự khép cửa, "
            "nhưng động từ ấy khiến cơn mưa thành một người vừa làm xong việc của mình — nhẹ, kín, rồi rút lui. "
            "Mầm non nghiêng giọt cũng vậy: mầm non như một đứa trẻ nghiêng đầu. "
            "Cảm xúc: câu thơ làm ta thấy yên. Không còn tiếng mưa, chỉ còn cái ẩm và cái lặng của nó để lại. "
            "Nối chủ đề: mở đầu bằng một chuyển động nhẹ — bài thơ sẽ đi bằng những bước nhỏ như thế, chứ không bằng hình ảnh lớn."
        ),
    ),
    poem(
        "Khổ 2",
        [["Mẹ hong một nhánh hương hoa", "Bàn tay thơm đất đi qua tháng ngày."]],
        author="Hình ảnh người mẹ — trung tâm của bài thơ",
        marginalia="Hai dòng, một đời người. Không có chữ “vất vả” nào, mà ai đọc cũng thấy.",
        kicker="Khổ 2", progress=0.478, header_right="2/5",
        narration=(
            "Khổ thứ hai. Mẹ hong một nhánh hương hoa. Bàn tay thơm đất đi qua tháng ngày. "
            "Đây là khổ duy nhất trong bài nói trực tiếp về mẹ, và nó chỉ dùng hai dòng để nói một đời người."
        ),
        size=64, center=True,
    ),
    explain(
        "Khổ 2 — một đời người trong hai dòng thơ",
        body=["**Hình ảnh.** Mẹ, nhánh hương hoa, bàn tay, đất, tháng ngày. Có một việc rất cụ thể: mẹ hong hoa cho thơm.",
              "**Biện pháp.** “**Nhánh** hương hoa” — hương thơm được nhìn như một nhánh cây, một vật có hình. "
              "“Bàn tay **thơm đất**” — đảo giác quan: đất vốn không thơm theo nghĩa hoa, nhưng bàn tay mẹ thì có. "
              "“Đi qua tháng ngày” — thời gian được nhìn như một con đường mẹ bước qua.",
              "**Cảm xúc.** Hai câu gói cả một đời: **bền bỉ, lặng lẽ, thơm**. Không có từ “vất vả”, nhưng người đọc thấy vất vả.",
              "**Nối chủ đề.** Đây là khổ neo của bài: từ đây, mọi hình ảnh thiên nhiên đều mang hơi người."],
        callout={"label": "Câu trả lời cho câu 8",
                 "text": "“**Bàn tay mẹ** không được miêu tả bằng hình dáng mà bằng **mùi** — thơm đất. Đó là cách nói rằng bàn tay ấy "
                         "đã làm việc với đất cả đời, và cái thơm ấy là dấu vết của sự chăm sóc.”"},
        kicker="Khổ 2", progress=0.48, header_right="PHÂN TÍCH",
        narration=(
            "Khổ hai — một đời người trong hai dòng thơ. Hình ảnh: mẹ, nhánh hương hoa, bàn tay, đất, tháng ngày; "
            "có một việc rất cụ thể là mẹ hong hoa cho thơm. Biện pháp: nhánh hương hoa — hương thơm được nhìn như một nhánh cây, "
            "một vật có hình. Bàn tay thơm đất — đảo giác quan: đất vốn không thơm theo nghĩa hoa, nhưng bàn tay mẹ thì có. "
            "Đi qua tháng ngày — thời gian được nhìn như một con đường mẹ bước qua. "
            "Cảm xúc: hai câu gói cả một đời — bền bỉ, lặng lẽ, thơm. Không có từ vất vả, nhưng người đọc thấy vất vả. "
            "Nối chủ đề: đây là khổ neo của bài; từ đây, mọi hình ảnh thiên nhiên đều mang hơi người."
        ),
    ),
    poem(
        "Khổ 3",
        [["Con nghe ngõ nhỏ đầy mây", "Tiếng chim khâu nắng vào cây trước nhà."]],
        author="Khổ thơ hay nhất — và cũng là khổ bị hỏi nhiều nhất",
        marginalia="Một động từ làm nên cả khổ: khâu. Hãy đọc nó thật chậm.",
        kicker="Khổ 3", progress=0.482, header_right="3/5",
        narration=(
            "Khổ thứ ba. Con nghe ngõ nhỏ đầy mây. Tiếng chim khâu nắng vào cây trước nhà. "
            "Đây là khổ thơ hay nhất của bài, và cũng là khổ bị hỏi nhiều nhất — vì nó có một động từ rất lạ."
        ),
        size=64, center=True,
    ),
    explain(
        "Khổ 3 — động từ “khâu” làm nên cả khổ thơ",
        body=["**Hình ảnh.** Con, ngõ nhỏ, mây, tiếng chim, nắng, cây, nhà. Một không gian vừa thực vừa mơ: ngõ nhỏ mà đầy mây.",
              "**Biện pháp.** “Tiếng chim **khâu** nắng vào cây” là nhân hóa — và là nhân hóa **đắt** nhất bài. "
              "Khâu là việc của bàn tay người, cần kim, chỉ, và sự tỉ mỉ. Tiếng chim không khâu được gì; nhưng khi dùng động từ ấy, "
              "tác giả khiến **ánh nắng và bóng cây** trở thành những mảnh vải đang được khâu lại.",
              "**Cảm xúc.** Câu thơ làm ta thấy **ấm** và **tĩnh**: một buổi trưa, tiếng chim, nắng đang được xếp vào tán cây từng mảng.",
              "**Nối chủ đề.** Nếu khổ 2 là bàn tay mẹ, khổ 3 là bàn tay của thiên nhiên — cùng một động tác chăm chút."],
        callout={"label": "Câu trả lời cho câu 5 và câu 7",
                 "text": "“Biện pháp nhân hóa thể hiện qua động từ **khâu** — vốn là động tác của người. Nhờ nó, tiếng chim và nắng "
                         "trở nên có bàn tay, khiến cảnh quê hiện ra như đang được ai đó chăm sóc từng chút một.”"},
        kicker="Khổ 3", progress=0.484, header_right="PHÂN TÍCH",
        narration=(
            "Khổ ba — động từ khâu làm nên cả khổ thơ. Hình ảnh: con, ngõ nhỏ, mây, tiếng chim, nắng, cây, nhà; "
            "một không gian vừa thực vừa mơ — ngõ nhỏ mà đầy mây. Biện pháp: tiếng chim khâu nắng vào cây là nhân hóa, "
            "và là nhân hóa đắt nhất bài. Khâu là việc của bàn tay người, cần kim, chỉ, và sự tỉ mỉ. "
            "Tiếng chim không khâu được gì; nhưng khi dùng động từ ấy, tác giả khiến ánh nắng và bóng cây trở thành "
            "những mảnh vải đang được khâu lại. Cảm xúc: câu thơ làm ta thấy ấm và tĩnh — một buổi trưa, tiếng chim, "
            "nắng đang được xếp vào tán cây từng mảng. Nối chủ đề: nếu khổ hai là bàn tay mẹ, khổ ba là bàn tay của thiên nhiên — "
            "cùng một động tác chăm chút."
        ),
    ),
    poem(
        "Khổ 4",
        [["Bậc thềm còn đọng phù sa", "Dấu chân ai mở lối xa dịu dàng."]],
        author="Bậc thềm — nơi những bước chân đi và về",
        marginalia="“Ai” là một chỗ trống có chủ ý. Mỗi người đọc điền vào đó một người khác nhau.",
        kicker="Khổ 4", progress=0.486, header_right="4/5",
        narration=(
            "Khổ thứ tư. Bậc thềm còn đọng phù sa. Dấu chân ai mở lối xa dịu dàng. "
            "Khổ này có một chữ rất quan trọng mà nhiều bạn đọc qua: chữ ai. Nó là một câu hỏi, hay là một sự nhớ?"
        ),
        size=64, center=True,
    ),
    explain(
        "Khổ 4 — “ai” là một chỗ trống có chủ ý",
        body=["**Hình ảnh.** Bậc thềm, phù sa, dấu chân, lối xa. Tất cả đều là dấu vết của một việc đã xảy ra trước đó.",
              "**Biện pháp.** “Dấu chân **mở** lối” là nhân hóa (hoặc ẩn dụ chuyển đổi cảm giác): dấu chân không mở được lối, "
              "nhưng nó đánh dấu một con đường đã có người đi. Và “**ai**” — đại từ phiếm chỉ — khiến người đi có thể là mẹ, là con, "
              "là bất kỳ ai đã từng rời làng.",
              "**Cảm xúc.** Câu thơ làm ta thấy **thương** và hơi **xa**: có một người đã đi, và dấu vết còn lại thì dịu dàng.",
              "**Nối chủ đề.** Bậc thềm là bản lề của bài thơ — nó nối trong nhà với ngoài ngõ, nối người ở lại với người đi xa."],
        callout={"label": "Đừng trả lời “ai là ai”",
                 "text": "Nếu đề hỏi “dấu chân ai”, đừng cố gán một nhân vật. Hãy nói: **đại từ phiếm chỉ tạo sự mơ hồ có chủ ý**, "
                         "để mỗi người đọc tự điền vào đó người mình thương."},
        kicker="Khổ 4", progress=0.488, header_right="PHÂN TÍCH",
        narration=(
            "Khổ bốn — ai là một chỗ trống có chủ ý. Hình ảnh: bậc thềm, phù sa, dấu chân, lối xa; tất cả đều là dấu vết của một việc "
            "đã xảy ra trước đó. Biện pháp: dấu chân mở lối là nhân hóa, hoặc ẩn dụ chuyển đổi cảm giác — dấu chân không mở được lối, "
            "nhưng nó đánh dấu một con đường đã có người đi. Và ai — đại từ phiếm chỉ — khiến người đi có thể là mẹ, là con, "
            "là bất kỳ ai đã từng rời làng. Cảm xúc: câu thơ làm ta thấy thương và hơi xa — có một người đã đi, "
            "và dấu vết còn lại thì dịu dàng. Nối chủ đề: bậc thềm là bản lề của bài thơ — nó nối trong nhà với ngoài ngõ, "
            "nối người ở lại với người đi xa."
        ),
    ),
    poem(
        "Khổ 5",
        [["Gió đưa hương lúa lên ngàn", "Xin gìn một hạt bình an trong lòng."]],
        author="Khổ kết — lời nhắn của cả bài",
        marginalia="Mở ra đến ngàn, rồi thu lại một hạt. Đó là cách kết khéo nhất của bài thơ.",
        kicker="Khổ 5", progress=0.49, header_right="5/5",
        narration=(
            "Khổ thứ năm. Gió đưa hương lúa lên ngàn. Xin gìn một hạt bình an trong lòng. "
            "Khổ kết mở ra một không gian rộng — từ ngàn — rồi thu lại thật nhỏ — một hạt. Đó là cách kết rất khéo."
        ),
        size=64, center=True,
    ),
    explain(
        "Khổ 5 — mở ra đến ngàn, thu lại một hạt",
        body=["**Hình ảnh.** Gió, hương lúa, ngàn, hạt, bình an, lòng. Không gian mở rộng đến núi rồi đóng lại trong một hạt.",
              "**Biện pháp.** “Gió **đưa** hương lúa” là nhân hóa nhẹ — gió như một người mang quà. “**Hạt** bình an” là ẩn dụ: "
              "bình an được hình dung như một hạt giống — nhỏ, có thể gieo, có thể mất.",
              "**Cảm xúc.** Câu thơ làm ta thấy **lắng** và **an**. Chữ “xin” khiến lời kết là một lời nguyện, không phải một khẩu hiệu.",
              "**Nối chủ đề.** Đây là câu trả lời trực tiếp cho câu 9 và câu 10: cảm hứng là tình yêu quê hương, "
              "thông điệp là giữ bình an bằng những việc nhỏ."],
        callout={"label": "Vì sao kết bằng “một hạt”",
                 "text": "Một hạt là thứ nhỏ nhất có thể gieo. Tác giả không nói “một biển bình an”, mà nói “một hạt” — "
                         "vì cái giữ được mới là cái thật."},
        kicker="Khổ 5", progress=0.492, header_right="PHÂN TÍCH",
        narration=(
            "Khổ năm — mở ra đến ngàn, thu lại một hạt. Hình ảnh: gió, hương lúa, ngàn, hạt, bình an, lòng; "
            "không gian mở rộng đến núi rồi đóng lại trong một hạt. Biện pháp: gió đưa hương lúa là nhân hóa nhẹ — gió như một người mang quà. "
            "Hạt bình an là ẩn dụ: bình an được hình dung như một hạt giống — nhỏ, có thể gieo, có thể mất. "
            "Cảm xúc: câu thơ làm ta thấy lắng và an. Chữ xin khiến lời kết là một lời nguyện, không phải một khẩu hiệu. "
            "Nối chủ đề: đây là câu trả lời trực tiếp cho câu chín và câu mười — cảm hứng là tình yêu quê hương, "
            "thông điệp là giữ bình an bằng những việc nhỏ. Vì sao kết bằng một hạt? Một hạt là thứ nhỏ nhất có thể gieo. "
            "Tác giả không nói một biển bình an, mà nói một hạt — vì cái giữ được mới là cái thật."
        ),
    ),
    table(
        "Năm khổ — bảng tổng hợp để học thuộc",
        ["Khổ", "Hình ảnh chính", "Biện pháp nổi bật", "Cảm xúc"],
        [["1", "Mưa khép cửa, mầm nghiêng giọt, trời sắc ngà", "Nhân hóa: “khép cửa”", "Yên, tươi mới"],
         ["2", "Mẹ hong hương hoa, bàn tay thơm đất", "Ẩn dụ: “nhánh hương”; đảo giác quan", "Bền bỉ, thương"],
         ["3", "Ngõ nhỏ đầy mây, tiếng chim khâu nắng", "Nhân hóa đắt nhất: “khâu”", "Ấm, tĩnh"],
         ["4", "Bậc thềm đọng phù sa, dấu chân ai", "Nhân hóa: “mở lối”; phiếm chỉ “ai”", "Thương, xa"],
         ["5", "Gió đưa hương lúa lên ngàn, hạt bình an", "Ẩn dụ: “hạt bình an”", "Lắng, an"]],
        colw=[0.07, 0.36, 0.32, 0.25],
        row_h=82,
        foot="Đọc bảng này từ dưới lên, từ trên xuống, hai lần. Mỗi dòng là một câu trả lời có thể dùng cho câu 3, 5, 7 hoặc 9.",
        kicker="Tổng hợp", progress=0.496, header_right="BẢNG NHỚ",
        narration=(
            "Năm khổ, bảng tổng hợp để học thuộc. Khổ một: mưa khép cửa, mầm nghiêng giọt, trời sắc ngà; nhân hóa qua động từ khép cửa; "
            "cảm xúc yên, tươi mới. Khổ hai: mẹ hong hương hoa, bàn tay thơm đất; ẩn dụ nhánh hương và đảo giác quan; bền bỉ, thương. "
            "Khổ ba: ngõ nhỏ đầy mây, tiếng chim khâu nắng; nhân hóa đắt nhất qua động từ khâu; ấm, tĩnh. "
            "Khổ bốn: bậc thềm đọng phù sa, dấu chân ai; nhân hóa qua mở lối, và phiếm chỉ ai; thương, xa. "
            "Khổ năm: gió đưa hương lúa lên ngàn, hạt bình an; ẩn dụ hạt bình an; lắng, an. "
            "Đọc bảng này từ dưới lên, từ trên xuống, hai lần. Mỗi dòng là một câu trả lời có thể dùng cho câu ba, năm, bảy hoặc chín."
        ),
    ),
    quote(
        "Muốn hiểu một khổ thơ, hãy tìm trong đó **một chữ** mà nhà thơ đã dùng khác đi. Chữ ấy thường là cả khổ thơ.",
        "PHƯƠNG PHÁP ĐỌC",
        note="Khổ 1 là “khép”; khổ 2 là “thơm”; khổ 3 là “khâu”; khổ 4 là “mở”; khổ 5 là “gìn”. Năm động từ, năm khổ, một bài thơ.",
        kicker="Chốt hạ", progress=0.5, header_right="CHỐT",
        narration=(
            "Muốn hiểu một khổ thơ, hãy tìm trong đó một chữ mà nhà thơ đã dùng khác đi. Chữ ấy thường là cả khổ thơ. "
            "Khổ một là khép; khổ hai là thơm; khổ ba là khâu; khổ bốn là mở; khổ năm là gìn. "
            "Năm động từ, năm khổ, một bài thơ. Hãy thử đọc lại cả bài và chỉ nhìn vào năm chữ ấy."
        ),
        size=50,
    ),
], summary="Đọc sâu: quy trình 4 bước, phân tích từng khổ 1–5, bảng tổng hợp, năm động từ chủ chốt.")

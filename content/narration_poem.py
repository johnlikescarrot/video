"""Chặng 3 — đọc chậm sáu khổ thơ, mỗi khổ một slide thơ + một slide phân tích."""
from __future__ import annotations

from content.exam import STANZAS

INTRO = {
    "kind": "chapter",
    "number": 3,
    "eyebrow": "CHẶNG BA",
    "title": "Đọc chậm sáu khổ thơ",
    "lede": "Sáu khổ, ba mươi hai dòng. Mỗi dòng đều có việc của nó.",
    "narration": (
        "Bây giờ chúng ta đọc chậm toàn bộ bài thơ. Tôi sẽ đọc từng khổ, dừng lại, và chỉ ra những "
        "chi tiết mà đề thi có thể hỏi. Các em hãy đọc theo, và nếu có thể, hãy đánh dấu vào bản in của "
        "mình những chữ mà tôi nhấn. Đây là bước quan trọng nhất trước khi trả lời bất cứ câu hỏi nào, "
        "vì mọi câu trả lời tốt đều bắt đầu từ việc đọc kĩ văn bản chứ không phải từ việc nhớ bài giảng. "
        "Bài thơ có sáu khổ và ba mươi hai dòng. Chúng ta sẽ đi qua từng khổ, và sau mỗi khổ là một "
        "đoạn phân tích ngắn. Các em chú ý: có những chi tiết rất nhỏ như một dấu chấm lửng, một chữ "
        "đảo trật tự, một lần đổi đại từ, mà lại là chỗ ăn điểm. Chúng ta sẽ không bỏ qua chi tiết nào."
    ),
}

ANALYSES = [
    {
        "eyebrow": "KHỔ 1",
        "title": "Mọc giữa dòng sông xanh",
        "bullets": [
            "Đảo ngữ “mọc” — sự sống trỗi dậy ngay trước mắt người đọc",
            "Màu sắc: sông xanh, hoa tím biếc — tươi tắn, hài hòa",
            "“Từng giọt long lanh rơi” — ẩn dụ chuyển đổi cảm giác",
            "“Tôi đưa tay tôi hứng” — cử chỉ trân trọng, nâng niu",
        ],
        "narration": (
            "Khổ thứ nhất: Mọc giữa dòng sông xanh, một bông hoa tím biếc. Ơi con chim chiền chiện, hót "
            "chi mà vang trời. Từng giọt long lanh rơi, tôi đưa tay tôi hứng. Câu thơ đầu tiên mở ra "
            "bằng một đảo ngữ rất tài tình. Lẽ thường người ta viết một bông hoa tím biếc mọc giữa dòng "
            "sông xanh. Thanh Hải đảo động từ mọc lên đầu câu, đặt nó trước cả dòng sông và bông hoa. "
            "Chữ mọc vì thế không còn là một động từ miêu tả trạng thái, mà trở thành một sự kiện: sự "
            "sống đang trỗi dậy ngay trước mắt người đọc. Hai màu sắc, xanh của sông và tím biếc của hoa, "
            "vừa tươi tắn vừa hài hòa, gợi một không gian mùa xuân trong trẻo. Rồi âm thanh xuất hiện: "
            "ơi con chim chiền chiện, hót chi mà vang trời. Chữ ơi cất lên như một tiếng gọi trìu mến, "
            "biến con chim thành người bạn. Và đây là câu thơ hay nhất khổ: từng giọt long lanh rơi. "
            "Âm thanh của tiếng chim, bằng một phép ẩn dụ chuyển đổi cảm giác, bỗng có hình có khối, "
            "long lanh như giọt sương, để rồi tôi đưa tay tôi hứng. Cử chỉ hứng ấy là cử chỉ của một "
            "người trân trọng, nâng niu từng vẻ đẹp nhỏ bé của cuộc sống. Các em lưu ý: đây là khổ duy "
            "nhất nhân vật trữ tình xưng tôi, và bài thơ cũng mở ra bằng đúng cái giọt long lanh ấy."
        ),
    },
    {
        "eyebrow": "KHỔ 2",
        "title": "Mùa xuân người cầm súng",
        "bullets": [
            "Hai hình ảnh song hành: người chiến sĩ — người nông dân",
            "“Lộc” — chồi non, mùa xuân, sức sống và niềm hi vọng",
            "Điệp ngữ “mùa xuân”, “lộc”, “tất cả như”",
            "Từ láy “hối hả”, “xôn xao” — nhịp sống khẩn trương",
        ],
        "narration": (
            "Khổ thứ hai: Mùa xuân người cầm súng, lộc giắt đầy trên lưng. Mùa xuân người ra đồng, lộc "
            "trải dài nương mạ. Tất cả như hối hả, tất cả như xôn xao. Khổ thơ mở ra một không gian khác "
            "hẳn khổ một. Nếu khổ một là thiên nhiên, thì khổ hai là con người, và là hai con người tiêu "
            "biểu của đất nước trong những năm tháng ấy: người cầm súng bảo vệ Tổ quốc và người ra đồng "
            "xây dựng quê hương. Hình ảnh lộc xuất hiện hai lần, mỗi lần mang một nghĩa cụ thể. Với người "
            "chiến sĩ, lộc là cành lá ngụy trang xanh tươi giắt đầy trên lưng khi hành quân. Với người "
            "nông dân, lộc là những mầm mạ non trải dài trên cánh đồng. Nhưng cả hai đều là lộc của mùa "
            "xuân, đều là chồi non của sự sống và niềm hi vọng. Điệp ngữ mùa xuân, điệp ngữ lộc, cùng "
            "cấu trúc song hành, đã nối hai hình ảnh ấy lại thành một hình ảnh lớn: mùa xuân của đất "
            "nước. Hai câu cuối chuyển sang nhịp nhanh: tất cả như hối hả, tất cả như xôn xao. Điệp ngữ "
            "tất cả như, kết hợp hai từ láy hối hả và xôn xao, diễn tả không khí lên đường khẩn trương, "
            "rộn ràng của cả dân tộc. Câu thơ kết thúc bằng dấu chấm lửng, để lại một dư âm mở, như "
            "những bước chân còn đi mãi."
        ),
    },
    {
        "eyebrow": "KHỔ 3",
        "title": "Đất nước bốn ngàn năm",
        "bullets": [
            "Từ mùa xuân cụ thể sang chiều dài lịch sử",
            "“Bốn ngàn năm” — thời gian dựng nước và giữ nước",
            "Từ láy “vất vả”, “gian lao” — sự đồng cảm với cha ông",
            "So sánh “như vì sao” — niềm tin vào tương lai",
        ],
        "narration": (
            "Khổ thứ ba, chỉ bốn dòng: Đất nước bốn ngàn năm, vất vả và gian lao. Đất nước như vì sao, "
            "cứ đi lên phía trước. Từ hai khổ trước, tác giả bỗng nâng tầm nhìn lên chiều dài lịch sử. "
            "Con số bốn ngàn năm không chỉ là một mốc thời gian, mà là cả một chiều dài dựng nước và giữ "
            "nước của dân tộc. Hai từ vất vả và gian lao đặt cạnh nhau, không thêm bất cứ từ nào khác, "
            "tạo ra một giọng điệu trầm, như một lời nhắc nhớ và cũng là một nén nhang tưởng nhớ cha "
            "ông. Nhưng khổ thơ không dừng ở đó. Hai câu sau đổi hẳn sắc thái: đất nước như vì sao, cứ "
            "đi lên phía trước. Phép so sánh đất nước với vì sao gợi một hình ảnh sáng, bền, và ở rất "
            "cao. Động từ đi lên đặt ở cuối câu, nhịp thơ mạnh dần, khẳng định một niềm tin không gì lay "
            "chuyển: dù có vất vả, gian lao, đất nước vẫn luôn đi lên. Đây là khổ thơ ngắn nhất nhưng lại "
            "là khổ có mật độ tư tưởng cao nhất, và là nơi rất dễ xuất hiện câu hỏi về cảm hứng chủ đạo."
        ),
    },
    {
        "eyebrow": "KHỔ 4",
        "title": "Ta làm con chim hót",
        "bullets": [
            "Chuyển đại từ: “tôi” → “ta”, từ riêng tư sang cộng đồng",
            "Điệp cấu trúc “ta làm… ta nhập…” — khát vọng tha thiết",
            "Hình ảnh nhỏ bé: con chim, cành hoa, nốt trầm",
            "“Nốt trầm xao xuyến” — ẩn dụ độc đáo về sự cống hiến lặng lẽ",
        ],
        "narration": (
            "Khổ thứ tư: Ta làm con chim hót, ta làm một cành hoa. Ta nhập vào hòa ca, một nốt trầm xao "
            "xuyến. Đây là khổ thơ đánh dấu bước ngoặt của cả bài. Chữ tôi ở khổ một đã nhường chỗ cho "
            "chữ ta. Không còn là cái tôi riêng lẻ đứng trước thiên nhiên, mà là cái ta đã hòa vào cộng "
            "đồng. Điệp cấu trúc ta làm, ta làm, ta nhập lặp lại ba lần, tạo nên một nhịp khẳng định dứt "
            "khoát, như một lời thề. Và các em hãy chú ý đến sự lựa chọn hình ảnh. Tác giả không chọn "
            "làm mặt trời, không chọn làm núi sông, mà chọn ba thứ rất nhỏ: con chim hót, một cành hoa, "
            "một nốt trầm. Nhỏ, nhưng mỗi thứ đều có ích cho đời: chim mang tiếng hót, hoa mang sắc "
            "hương, nốt trầm làm nên sự hoàn chỉnh của bản hòa ca. Câu thơ cuối là câu hay nhất khổ: một "
            "nốt trầm xao xuyến. Nốt trầm là nốt thấp, không nổi bật, nhưng thiếu nó bản nhạc sẽ trống "
            "rỗng. Đó là một ẩn dụ tinh tế cho sự cống hiến thầm lặng, không phô trương, mà vẫn cần thiết "
            "và vẫn lay động lòng người."
        ),
    },
    {
        "eyebrow": "KHỔ 5",
        "title": "Một mùa xuân nho nhỏ",
        "bullets": [
            "Nhan đề bài thơ xuất hiện trực tiếp ở đây",
            "“Nho nhỏ” + “lặng lẽ” — sự khiêm nhường của một nhân cách lớn",
            "Điệp từ “dù là” — cống hiến không phân biệt tuổi tác",
            "“Tuổi hai mươi”, “khi tóc bạc” — hoán dụ cho cả một đời người",
        ],
        "narration": (
            "Khổ thứ năm: Một mùa xuân nho nhỏ, lặng lẽ dâng cho đời. Dù là tuổi hai mươi, dù là khi tóc "
            "bạc. Đây là khổ thơ chứa nhan đề của bài, và là nơi tư tưởng của cả bài thơ kết tinh. Hình "
            "ảnh mùa xuân nho nhỏ là một ẩn dụ. Nó vừa là một mùa xuân có thật, nhỏ bé, khiêm nhường, vừa "
            "là phần tươi đẹp nhất của đời người mà tác giả muốn dâng tặng. Từ láy nho nhỏ gợi sự bé mọn, "
            "còn từ láy lặng lẽ gợi sự âm thầm, không ồn ào, không khoe khoang. Đặt cạnh nhau, hai từ ấy "
            "vẽ nên một nhân cách: một người không dám nhận mình là mùa xuân lớn, chỉ xin làm một mùa "
            "xuân nhỏ, và dâng nó một cách lặng lẽ. Điệp từ dù là xuất hiện hai lần, cùng hai hình ảnh "
            "hoán dụ: tuổi hai mươi và khi tóc bạc. Hai đầu của một đời người. Thanh Hải khẳng định rằng "
            "khát vọng cống hiến không có tuổi. Khi trẻ, dâng hiến bằng sức lực và nhiệt huyết. Khi già, "
            "dâng hiến bằng vốn sống và sự từng trải. Và khi biết mình không còn nhiều thời gian, như "
            "chính tác giả lúc ấy, thì cống hiến càng phải lặng lẽ và càng phải trọn vẹn."
        ),
    },
    {
        "eyebrow": "KHỔ 6",
        "title": "Mùa xuân ta xin hát",
        "bullets": [
            "Bài thơ khép lại bằng một khúc ca, không bằng một lời kết",
            "“Nam ai, Nam bình” — hai làn điệu dân ca xứ Huế",
            "Vần “bình — mình — tình” — âm hưởng ngọt ngào, đằm thắm",
            "“Nhịp phách tiền” — tiếng gõ nhịp, dư âm còn mãi",
        ],
        "narration": (
            "Khổ cuối: Mùa xuân ta xin hát, câu Nam ai, Nam bình. Nước non ngàn dặm mình, nước non ngàn "
            "dặm tình, nhịp phách tiền đất Huế. Bài thơ không kết bằng một lời tổng kết, mà kết bằng một "
            "khúc hát. Đây là một lựa chọn nghệ thuật rất đẹp. Nam ai và Nam bình là hai làn điệu dân ca "
            "nổi tiếng của xứ Huế. Nam ai thì buồn thương, da diết; Nam bình thì ngọt ngào, tha thiết. "
            "Nhắc đến hai làn điệu ấy, tác giả không chỉ tả quê hương, mà còn hát lên tình yêu quê "
            "hương bằng chính chất giọng của nó. Câu thơ nước non ngàn dặm mình, nước non ngàn dặm tình "
            "gieo vần bằng ở ba chữ cuối: bình, mình, tình. Một chuỗi vần bằng liên tiếp tạo nên một âm "
            "hưởng đằm thắm, ngân nga, như tiếng hát còn vọng mãi. Câu kết nhịp phách tiền đất Huế là "
            "một tiếng gõ nhịp, khép bài thơ lại trong dư âm của âm nhạc. Các em chú ý: đây là cách kết "
            "rất khác với cách kết thông thường. Tác giả không khẳng định lại tư tưởng, mà để tư tưởng "
            "ngân lên trong một làn điệu. Và chính vì thế, bài thơ đọc xong rồi mà người đọc vẫn nghe "
            "vang."
        ),
    },
]

CLOSING = {
    "kind": "statement",
    "eyebrow": "SAU KHI ĐỌC CHẬM",
    "title": "Một bài thơ năm chữ, nhưng là cả một hành trình.",
    "support": "Thiên nhiên → đất nước → con người → ước nguyện → lời ca.",
    "narration": (
        "Chúng ta vừa đọc chậm cả sáu khổ. Bây giờ hãy nhìn lại toàn bài từ trên xuống. Bài thơ đi từ "
        "một bông hoa tím biếc bên dòng sông, đến những người cầm súng và người ra đồng, đến bốn ngàn "
        "năm lịch sử, rồi thu lại ở một nốt trầm, và cuối cùng mở ra thành một khúc hát. Đó là một hành "
        "trình thu nhỏ rồi mở rộng, cá nhân hòa vào cộng đồng, cảm xúc hóa thành tư tưởng. Khi các em "
        "đã nắm được hành trình này, mọi câu hỏi trong đề sẽ trở nên dễ định vị hơn nhiều. Câu hỏi về "
        "khổ một có thể dùng chất liệu khổ một. Câu hỏi về tư tưởng phải gom từ khổ bốn và khổ năm. "
        "Câu hỏi về giọng điệu phải nhìn xuyên suốt cả bài. Và bây giờ, chúng ta đã sẵn sàng bước vào "
        "phần chính: mười câu hỏi đọc hiểu, từng câu một, theo đúng thứ tự của đề."
    ),
}


def build_frames() -> list[dict]:
    """Return the frames of chặng 3: chapter, then poem/analysis pairs."""
    frames: list[dict] = [INTRO]
    for idx, (stanza, analysis) in enumerate(zip(STANZAS, ANALYSES), start=1):
        frames.append({
            "kind": "poem",
            "eyebrow": f"KHỔ {idx} / 6",
            "stanza_index": idx - 1,
            "lines": stanza,
            "narration": (
                f"Khổ thứ {'nhất nhị tam tứ năm sáu'.split()[idx - 1]}. "
                + " ".join(stanza).replace("…", "")
            ),
        })
        frames.append({"kind": "analysis", **analysis})
    frames.append(CLOSING)
    return frames

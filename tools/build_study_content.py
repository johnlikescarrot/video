#!/usr/bin/env python3
"""Build the long-form study corpus from the existing 11-question mock exam."""
from __future__ import annotations
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXAM = ROOT / "content" / "exam_vi.json"
OUT = ROOT / "data" / "exam_study_content.json"

ANSWERS = {
    1: {
        "expected": "Bài thơ được viết theo thể thơ tự do hiện đại: mỗi khổ có bốn dòng, số tiếng không cố định hoàn toàn (chủ yếu 7–8 tiếng), không bị ràng buộc bởi luật bằng – trắc và niêm luật của thơ Đường luật; vần, nhịp được gieo cắt linh hoạt để đi theo cảm xúc.",
        "strategy": ["Đếm số dòng và số tiếng ở ít nhất hai khổ.", "So sánh với dấu hiệu thơ lục bát, song thất lục bát, Đường luật.", "Nêu một dấu hiệu hình thức cụ thể, không chỉ gọi tên thể thơ."],
        "rubric": ["Gọi đúng thể thơ tự do / thơ hiện đại: 0,25 điểm", "Nêu được dấu hiệu hình thức và dẫn được vào văn bản: 0,25 điểm"],
        "extension": "Đối chiếu với một bài thơ có nhịp điệu ổn định hơn trong Bài 2 'Vẻ đẹp của thơ ca': thể thơ tự do cho phép câu thơ dài ra ở chỗ cảm xúc cần trải, ngắn lại ở chỗ cần chốt lại.",
        "keywords": ["thơ tự do", "bốn dòng", "nhịp linh hoạt", "vần gần"],
        "misreadings": ["Gọi là lục bát chỉ vì có câu 8 tiếng.", "Chép định nghĩa thể loại mà không lấy dấu hiệu trong bài."],
        "practice": "Hãy viết lại câu trả lời trong 2 câu: một câu gọi tên thể thơ, một câu nêu dấu hiệu.",
    },
    2: {
        "expected": "Từ tự xưng 'con' ở khổ thơ thứ hai cho thấy nhân vật trữ tình là người con đang nhớ lại buổi đến lớp trong mưa; người thân được hướng tới là người mẹ, xuất hiện qua 'Mẹ đứng đợi bên hiên lớp vắng' và 'bàn tay hong ấm trang vở nhòe'.",
        "strategy": ["Tìm đại từ nhân xưng và từ gọi người thân.", "Đặt câu hỏi: ai đang nhìn, ai đang nhớ, ai được nhớ đến?", "Phân biệt tác giả ngoài đời với chủ thể trữ tình trong văn bản."],
        "rubric": ["Xác định đúng nhân vật trữ tình là người con: 0,25 điểm", "Xác định đúng đối tượng trữ tình là mẹ và dẫn được từ ngữ: 0,25 điểm"],
        "extension": "Nhân vật trữ tình không kể một sự việc dài; chỉ một tư thế 'đứng đợi' cũng đủ tạo điểm nhìn. Đó là cách thơ trữ tình hiện đại gợi cảm xúc bằng khoảnh khắc.",
        "keywords": ["con", "mẹ", "chủ thể trữ tình", "đối tượng trữ tình"],
        "misreadings": ["Đồng nhất nhân vật trữ tình với tác giả.", "Chỉ nêu 'mẹ' mà bỏ sót từ 'con' làm căn cứ."],
        "practice": "Viết một câu xác định chủ thể và một câu xác định đối tượng, mỗi câu phải có ít nhất một từ mượn từ bài thơ.",
    },
    3: {
        "expected": "Có thể chép 'xanh như lời hẹn chưa tròn', 'một vệt mây non', 'một hạt nắng nằm trên vai áo' hoặc 'mầm xanh lại mở cửa cho ta'. Các hình ảnh đều chuyển từ mưa ướt sang sắc xanh, nắng non, mầm mới, gợi niềm tin và hi vọng sau cơn mưa.",
        "strategy": ["Gạch chân các từ chỉ màu sắc và sự sinh sôi.", "Chọn hình ảnh nằm sau cơn mưa, không phải hình ảnh của chính cơn mưa.", "Giải thích ngắn vì sao hình ảnh đó mang nghĩa hi vọng."],
        "rubric": ["Chép đúng một hình ảnh trong văn bản: 0,25 điểm", "Nhận ra sắc thái niềm tin / hi vọng: 0,25 điểm"],
        "extension": "'Mây non' và 'mầm xanh' cùng dùng tính từ chỉ tuổi non trẻ cho thiên nhiên; nhờ đó, thời gian trong bài không dừng lại mà hướng về ngày mai.",
        "keywords": ["xanh", "mây non", "hạt nắng", "mầm xanh"],
        "misreadings": ["Chép cả cơn mưa rồi nói đó là hi vọng.", "Tự sáng tạo hình ảnh không có trong bài."],
        "practice": "Chọn một hình ảnh bạn thích nhất và viết 3 câu giải thích sắc thái hi vọng của nó.",
    },
    4: {
        "expected": "Cụm 'xin nhớ' bộc lộ trực tiếp thái độ trân trọng, tha thiết muốn giữ lại điều đã qua; đi cùng 'cơn mưa đã đi qua' và 'mầm xanh lại mở cửa cho ta', cụm từ cho thấy nhân vật trữ tình biết ơn khó khăn và tin vào điều tốt đẹp sẽ trở lại.",
        "strategy": ["Tìm từ cầu khiến, từ xưng gửi hoặc từ biểu lộ mong muốn.", "Đọc to câu thơ để nghe giọng điệu.", "Phân biệt cảm xúc được nói thẳng với cảm xúc chỉ được gợi qua hình ảnh."],
        "rubric": ["Tìm đúng 'xin nhớ' hoặc cụm tương đương: 0,25 điểm", "Nêu đúng sắc thái trân trọng / biết ơn / lạc quan: 0,25 điểm"],
        "extension": "Chữ 'xin' làm giọng thơ dịu đi: không ra lệnh cho người đọc, chỉ khẽ mời. Đây là một chi tiết nhỏ nhưng quyết định giọng điệu bài thơ.",
        "keywords": ["xin nhớ", "tha thiết", "biết ơn", "lạc quan"],
        "misreadings": ["Chỉ kể lại hình ảnh mà không nêu từ ngữ trực tiếp.", "Gán cảm xúc bi lụy cho khổ thơ mang nhịp mở."],
        "practice": "Viết 2 câu phân biệt 'xin nhớ' với một câu mệnh lệnh như 'phải nhớ'.",
    },
    5: {
        "expected": "Câu thơ dùng nhân hóa: 'Mưa' được gán hành động 'khép' vốn thuộc về con người; đồng thời 'cánh cửa trời' là hình ảnh ẩn dụ gợi bầu trời / màn mây khép lại khi cơn mưa vừa tạnh. Nhân hóa khiến ranh giới giữa thời tiết và ngôi nhà trở nên gần gũi, mở đầu bài thơ bằng một cử chỉ dịu dàng.",
        "strategy": ["Xác định từ chỉ sự vật và từ chỉ hành động đi kèm.", "Gọi tên biện pháp tu từ trước, nêu dấu hiệu sau.", "Nếu có hai biện pháp đan nhau, tách bạch từng lớp."],
        "rubric": ["Gọi đúng nhân hóa: 0,25 điểm", "Chỉ đúng dấu hiệu 'mưa khép' và nêu được ẩn dụ đi kèm: 0,25 điểm"],
        "extension": "So với cách viết 'trời hết mưa', 'mưa khép cánh cửa trời' tạo cảm giác có một bàn tay vô hình dọn lại không gian cho sân trường hiện ra.",
        "keywords": ["nhân hóa", "khép", "cánh cửa trời", "ẩn dụ"],
        "misreadings": ["Chỉ gọi là so sánh dù không có từ 'như'.", "Nêu tác dụng chung chung: 'làm câu thơ hay hơn'."],
        "practice": "Viết 3 câu theo thứ tự: biện pháp – dấu hiệu – tác dụng.",
    },
    6: {
        "expected": "Dòng 2 kết thúc bằng 'non', dòng 4 kết thúc bằng 'tròn'. Đây là cặp vần chân gieo gần: cùng phần vần 'on', khác phụ âm đầu và thanh điệu. Cách gieo vần không thật khít tạo cảm giác 'lời hẹn chưa tròn', khớp với ý niệm dang dở, đang lớn lên của khổ thơ đầu.",
        "strategy": ["Đọc riêng dòng 2 và dòng 4, gạch chân tiếng cuối.", "Phân biệt vần chân với vần lưng và điệp từ.", "Nhận xét mức độ khít vần thay vì chỉ chép hai từ."],
        "rubric": ["Chép đúng 'non' / 'tròn': 0,25 điểm", "Nhận ra vần chân / vần gần và liên hệ được với nhịp thơ: 0,25 điểm"],
        "extension": "Vần gần là một lựa chọn thường gặp trong thơ tự do: âm vang đủ để buộc hai dòng lại, nhưng vẫn chừa khoảng hở cho cảm xúc tiếp tục đi.",
        "keywords": ["non", "tròn", "vần chân", "vần gần"],
        "misreadings": ["Nhầm 'trời' với 'non' thành một cặp vần.", "Khẳng định vần chính xác tuyệt đối."],
        "practice": "Gạch chân bốn tiếng cuối của khổ đầu và viết 2 câu nhận xét về âm vang.",
    },
    7: {
        "expected": "Hình ảnh 'bàn tay hong ấm trang vở nhòe' gợi sự chăm chút lặng lẽ, kiên nhẫn và che chở của mẹ: không cần lời trách móc khi vở ướt, mẹ chỉ âm thầm làm cho trang giấy khô lại. Tình yêu được đặt vào một động tác nhỏ, vì thế càng đáng tin và gần gũi với tuổi đi học.",
        "strategy": ["Chọn động từ 'hong ấm' và vật thể 'trang vở nhòe'.", "Suy luận từ hành động cụ thể sang tình cảm.", "Dùng ít nhất một tính từ chính xác: lặng lẽ, nâng niu, kiên nhẫn."],
        "rubric": ["Giải đúng nghĩa của hình ảnh bàn tay: 0,25 điểm", "Nêu được sắc thái yêu thương, chở che và có lí giải: 0,25 điểm"],
        "extension": "Hình ảnh này có thể so sánh với kiểu gợi cảm bằng cử chỉ trong thơ ca Việt Nam hiện đại: đôi khi một bàn tay thay cho cả lời yêu.",
        "keywords": ["hong ấm", "trang vở nhòe", "nâng niu", "che chở"],
        "misreadings": ["Kể lại khổ thơ mà không lí giải.", "Chép từ 'mẹ yêu con' nhưng thiếu dẫn chứng."],
        "practice": "Viết 4–5 câu phân tích hình ảnh, trong đó có ít nhất một câu bắt đầu bằng 'Động từ…'.",
    },
    8: {
        "expected": "'Mầm xanh lại mở cửa cho ta' nhân hóa mầm cây bằng cử chỉ 'mở cửa', biến sức sống sau mưa thành một lời mời. Từ 'lại' nhấn mạnh sự trở lại, còn 'cho ta' kéo người đọc vào niềm tin ấy. Hình ảnh khép mạch vận động từ màu xám của mưa đến cánh cửa xanh, tạo dư âm lạc quan và ấm áp.",
        "strategy": ["Tách ba từ khóa: 'mầm xanh', 'lại', 'mở cửa cho ta'.", "Nêu tác dụng tạo hình, tạo nhịp và tạo cảm xúc.", "Đặt câu thơ vào vị trí khổ cuối để thấy chức năng chốt thông điệp."],
        "rubric": ["Nhận ra nhân hóa và cử chỉ 'mở cửa': 0,25 điểm", "Phân tích được tác dụng gợi sức sống, niềm tin và thông điệp: 0,25 điểm"],
        "extension": "Nếu 'mưa khép cánh cửa trời' là cử chỉ khép lại ở đầu bài, thì 'mầm xanh mở cửa' là cử chỉ mở ra ở cuối bài. Hai cử chỉ đối nhau tạo cấu trúc vòng lặp giàu ý nghĩa.",
        "keywords": ["mầm xanh", "mở cửa", "trở lại", "dư âm"],
        "misreadings": ["Chỉ nói 'cây cối mọc lại'.", "Quên từ 'lại' nên mất ý nghĩa hồi sinh."],
        "practice": "Viết một đoạn 5 câu so sánh hai cử chỉ 'khép cửa' và 'mở cửa' trong bài thơ.",
    },
    9: {
        "expected": "Cảm xúc đi từ tĩnh lặng, hơi ướt và dang dở sau cơn mưa ('vệt mây non', 'lời hẹn chưa tròn') sang ấm áp, hoài niệm khi hiện ra bóng mẹ bên hiên lớp; rồi lắng lại thành sự biết ơn và trưởng thành ('Ta lớn lên từ điều rất nhỏ'); cuối cùng mở ra niềm tin trước đường dài ('mầm xanh lại mở cửa cho ta'). Chủ đề bài thơ là vẻ đẹp của kỉ niệm tuổi thơ, tình mẫu tử và sức sống sau khó khăn. Thông điệp: điều yêu thương nhỏ bé là điểm tựa để người trẻ bình an bước tiếp.",
        "strategy": ["Chia bài thành 4 khổ, ghi một trạng thái cảm xúc cho mỗi khổ.", "Dùng mũi tên chuyển biến, không liệt kê rời rạc.", "Chốt chủ đề bằng danh từ khái quát và thông điệp bằng câu hành động."],
        "rubric": ["Nhận diện đúng ít nhất ba chặng chuyển biến: 0,4 điểm", "Dẫn được chi tiết cụ thể cho mỗi chặng: 0,3 điểm", "Nêu đúng chủ đề và thông điệp: 0,3 điểm"],
        "extension": "Có thể liên hệ với cách biểu đạt cảm xúc qua hình ảnh thiên nhiên trong một tác phẩm thơ đã học ở Bài 2: cùng gửi niềm tin vào vật nhỏ, nhưng bài thơ này chọn mầm xanh sau mưa làm điểm tựa.",
        "keywords": ["chuyển biến", "hoài niệm", "biết ơn", "niềm tin", "thông điệp"],
        "misreadings": ["Chỉ nêu một cảm xúc chung cho toàn bài.", "Nêu chủ đề quá rộng: 'tình cảm gia đình' mà thiếu sức sống sau mưa."],
        "practice": "Vẽ sơ đồ bốn mũi tên cảm xúc, rồi viết một đoạn 6–8 câu hoàn chỉnh.",
    },
    10: {
        "expected": "Bài học: khó khăn không phải cánh cửa khép kín; nếu gìn được một điều nhỏ bé, ta sẽ tìm lại nhịp đi mới. Cụ thể, khi gặp một bài kiểm tra khó hoặc một tuổi học hành chững lại, em sẽ nhớ lại 'bàn tay hong ấm trang vở nhòe', xin lời khuyên từ người thân, rồi bắt đầu bằng một việc vừa sức như đọc lại một trang, sửa một câu, ngủ đúng giờ. Liên hệ với bài thơ đã học về vẻ đẹp của thiên nhiên, em thấy cùng một niềm tin: sau màu xám, mầm xanh vẫn mở cửa.",
        "strategy": ["Rút bài học thành một câu khái quát.", "Nêu một tình huống thật của bản thân.", "Chỉ ra một hành động cụ thể, làm được ngay; sau đó mới liên hệ tác phẩm."],
        "rubric": ["Bài học phù hợp với nội dung bài thơ: 0,25 điểm", "Trải nghiệm / liên hệ cụ thể: 0,25 điểm", "Hành động khả thi và diễn đạt mạch lạc 5–7 câu: 0,5 điểm"],
        "extension": "Câu trả lời đạt điểm cao không dùng khẩu hiệu. Một chi tiết thật – trang vở, giấc ngủ, lời nhắn – thuyết phục hơn nhiều câu 'cố gắng lên'.",
        "keywords": ["bài học", "trải nghiệm", "hành động nhỏ", "liên hệ"],
        "misreadings": ["Chép lại thông điệp của Câu 9 mà không có trải nghiệm.", "Liên hệ quá xa, không còn bám vào văn bản."],
        "practice": "Viết đúng 6 câu theo cấu trúc: bài học – lí do – tình huống – hành động 1 – hành động 2 – liên hệ.",
    },
}

WRITING = {
    "outline": [
        "Mở bài: gọi tên thói quen lướt mạng đến khuya, xác định người được thuyết phục là người bạn cùng lứa, nêu mục đích giành lại giấc ngủ và buổi sáng tỉnh táo.",
        "Thân bài 1: mô tả biểu hiện và nguyên nhân với giọng cảm thông; phân tích hệ quả với sức khỏe, việc học và cảm xúc, có lí lẽ cùng dẫn chứng gần gũi.",
        "Thân bài 2: dự đoán băn khoăn 'bỏ lỡ tin nhắn / khó ngủ sớm', hóa giải bằng các bước nhỏ, kèm ví dụ tích cực và lời khích lệ.",
        "Kết bài: chốt lại một hành động cụ thể ngay tối nay, khẳng định sự đồng hành thay vì áp đặt.",
    ],
    "rubric": [
        "Biết – 1,0 điểm: xác định đúng vấn đề, mục đích, đối tượng; đủ cấu trúc 3 phần và đúng kiểu bài thuyết phục.",
        "Hiểu – 1,0 điểm: hệ thống luận điểm rõ ràng; lí lẽ và bằng chứng xác thực; phân tích được biểu hiện, nguyên nhân, hệ quả, giải pháp; diễn đạt mạch lạc, đúng chuẩn tiếng Việt.",
        "Vận dụng – 2,0 điểm: giọng điệu cảm thông, tôn trọng; dự đoán và hóa giải tâm lí e ngại; có bằng chứng khích lệ; dùng linh hoạt yếu tố biểu cảm / tự sự / miêu tả và thể hiện góc nhìn riêng.",
    ],
    "sample_essay": """Minh ơi, tối qua mình nhận được tin nhắn của cậu lúc gần một giờ sáng, rồi sáng nay cậu lại ngồi im trước trang vở còn trắng. Mình viết thư này không phải để trách cậu, càng không phải để bắt cậu xóa ngay ứng dụng mình vẫn cùng cậu dùng để xem tin tức và nghe nhạc. Mình chỉ muốn rủ cậu thử lấy lại một điều rất nhỏ: một giấc ngủ trọn vẹn trước ngày học mới.

Thói quen ấy thường bắt đầu hiền lành lắm. Chỉ một video nữa thôi, chỉ thêm năm phút xem bạn bè bình luận thôi, vậy mà đồng hồ trượt qua mười một giờ, rồi mười hai giờ. Mình hiểu vì sao khó dừng: ban đêm yên tĩnh, ai cũng muốn có một khoảng riêng sau một ngày học dài; mỗi thông báo lại hứa hẹn một điều mới, khiến ta sợ mình sẽ lỡ một câu chuyện vui với lớp. Cậu không hề lười, cậu chỉ đang chọn một cách nghỉ ngơi mà cơ thể mình phải trả giá vào sáng hôm sau.

Điều đáng lo không nằm ở chiếc điện thoại, mà ở vòng lặp nó tạo ra. Thiếu ngủ làm đầu óc chậm lại, bài kiểm tra mười lăm phút bỗng khó hơn, rồi cậu lại thức khuya để bù phần việc còn dang dở. Mình đã từng như vậy trong tuần thi học kì trước: đọc đi đọc lại một đoạn văn mà chữ cứ nhòe đi, sáng hôm sau còn quên cả chiếc bút mình hay dùng. Có một buổi chiều, cô giáo chỉ nhẹ nhàng hỏi: 'Đêm qua em ngủ được mấy tiếng?' Câu hỏi ấy làm mình giật mình hơn bất kì lời nhắc nhở nào. Theo khuyến nghị phổ biến về sức khỏe học đường, thanh thiếu niên cần ngủ đủ khoảng tám đến mười giờ mỗi đêm; con số ấy không phải để ép cậu, mà để nhắc mình rằng sự tỉnh táo cũng là một dạng chuẩn bị cho bài kiểm tra.

Mình đoán cậu còn một băn khoăn: 'Nhưng tắt máy sớm thì nhỡ bạn nhắn mình, hoặc nằm mãi cũng chẳng ngủ được.' Băn khoăn ấy rất thật, và mình không muốn phớt lờ nó. Vì thế, thay vì yêu cầu cậu thay đổi ngay cả buổi tối, mình đề xuất ba bước nhỏ. Tối nay, cậu đặt điện thoại ở bàn học đúng mười giờ rưỡi, bật chế độ im lặng và để sẵn một cuốn sách mỏng hoặc trang nhật kí cạnh gối. Ngày mai, mình sẽ cùng cậu ghi lại giờ ngủ và một điều cậu làm được tốt hơn buổi sáng; chỉ một dòng thôi. Cuối tuần, nếu cậu thấy dậy dễ hơn, mình sẽ rủ cậu đi bộ một vòng quanh sân trường trước giờ học thay vì lướt qua bảng tin trên điện thoại. Mình sẽ nhắn cậu lúc chín giờ tối để hỏi một câu ngắn, rồi cả hai cùng cất máy – như vậy cậu không phải lo lỡ liên lạc, vì mình vẫn ở đây.

Cậu biết không, sáng thứ Sáu trước, khi mình kịp ngủ sớm, mình đã nghe rõ tiếng chim ở hàng cây trước lớp và nhớ trọn một câu thơ cô vừa đọc. Một buổi sáng tỉnh táo không làm mất đi điều gì của cậu cả; nó chỉ trả lại cho cậu màu xanh của trang vở, nụ cười của mẹ lúc gọi dậy và cảm giác mình chủ động với ngày mới. Mình không cần cậu hoàn hảo từ hôm nay. Chỉ cần tối nay cậu thử đặt máy xuống sớm hơn mười phút, rồi nhắn cho mình một dấu chấm. Mình sẽ đợi dấu chấm ấy, và sáng mai mình sẽ đi cùng cậu vào lớp, đúng giờ, đầu óc nhẹ tênh.""",
    "expected": "Một bài văn đạt yêu cầu phải xác định đúng thói quen lướt mạng đến khuya, đối tượng là bạn cùng lứa và mục đích thuyết phục; triển khai biểu hiện – nguyên nhân – hệ quả – giải pháp bằng lí lẽ, bằng chứng gần gũi; thể hiện cảm thông, hóa giải băn khoăn, khích lệ bằng một hành động cụ thể; đủ ba phần, mạch lạc, đúng chuẩn tiếng Việt và có giọng điệu riêng.",
    "strategy": ["Đọc kĩ đề và gạch bốn cụm: biểu hiện, nguyên nhân, ảnh hưởng, bước thay đổi.", "Lập dàn ý 3 phần; chọn một trải nghiệm thật làm bằng chứng.", "Viết một đoạn hóa giải tâm lí e ngại trước khi kết bài."],
    "keywords": ["thuyết phục", "cảm thông", "bằng chứng", "giải pháp khả thi", "hành động nhỏ"],
    "misreadings": ["Biến bài thành liệt kê tác hại chung chung.", "Dùng giọng ra lệnh, phán xét người bạn.", "Chỉ nêu giải pháp mà không dự đoán sự e ngại."],
    "practice": "Viết lại toàn bài trong 500–600 chữ, nhưng thay bằng chứng cá nhân bằng một tình huống của tổ / lớp em.",
    "phrases": [
        "Mình hiểu vì sao khó dừng…",
        "Mình không yêu cầu cậu bỏ hoàn toàn, chỉ rủ cậu thử một bước nhỏ…",
        "Nếu cậu còn băn khoăn, mình sẽ cùng cậu…",
        "Một buổi sáng tỉnh táo không lấy đi điều gì của cậu…",
    ],
    "evidence_bank": [
        "Trải nghiệm cá nhân: thức khuya đọc lại một đoạn văn mà chữ vẫn nhòe; hôm sau quên đồ dùng học tập.",
        "Khuyến nghị sức khỏe học đường: thanh thiếu niên cần khoảng 8–10 giờ ngủ mỗi đêm (dùng như một mốc tham khảo, không thay cho tư vấn y tế).",
        "Bằng chứng tích cực: ngủ sớm hơn một đêm, sáng hôm sau nghe rõ tiếng chim và nhớ trọn câu thơ cô đọc.",
    ],
    "extension": "Viết lại đoạn mở đầu cho một người bạn khác có quan niệm 'thức khuya mới là chăm học'; giữ nguyên sự cảm thông nhưng thay bằng chứng phù hợp.",
}

PASSES = [
    {"id": 1, "name": "Đọc đề & nhận diện yêu cầu", "focus": "Đọc chậm câu lệnh, gạch từ khóa, xác định mức độ nhận thức và số điểm."},
    {"id": 2, "name": "Chiến lược & dàn ý", "focus": "Chuyển yêu cầu thành các bước làm bài; lập dàn ý trước khi viết."},
    {"id": 3, "name": "Đáp án mẫu & giải mã", "focus": "Nghe – đọc đáp án mẫu, hiểu vì sao đáp án bám vào ngữ liệu và rubric."},
    {"id": 4, "name": "Luyện viết có hẹn giờ", "focus": "Khoảng lặng dài để tự làm bài; đồng hồ và nhạc nền rất nhẹ giữ nhịp."},
    {"id": 5, "name": "Đối chiếu rubric & tự chấm", "focus": "Soát từng tiêu chí chấm, sửa lỗi diễn đạt và phân bổ điểm."},
    {"id": 6, "name": "Mở rộng, liên hệ & ghi nhớ", "focus": "Liên hệ tác phẩm đã học, viết biến thể và chốt lại bằng active recall."},
]

POEM_ANALYSIS = {
    "form": "Thơ tự do hiện đại, bốn khổ, mỗi khổ bốn dòng; nhịp 7–8 tiếng linh hoạt.",
    "speaker": "Người con đang hồi tưởng buổi đến lớp sau cơn mưa.",
    "addressee": "Người mẹ và, ở tầng nghĩa rộng hơn, chính người đọc trẻ đang lớn lên.",
    "imagery": ["cánh cửa trời", "vệt mây non", "chiếc lá", "bàn tay hong ấm", "hạt nắng trên vai áo", "mầm xanh mở cửa"],
    "devices": ["nhân hóa", "ẩn dụ", "điệp cấu trúc", "vần gần", "đối cử chỉ khép – mở"],
    "emotion_arc": ["tĩnh lặng, dang dở", "ấm áp, hoài niệm", "biết ơn, trưởng thành", "tin tưởng, mở ra"],
    "theme": "Vẻ đẹp của kỉ niệm tuổi thơ, tình mẫu tử và sức sống sau khó khăn.",
    "message": "Yêu thương nhỏ bé là điểm tựa; sau mỗi cơn mưa, điều xanh vẫn mở cửa cho ta.",
}


def main() -> None:
    exam = json.loads(EXAM.read_text(encoding="utf-8"))
    questions = []
    for q in exam["questions"]:
        item = dict(q)
        item.update(ANSWERS[int(q["id"])])
        item["section"] = "Đọc hiểu"
        questions.append(item)
    writing = {
        "id": 11,
        "section": "Viết",
        "level": "Biết · Hiểu · Vận dụng",
        "points": float(exam["essay"]["points"]),
        "prompt": exam["essay"]["prompt"],
        "title": exam["essay"]["title"],
        "caption": exam["essay"]["caption"],
        **WRITING,
    }
    out = {
        "source_exam": "content/exam_vi.json",
        "provenance": exam["metadata"]["disclaimer"],
        "matrix": {
            "exam_minutes": 90,
            "total_points": 10.0,
            "reading_points": 6.0,
            "writing_points": 4.0,
            "reading_questions": 10,
            "writing_questions": 1,
            "question_total": 11,
            "cognitive_ratio": {"Biết": 4.0, "Hiểu": 3.0, "Vận dụng": 3.0},
            "skill_ratio": {"Đọc hiểu": 60, "Viết": 40},
            "note": "Câu Viết tích hợp 1,0 điểm Biết + 1,0 điểm Hiểu + 2,0 điểm Vận dụng, theo kí hiệu 1* của bản đặc tả.",
        },
        "poem": exam["poem"],
        "poem_analysis": POEM_ANALYSIS,
        "passes": PASSES,
        "questions": questions + [writing],
        "study_architecture": {
            "passes": 6,
            "questions_per_pass": 11,
            "chapters_total": 66,
            "chapter_seconds": 1800,
            "part_seconds": 19800,
            "total_seconds": 118800,
            "total_human": "33:00:00",
            "fps": 1,
            "resolution": "1920x1080",
            "rationale": "6 job song song, mỗi job 5 giờ 30 phút, chừa 30 phút cho TTS/render/upload trong giới hạn 6 giờ/job của GitHub-hosted runner; ghép stream-copy thành một MP4 cuối.",
        },
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)} with {len(out['questions'])} questions")


if __name__ == "__main__":
    main()

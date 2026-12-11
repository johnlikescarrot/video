import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from renderer import slides
m = {"layout": "practice", "minutes": 5, "hold": 300, "elapsed": 95,
     "instruction": "Viết **mở bài** (5–7 câu) cho đề: thuyết phục bạn trẻ từ bỏ thói quen thức khuya lướt điện thoại.",
     "checklist": ["Nêu vấn đề bằng một tình huống cụ thể, gần gũi.",
                   "Xác định rõ thói quen cần từ bỏ và đối tượng cần thuyết phục.",
                   "Thừa nhận nguyên nhân khiến bạn trẻ làm vậy.",
                   "Khép lại bằng một câu dẫn vào thân bài."],
     "kicker": "PHẦN II · VIẾT", "chapter_title": "Phần viết · luyện tập", "index": 52, "total": 140}
os.makedirs("dist/preview", exist_ok=True)
slides.render(m, None, 0.4).save("dist/preview/practice.png")
print("ok")

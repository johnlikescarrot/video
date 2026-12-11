import json
import unittest
from pathlib import Path

DATA=json.loads(Path("content/exam.json").read_text(encoding="utf-8"))

class ExamBlueprintTests(unittest.TestCase):
    def test_blueprint_counts_and_scores(self):
        qs=DATA["reading_questions"]
        self.assertEqual(len(qs),10)
        self.assertEqual(sum(q["points"] for q in qs),6)
        self.assertEqual(sum(q["points"] for q in qs if q["level"]=="Nhận biết"),3)
        self.assertEqual(sum(q["points"] for q in qs if q["level"]=="Thông hiểu"),2)
        self.assertEqual(sum(q["points"] for q in qs if q["level"]=="Vận dụng"),1)
        self.assertEqual([q["points"] for q in qs if q["level"]=="Thông hiểu"],[.5,.5,1])

    def test_integrated_writing_and_runtime(self):
        self.assertEqual(DATA["writing"]["points"],4)
        self.assertEqual(DATA["exam_minutes"],90)
        total=(DATA["opening_minutes"]+8+sum(q["minutes"] for q in DATA["reading_questions"])+DATA["writing"]["minutes"]+DATA["closing_minutes"])*60
        self.assertEqual(total,100*60)
        exam=(8+sum(q["minutes"] for q in DATA["reading_questions"])+DATA["writing"]["minutes"])*60
        self.assertEqual(exam,90*60)

    def test_every_question_has_readable_prompt_and_unique_number(self):
        qs=DATA["reading_questions"]
        self.assertEqual([q["id"] for q in qs],list(range(1,11)))
        self.assertTrue(all(q["text"].strip() and q["minutes"]>0 for q in qs))
        self.assertGreaterEqual(len(DATA["poem"]["stanzas"]),4)

if __name__=="__main__": unittest.main()

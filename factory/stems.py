"""Every question already written on some objectives, bank and chapter quizzes, with its answer.
  python3 factory/stems.py <cert> <objective> [<objective> ...]
"""
import glob, sys, yaml
cert, wanted = sys.argv[1], sys.argv[2:]
root = f"/home/user/Certidrill/content/{cert}"
def en(v): return " ".join(str(v["en"] if isinstance(v, dict) and "en" in v else v).split())
def show(q, where):
    options = {o["id"]: en(o["text"]) for o in (q["body"].get("options") or [])}
    a = q["answer"]; right = [a["optionId"]] if "optionId" in a else a.get("optionIds")
    answer = " + ".join(options.get(i, i) for i in right) if right else str(a)
    print(f"[{q['objective']}] {q['id']} ({where}, {q['type']}, difficulty {q['difficulty']})\n  STEM: {en(q['stem'])}\n  ANSWER: {answer}\n")
found = 0
for f in sorted(glob.glob(f"{root}/questions/*/*.yaml")):
    q = yaml.safe_load(open(f, encoding="utf8"))
    if str(q["objective"]) in wanted: show(q, "bank"); found += 1
for f in sorted(glob.glob(f"{root}/quizzes/*.yaml")):
    for q in yaml.safe_load(open(f, encoding="utf8"))["questions"]:
        if str(q["objective"]) in wanted: show(q, "quiz"); found += 1
print(found, "questions")

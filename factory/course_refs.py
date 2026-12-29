"""Fills `references: []` of content/<cert>/course/course.yaml from factory/course-refs/<cert>.json.
Usage: python3 factory/course_refs.py <cert>
The JSON maps a chapter id to a list of [title, url]. Text edit: the rest of the file is unchanged."""
import json, re, sys
ROOT = "/home/user/Certidrill"; cert = sys.argv[1]
p = f"{ROOT}/content/{cert}/course/course.yaml"
refs = json.load(open(f"{ROOT}/factory/course-refs/{cert}.json", encoding="utf8"))
out, cur, done = [], None, set()
for line in open(p, encoding="utf8").read().split("\n"):
    m = re.match(r"^\s*- id: (\S+)", line)
    if m: cur = m[1].strip("'\"")
    m = re.match(r"^(\s*)references: \[\]\s*$", line)
    if m and refs.get(cur):
        out.append(f"{m[1]}references:")
        for t, u in refs[cur]: out += [f"{m[1]}  - title: {json.dumps(t, ensure_ascii=False)}", f"{m[1]}    url: {u}"]
        done.add(cur)
    else: out.append(line)
open(p, "w", encoding="utf8").write("\n".join(out))
print(cert, "filled:", len(done), "| not used:", sorted(set(refs) - done))

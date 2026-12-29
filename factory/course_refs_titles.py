"""Builds factory/course-refs/<cert>.json from lines `chapter id | address` on stdin: the title is the page's own <title>.
Usage: python3 factory/course_refs_titles.py <cert> < list.txt   (one request per page, the tool's own identity)"""
import sys; sys.path.pop(0)  # factory/queue.py would hide the standard module
import html, json, re, subprocess, os
from concurrent.futures import ThreadPoolExecutor
cert = sys.argv[1]; rows = [l.strip().split(" | ") for l in sys.stdin if " | " in l]
def title(u):
    r = subprocess.run(["curl", "-sSL", "-m", "30", "-w", "\n%{http_code}", u], capture_output=True).stdout.decode("utf8", "replace")
    body, code = r.rsplit("\n", 1); m = re.search(r"<title[^>]*>(.*?)</title>", body, re.S)
    t = html.unescape(re.sub(r"\s+", " ", m[1])).strip() if m else ""
    return code, re.split(r" \| | - (?:GitHub Docs|GitHub Enterprise Cloud Docs|Training)", t)[0].strip()
with ThreadPoolExecutor(6) as ex: got = list(ex.map(lambda r: title(r[-1]), rows))
D = {}
for r, (code, t) in zip(rows, got):
    t = r[1] if len(r) == 3 else t
    print("ok " if code == "200" and t else "BAD", code, r[0], "|", t, "|", r[-1])
    if code == "200" and t: D.setdefault(r[0], []).append([t, r[-1]])
os.makedirs("/home/user/Certidrill/factory/course-refs", exist_ok=True)
json.dump(D, open(f"/home/user/Certidrill/factory/course-refs/{cert}.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)

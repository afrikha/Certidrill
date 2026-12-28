"""One title per reference address (the most frequent one), in the questions and quizzes of a certification.
  python3 factory/ref_titles.py <cert> [--write]
"""
import collections, glob, re, sys
cert = sys.argv[1]; write = "--write" in sys.argv
files = glob.glob(f"content/{cert}/questions/**/*.yaml", recursive=True) + glob.glob(f"content/{cert}/quizzes/*.yaml")
rx = re.compile(r'(- title: )(.+)(\n\s+url: )(\S+)')
bare = lambda t: t.strip().strip("'\"")
seen = collections.defaultdict(collections.Counter)
for f in files:
    for m in rx.finditer(open(f, encoding="utf8").read()): seen[m[4].strip("'\"").rstrip("/")][bare(m[2])] += 1
best = {u: k.most_common(1)[0][0] for u, k in seen.items() if len(k) > 1}
n = 0
def fix(m):
    global n
    t = best.get(m[4].strip("'\"").rstrip("/"))
    if not t or bare(m[2]) == t: return m[0]
    n += 1; return f'{m[1]}"{t}"{m[3]}{m[4]}'
for f in files:
    s = open(f, encoding="utf8").read(); r = rx.sub(fix, s)
    if write and r != s: open(f, "w", encoding="utf8").write(r)
print(cert, len(seen), "addresses,", len(best), "with several titles,", n, "titles", "changed" if write else "to change")

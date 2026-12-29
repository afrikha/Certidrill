"""Pairs of questions of a bank whose stem and right answers are close (TF-IDF cosine). Usage: python3 factory/dups.py <cert> [threshold=0.45] [max=20]"""
import yaml, glob, re, math, collections, sys
cert = sys.argv[1]; T = float(sys.argv[2]) if len(sys.argv) > 2 else .45; M = int(sys.argv[3]) if len(sys.argv) > 3 else 20
Q = [yaml.safe_load(open(f)) for f in sorted(glob.glob(f"/home/user/Certidrill/content/{cert}/questions/**/*.yaml", recursive=True))]
def en(x): return x if isinstance(x, str) else (x or {}).get("en", "")
def right(q):
    a = q.get("answer") or {}; ids = a.get("optionIds") or [a.get("optionId")]
    return " ".join(en(o["text"]) for o in (q.get("body") or {}).get("options", []) if o.get("id") in ids)
V = [collections.Counter(w for w in re.findall(r"[a-z][a-z0-9]+", (en(q["stem"]) + " " + right(q)).lower())) for q in Q]
df = collections.Counter(w for c in V for w in c); N = len(Q)
W = [{w: n * math.log(N / df[w]) for w, n in c.items()} for c in V]; L = [math.sqrt(sum(x * x for x in w.values())) or 1 for w in W]
P = sorted(((sum(x * W[j].get(w, 0) for w, x in W[i].items()) / L[i] / L[j], j, i) for i in range(N) for j in range(i)), reverse=True)
P = [p for p in P if p[0] >= T]
print(N, "questions,", len(P), "close pairs")
for s, i, j in P[:M]:
    print(f"\n{s:.2f}")
    for k in (i, j): print("  ", Q[k]["id"], Q[k]["objective"], "|", " ".join(en(Q[k]["stem"]).split())[:420], "=>", right(Q[k])[:200])

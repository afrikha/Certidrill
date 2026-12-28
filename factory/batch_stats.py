"""Answer patterns of a batch of questions. Usage: python3 factory/batch_stats.py <cert> <prefix> [nSamples]"""
import sys, glob, collections, os
import yaml
cert, prefix = sys.argv[1:3]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 0
fs = sorted(glob.glob(f"/home/user/Certidrill/content/{cert}/questions/**/{prefix}*.yaml", recursive=True))
pos, longest, singles, types, diff = collections.Counter(), 0, 0, collections.Counter(), collections.Counter()
for i, f in enumerate(fs):
    q = yaml.safe_load(open(f, encoding="utf8")); types[q["type"]] += 1; diff[q.get("difficulty")] += 1
    p = q.get("payload") or q.get("body") or q; o = p.get("options") or []
    k = q.get("answer") or p.get("answer") or p.get("correct") or q.get("correct") or [x["id"] for x in o if x.get("correct")]
    if isinstance(k, dict): k = next(iter(k.values()))
    k = k if isinstance(k, list) else [k]
    if q["type"] == "single" and o:
        singles += 1; pos[k[0]] += 1; L = {x["id"]: len(x["text"]["en"]) for x in o}
        longest += L.get(k[0], 0) > max((v for a, v in L.items() if a != k[0]), default=0)
    if n and i % max(1, len(fs) // n) == 0: print(open(f, encoding="utf8").read()[:3600], "\n-----")
print(f"{cert} {prefix}: {len(fs)} questions {dict(types)} difficulty {dict(diff)} key position {dict(sorted(pos.items(), key=str))} key strictly longest {longest}/{singles}")

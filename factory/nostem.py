"""Options-only test: can the answer be found without the stem? (single questions with 4 options)
  python3 factory/nostem.py export <workdir> <name> <n> <cert>[:prefix|:@ids-file] [...]  -> <workdir>/<name>.md (n questions per bank, neutral numbers), key in <workdir>/keys/<name>.json (never shown to the reviewer)
  python3 factory/nostem.py score  <workdir> <name>   -> reads <workdir>/<name>-guesses.json {"N001": {"letter": "A", "clue": "..."}}; result per bank, ids found in keys/<name>-found.json
Chance is 25%. The correct answer is moved to a random position.
"""
import glob, json, os, random, sys, yaml
R = os.environ.get("CERT_ROOT", "/home/user/Certidrill"); mode, work, name = sys.argv[1:4]
os.makedirs(f"{work}/keys", exist_ok=True); kf = f"{work}/keys/{name}.json"
if mode == "export":
    rnd = random.Random(name); picked = []
    for spec in sys.argv[5:]:
        cert, _, prefix = spec.partition(":")
        only = set(open(prefix[1:]).read().split()) if prefix.startswith("@") else None  # @file: a list of ids
        qs = [yaml.safe_load(open(f, encoding="utf8")) for f in sorted(glob.glob(f"{R}/content/{cert}/questions/**/{'' if only else prefix}*.yaml", recursive=True)) if not only or os.path.basename(f)[:-5] in only]
        qs = [q for q in qs if q["type"] == "single" and len(q["body"]["options"]) == 4]
        picked += [(cert, q) for q in rnd.sample(qs, min(int(sys.argv[4]), len(qs)))]
    rnd.shuffle(picked); key = {}; out = []
    for i, (cert, q) in enumerate(picked, 1):
        o = q["body"]["options"][:]; rnd.shuffle(o); n = f"N{i:03d}"
        key[n] = {"cert": cert, "id": q["id"], "letter": "ABCD"[[x["id"] for x in o].index(q["answer"]["optionId"])]}
        out.append(f"## {n}\n" + "\n".join(f"- [{'ABCD'[j]}] {' '.join((x['text'] if isinstance(x['text'], str) else x['text']['en']).split())}" for j, x in enumerate(o)))
    open(f"{work}/{name}.md", "w", encoding="utf8").write("\n\n".join(out) + "\n"); json.dump(key, open(kf, "w"), indent=1); print(len(key), "questions")
else:
    key = json.load(open(kf)); g = json.load(open(f"{work}/{name}-guesses.json")); res = {}; found = []
    for n, k in key.items():
        r = res.setdefault(k["cert"], [0, 0]); r[1] += 1
        if g.get(n, {}).get("letter") == k["letter"]: r[0] += 1; found.append(k["id"])
    for c, (a, b) in res.items(): print(f"{c}: {a}/{b} found without the stem ({a / b:.0%})")
    json.dump(sorted(found), open(f"{work}/keys/{name}-found.json", "w"), indent=1)

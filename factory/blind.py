"""Blind check with neutral question numbers (the ids can give the answer away).
  python3 factory/blind.py export <cert> <n> <workdir> [prefix|all]  -> <workdir>/<cert>/lotK.md, keys in <workdir>/keys/<cert>/ (never shown to the reviewer)
  python3 factory/blind.py compare <cert> <workdir>                  -> reads <workdir>/<cert>/answersK.json, prints and writes the gaps
"""
import json, os, re, subprocess, sys, glob
R = "/home/user/Certidrill"
mode, cert = sys.argv[1:3]
work = sys.argv[4] if mode == "export" else sys.argv[3]
pub, keys = f"{work}/{cert}", f"{work}/keys/{cert}"
os.makedirs(pub, exist_ok=True); os.makedirs(keys, exist_ok=True)
run = lambda *a: subprocess.run(["npx", "tsx", *a], cwd=R, text=True, capture_output=True)
if mode == "export":
    n = int(sys.argv[3]); sel = sys.argv[5] if len(sys.argv) > 5 else "all"
    r = run("tools/questions/export-blind.ts", "--cert", cert, sel, f"{keys}/x.md", *(["--split", str(n)] if n > 1 else []))
    print(r.stdout + r.stderr)
    k = 0
    for i in range(1, n + 1):
        src = f"{keys}/x.{i}.md" if n > 1 else f"{keys}/x.md"
        ids = {}
        def neutral(m):
            global k
            k += 1; ids[f"Q{k:04d}"] = m.group(1); return f"## Q{k:04d} ("
        text = re.sub(r"^## (\S+) \(", neutral, open(src).read(), flags=re.M)
        for real in ids.values():
            assert real not in text, real
        open(f"{pub}/lot{i}.md", "w").write(text); os.remove(src)
        os.replace(src + ".map.json", f"{keys}/map{i}.json"); json.dump(ids, open(f"{keys}/ids{i}.json", "w"))
        print(f"{pub}/lot{i}.md", len(ids), "questions")
else:
    for f in sorted(glob.glob(f"{keys}/ids*.json")):
        i = re.search(r"ids(\d+)", f).group(1)
        if not os.path.exists(f"{pub}/answers{i}.json"): print(f"== lot {i}: no answers yet"); continue
        ids = json.load(open(f)); a = json.load(open(f"{pub}/answers{i}.json"))
        print(f"== lot {i}: {len(a)}/{len(ids)} answers, missing {sorted(set(ids) - set(a))[:9]}")
        json.dump({ids[q]: v for q, v in a.items() if q in ids}, open(f"{keys}/real{i}.json", "w"))
        r = run("tools/questions/compare-blind.ts", "--cert", cert, f"{keys}/real{i}.json", "--map", f"{keys}/map{i}.json", "--out", f"{keys}/gaps{i}.json")
        print(r.stdout[-6000:] + r.stderr[-1500:])

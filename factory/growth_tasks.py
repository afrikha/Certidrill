"""Tasks of the second series: enlarges the seven banks to the targets of factory/bank-targets.ts.
  python3 factory/growth_tasks.py <file of targets> ...   (lines "cert domain: have -> target (+n)")
One objective belongs to one task only. Writes factory/tasks/G-<cert>-<nn>.md and factory/batch-2027-queue.txt.
"""
import collections, glob, math, re, sys, yaml
R = "/home/user/Certidrill/"; SIZE = 50
ORDER = ["gh-300", "gh-900", "snowpro-core", "cisa", "cism", "pmp", "psm-i"]
PREFIX = {"gh-300": "gh300", "gh-900": "gh900", "snowpro-core": "snowprocore", "psm-i": "psmi"}
TYPES = {"gh-300": {"multi": .25}, "gh-900": {"multi": .25}, "snowpro-core": {"multi": .23}, "psm-i": {"multi": .2}, "cism": {}, "cisa": {}, "pmp": {"multi": .11, "dragdrop": .06}}
targets = {}
for f in sys.argv[1:]:
    for m in re.finditer(r"^(\S+) (\w+): \d+ -> (\d+)", open(f).read(), re.M): targets[m[1], m[2]] = int(m[3])
queue = []; total = 0
for cert in ORDER:
    rows = [yaml.safe_load(open(f, encoding="utf8")) | {"dom": f.split("/")[-2]} for f in glob.glob(f"{R}content/{cert}/questions/*/*.yaml")]
    have = collections.Counter(str(q["objective"]) for q in rows)
    blueprint = yaml.safe_load(open(f"{R}content/{cert}/blueprint.yaml", encoding="utf8")); mix = blueprint["blueprint"]["difficultyMix"]
    parts = []  # (domain, objective, n)
    for d in [x["code"] for x in blueprint["domains"]]:
        objectives = sorted({str(q["objective"]) for q in rows if q["dom"] == d}, key=lambda o: [int(x) for x in o.split(".")])
        add = dict.fromkeys(objectives, 0)
        for _ in range(targets[cert, d] - sum(have[o] for o in objectives)):
            o = min(objectives, key=lambda o: (have[o] + add[o], objectives.index(o))); add[o] += 1
        parts += [(d, o, n) for o, n in add.items() if n]
    # Batches of about SIZE questions, in the order of the outline; a domain of a large bank isn't mixed with the next one.
    small = cert.startswith("gh-"); groups = []
    for d in ([None] if small else list(dict.fromkeys(p[0] for p in parts))):
        mine = [p for p in parts if d in (None, p[0])]; n = sum(p[2] for p in mine); k = max(1, round(n / SIZE)); cur = []; done = 0; made = 0
        for p in mine:
            cur.append(p); done += p[2]
            if made < k - 1 and done >= n * (made + 1) / k: groups.append(cur); cur = []; made += 1
        groups.append(cur)
    for i, g in enumerate(groups, 1):
        n = sum(p[2] for p in g); total += n; pre = f"{PREFIX.get(cert, cert)}-x{i:02d}-"; task = f"G-{cert}-{i:02d}"; queue.append(task)
        kinds = {k: round(n * v) for k, v in TYPES[cert].items()}; single = n - sum(kinds.values())
        doms = list(dict.fromkeys(p[0] for p in g)); objs = " ".join(p[1] for p in g)
        lines = "\n".join(f"- `{o}` (`{d}`): {c} question{'s' if c > 1 else ''}" for d, o, c in g)
        extra = {"cism": "- Never fetch isaca.org.", "cisa": "- Never fetch isaca.org.", "pmp": "- Never fetch pmi.org.\n- `dragdrop`: read two existing ones first, and give each element one defensible place."}.get(cert, "")
        if cert in ("cism", "cisa", "pmp"): extra += "\n- Judgement exam: rule 19 of `factory/BRIEF-2027B.md` decides the quality of the batch. Before you keep a question, argue for the second-best answer; if a professional could defend it, change the stem or the option."
        if cert == "psm-i": extra = "- Only source: https://scrumguides.org/scrum-guide.html. Never fetch scrum.org.\n- Read the \"beyond the Guide\" lists of `factory/reports/C-psm-i-*.md` first: no question may rest on one of those points. The right answer always follows from a sentence of the Guide that the explanation names.\n- About one `single` in five is True/False (options `True` and `False`), balanced between the two answers.\n- Rule 19 of `factory/BRIEF-2027B.md` applies: a situation decides, not the tone of the options. The Guide is short: rule 4 of BRIEF-2027C (never pad) matters most here."
        briefs = "`factory/BRIEF-ORIGINAL.md`" if cert == "psm-i" else f"`factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-{cert}.md`"
        open(f"{R}factory/tasks/{task}.md", "w", encoding="utf8").write(f"""# Task {task} — role QUESTIONS, second series, certification {cert}

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, {briefs}, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/{cert}.md`.

Write **{n} standalone questions** (no case study, no series) in `content/{cert}/questions/<domain>/`, file name = id, id prefix **`{pre}`**:

{lines}

Existing questions on these objectives: `python3 factory/stems.py {cert} {objs}`
Type mix (approximate): {', '.join([f'single {single}'] + [f'{k} {v}' for k, v in kinds.items() if v])}.
Difficulty mix: easy {round(100 * mix['easy'])} %, medium {round(100 * mix['medium'])} %, hard {round(100 * mix['hard'])} %.
Check: `CERT={cert} npx tsx factory/validate.ts --prefix {pre}` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
{extra + chr(10) if extra else ''}- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/{task}/`.
- Report: `factory/reports/{task}.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).
""")
    print(cert, len(groups), "tasks", [sum(p[2] for p in g) for g in groups])
open(f"{R}factory/batch-2027-queue.txt", "w").write("\n".join(queue) + "\n"); print(total, "questions,", len(queue), "tasks")

"""Google Cloud task generation. Usage:
  python3 factory/gcp_tasks.py write <cert>   -> C-, Q- (and K- if case studies) tasks, adapted to BRIEF-GCP
  python3 factory/gcp_tasks.py quiz <cert>    -> QZ- tasks
Prints the task ids."""
import sys, os, subprocess, json, yaml
ROOT = "/home/claude/afrikha/certidrill"
mode, cert = sys.argv[1], sys.argv[2]
bp = yaml.safe_load(open(f"{ROOT}/content/{cert}/blueprint.yaml"))
langs = bp["certification"].get("languages", ["en", "fr"])
en_only = langs == ["en"]
title = bp["certification"]["title"]
def run(m):
    out = subprocess.run(["python3", f"{ROOT}/factory/make_tasks.py", m, cert], capture_output=True, text=True, check=True).stdout.split()
    return out
if mode == "write":
    ids = run("course") + run("questions")
    if bp["blueprint"]["structure"]["caseStudies"]["count"]["max"] > 0:
        ids += run("cases")
    for t in ids:
        p = f"{ROOT}/factory/tasks/{t}.md"; s = open(p).read()
        brief = "`factory/BRIEF-GCP.md`" + (" and `factory/BRIEF-EN-ONLY.md`" if en_only else "")
        s = s.replace("Read `factory/BRIEF.md` (rules", f"Read `factory/BRIEF.md`, then {brief} (they override the Microsoft-specific rules) (rules", 1)
        if en_only:
            s = s.replace(f"each in English and French (`content/{cert}/course/chapters/<id>.en.md` and `.fr.md`)", f"**in English only** (`content/{cert}/course/chapters/<id>.en.md`, no `.fr.md`)")
            s += "\n**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).\n"
        s += f"\nProduct names and Preview/deprecated products: last bullet of `factory/profiles/{cert}.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/{cert}/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).\n"
        open(p, "w").write(s)
    print(" ".join(ids))
elif mode == "quiz":
    plan = json.load(open(f"{ROOT}/factory/plans/{cert}.json"))
    course = yaml.safe_load(open(f"{ROOT}/content/{cert}/course/course.yaml"))
    titles = {c["id"]: c["title"]["en"] for c in course["chapters"]}
    short = cert.replace("-", "")
    lang = "English only, localized fields `{ en: … }`" if en_only else "English and French"
    ids = []
    for c in plan["chapters"]:
        cid = c["id"]
        if not c["objectives"]: continue
        num = cid.split("-")[0]
        t = f"""# Task QZ-{cert}-{cid} — end-of-chapter quiz, Google Cloud {title}, chapter `{cid}`

Read `factory/BRIEF.md` (role QUESTIONS), `factory/BRIEF-GCP.md`{' and `factory/BRIEF-EN-ONLY.md`' if en_only else ''}, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/{cert}.md` (level, formats, current names, Preview/deprecated products), the chapter `content/{cert}/course/chapters/{cid}.en.md` ({titles[cid]}) and `content/{cert}/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml`.

Write `content/{cert}/quizzes/{cid}.yaml`: 10 questions, ids `{short}-qz-{num}-01` to `{short}-qz-{num}-10`, {lang}.

- Chapter objectives (each tested at least once): {', '.join(c['objectives'])}.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/{cert}/questions/`, all subfolders).
- Types as in the blueprint `typeMix` (single and multi: multi stems end with "Choose two."/"Choose three.", 5 options for two answers, 6 for three).
- Positions 1–5: difficulty 1→2, consolidation. Positions 6–10: difficulty 3, as hard as the hardest real exam questions of this level, with at least two `multi`.
- Facts current on 2026-11-30, verified with WebFetch on the official docs; references only to pages you fetched; never a Preview or deprecated product as the correct answer unless the objective names it (then state the stage).

Check: `npx tsx factory/check-quiz.ts {cert} {cid}` → 0 problem(s), no warning.
"""
        open(f"{ROOT}/factory/tasks/QZ-{cert}-{cid}.md", "w").write(t); ids.append(f"QZ-{cert}-{cid}")
    print(" ".join(ids))

"""Cisco task generation (CCNA), modelled on gcp_tasks.py / gcp_fix.py. Usage:
  python3 factory/cisco_tasks.py write <cert>   -> C- and Q- tasks (make_tasks.py), adapted to BRIEF-CISCO + BRIEF-EN-ONLY
  python3 factory/cisco_tasks.py quiz <cert>    -> QZ- tasks
  python3 factory/cisco_tasks.py fix <cert>     -> FIX-<cert>-bank-<domain> and FIX-<cert>-course tasks
Prints the task ids."""
import sys, subprocess, json, yaml

ROOT = "/home/user/Certidrill"
TODAY = "2026-12-07"
mode, cert = sys.argv[1], sys.argv[2]
bp = yaml.safe_load(open(f"{ROOT}/content/{cert}/blueprint.yaml"))
en_only = bp["certification"].get("languages", ["en", "fr"]) == ["en"]
title = bp["certification"]["title"]
formats = [t for t, m in bp["blueprint"]["typeMix"].items() if t != "single" and (m or {}).get("max", 0) > 0]
BRIEFS = "`factory/BRIEF-CISCO.md`" + (" and `factory/BRIEF-EN-ONLY.md`" if en_only else "")
DOCS = "the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com)"
TYPES = ("Types: `single` (4 options), `multi` (\"Choose two.\"/\"Choose three.\", 5 options for two answers, 6 for three), "
         "`dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE.")


def write(name, text):
    open(f"{ROOT}/factory/tasks/{name}.md", "w", encoding="utf8").write(text)
    return name


if mode == "write":
    def run(m):
        return subprocess.run(["python3", f"{ROOT}/factory/make_tasks.py", m, cert], capture_output=True, text=True, check=True).stdout.split()
    ids = run("course") + run("questions")
    for t in ids:
        p = f"{ROOT}/factory/tasks/{t}.md"; s = open(p).read()
        s = s.replace("Read `factory/BRIEF.md` (rules", f"Read `factory/BRIEF.md`, then {BRIEFS} (they override the Microsoft-specific rules) (rules", 1)
        if en_only:
            s = s.replace(f"each in English and French (`content/{cert}/course/chapters/<id>.en.md` and `.fr.md`)", f"**in English only** (`content/{cert}/course/chapters/<id>.en.md`, no `.fr.md`)")
            s += "\n**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).\n"
        if t.startswith("Q-"):
            s += f"\n{TYPES} Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks with `show` output or configuration) in about a third of the questions, as BRIEF-CISCO rule 5–6 says.\n"
        if t.startswith("C-"):
            s += "\nIOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.\n"
        s += (f"\nCurrent names and retired products: last bullet of `factory/profiles/{cert}.md`. Verify facts on {DOCS} with WebFetch (today is {TODAY}); "
              f"before writing questions, grep the stems already in `content/{cert}/questions/` and test different decisions. "
              f"Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).\n")
        open(p, "w").write(s)
    print(" ".join(ids))

elif mode == "quiz":
    plan = json.load(open(f"{ROOT}/factory/plans/{cert}.json"))
    course = yaml.safe_load(open(f"{ROOT}/content/{cert}/course/course.yaml"))
    titles = {c["id"]: c["title"]["en"] for c in course["chapters"]}
    short = cert.replace("-", "")
    lang = "English only, localized fields `{ en: … }`, no `fr` key" if en_only else "English and French"
    ids = []
    for c in plan["chapters"]:
        cid = c["id"]
        if not c["objectives"] or cid.startswith("00-"):
            continue
        num = cid.split("-")[0]
        ids.append(write(f"QZ-{cert}-{cid}", f"""# Task QZ-{cert}-{cid} — end-of-chapter quiz, {title}, chapter `{cid}`

Read `factory/BRIEF.md` (role QUESTIONS), {BRIEFS}, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/{cert}.md` (level, formats, traps, current names), the chapter `content/{cert}/course/chapters/{cid}.en.md` ({titles.get(cid, cid)}) and `content/{cert}/objectives.yaml`. Model of a finished quiz: `content/gcp-ace/quizzes/41-iam.yaml` (format only); `dragdrop`/`ordering` format: grep them in `content/aif-c01/questions/`.

Write `content/{cert}/quizzes/{cid}.yaml`: 10 questions, ids `{short}-qz-{num}-01` to `{short}-qz-{num}-10`, {lang}.

- Chapter objectives (each tested at least once): {', '.join(c['objectives'])}.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/{cert}/questions/`, all subfolders): a different decision, a different trap, different wording.
- {TYPES} Positions 6–10 use at least two formats among {', '.join(formats)}.
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real CCNA questions (exhibits with `show` output or configuration welcome), 10 = hardest.
- Facts current on {TODAY}, verified with WebFetch on {DOCS}; references only to pages you fetched; never a retired product as the correct answer.

Check: `npx tsx factory/check-quiz.ts {cert} {cid}` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity, subnetting arithmetic) and re-run the check.

Write only the quiz file and `factory/reports/QZ-{cert}-{cid}.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
"""))
    print(" ".join(ids))

elif mode == "fix":
    common = f"""Read `factory/BRIEF.md`, {BRIEFS} and `factory/profiles/{cert}.md` (last bullet: current names, retired products). Verify every change on {DOCS} with WebFetch, and every IOS XE command and keyword on the Cisco command reference. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. Do not create or delete files. No git, no sub-agents, no model identifier in any file. Also read the "review / FIX notes" section of `factory/cisco-pipeline.md` (orchestrator notes, settled facts).
"""
    ids = []
    for d in bp["domains"]:
        code, order = d["code"], d["order"]
        ids.append(write(f"FIX-{cert}-bank-{code}", f"""# Task FIX-{cert}-bank-{code} — correction pass, question bank, domain `{code}`

{common}
Scope: `content/{cert}/questions/{code}/**` only (other agents fix the other domains, the quizzes and the course at the same time).
1. Read every `factory/reports/Q-{cert}-{order}*.md` and settle each doubt the docs can settle; fix the questions concerned.
2. Retired or renamed product as a correct answer, or a command/keyword/default value contradicted by the docs: fix.
3. Exhibits: the configuration, the `show` output and the answer must agree; recompute every subnet, wildcard mask and routing decision.
4. Near-duplicates across batches of this domain (same objective, same decision): rewrite one; same decision with opposite answers: make sure both are right for their stems.
5. Reference titles without the full page title: correct them.
Checks: `npm run -s content:validate -- --cert {cert}` → 0 problem(s), 0 warning(s) for your files. Report `factory/reports/FIX-{cert}-bank-{code}.md` (one line per changed file + source URL; then "Not confirmed / left as is"). Final answer: ONE line.
"""))
    ids.append(write(f"FIX-{cert}-course", f"""# Task FIX-{cert}-course — correction pass, course chapters and quizzes

{common}
Scope: `content/{cert}/course/chapters/*` and `content/{cert}/quizzes/*`, plus `factory/profiles/{cert}.md` if a trap there is outdated. Bank questions are fixed by the FIX-{cert}-bank-* tasks: change one only if a chapter fix makes it wrong, and say so in the report.
Read `factory/reports/C-{cert}-*.md`, the chapter remarks in `factory/reports/Q-{cert}-*.md` and `factory/reports/QZ-{cert}-*.md`, and `factory/reports/FIX-{cert}-bank-*.md`. Fix every chapter error they flag; add a sentence for a gap only when a quiz or bank question relies on it or it is a classic exam point. Fix quiz questions whose answer was unconfirmed or relied on something the chapter does not teach.
Checks: `npm run -s content:validate -- --cert {cert}` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts {cert}` → 0; `npx tsx factory/check-quiz.ts {cert}` → 0. Report `factory/reports/FIX-{cert}-course.md` (one line per changed file + source URL; then "Not confirmed / left as is"). Final answer: ONE line.
"""))
    print(" ".join(ids))

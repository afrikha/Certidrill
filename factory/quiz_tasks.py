"""End-of-chapter quiz tasks for the AWS and Kubernetes (KCNA, KCSA) certifications.
Usage: python3 factory/quiz_tasks.py <cert> [<cert> ...]   -> writes factory/tasks/QZ-<cert>-<chapter>.md, prints the ids."""
import sys, json, yaml

ROOT = "/home/claude/afrikha/cd-main"
TODAY = "2026-12-05"

for cert in sys.argv[1:]:
    bp = yaml.safe_load(open(f"{ROOT}/content/{cert}/blueprint.yaml"))
    langs = bp["certification"].get("languages", ["en", "fr"])
    en_only = langs == ["en"]
    vendor = bp["certification"]["vendor"]
    k8s = cert in ("kcna", "kcsa")
    formats = [t for t, m in bp["blueprint"]["typeMix"].items() if t != "single" and (m or {}).get("max", 0) > 0]
    plan = json.load(open(f"{ROOT}/factory/plans/{cert}.json"))
    course = yaml.safe_load(open(f"{ROOT}/content/{cert}/course/course.yaml"))
    titles = {c["id"]: c["title"]["en"] for c in course["chapters"]}
    short = cert.replace("-", "")
    briefs = "`factory/BRIEF.md` (role QUESTIONS), " + ("`factory/BRIEF-K8S.md`, " if k8s else "`factory/BRIEF-AWS.md`, ")
    if en_only:
        briefs += "`factory/BRIEF-EN-ONLY.md`, "
    briefs += "`factory/BRIEF-QUIZ.md`"
    model = "`content/cka/quizzes/11-storage.yaml` (format only; ignore its practical exercises)" if k8s else (
        "`content/gcp-ace/quizzes/41-iam.yaml` (format only)" if en_only else "`content/az-104/quizzes/12-rbac.yaml` (format only)")
    lang = "English only, localized fields `{ en: … }`, no `fr` key" if en_only else "English and French (`{ en, fr }` on every localized field; French terminology as in factory/BRIEF-AWS.md rule 6)"
    if not formats:
        types = "`single` only (4 options), as on the real exam: positions 6–10 are hard `single` questions (the checker has no format rule for this certification)."
    elif formats == ["multi"]:
        types = "`single` and `multi` (multi stems end with \"Choose two.\"/\"Choose three.\", 5 options for two answers, 6 for three); positions 6–10 have at least two `multi`."
    else:
        types = f"the blueprint formats ({', '.join(['single'] + formats)}); positions 6–10 use at least two of {', '.join(formats)}."
    refs = "kubernetes.io or the official CNCF project documentation" if k8s else "docs.aws.amazon.com or aws.amazon.com FAQ pages"
    ids = []
    for c in plan["chapters"]:
        cid = c["id"]
        if not c["objectives"] or cid.startswith("00-"):
            continue
        num = cid.split("-")[0]
        t = f"""# Task QZ-{cert}-{cid} — end-of-chapter quiz, {bp['certification']['title']}, chapter `{cid}`

Read {briefs}, `tools/questions/WRITING_GUIDE.md`, `lib/questions/schema.ts`, the profile `factory/profiles/{cert}.md` (level, formats, current names, retired services), the chapter `content/{cert}/course/chapters/{cid}.en.md` ({titles.get(cid, cid)}) and `content/{cert}/objectives.yaml`. Model of a quiz file: {model}.

Write `content/{cert}/quizzes/{cid}.yaml`: 10 questions, ids `{short}-qz-{num}-01` to `{short}-qz-{num}-10`, {lang}.

- Chapter objectives (each tested at least once): {', '.join(c['objectives'])}.
- Read first and do NOT repeat the mock-exam questions of these objectives (grep the codes in `content/{cert}/questions/`, all subfolders): a different decision, a different trap, different wording.
- Types: {types}
- Positions 1–5: difficulty 1→2, consolidation of what the chapter teaches. Positions 6–10: difficulty 3, as hard as the hardest real exam questions, 10 = hardest.
- Facts current on {TODAY}, verified with WebFetch on {refs}; references only to pages you fetched; never a retired, closed-to-new-customers or preview feature as the correct answer.

Check: `npx tsx factory/check-quiz.ts {cert} {cid}` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity{', French' if not en_only else ''}) and re-run the check.

Write only the quiz file and `factory/reports/QZ-{cert}-{cid}.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
"""
        open(f"{ROOT}/factory/tasks/QZ-{cert}-{cid}.md", "w").write(t)
        ids.append(f"QZ-{cert}-{cid}")
    print(" ".join(ids))

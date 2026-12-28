"""End-of-chapter quiz tasks for the AWS, Kubernetes (KCNA, KCSA), Microsoft, HashiCorp, Scrum.org, GitHub, Snowflake, ISACA and PMI certifications.
Usage: python3 factory/quiz_tasks.py <cert> [<cert> ...]   -> writes factory/tasks/QZ-<cert>-<chapter>.md, prints the ids."""
import sys, json, re, yaml

ROOT = "/home/user/Certidrill"
TODAY = "2026-12-28"
TF = "/tmp/claude-0/s/941968283309/scratchpad/tf"
# Vendor -> (extra brief, allowed reference pages, extra rules)
VENDORS = {
    "microsoft": ("", "learn.microsoft.com", ["French terminology: the French chapter and the \"French terms\" of `factory/reports/C-{cert}-*.md`."]),
    "hashicorp": ("`factory/BRIEF-ORIGINAL.md`, ", "developer.hashicorp.com (v1.12.x pages)", [
        f"Every behaviour, output or message used as an answer is observed with Terraform 1.12.2 (`export CHECKPOINT_DISABLE=1; {TF}/bin/terraform`), in your own new directory under `{TF}/`, never in the repository; account-free providers only for `plan` and `apply`, no credential.",
        "No question on: overriding hard mandatory Sentinel policies, options added to `apply` with a saved plan, `apply -input=false`."]),
    "github": ("`factory/BRIEF-2027B.md`, ", "docs.github.com first, then the hosts of BRIEF-2027B", []),
    "snowflake": ("`factory/BRIEF-2027B.md`, ", "docs.snowflake.com only", []),
    "isaca": ("`factory/BRIEF-2027B.md`, ", "the public sources of BRIEF-2027B (never fetch isaca.org)", ["Judgement questions: argue for the second-best answer before you keep a question; if a professional could defend it, rewrite."]),
    "pmi": ("`factory/BRIEF-2027B.md`, ", "the public sources of BRIEF-2027B (never fetch pmi.org)", ["Judgement questions: argue for the second-best answer before you keep a question; if a professional could defend it, rewrite."]),
    "scrum": ("`factory/BRIEF-ORIGINAL.md`, ", "https://scrumguides.org/scrum-guide.html only (never fetch scrum.org)", [
        "The right answer follows from a sentence of the Scrum Guide that the explanation names. Read the \"beyond the Guide\" lists of `factory/reports/C-psm-i-*.md`: no question on those points.",
        "The mock-exam bank already covers the Guide closely: compare every stem with it, and prefer situations that combine two rules."]),
}

for cert in sys.argv[1:]:
    bp = yaml.safe_load(open(f"{ROOT}/content/{cert}/blueprint.yaml"))
    langs = bp["certification"].get("languages", ["en", "fr"])
    en_only = langs == ["en"]
    vendor = bp["certification"]["vendor"]
    k8s = cert in ("kcna", "kcsa")
    extra_brief, vendor_refs, rules = VENDORS.get(re.split(r"[ .]", vendor.lower())[0], (None, None, []))
    formats = [t for t, m in bp["blueprint"]["typeMix"].items() if t != "single" and (m or {}).get("max", 0) > 0]
    plan = json.load(open(f"{ROOT}/factory/plans/{cert}.json"))
    course = yaml.safe_load(open(f"{ROOT}/content/{cert}/course/course.yaml"))
    titles = {c["id"]: c["title"]["en"] for c in course["chapters"]}
    short = cert.replace("-", "")
    briefs = "`factory/BRIEF.md` (role QUESTIONS), " + ("`factory/BRIEF-K8S.md`, " if k8s else extra_brief if extra_brief is not None else "`factory/BRIEF-AWS.md`, ")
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
    refs = "kubernetes.io or the official CNCF project documentation" if k8s else vendor_refs if vendor_refs else "docs.aws.amazon.com or aws.amazon.com FAQ pages"
    if vendor_refs:
        lang = lang.split("; French")[0] + ("" if en_only else ")")
    rules = rules + [f"Read the doubts and contradictions of `factory/reports/C-{cert}-*.md`: no question may depend on them."]
    extra = "".join("- " + r.replace("{cert}", cert) + "\n" for r in rules)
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
{extra}
Check: `npx tsx factory/check-quiz.ts {cert} {cid}` → 0 problem(s), no warning. Then reread as a candidate (increasing difficulty, giveaways, ambiguity{', French' if not en_only else ''}) and re-run the check.

Write only the quiz file and `factory/reports/QZ-{cert}-{cid}.md` (doubts, unverified facts, any place where the chapter or a mock-exam question is wrong or out of date). Do not edit chapters or mock-exam questions.
"""
        open(f"{ROOT}/factory/tasks/QZ-{cert}-{cid}.md", "w").write(t)
        ids.append(f"QZ-{cert}-{cid}")
    print(" ".join(ids))

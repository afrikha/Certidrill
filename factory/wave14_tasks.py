"""Course and question tasks of the second part of the 2026-12-28 batch (gh-900, gh-200, gh-300, snowpro-core, cism, cisa, pmp).
Usage: python3 factory/wave14_tasks.py <course|questions|cases> <cert>  -> runs make_tasks.py, then adds the addenda of the certification."""
import subprocess, sys, os
ROOT = "/home/user/Certidrill"
mode, cert = sys.argv[1:]
names = subprocess.run([sys.executable, f"{ROOT}/factory/make_tasks.py", mode, cert], capture_output=True, text=True, check=True).stdout.split()
EN = "The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs."
B = "Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-{}.md`.".format(cert)
DUP = "Before writing, read the stems already in `content/{}/questions/` for your objectives, and run `python3 factory/dups.py {} 0.6 40` at the end: no two questions on the same decision with the same answer.".format(cert, cert)
JUDGE = "Judgement exam: before you keep a question, argue for the second-best answer. If a professional could defend it, change the stem or the option."
extra = {
    "gh-900": [B, EN, DUP], "gh-200": [B, EN, DUP, "Every workflow file used as an answer is valid YAML and follows the workflow syntax page; parse it before you keep it."],
    "gh-300": [B, EN, DUP], "snowpro-core": [B, EN, DUP],
    "cism": [B, EN, DUP, JUDGE, "Never fetch isaca.org."], "cisa": [B, EN, DUP, JUDGE, "Never fetch isaca.org."],
    "pmp": [B, EN, DUP, JUDGE, "Never fetch pmi.org."],
}[cert]
common = ["Facts must be current on 2026-12-28 (this replaces the dates of the briefs).",
          "Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.",
          "Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations."]
for n in names:
    with open(f"{ROOT}/factory/tasks/{n}.md", "a", encoding="utf8") as f:
        f.write("\n## Addenda for this batch\n\n" + "\n".join(f"- {x}" for x in extra + common) + "\n")
print(" ".join(names))

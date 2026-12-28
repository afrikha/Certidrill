"""Course and question tasks of the 2026-12-28 batch (pl-300, md-102, mla-c02, terraform-004, psm-i).
Usage: python3 factory/wave13_tasks.py <course|questions|cases> <cert>  -> runs make_tasks.py, then adds the addenda of the certification."""
import subprocess, sys, os
ROOT = "/home/user/Certidrill"
mode, cert = sys.argv[1:]
names = subprocess.run([sys.executable, f"{ROOT}/factory/make_tasks.py", mode, cert], capture_output=True, text=True, check=True).stdout.split()
EN = "The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs."
extra = {
    "mla-c02": ["Read also `factory/BRIEF-AWS.md` (after BRIEF.md) and `factory/reports/A-mla-c02.md` (services closed to new customers, contradictions between AWS pages).", EN,
                "A service or feature closed to new customers, retired or in preview is never the correct answer. When an objective names one, test the principle, or the replacement that AWS documents.",
                "Where two AWS pages disagree, do not write a question whose answer depends on it."],
    "terraform-004": ["Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).", EN],
    "psm-i": ["Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).", EN, "Only source: https://scrumguides.org/scrum-guide.html. Never fetch scrum.org."],
    "pl-300": ["Read also `factory/reports/A-ms-2027.md`."],
    "md-102": ["Read also `factory/reports/A-ms-2027.md` (renamed, retired and preview features)."],
}[cert]
common = ["Facts must be current on 2026-12-28 (this replaces the dates of the briefs).",
          "Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.",
          "Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations."]
for n in names:
    with open(f"{ROOT}/factory/tasks/{n}.md", "a", encoding="utf8") as f:
        f.write("\n## Addenda for this batch\n\n" + "\n".join(f"- {x}" for x in extra + common) + "\n")
print(" ".join(names))

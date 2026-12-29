# Task K-pl-300-cs4 — role CASES, certification PL-300

Read `factory/BRIEF.md` (rules + roles QUESTIONS and CASES) and `factory/profiles/pl-300.md`.

Write **2 case studies**, each with **5 or 6 questions** spread over at least three domains of `content/pl-300/objectives.yaml`, in a different industry and architecture each (list the existing files of `content/pl-300/case-studies/` first and choose other companies).
Id prefix for case studies and their questions: `pl300-cs4` (e.g. `pl300-cs4a-<company>`, questions `pl300-cs4a-<topic>`).
Check: `CERT=pl-300 npx tsx factory/validate.ts --prefix pl300-cs4` → `0 problem(s)`.

## Addenda for this batch

- Read also `factory/reports/A-ms-2027.md`.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.
- French terms settled: drillthrough = « extraction (drillthrough) » at first mention, then « extraction », as in DP-600. Other Power BI terms: those of Learn fr-fr, English in parentheses at first mention; list new ones in your report.
- The trap list of the profile was not checked on Learn: check a trap before using it.
- Read `factory/reports/C-pl-300-*.md` first: no question may depend on a fact they mark as from knowledge, contradictory or in preview, unless you verify it yourself on a current Learn page.
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/K-pl-300-cs4/` (create it); other agents work at the same time.
- Last step, once your batch is complete and valid: `python3 factory/dups.py pl-300 0.45 60` lists the close pairs of the whole bank. In each pair where one question is yours and both test the same decision with the same answer, replace yours if the other batch has an earlier task id (a different decision, not a new scenery), then check again.
- In every command that downloads or generates files, give absolute paths: a failed `cd` has already written files into the repository root.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.
- Settled French terms: « direction du filtrage croisé » (Cross-filter direction), « Prendre en charge » (Take over), « Supprimer les espaces » (Trim), « Données de référence (Master data) ».

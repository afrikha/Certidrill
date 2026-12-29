# Task K-md-102-cs3 — role CASES, certification MD-102

Read `factory/BRIEF.md` (rules + roles QUESTIONS and CASES) and `factory/profiles/md-102.md`.

Write **3 case studies**, each with **5 or 6 questions** spread over at least three domains of `content/md-102/objectives.yaml`, in a different industry and architecture each (list the existing files of `content/md-102/case-studies/` first and choose other companies).
Id prefix for case studies and their questions: `md102-cs3` (e.g. `md102-cs3a-<company>`, questions `md102-cs3a-<topic>`).
Check: `CERT=md-102 npx tsx factory/validate.ts --prefix md102-cs3` → `0 problem(s)`.

## Addenda for this batch

- Read also `factory/reports/A-ms-2027.md` (renamed, retired and preview features).
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.
- French terms settled: enrollment time grouping = « regroupement au moment de l'inscription (enrollment time grouping) » ; Quiet Time = « temps silencieux (Quiet Time) ». Other Intune terms: those of Learn fr-fr, English in parentheses at first mention; list new ones in your report.
- The trap list of the profile was not checked on Learn: check a trap before using it.
- Read `factory/reports/C-md-102-*.md` first: no question may depend on a fact they mark as from knowledge, contradictory or in preview, unless you verify it yourself on a current Learn page.
- No question on which role can rotate the Windows LAPS password (Learn pages disagree).
- French terms settled by the course: stratégie de protection des applications (app protection policy), effacement sélectif (selective wipe), anneau de mise à jour (update ring), Mettre hors service / Effacer / Supprimer (retire / wipe / delete), Remédiations (Remediations), Portail d'entreprise, inscrit dans Entra ID / inscrit dans Intune (registered / enrolled), jointure. See "French terms" in `factory/reports/C-md-102-*.md`.
- Temporary files only in your own folder `/tmp/claude-0/s/941968283309/scratchpad/work/K-md-102-cs3/` (create it); other agents work at the same time.
- Last step, once your batch is complete and valid: `python3 factory/dups.py md-102 0.45 60` lists the close pairs of the whole bank. In each pair where one question is yours and both test the same decision with the same answer, replace yours if the other batch has an earlier task id (a different decision, not a new scenery), then check again.
- In every command that downloads or generates files, give absolute paths: a failed `cd` has already written files into the repository root.
- The disk is nearly full: no large download, no clone of a documentation repository, no node_modules copy. Delete your downloaded files at the end.

# Task C-cism-2 — role COURSE, certification CISM (professional)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/cism.md`, `content/cism/objectives.yaml` and `content/cism/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/cism/course/chapters/<id>.en.md` and `.fr.md`):

- `21-risk-context-threats` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4
- `22-risk-analysis-evaluation` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4
- `23-risk-treatment-monitoring` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5
- `31-program-resources-integration` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts cism 21-risk-context-threats 22-risk-analysis-evaluation 23-risk-treatment-monitoring 31-program-resources-integration`

## Addenda for this batch

- Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-cism.md`.
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Before writing, read the stems already in `content/cism/questions/` for your objectives, and run `python3 factory/dups.py cism 0.6 40` at the end: no two questions on the same decision with the same answer.
- Judgement exam: before you keep a question, argue for the second-best answer. If a professional could defend it, change the stem or the option.
- Never fetch isaca.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

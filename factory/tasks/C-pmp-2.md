# Task C-pmp-2 — role COURSE, certification PMP (professional)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/pmp.md`, `content/pmp/objectives.yaml` and `content/pmp/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/pmp/course/chapters/<id>.en.md` and `.fr.md`):

- `14-communication-virtual-teams` — objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4
- `15-stakeholders` — objectives: 1.5.1, 1.5.2, 1.5.3, 1.5.4, 1.5.5
- `21-approach-planning` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4
- `22-scope-requirements` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts pmp 14-communication-virtual-teams 15-stakeholders 21-approach-planning 22-scope-requirements`

## Addenda for this batch

- Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-pmp.md`.
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Before writing, read the stems already in `content/pmp/questions/` for your objectives, and run `python3 factory/dups.py pmp 0.6 40` at the end: no two questions on the same decision with the same answer.
- Judgement exam: before you keep a question, argue for the second-best answer. If a professional could defend it, change the stem or the option.
- Never fetch pmi.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

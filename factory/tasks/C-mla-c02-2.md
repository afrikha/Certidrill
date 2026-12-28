# Task C-mla-c02-2 — role COURSE, certification MLA-C02 (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/mla-c02.md`, `content/mla-c02/objectives.yaml` and `content/mla-c02/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/mla-c02/course/chapters/<id>.en.md` and `.fr.md`):

- `21-modeling-approaches` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.1.6, 2.1.7, 2.1.8
- `22-training-customization` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5, 2.2.6, 2.2.7, 2.2.8, 2.2.9
- `23-evaluation` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5, 2.3.6, 2.3.7, 2.3.8, 2.3.9, 2.3.10
- `31-deployment-infrastructure` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5, 3.1.6, 3.1.7, 3.1.8

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts mla-c02 21-modeling-approaches 22-training-customization 23-evaluation 31-deployment-infrastructure`

## Addenda for this batch

- Read also `factory/BRIEF-AWS.md` (after BRIEF.md) and `factory/reports/A-mla-c02.md` (services closed to new customers, contradictions between AWS pages).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- A service or feature closed to new customers, retired or in preview is never the correct answer. When an objective names one, test the principle, or the replacement that AWS documents.
- Where two AWS pages disagree, do not write a question whose answer depends on it.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

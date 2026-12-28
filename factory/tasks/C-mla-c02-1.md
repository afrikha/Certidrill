# Task C-mla-c02-1 — role COURSE, certification MLA-C02 (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/mla-c02.md`, `content/mla-c02/objectives.yaml` and `content/mla-c02/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/mla-c02/course/chapters/<id>.en.md` and `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/mla-c02.md)
- `11-collect-store` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6, 1.1.7, 1.1.8, 1.1.9
- `12-transform-features` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4, 1.2.5, 1.2.6, 1.2.7, 1.2.8, 1.2.9
- `13-data-quality-bias` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.3.6, 1.3.7

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts mla-c02 00-getting-started 11-collect-store 12-transform-features 13-data-quality-bias`

## Addenda for this batch

- Read also `factory/BRIEF-AWS.md` (after BRIEF.md) and `factory/reports/A-mla-c02.md` (services closed to new customers, contradictions between AWS pages).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- A service or feature closed to new customers, retired or in preview is never the correct answer. When an objective names one, test the principle, or the replacement that AWS documents.
- Where two AWS pages disagree, do not write a question whose answer depends on it.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

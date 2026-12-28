# Task C-snowpro-core-4 — role COURSE, certification SNOWPRO-CORE (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/snowpro-core.md`, `content/snowpro-core/objectives.yaml` and `content/snowpro-core/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/snowpro-core/course/chapters/<id>.en.md` and `.fr.md`):

- `42-optimization-services` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5
- `43-querying-transformation` — objectives: 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5, 4.3.6, 4.3.7
- `51-data-protection` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5
- `52-sharing-listings` — objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5, 5.2.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts snowpro-core 42-optimization-services 43-querying-transformation 51-data-protection 52-sharing-listings`

## Addenda for this batch

- Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-snowpro-core.md`.
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Before writing, read the stems already in `content/snowpro-core/questions/` for your objectives, and run `python3 factory/dups.py snowpro-core 0.6 40` at the end: no two questions on the same decision with the same answer.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

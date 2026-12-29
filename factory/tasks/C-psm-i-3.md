# Task C-psm-i-3 — role COURSE, certification PSM-I (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/psm-i.md`, `content/psm-i/objectives.yaml` and `content/psm-i/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/psm-i/course/chapters/<id>.en.md` and `.fr.md`):

- `33-review-retrospective` — objectives: 3.3.1, 3.3.2, 3.3.3, 3.3.4
- `41-product-backlog` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4
- `42-sprint-backlog` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4
- `51-increment-definition-of-done` — objectives: 5.1.1, 5.1.2, 5.2.1, 5.2.2, 5.2.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts psm-i 33-review-retrospective 41-product-backlog 42-sprint-backlog 51-increment-definition-of-done`

## Addenda for this batch

- Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Only source: https://scrumguides.org/scrum-guide.html. Never fetch scrum.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

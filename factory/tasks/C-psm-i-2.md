# Task C-psm-i-2 — role COURSE, certification PSM-I (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/psm-i.md`, `content/psm-i/objectives.yaml` and `content/psm-i/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/psm-i/course/chapters/<id>.en.md` and `.fr.md`):

- `22-developers-product-owner` — objectives: 2.2.1, 2.2.2, 2.2.3
- `23-scrum-master` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4
- `31-sprint` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4
- `32-planning-daily-scrum` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts psm-i 22-developers-product-owner 23-scrum-master 31-sprint 32-planning-daily-scrum`

## Addenda for this batch

- Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Only source: https://scrumguides.org/scrum-guide.html. Never fetch scrum.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

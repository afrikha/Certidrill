# Task C-psm-i-1 — role COURSE, certification PSM-I (associate)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/psm-i.md`, `content/psm-i/objectives.yaml` and `content/psm-i/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/psm-i/course/chapters/<id>.en.md` and `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/psm-i.md)
- `11-scrum-framework` — objectives: 1.1.1, 1.1.2, 1.1.3
- `12-pillars-values` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.3.1, 1.3.2
- `21-scrum-team` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts psm-i 00-getting-started 11-scrum-framework 12-pillars-values 21-scrum-team`

## Addenda for this batch

- Read also `factory/BRIEF-ORIGINAL.md` (after BRIEF.md).
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Only source: https://scrumguides.org/scrum-guide.html. Never fetch scrum.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

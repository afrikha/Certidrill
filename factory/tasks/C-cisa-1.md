# Task C-cisa-1 — role COURSE, certification CISA (professional)

Read `factory/BRIEF.md` (rules + role COURSE), `factory/profiles/cisa.md`, `content/cisa/objectives.yaml` and `content/cisa/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/cisa/course/chapters/<id>.en.md` and `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/cisa.md)
- `11-audit-mandate` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4
- `12-risk-based-planning` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4
- `13-evidence-reporting` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts cisa 00-getting-started 11-audit-mandate 12-risk-based-planning 13-evidence-reporting`

## Addenda for this batch

- Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-cisa.md`.
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Before writing, read the stems already in `content/cisa/questions/` for your objectives, and run `python3 factory/dups.py cisa 0.6 40` at the end: no two questions on the same decision with the same answer.
- Judgement exam: before you keep a question, argue for the second-best answer. If a professional could defend it, change the stem or the option.
- Never fetch isaca.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

# Task Q-snowpro-core-1c — role QUESTIONS, certification SNOWPRO-CORE, domain `architecture`

Read `factory/BRIEF.md` (rules + role QUESTIONS) and `factory/profiles/snowpro-core.md`.

Write **49 standalone questions** (no case study, no series) in `content/snowpro-core/questions/architecture/`, id prefix **`snowprocore-1c-`**:

- `1.3.2`: 7 questions
- `1.3.3`: 7 questions
- `1.3.4`: 7 questions
- `1.3.5`: 7 questions
- `1.3.6`: 7 questions
- `1.3.7`: 7 questions
- `1.4.1`: 7 questions

Type mix for the batch (approximate): single 38, multi 11.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-1c-` → `0 problem(s)`.

## Addenda for this batch

- Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-snowpro-core.md`.
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Before writing, read the stems already in `content/snowpro-core/questions/` for your objectives, and run `python3 factory/dups.py snowpro-core 0.6 40` at the end: no two questions on the same decision with the same answer.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

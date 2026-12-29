# Task Q-pmp-2b — role QUESTIONS, certification PMP, domain `process`

Read `factory/BRIEF.md` (rules + role QUESTIONS) and `factory/profiles/pmp.md`.

Write **56 standalone questions** (no case study, no series) in `content/pmp/questions/process/`, id prefix **`pmp-2b-`**:

- `2.2.2`: 10 questions
- `2.2.3`: 10 questions
- `2.2.4`: 9 questions
- `2.3.1`: 9 questions
- `2.3.2`: 9 questions
- `2.3.3`: 9 questions

Type mix for the batch (approximate): single 46, multi 6, dragdrop 3.
Difficulty mix: easy 20 %, medium 55 %, hard 25 %.
Check: `CERT=pmp npx tsx factory/validate.ts --prefix pmp-2b-` → `0 problem(s)`.

## Addenda for this batch

- Read also `factory/BRIEF-2027B.md` (after BRIEF.md and BRIEF-EN-ONLY.md; its sources replace Microsoft Learn everywhere) and `factory/reports/A-pmp.md`.
- The exam is not offered in French: **English only** (`factory/BRIEF-EN-ONLY.md`). This replaces every mention of French, of `.fr.md` files and of EN/FR parity above and in the briefs.
- Before writing, read the stems already in `content/pmp/questions/` for your objectives, and run `python3 factory/dups.py pmp 0.6 40` at the end: no two questions on the same decision with the same answer.
- Judgement exam: before you keep a question, argue for the second-best answer. If a professional could defend it, change the stem or the option.
- Never fetch pmi.org.
- Facts must be current on 2026-12-28 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Write a report `factory/reports/<task id>.md`: unverified facts, doubts, deviations.

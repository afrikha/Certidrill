# Task G-snowpro-core-07 — role QUESTIONS, second series, certification snowpro-core

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-snowpro-core.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/snowpro-core.md`.

Write **40 standalone questions** (no case study, no series) in `content/snowpro-core/questions/<domain>/`, file name = id, id prefix **`snowprocore-x07-`**:

- `4.2.5` (`performance`): 5 questions
- `4.3.1` (`performance`): 5 questions
- `4.3.2` (`performance`): 5 questions
- `4.3.3` (`performance`): 5 questions
- `4.3.4` (`performance`): 5 questions
- `4.3.5` (`performance`): 5 questions
- `4.3.6` (`performance`): 5 questions
- `4.3.7` (`performance`): 5 questions

Existing questions on these objectives: `python3 factory/stems.py snowpro-core 4.2.5 4.3.1 4.3.2 4.3.3 4.3.4 4.3.5 4.3.6 4.3.7`
Type mix (approximate): single 31, multi 9.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x07-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-snowpro-core-07/`.
- Report: `factory/reports/G-snowpro-core-07.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

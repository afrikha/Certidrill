# Task G-snowpro-core-06 — role QUESTIONS, second series, certification snowpro-core

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-snowpro-core.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/snowpro-core.md`.

Write **44 standalone questions** (no case study, no series) in `content/snowpro-core/questions/<domain>/`, file name = id, id prefix **`snowprocore-x06-`**:

- `4.1.1` (`performance`): 5 questions
- `4.1.2` (`performance`): 5 questions
- `4.1.3` (`performance`): 5 questions
- `4.1.4` (`performance`): 5 questions
- `4.1.5` (`performance`): 5 questions
- `4.2.1` (`performance`): 5 questions
- `4.2.2` (`performance`): 4 questions
- `4.2.3` (`performance`): 5 questions
- `4.2.4` (`performance`): 5 questions

Existing questions on these objectives: `python3 factory/stems.py snowpro-core 4.1.1 4.1.2 4.1.3 4.1.4 4.1.5 4.2.1 4.2.2 4.2.3 4.2.4`
Type mix (approximate): single 34, multi 10.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x06-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-snowpro-core-06/`.
- Report: `factory/reports/G-snowpro-core-06.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

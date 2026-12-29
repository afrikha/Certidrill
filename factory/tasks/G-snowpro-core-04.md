# Task G-snowpro-core-04 — role QUESTIONS, second series, certification snowpro-core

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-snowpro-core.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/snowpro-core.md`.

Write **40 standalone questions** (no case study, no series) in `content/snowpro-core/questions/<domain>/`, file name = id, id prefix **`snowprocore-x04-`**:

- `2.3.4` (`governance`): 4 questions
- `2.3.5` (`governance`): 4 questions
- `2.3.6` (`governance`): 4 questions
- `2.3.7` (`governance`): 4 questions
- `2.3.8` (`governance`): 4 questions
- `2.4.1` (`governance`): 4 questions
- `2.4.2` (`governance`): 4 questions
- `2.4.3` (`governance`): 4 questions
- `2.4.4` (`governance`): 4 questions
- `2.4.5` (`governance`): 4 questions

Existing questions on these objectives: `python3 factory/stems.py snowpro-core 2.3.4 2.3.5 2.3.6 2.3.7 2.3.8 2.4.1 2.4.2 2.4.3 2.4.4 2.4.5`
Type mix (approximate): single 31, multi 9.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x04-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-snowpro-core-04/`.
- Report: `factory/reports/G-snowpro-core-04.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

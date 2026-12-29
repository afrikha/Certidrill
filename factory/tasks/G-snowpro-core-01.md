# Task G-snowpro-core-01 — role QUESTIONS, second series, certification snowpro-core

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-snowpro-core.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/snowpro-core.md`.

Write **64 standalone questions** (no case study, no series) in `content/snowpro-core/questions/<domain>/`, file name = id, id prefix **`snowprocore-x01-`**:

- `1.1.1` (`architecture`): 5 questions
- `1.1.2` (`architecture`): 5 questions
- `1.1.3` (`architecture`): 5 questions
- `1.1.4` (`architecture`): 5 questions
- `1.1.5` (`architecture`): 5 questions
- `1.1.6` (`architecture`): 5 questions
- `1.2.1` (`architecture`): 5 questions
- `1.2.2` (`architecture`): 5 questions
- `1.2.3` (`architecture`): 5 questions
- `1.2.4` (`architecture`): 5 questions
- `1.2.5` (`architecture`): 4 questions
- `1.3.1` (`architecture`): 5 questions
- `1.3.2` (`architecture`): 5 questions

Existing questions on these objectives: `python3 factory/stems.py snowpro-core 1.1.1 1.1.2 1.1.3 1.1.4 1.1.5 1.1.6 1.2.1 1.2.2 1.2.3 1.2.4 1.2.5 1.3.1 1.3.2`
Type mix (approximate): single 49, multi 15.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=snowpro-core npx tsx factory/validate.ts --prefix snowprocore-x01-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-snowpro-core-01/`.
- Report: `factory/reports/G-snowpro-core-01.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

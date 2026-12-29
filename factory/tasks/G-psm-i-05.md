# Task G-psm-i-05 — role QUESTIONS, second series, certification psm-i

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-ORIGINAL.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/psm-i.md`.

Write **36 standalone questions** (no case study, no series) in `content/psm-i/questions/<domain>/`, file name = id, id prefix **`psmi-x05-`**:

- `3.2.3` (`events`): 6 questions
- `3.2.4` (`events`): 6 questions
- `3.3.1` (`events`): 6 questions
- `3.3.2` (`events`): 6 questions
- `3.3.3` (`events`): 6 questions
- `3.3.4` (`events`): 6 questions

Existing questions on these objectives: `python3 factory/stems.py psm-i 3.2.3 3.2.4 3.3.1 3.3.2 3.3.3 3.3.4`
Type mix (approximate): single 29, multi 7.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=psm-i npx tsx factory/validate.ts --prefix psmi-x05-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Only source: https://scrumguides.org/scrum-guide.html. Never fetch scrum.org.
- Read the "beyond the Guide" lists of `factory/reports/C-psm-i-*.md` first: no question may rest on one of those points. The right answer always follows from a sentence of the Guide that the explanation names.
- About one `single` in five is True/False (options `True` and `False`), balanced between the two answers.
- Rule 19 of `factory/BRIEF-2027B.md` applies: a situation decides, not the tone of the options. The Guide is short: rule 4 of BRIEF-2027C (never pad) matters most here.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-psm-i-05/`.
- Report: `factory/reports/G-psm-i-05.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

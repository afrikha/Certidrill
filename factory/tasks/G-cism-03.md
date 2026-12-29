# Task G-cism-03 — role QUESTIONS, second series, certification cism

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-cism.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/cism.md`.

Write **53 standalone questions** (no case study, no series) in `content/cism/questions/<domain>/`, file name = id, id prefix **`cism-x03-`**:

- `1.3.1` (`governance`): 14 questions
- `1.3.2` (`governance`): 13 questions
- `1.3.3` (`governance`): 13 questions
- `1.3.4` (`governance`): 13 questions

Existing questions on these objectives: `python3 factory/stems.py cism 1.3.1 1.3.2 1.3.3 1.3.4`
Type mix (approximate): single 53.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=cism npx tsx factory/validate.ts --prefix cism-x03-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Never fetch isaca.org.
- Judgement exam: rule 19 of `factory/BRIEF-2027B.md` decides the quality of the batch. Before you keep a question, argue for the second-best answer; if a professional could defend it, change the stem or the option.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-cism-03/`.
- Report: `factory/reports/G-cism-03.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

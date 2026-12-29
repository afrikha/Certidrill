# Task G-cism-12 — role QUESTIONS, second series, certification cism

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-cism.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/cism.md`.

Write **52 standalone questions** (no case study, no series) in `content/cism/questions/<domain>/`, file name = id, id prefix **`cism-x12-`**:

- `3.4.3` (`program`): 13 questions
- `3.4.4` (`program`): 13 questions
- `3.4.5` (`program`): 13 questions
- `3.5.1` (`program`): 13 questions

Existing questions on these objectives: `python3 factory/stems.py cism 3.4.3 3.4.4 3.4.5 3.5.1`
Type mix (approximate): single 52.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=cism npx tsx factory/validate.ts --prefix cism-x12-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Never fetch isaca.org.
- Judgement exam: rule 19 of `factory/BRIEF-2027B.md` decides the quality of the batch. Before you keep a question, argue for the second-best answer; if a professional could defend it, change the stem or the option.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-cism-12/`.
- Report: `factory/reports/G-cism-12.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

# Task G-cisa-07 — role QUESTIONS, second series, certification cisa

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-cisa.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/cisa.md`.

Write **64 standalone questions** (no case study, no series) in `content/cisa/questions/<domain>/`, file name = id, id prefix **`cisa-x07-`**:

- `3.1.1` (`development`): 10 questions
- `3.1.2` (`development`): 10 questions
- `3.1.3` (`development`): 11 questions
- `3.1.4` (`development`): 11 questions
- `3.1.5` (`development`): 11 questions
- `3.2.1` (`development`): 11 questions

Existing questions on these objectives: `python3 factory/stems.py cisa 3.1.1 3.1.2 3.1.3 3.1.4 3.1.5 3.2.1`
Type mix (approximate): single 64.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=cisa npx tsx factory/validate.ts --prefix cisa-x07-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Never fetch isaca.org.
- Judgement exam: rule 19 of `factory/BRIEF-2027B.md` decides the quality of the batch. Before you keep a question, argue for the second-best answer; if a professional could defend it, change the stem or the option.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-cisa-07/`.
- Report: `factory/reports/G-cisa-07.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

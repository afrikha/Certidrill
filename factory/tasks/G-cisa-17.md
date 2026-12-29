# Task G-cisa-17 — role QUESTIONS, second series, certification cisa

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-cisa.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/cisa.md`.

Write **56 standalone questions** (no case study, no series) in `content/cisa/questions/<domain>/`, file name = id, id prefix **`cisa-x17-`**:

- `5.4.1` (`protection`): 11 questions
- `5.4.2` (`protection`): 11 questions
- `5.4.3` (`protection`): 11 questions
- `5.5.1` (`protection`): 11 questions
- `5.5.2` (`protection`): 12 questions

Existing questions on these objectives: `python3 factory/stems.py cisa 5.4.1 5.4.2 5.4.3 5.5.1 5.5.2`
Type mix (approximate): single 56.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=cisa npx tsx factory/validate.ts --prefix cisa-x17-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Never fetch isaca.org.
- Judgement exam: rule 19 of `factory/BRIEF-2027B.md` decides the quality of the batch. Before you keep a question, argue for the second-best answer; if a professional could defend it, change the stem or the option.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-cisa-17/`.
- Report: `factory/reports/G-cisa-17.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

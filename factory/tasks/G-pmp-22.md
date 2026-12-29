# Task G-pmp-22 — role QUESTIONS, second series, certification pmp

Read `factory/BRIEF.md` (rules + role QUESTIONS), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (its sources replace Microsoft Learn everywhere), `factory/reports/A-pmp.md`, `factory/BRIEF-2027C.md` (the rules of this series) and `factory/profiles/pmp.md`.

Write **45 standalone questions** (no case study, no series) in `content/pmp/questions/<domain>/`, file name = id, id prefix **`pmp-x22-`**:

- `3.4.3` (`business`): 15 questions
- `3.4.4` (`business`): 15 questions
- `3.4.5` (`business`): 15 questions

Existing questions on these objectives: `python3 factory/stems.py pmp 3.4.3 3.4.4 3.4.5`
Type mix (approximate): single 37, multi 5, dragdrop 3.
Difficulty mix: easy 20 %, medium 55 %, hard 25 %.
Check: `CERT=pmp npx tsx factory/validate.ts --prefix pmp-x22-` → `0 problem(s)`.

- **English only**: ignore every mention of French, of `.fr.md` files and of EN/FR parity.
- Never fetch pmi.org.
- `dragdrop`: read two existing ones first, and give each element one defensible place.
- Judgement exam: rule 19 of `factory/BRIEF-2027B.md` decides the quality of the batch. Before you keep a question, argue for the second-best answer; if a professional could defend it, change the stem or the option.
- Facts must be current on 2026-12-29 (this replaces the dates of the briefs).
- Never open a practice assessment, sample questions or a third-party question site. If a site refuses access, do not work around it: note it.
- Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/G-pmp-22/`.
- Report: `factory/reports/G-pmp-22.md` (unverified facts, deduced results, answers that rest on judgement, missing questions, errors found elsewhere).

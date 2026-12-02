# Task Q-gcp-pde-1c — role QUESTIONS, certification GCP-PDE, domain `design`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pde.md`.

Write **32 standalone questions** (no case study, no series) in `content/gcp-pde/questions/design/`, id prefix **`gcppde-1c-`**:

- `1.3.1`: 7 questions
- `1.3.2`: 7 questions
- `1.3.3`: 6 questions
- `1.4.1`: 6 questions
- `1.4.2`: 6 questions

Type mix for the batch (approximate): single 26, multi 6.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task Q-gcp-adp-2b — role QUESTIONS, certification GCP-ADP, domain `analysis`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-adp.md`.

Write **56 standalone questions** (no case study, no series) in `content/gcp-adp/questions/analysis/`, id prefix **`gcpadp-2b-`**:

- `2.2.1`: 14 questions
- `2.2.2`: 14 questions
- `2.2.3`: 14 questions
- `2.3.1`: 14 questions

Type mix for the batch (approximate): single 45, multi 11.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-2b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-adp.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-adp/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

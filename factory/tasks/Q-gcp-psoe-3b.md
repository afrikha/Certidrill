# Task Q-gcp-psoe-3b — role QUESTIONS, certification GCP-PSOE, domain `hunting`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-psoe.md`.

Write **44 standalone questions** (no case study, no series) in `content/gcp-psoe/questions/hunting/`, id prefix **`gcppsoe-3b-`**:

- `3.1.6`: 9 questions
- `3.1.7`: 9 questions
- `3.2.1`: 9 questions
- `3.2.2`: 9 questions
- `3.2.3`: 8 questions

Type mix for the batch (approximate): single 35, multi 9.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-3b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

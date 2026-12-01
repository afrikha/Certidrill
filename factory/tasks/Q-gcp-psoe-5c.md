# Task Q-gcp-psoe-5c — role QUESTIONS, certification GCP-PSOE, domain `response`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-psoe.md`.

Write **30 standalone questions** (no case study, no series) in `content/gcp-psoe/questions/response/`, id prefix **`gcppsoe-5c-`**:

- `5.2.6`: 5 questions
- `5.2.7`: 5 questions
- `5.2.8`: 5 questions
- `5.2.9`: 5 questions
- `5.3.1`: 5 questions
- `5.3.2`: 5 questions

Type mix for the batch (approximate): single 24, multi 6.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-5c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

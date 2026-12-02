# Task Q-gcp-psoe-5b — role QUESTIONS, certification GCP-PSOE, domain `response`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-psoe.md`.

Write **41 standalone questions** (no case study, no series) in `content/gcp-psoe/questions/response/`, id prefix **`gcppsoe-5b-`**:

- `5.1.8`: 6 questions
- `5.1.9`: 6 questions
- `5.2.1`: 6 questions
- `5.2.2`: 6 questions
- `5.2.3`: 6 questions
- `5.2.4`: 6 questions
- `5.2.5`: 5 questions

Type mix for the batch (approximate): single 33, multi 8.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-5b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

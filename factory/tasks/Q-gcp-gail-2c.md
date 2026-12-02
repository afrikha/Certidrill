# Task Q-gcp-gail-2c — role QUESTIONS, certification GCP-GAIL, domain `offerings`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gail.md`.

Write **60 standalone questions** (no case study, no series) in `content/gcp-gail/questions/offerings/`, id prefix **`gcpgail-2c-`**:

- `2.3.1`: 12 questions
- `2.3.2`: 12 questions
- `2.4.1`: 12 questions
- `2.4.2`: 12 questions
- `2.4.3`: 12 questions

Type mix for the batch (approximate): single 57, multi 3.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-2c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task Q-gcp-gwa-1b — role QUESTIONS, certification GCP-GWA, domain `users`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gwa.md`.

Write **45 standalone questions** (no case study, no series) in `content/gcp-gwa/questions/users/`, id prefix **`gcpgwa-1b-`**:

- `1.1.9`: 5 questions
- `1.1.10`: 5 questions
- `1.1.11`: 5 questions
- `1.2.1`: 5 questions
- `1.2.2`: 5 questions
- `1.3.1`: 5 questions
- `1.3.2`: 5 questions
- `1.3.3`: 5 questions
- `1.3.4`: 5 questions

Type mix for the batch (approximate): single 40, multi 5.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

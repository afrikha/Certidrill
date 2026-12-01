# Task Q-gcp-gwa-4b — role QUESTIONS, certification GCP-GWA, domain `security`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gwa.md`.

Write **48 standalone questions** (no case study, no series) in `content/gcp-gwa/questions/security/`, id prefix **`gcpgwa-4b-`**:

- `4.1.7`: 8 questions
- `4.2.1`: 8 questions
- `4.2.2`: 8 questions
- `4.2.3`: 8 questions
- `4.2.4`: 8 questions
- `4.3.1`: 8 questions

Type mix for the batch (approximate): single 43, multi 5.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-4b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

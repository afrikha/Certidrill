# Task Q-gcp-gwa-2b — role QUESTIONS, certification GCP-GWA, domain `services`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gwa.md`.

Write **48 standalone questions** (no case study, no series) in `content/gcp-gwa/questions/services/`, id prefix **`gcpgwa-2b-`**:

- `2.2.3`: 4 questions
- `2.2.4`: 4 questions
- `2.2.5`: 4 questions
- `2.2.6`: 3 questions
- `2.2.7`: 3 questions
- `2.2.8`: 3 questions
- `2.2.9`: 3 questions
- `2.2.10`: 3 questions
- `2.2.11`: 3 questions
- `2.3.1`: 3 questions
- `2.3.2`: 3 questions
- `2.3.3`: 3 questions
- `2.3.4`: 3 questions
- `2.3.5`: 3 questions
- `2.3.6`: 3 questions

Type mix for the batch (approximate): single 43, multi 5.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-2b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

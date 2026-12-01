# Task Q-gcp-pdbe-3b — role QUESTIONS, certification GCP-PDBE, domain `migrate`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pdbe.md`.

Write **72 standalone questions** (no case study, no series) in `content/gcp-pdbe/questions/migrate/`, id prefix **`gcppdbe-3b-`**:

- `3.1.3`: 36 questions
- `3.1.4`: 36 questions

Type mix for the batch (approximate): single 58, multi 14.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-3b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pdbe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pdbe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

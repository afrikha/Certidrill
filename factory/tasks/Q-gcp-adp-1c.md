# Task Q-gcp-adp-1c — role QUESTIONS, certification GCP-ADP, domain `ingestion`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-adp.md`.

Write **57 standalone questions** (no case study, no series) in `content/gcp-adp/questions/ingestion/`, id prefix **`gcpadp-1c-`**:

- `1.2.3`: 19 questions
- `1.2.4`: 19 questions
- `1.2.5`: 19 questions

Type mix for the batch (approximate): single 46, multi 11.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=gcp-adp npx tsx factory/validate.ts --prefix gcpadp-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-adp.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-adp/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task Q-gcp-pdbe-2c — role QUESTIONS, certification GCP-PDBE, domain `manage`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pdbe.md`.

Write **46 standalone questions** (no case study, no series) in `content/gcp-pdbe/questions/manage/`, id prefix **`gcppdbe-2c-`**:

- `2.4.4`: 8 questions
- `2.4.5`: 8 questions
- `2.5.1`: 8 questions
- `2.5.2`: 8 questions
- `2.5.3`: 7 questions
- `2.5.4`: 7 questions

Type mix for the batch (approximate): single 37, multi 9.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-2c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pdbe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pdbe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

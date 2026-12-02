# Task Q-gcp-pcse-5a — role QUESTIONS, certification GCP-PCSE, domain `compliance`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcse.md`.

Write **42 standalone questions** (no case study, no series) in `content/gcp-pcse/questions/compliance/`, id prefix **`gcppcse-5a-`**:

- `5.1.1`: 14 questions
- `5.1.2`: 14 questions
- `5.1.3`: 14 questions

Type mix for the batch (approximate): single 34, multi 8.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-5a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

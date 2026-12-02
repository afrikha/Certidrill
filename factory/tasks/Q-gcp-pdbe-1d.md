# Task Q-gcp-pdbe-1d — role QUESTIONS, certification GCP-PDBE, domain `design`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pdbe.md`.

Write **36 standalone questions** (no case study, no series) in `content/gcp-pdbe/questions/design/`, id prefix **`gcppdbe-1d-`**:

- `1.4.6`: 12 questions
- `1.4.7`: 12 questions
- `1.4.8`: 12 questions

Type mix for the batch (approximate): single 29, multi 7.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-1d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pdbe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pdbe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

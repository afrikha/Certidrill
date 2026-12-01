# Task Q-gcp-pcse-3b — role QUESTIONS, certification GCP-PCSE, domain `data`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcse.md`.

Write **55 standalone questions** (no case study, no series) in `content/gcp-pcse/questions/data/`, id prefix **`gcppcse-3b-`**:

- `3.2.2`: 11 questions
- `3.2.3`: 11 questions
- `3.2.4`: 11 questions
- `3.2.5`: 11 questions
- `3.2.6`: 11 questions

Type mix for the batch (approximate): single 44, multi 11.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-3b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

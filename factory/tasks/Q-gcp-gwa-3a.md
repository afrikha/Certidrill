# Task Q-gcp-gwa-3a — role QUESTIONS, certification GCP-GWA, domain `governance`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gwa.md`.

Write **50 standalone questions** (no case study, no series) in `content/gcp-gwa/questions/governance/`, id prefix **`gcpgwa-3a-`**:

- `3.1.1`: 5 questions
- `3.1.2`: 5 questions
- `3.1.3`: 5 questions
- `3.1.4`: 5 questions
- `3.1.5`: 5 questions
- `3.1.6`: 5 questions
- `3.1.7`: 5 questions
- `3.2.1`: 5 questions
- `3.2.2`: 5 questions
- `3.2.3`: 5 questions

Type mix for the batch (approximate): single 45, multi 5.
Difficulty mix: easy 30 %, medium 50 %, hard 20 %.
Check: `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-3a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

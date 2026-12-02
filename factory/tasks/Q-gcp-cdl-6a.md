# Task Q-gcp-cdl-6a — role QUESTIONS, certification GCP-CDL, domain `operations`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-cdl.md`.

Write **33 standalone questions** (no case study, no series) in `content/gcp-cdl/questions/operations/`, id prefix **`gcpcdl-6a-`**:

- `6.1.1`: 7 questions
- `6.1.2`: 7 questions
- `6.1.3`: 7 questions
- `6.1.4`: 6 questions
- `6.1.5`: 6 questions

Type mix for the batch (approximate): single 26, multi 7.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-6a-` → `0 problem(s)`.

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

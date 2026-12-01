# Task Q-gcp-cdl-3b — role QUESTIONS, certification GCP-CDL, domain `ai`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-cdl.md`.

Write **46 standalone questions** (no case study, no series) in `content/gcp-cdl/questions/ai/`, id prefix **`gcpcdl-3b-`**:

- `3.1.5`: 10 questions
- `3.1.6`: 9 questions
- `3.2.1`: 9 questions
- `3.2.2`: 9 questions
- `3.2.3`: 9 questions

Type mix for the batch (approximate): single 37, multi 9.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-3b-` → `0 problem(s)`.

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

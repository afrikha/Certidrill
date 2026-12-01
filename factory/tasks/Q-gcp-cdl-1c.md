# Task Q-gcp-cdl-1c — role QUESTIONS, certification GCP-CDL, domain `transformation`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-cdl.md`.

Write **28 standalone questions** (no case study, no series) in `content/gcp-cdl/questions/transformation/`, id prefix **`gcpcdl-1c-`**:

- `1.2.3`: 14 questions
- `1.2.4`: 14 questions

Type mix for the batch (approximate): single 22, multi 6.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-1c-` → `0 problem(s)`.

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

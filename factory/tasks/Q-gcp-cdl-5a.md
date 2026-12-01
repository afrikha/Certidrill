# Task Q-gcp-cdl-5a — role QUESTIONS, certification GCP-CDL, domain `security`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-cdl.md`.

Write **40 standalone questions** (no case study, no series) in `content/gcp-cdl/questions/security/`, id prefix **`gcpcdl-5a-`**:

- `5.1.1`: 8 questions
- `5.1.2`: 8 questions
- `5.1.3`: 8 questions
- `5.1.4`: 8 questions
- `5.1.5`: 8 questions

Type mix for the batch (approximate): single 32, multi 8.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-5a-` → `0 problem(s)`.

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

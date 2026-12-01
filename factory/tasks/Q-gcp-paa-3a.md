# Task Q-gcp-paa-3a — role QUESTIONS, certification GCP-PAA, domain `custom-agents`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-paa.md`.

Write **70 standalone questions** (no case study, no series) in `content/gcp-paa/questions/custom-agents/`, id prefix **`gcppaa-3a-`**:

- `3.1.1`: 24 questions
- `3.1.2`: 23 questions
- `3.1.3`: 23 questions

Type mix for the batch (approximate): single 63, multi 7.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-3a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-paa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-paa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task Q-gcp-paa-2b — role QUESTIONS, certification GCP-PAA, domain `coding-agents`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-paa.md`.

Write **42 standalone questions** (no case study, no series) in `content/gcp-paa/questions/coding-agents/`, id prefix **`gcppaa-2b-`**:

- `2.2.1`: 21 questions
- `2.2.2`: 21 questions

Type mix for the batch (approximate): single 38, multi 4.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-2b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-paa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-paa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

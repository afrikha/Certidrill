# Task Q-gcp-pcd-3b — role QUESTIONS, certification GCP-PCD, domain `deploy`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcd.md`.

Write **64 standalone questions** (no case study, no series) in `content/gcp-pcd/questions/deploy/`, id prefix **`gcppcd-3b-`**:

- `3.1.4`: 22 questions
- `3.2.1`: 21 questions
- `3.2.2`: 21 questions

Type mix for the batch (approximate): single 51, multi 13.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-3b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcd.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcd/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

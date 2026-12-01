# Task Q-gcp-pcd-4b — role QUESTIONS, certification GCP-PCD, domain `integration`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcd.md`.

Write **48 standalone questions** (no case study, no series) in `content/gcp-pcd/questions/integration/`, id prefix **`gcppcd-4b-`**:

- `4.2.2`: 12 questions
- `4.2.3`: 12 questions
- `4.3.1`: 12 questions
- `4.3.2`: 12 questions

Type mix for the batch (approximate): single 38, multi 10.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-4b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcd.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcd/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

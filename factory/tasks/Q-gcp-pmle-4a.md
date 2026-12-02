# Task Q-gcp-pmle-4a — role QUESTIONS, certification GCP-PMLE, domain `serving`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pmle.md`.

Write **52 standalone questions** (no case study, no series) in `content/gcp-pmle/questions/serving/`, id prefix **`gcppmle-4a-`**:

- `4.1.1`: 13 questions
- `4.1.2`: 13 questions
- `4.1.3`: 13 questions
- `4.1.4`: 13 questions

Type mix for the batch (approximate): single 42, multi 10.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-4a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pmle.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pmle/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

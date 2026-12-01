# Task Q-gcp-gail-2a — role QUESTIONS, certification GCP-GAIL, domain `offerings`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gail.md`.

Write **64 standalone questions** (no case study, no series) in `content/gcp-gail/questions/offerings/`, id prefix **`gcpgail-2a-`**:

- `2.1.1`: 13 questions
- `2.1.2`: 13 questions
- `2.1.3`: 13 questions
- `2.1.4`: 13 questions
- `2.1.5`: 12 questions

Type mix for the batch (approximate): single 61, multi 3.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-2a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

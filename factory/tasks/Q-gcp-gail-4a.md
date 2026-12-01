# Task Q-gcp-gail-4a — role QUESTIONS, certification GCP-GAIL, domain `strategy`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gail.md`.

Write **48 standalone questions** (no case study, no series) in `content/gcp-gail/questions/strategy/`, id prefix **`gcpgail-4a-`**:

- `4.1.1`: 8 questions
- `4.1.2`: 8 questions
- `4.1.3`: 8 questions
- `4.1.4`: 8 questions
- `4.1.5`: 8 questions
- `4.2.1`: 8 questions

Type mix for the batch (approximate): single 46, multi 2.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-4a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

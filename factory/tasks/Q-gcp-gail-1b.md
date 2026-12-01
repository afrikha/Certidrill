# Task Q-gcp-gail-1b — role QUESTIONS, certification GCP-GAIL, domain `fundamentals`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-gail.md`.

Write **55 standalone questions** (no case study, no series) in `content/gcp-gail/questions/fundamentals/`, id prefix **`gcpgail-1b-`**:

- `1.2.1`: 11 questions
- `1.2.2`: 11 questions
- `1.2.3`: 11 questions
- `1.3.1`: 11 questions
- `1.3.2`: 11 questions

Type mix for the batch (approximate): single 52, multi 3.
Difficulty mix: easy 40 %, medium 45 %, hard 15 %.
Check: `CERT=gcp-gail npx tsx factory/validate.ts --prefix gcpgail-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

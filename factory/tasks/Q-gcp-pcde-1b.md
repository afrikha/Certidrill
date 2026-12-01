# Task Q-gcp-pcde-1b — role QUESTIONS, certification GCP-PCDE, domain `foundations`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcde.md`.

Write **41 standalone questions** (no case study, no series) in `content/gcp-pcde/questions/foundations/`, id prefix **`gcppcde-1b-`**:

- `1.2.3`: 5 questions
- `1.2.4`: 5 questions
- `1.3.1`: 5 questions
- `1.3.2`: 5 questions
- `1.3.3`: 5 questions
- `1.3.4`: 4 questions
- `1.3.5`: 4 questions
- `1.4.1`: 4 questions
- `1.4.2`: 4 questions

Type mix for the batch (approximate): single 33, multi 8.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task Q-gcp-pcde-1c — role QUESTIONS, certification GCP-PCDE, domain `foundations`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcde.md`.

Write **32 standalone questions** (no case study, no series) in `content/gcp-pcde/questions/foundations/`, id prefix **`gcppcde-1c-`**:

- `1.4.3`: 4 questions
- `1.4.4`: 4 questions
- `1.4.5`: 4 questions
- `1.4.6`: 4 questions
- `1.5.1`: 4 questions
- `1.5.2`: 4 questions
- `1.5.3`: 4 questions
- `1.5.4`: 4 questions

Type mix for the batch (approximate): single 26, multi 6.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task Q-gcp-pcde-4a — role QUESTIONS, certification GCP-PCDE, domain `observability`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcde.md`.

Write **49 standalone questions** (no case study, no series) in `content/gcp-pcde/questions/observability/`, id prefix **`gcppcde-4a-`**:

- `4.1.1`: 7 questions
- `4.1.2`: 7 questions
- `4.1.3`: 7 questions
- `4.1.4`: 7 questions
- `4.1.5`: 7 questions
- `4.1.6`: 7 questions
- `4.2.1`: 7 questions

Type mix for the batch (approximate): single 39, multi 10.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-4a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

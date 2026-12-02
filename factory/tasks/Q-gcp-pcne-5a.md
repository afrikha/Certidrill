# Task Q-gcp-pcne-5a — role QUESTIONS, certification GCP-PCNE, domain `operations`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcne.md`.

Write **49 standalone questions** (no case study, no series) in `content/gcp-pcne/questions/operations/`, id prefix **`gcppcne-5a-`**:

- `5.1.1`: 7 questions
- `5.1.2`: 7 questions
- `5.2.1`: 7 questions
- `5.2.2`: 7 questions
- `5.2.3`: 7 questions
- `5.2.4`: 7 questions
- `5.2.5`: 7 questions

Type mix for the batch (approximate): single 42, multi 7.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-5a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

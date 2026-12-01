# Task Q-gcp-pcne-2c — role QUESTIONS, certification GCP-PCNE, domain `vpc`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcne.md`.

Write **40 standalone questions** (no case study, no series) in `content/gcp-pcne/questions/vpc/`, id prefix **`gcppcne-2c-`**:

- `2.4.2`: 4 questions
- `2.4.3`: 4 questions
- `2.4.4`: 4 questions
- `2.4.5`: 4 questions
- `2.4.6`: 4 questions
- `2.4.7`: 4 questions
- `2.4.8`: 4 questions
- `2.4.9`: 4 questions
- `2.4.10`: 4 questions
- `2.4.11`: 4 questions

Type mix for the batch (approximate): single 34, multi 6.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-2c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

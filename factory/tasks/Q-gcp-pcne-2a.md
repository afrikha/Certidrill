# Task Q-gcp-pcne-2a — role QUESTIONS, certification GCP-PCNE, domain `vpc`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcne.md`.

Write **42 standalone questions** (no case study, no series) in `content/gcp-pcne/questions/vpc/`, id prefix **`gcppcne-2a-`**:

- `2.1.1`: 5 questions
- `2.1.2`: 5 questions
- `2.1.3`: 5 questions
- `2.1.4`: 5 questions
- `2.1.5`: 5 questions
- `2.1.6`: 5 questions
- `2.1.7`: 4 questions
- `2.2.1`: 4 questions
- `2.2.2`: 4 questions

Type mix for the batch (approximate): single 36, multi 6.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-2a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

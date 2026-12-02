# Task Q-gcp-pcne-1b — role QUESTIONS, certification GCP-PCNE, domain `design`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcne.md`.

Write **44 standalone questions** (no case study, no series) in `content/gcp-pcne/questions/design/`, id prefix **`gcppcne-1b-`**:

- `1.2.3`: 4 questions
- `1.2.4`: 4 questions
- `1.2.5`: 4 questions
- `1.2.6`: 4 questions
- `1.3.1`: 4 questions
- `1.3.2`: 4 questions
- `1.3.3`: 4 questions
- `1.3.4`: 4 questions
- `1.3.5`: 4 questions
- `1.3.6`: 4 questions
- `1.3.7`: 4 questions

Type mix for the batch (approximate): single 37, multi 7.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

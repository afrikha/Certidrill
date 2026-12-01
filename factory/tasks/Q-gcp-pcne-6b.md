# Task Q-gcp-pcne-6b — role QUESTIONS, certification GCP-PCNE, domain `security`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcne.md`.

Write **39 standalone questions** (no case study, no series) in `content/gcp-pcne/questions/security/`, id prefix **`gcppcne-6b-`**:

- `6.2.6`: 3 questions
- `6.2.7`: 3 questions
- `6.2.8`: 3 questions
- `6.2.9`: 3 questions
- `6.2.10`: 3 questions
- `6.3.1`: 3 questions
- `6.3.2`: 3 questions
- `6.3.3`: 3 questions
- `6.4.1`: 3 questions
- `6.4.2`: 3 questions
- `6.4.3`: 3 questions
- `6.4.4`: 3 questions
- `6.4.5`: 3 questions

Type mix for the batch (approximate): single 33, multi 6.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-6b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

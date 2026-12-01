# Task Q-gcp-pcse-1c — role QUESTIONS, certification GCP-PCSE, domain `access`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcse.md`.

Write **48 standalone questions** (no case study, no series) in `content/gcp-pcse/questions/access/`, id prefix **`gcppcse-1c-`**:

- `1.4.4`: 6 questions
- `1.4.5`: 6 questions
- `1.4.6`: 6 questions
- `1.4.7`: 6 questions
- `1.4.8`: 6 questions
- `1.5.1`: 6 questions
- `1.5.2`: 6 questions
- `1.5.3`: 6 questions

Type mix for the batch (approximate): single 38, multi 10.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

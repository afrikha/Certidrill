# Task Q-gcp-pcse-1b — role QUESTIONS, certification GCP-PCSE, domain `access`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcse.md`.

Write **54 standalone questions** (no case study, no series) in `content/gcp-pcse/questions/access/`, id prefix **`gcppcse-1b-`**:

- `1.2.5`: 6 questions
- `1.2.6`: 6 questions
- `1.2.7`: 6 questions
- `1.3.1`: 6 questions
- `1.3.2`: 6 questions
- `1.3.3`: 6 questions
- `1.4.1`: 6 questions
- `1.4.2`: 6 questions
- `1.4.3`: 6 questions

Type mix for the batch (approximate): single 43, multi 11.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

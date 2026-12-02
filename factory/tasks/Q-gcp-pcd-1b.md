# Task Q-gcp-pcd-1b — role QUESTIONS, certification GCP-PCD, domain `design`

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/gcp-pcd.md`.

Write **56 standalone questions** (no case study, no series) in `content/gcp-pcd/questions/design/`, id prefix **`gcppcd-1b-`**:

- `1.1.8`: 7 questions
- `1.1.9`: 7 questions
- `1.1.10`: 7 questions
- `1.1.11`: 7 questions
- `1.1.12`: 7 questions
- `1.1.13`: 7 questions
- `1.1.14`: 7 questions
- `1.2.1`: 7 questions

Type mix for the batch (approximate): single 45, multi 11.
Difficulty mix: easy 20 %, medium 50 %, hard 30 %.
Check: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcd.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcd/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-gcp-gail-4 — role COURSE, certification GCP-GAIL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gail.md`, `content/gcp-gail/objectives.yaml` and `content/gcp-gail/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gail/course/chapters/<id>.en.md`, no `.fr.md`):

- `43-responsible-ai` — objectives: 4.3.1, 4.3.2, 4.3.3, 4.3.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gail 43-responsible-ai`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

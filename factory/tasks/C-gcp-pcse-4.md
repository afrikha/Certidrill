# Task C-gcp-pcse-4 — role COURSE, certification GCP-PCSE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcse.md`, `content/gcp-pcse/objectives.yaml` and `content/gcp-pcse/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcse/course/chapters/<id>.en.md`, no `.fr.md`):

- `42-logging-detection` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5, 4.2.6, 4.2.7, 4.2.8
- `51-compliance` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcse 42-logging-detection 51-compliance`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

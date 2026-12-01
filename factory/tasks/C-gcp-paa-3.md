# Task C-gcp-paa-3 — role COURSE, certification GCP-PAA (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-paa.md`, `content/gcp-paa/objectives.yaml` and `content/gcp-paa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-paa/course/chapters/<id>.en.md`, no `.fr.md`):

- `52-secure-behavior` — objectives: 5.2.1, 5.2.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-paa 52-secure-behavior`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-paa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-paa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

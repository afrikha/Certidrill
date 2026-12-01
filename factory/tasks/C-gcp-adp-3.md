# Task C-gcp-adp-3 — role COURSE, certification GCP-ADP (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-adp.md`, `content/gcp-adp/objectives.yaml` and `content/gcp-adp/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-adp/course/chapters/<id>.en.md`, no `.fr.md`):

- `42-lifecycle-resilience` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.3.1, 4.3.2, 4.3.3
- `43-encryption` — objectives: 4.4.1, 4.4.2, 4.4.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-adp 42-lifecycle-resilience 43-encryption`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-adp.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-adp/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

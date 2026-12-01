# Task C-gcp-pde-5 — role COURSE, certification GCP-PDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pde.md`, `content/gcp-pde/objectives.yaml` and `content/gcp-pde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pde/course/chapters/<id>.en.md`, no `.fr.md`):

- `54-fault-tolerance` — objectives: 5.5.1, 5.5.2, 5.5.3, 5.5.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pde 54-fault-tolerance`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

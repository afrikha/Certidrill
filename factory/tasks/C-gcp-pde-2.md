# Task C-gcp-pde-2 — role COURSE, certification GCP-PDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pde.md`, `content/gcp-pde/objectives.yaml` and `content/gcp-pde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pde/course/chapters/<id>.en.md`, no `.fr.md`):

- `21-pipeline-planning` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4
- `22-building-pipelines` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5, 2.2.6, 2.2.7, 2.2.8
- `23-deploying-pipelines` — objectives: 2.3.1, 2.3.2
- `31-storage-selection` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pde 21-pipeline-planning 22-building-pipelines 23-deploying-pipelines 31-storage-selection`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

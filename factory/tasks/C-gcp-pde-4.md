# Task C-gcp-pde-4 — role COURSE, certification GCP-PDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pde.md`, `content/gcp-pde/objectives.yaml` and `content/gcp-pde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pde/course/chapters/<id>.en.md`, no `.fr.md`):

- `43-data-sharing` — objectives: 4.3.1, 4.3.2, 4.3.3, 4.3.4
- `51-cost-capacity` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.3.1, 5.3.2
- `52-automation-dags` — objectives: 5.2.1, 5.2.2
- `53-monitoring-troubleshooting` — objectives: 5.4.1, 5.4.2, 5.4.3, 5.4.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pde 43-data-sharing 51-cost-capacity 52-automation-dags 53-monitoring-troubleshooting`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

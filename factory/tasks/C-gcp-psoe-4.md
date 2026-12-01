# Task C-gcp-psoe-4 — role COURSE, certification GCP-PSOE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-psoe.md`, `content/gcp-psoe/objectives.yaml` and `content/gcp-psoe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-psoe/course/chapters/<id>.en.md`, no `.fr.md`):

- `53-case-management` — objectives: 5.3.1, 5.3.2
- `61-dashboards-reports` — objectives: 6.1.1, 6.1.2, 6.1.3
- `62-health-monitoring` — objectives: 6.2.1, 6.2.2, 6.2.3, 6.2.4, 6.2.5, 6.2.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-psoe 53-case-management 61-dashboards-reports 62-health-monitoring`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

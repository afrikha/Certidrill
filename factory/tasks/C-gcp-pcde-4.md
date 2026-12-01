# Task C-gcp-pcde-4 — role COURSE, certification GCP-PCDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcde.md`, `content/gcp-pcde/objectives.yaml` and `content/gcp-pcde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcde/course/chapters/<id>.en.md`, no `.fr.md`):

- `42-logs-traces` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4
- `43-metrics-dashboards-alerts` — objectives: 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5
- `44-troubleshooting` — objectives: 4.4.1, 4.4.2, 4.4.3, 4.4.4, 4.4.5
- `51-performance-insights` — objectives: 5.1.1, 5.1.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcde 42-logs-traces 43-metrics-dashboards-alerts 44-troubleshooting 51-performance-insights`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-gcp-pcde-3 — role COURSE, certification GCP-PCDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcde.md`, `content/gcp-pcde/objectives.yaml` and `content/gcp-pcde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcde/course/chapters/<id>.en.md`, no `.fr.md`):

- `23-configuration-secrets` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4
- `31-slos-incident-mitigation` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.3.1, 3.3.2, 3.3.3
- `32-service-lifecycle` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4
- `41-telemetry-collection` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5, 4.1.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcde 23-configuration-secrets 31-slos-incident-mitigation 32-service-lifecycle 41-telemetry-collection`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

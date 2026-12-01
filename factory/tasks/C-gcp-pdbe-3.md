# Task C-gcp-pdbe-3 — role COURSE, certification GCP-PDBE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pdbe.md`, `content/gcp-pdbe/objectives.yaml` and `content/gcp-pdbe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pdbe/course/chapters/<id>.en.md`, no `.fr.md`):

- `25-automation` — objectives: 2.5.1, 2.5.2, 2.5.3, 2.5.4
- `31-migration-replication` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4
- `41-ha-deployment` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5, 4.1.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pdbe 25-automation 31-migration-replication 41-ha-deployment`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pdbe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pdbe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

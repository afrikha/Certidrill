# Task C-gcp-pdbe-2 — role COURSE, certification GCP-PDBE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pdbe.md`, `content/gcp-pdbe/objectives.yaml` and `content/gcp-pdbe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pdbe/course/chapters/<id>.en.md`, no `.fr.md`):

- `21-access-management` — objectives: 2.1.1, 2.1.2
- `22-monitoring-troubleshooting` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5
- `23-backup-recovery` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4
- `24-cost-performance` — objectives: 2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pdbe 21-access-management 22-monitoring-troubleshooting 23-backup-recovery 24-cost-performance`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pdbe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pdbe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

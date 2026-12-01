# Task C-gcp-cdl-4 — role COURSE, certification GCP-CDL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-cdl.md`, `content/gcp-cdl/objectives.yaml` and `content/gcp-cdl/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/gcp-cdl/course/chapters/<id>.en.md` and `.fr.md`):

- `61-cost-control` — objectives: 6.1.1, 6.1.2, 6.1.3, 6.1.4, 6.1.5
- `62-operations-reliability` — objectives: 6.2.1, 6.2.2, 6.2.3, 6.2.4, 6.2.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-cdl 61-cost-control 62-operations-reliability`

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

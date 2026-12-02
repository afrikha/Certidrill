# Task C-gcp-cdl-3 — role COURSE, certification GCP-CDL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-cdl.md`, `content/gcp-cdl/objectives.yaml` and `content/gcp-cdl/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/gcp-cdl/course/chapters/<id>.en.md` and `.fr.md`):

- `41-migration-apis` — objectives: 4.1.1, 4.1.2, 4.3.1, 4.3.2, 4.3.3
- `42-infrastructure` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5
- `51-security-concepts` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5, 5.1.6, 5.1.7
- `52-google-security` — objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5, 5.2.6, 5.2.7, 5.2.8

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-cdl 41-migration-apis 42-infrastructure 51-security-concepts 52-google-security`

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

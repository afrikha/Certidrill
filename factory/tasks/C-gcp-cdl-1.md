# Task C-gcp-cdl-1 — role COURSE, certification GCP-CDL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-cdl.md`, `content/gcp-cdl/objectives.yaml` and `content/gcp-cdl/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/gcp-cdl/course/chapters/<id>.en.md` and `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-cdl.md)
- `11-cloud-revolution` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4
- `12-cloud-concepts` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4
- `21-data-value` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.1.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-cdl 00-getting-started 11-cloud-revolution 12-cloud-concepts 21-data-value`

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

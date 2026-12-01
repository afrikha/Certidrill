# Task C-gcp-cdl-2 — role COURSE, certification GCP-CDL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-cdl.md`, `content/gcp-cdl/objectives.yaml` and `content/gcp-cdl/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/gcp-cdl/course/chapters/<id>.en.md` and `.fr.md`):

- `22-data-products` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4
- `23-analytics` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4
- `31-ai-ml-concepts` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5, 3.1.6
- `32-ai-offerings` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5, 3.2.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-cdl 22-data-products 23-analytics 31-ai-ml-concepts 32-ai-offerings`

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-cdl.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-cdl/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

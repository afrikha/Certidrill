# Task C-gcp-paa-2 — role COURSE, certification GCP-PAA (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-paa.md`, `content/gcp-paa/objectives.yaml` and `content/gcp-paa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-paa/course/chapters/<id>.en.md`, no `.fr.md`):

- `32-knowledge-orchestration` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.3.1, 3.3.2
- `41-agent-evaluation` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4
- `42-deploy-operate` — objectives: 4.2.1, 4.2.2, 4.2.3
- `51-security-governance` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-paa 32-knowledge-orchestration 41-agent-evaluation 42-deploy-operate 51-security-governance`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-paa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-paa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

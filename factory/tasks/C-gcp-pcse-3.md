# Task C-gcp-pcse-3 — role COURSE, certification GCP-PCSE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcse.md`, `content/gcp-pcse/objectives.yaml` and `content/gcp-pcse/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcse/course/chapters/<id>.en.md`, no `.fr.md`):

- `31-sensitive-data` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4
- `32-encryption` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5, 3.2.6
- `33-ai-workloads` — objectives: 3.3.1, 3.3.2, 3.3.3
- `41-security-automation` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcse 31-sensitive-data 32-encryption 33-ai-workloads 41-security-automation`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-gcp-gwa-2 — role COURSE, certification GCP-GWA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gwa.md`, `content/gcp-gwa/objectives.yaml` and `content/gcp-gwa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gwa/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-groups` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5
- `15-buildings-resources` — objectives: 1.5.1, 1.5.2, 1.5.3, 1.5.4
- `21-gmail-routing-compliance` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.5, 2.1.10
- `22-gmail-security-access` — objectives: 2.1.4, 2.1.6, 2.1.7, 2.1.8, 2.1.9

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gwa 14-groups 15-buildings-resources 21-gmail-routing-compliance 22-gmail-security-access`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

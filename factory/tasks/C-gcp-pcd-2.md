# Task C-gcp-pcd-2 — role COURSE, certification GCP-PCD (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcd.md`, `content/gcp-pcd/objectives.yaml` and `content/gcp-pcd/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcd/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-data-storage` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5
- `21-dev-environment` — objectives: 2.1.1, 2.1.2, 2.1.3
- `22-build-test` — objectives: 2.2.1, 2.2.2, 2.3.1, 2.3.2
- `31-cloud-run-deploy` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcd 14-data-storage 21-dev-environment 22-build-test 31-cloud-run-deploy`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcd.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcd/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

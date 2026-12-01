# Task C-gcp-pcse-2 — role COURSE, certification GCP-PCSE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcse.md`, `content/gcp-pcse/objectives.yaml` and `content/gcp-pcse/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcse/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-authorization` — objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.5, 1.4.6, 1.4.7, 1.4.8
- `21-perimeter-security` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.1.6, 2.1.7
- `22-boundary-segmentation` — objectives: 2.2.1, 2.2.2, 2.2.3
- `23-private-connectivity` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcse 14-authorization 21-perimeter-security 22-boundary-segmentation 23-private-connectivity`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcse.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcse/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

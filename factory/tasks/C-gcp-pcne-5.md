# Task C-gcp-pcne-5 — role COURSE, certification GCP-PCNE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcne.md`, `content/gcp-pcne/objectives.yaml` and `content/gcp-pcne/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcne/course/chapters/<id>.en.md`, no `.fr.md`):

- `43-cloud-router` — objectives: 4.3.1, 4.3.2, 4.3.3, 4.3.4
- `44-ncc-hybrid` — objectives: 4.4.1, 4.4.2, 4.4.3, 4.4.4
- `51-network-observability` — objectives: 5.1.1, 5.1.2
- `52-connectivity-troubleshooting` — objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcne 43-cloud-router 44-ncc-hybrid 51-network-observability 52-connectivity-troubleshooting`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

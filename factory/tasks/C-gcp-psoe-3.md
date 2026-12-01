# Task C-gcp-psoe-3 — role COURSE, certification GCP-PSOE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-psoe.md`, `content/gcp-psoe/objectives.yaml` and `content/gcp-psoe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-psoe/course/chapters/<id>.en.md`, no `.fr.md`):

- `42-risk-scc-detectors-coverage` — objectives: 4.1.5, 4.1.6, 4.1.7, 4.1.10, 4.1.11
- `43-threat-intel-detection` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5
- `51-containment-investigation` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5, 5.1.6, 5.1.7, 5.1.8, 5.1.9
- `52-response-playbooks` — objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5, 5.2.6, 5.2.7, 5.2.8, 5.2.9

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-psoe 42-risk-scc-detectors-coverage 43-threat-intel-detection 51-containment-investigation 52-response-playbooks`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

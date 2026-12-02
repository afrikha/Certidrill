# Task C-gcp-psoe-2 — role COURSE, certification GCP-PSOE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-psoe.md`, `content/gcp-psoe/objectives.yaml` and `content/gcp-psoe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-psoe/course/chapters/<id>.en.md`, no `.fr.md`):

- `22-entity-context-threat-intel` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.3.1, 2.3.2
- `31-threat-hunting` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5, 3.1.6, 3.1.7
- `32-threat-intel-hunting` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5, 3.2.6
- `41-yara-l-detection-rules` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.8, 4.1.9, 4.1.12, 4.1.13

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-psoe 22-entity-context-threat-intel 31-threat-hunting 32-threat-intel-hunting 41-yara-l-detection-rules`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

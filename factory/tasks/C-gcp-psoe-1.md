# Task C-gcp-psoe-1 — role COURSE, certification GCP-PSOE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-psoe.md`, `content/gcp-psoe/objectives.yaml` and `content/gcp-psoe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-psoe/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-psoe.md)
- `11-detection-response-tooling` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6, 1.1.7, 1.1.8
- `12-access-identities` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4, 1.2.5, 1.2.6
- `21-log-ingestion-parsers` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.1.6, 2.1.7

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-psoe 00-getting-started 11-detection-response-tooling 12-access-identities 21-log-ingestion-parsers`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-psoe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-psoe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

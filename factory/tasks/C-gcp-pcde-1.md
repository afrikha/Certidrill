# Task C-gcp-pcde-1 — role COURSE, certification GCP-PCDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcde.md`, `content/gcp-pcde/objectives.yaml` and `content/gcp-pcde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcde/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-pcde.md)
- `11-resource-hierarchy` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6
- `12-infrastructure-as-code` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4
- `13-cicd-architecture` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcde 00-getting-started 11-resource-hierarchy 12-infrastructure-as-code 13-cicd-architecture`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

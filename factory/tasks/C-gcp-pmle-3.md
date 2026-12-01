# Task C-gcp-pmle-3 — role COURSE, certification GCP-PMLE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pmle.md`, `content/gcp-pmle/objectives.yaml` and `content/gcp-pmle/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pmle/course/chapters/<id>.en.md`, no `.fr.md`):

- `41-model-serving` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5
- `42-online-serving-scaling` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5
- `51-pipelines-retraining` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.2.1, 5.2.2
- `61-ai-risks-monitoring` — objectives: 6.1.1, 6.1.2, 6.1.3, 6.2.1, 6.2.2, 6.2.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pmle 41-model-serving 42-online-serving-scaling 51-pipelines-retraining 61-ai-risks-monitoring`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pmle.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pmle/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

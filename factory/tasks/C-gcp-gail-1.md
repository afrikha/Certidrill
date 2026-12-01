# Task C-gcp-gail-1 — role COURSE, certification GCP-GAIL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gail.md`, `content/gcp-gail/objectives.yaml` and `content/gcp-gail/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gail/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-gail.md)
- `11-genai-concepts` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5
- `12-data-types` — objectives: 1.2.1, 1.2.2, 1.2.3
- `13-genai-landscape` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gail 00-getting-started 11-genai-concepts 12-data-types 13-genai-landscape`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

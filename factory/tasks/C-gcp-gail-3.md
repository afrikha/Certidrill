# Task C-gcp-gail-3 — role COURSE, certification GCP-GAIL (foundational)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gail.md`, `content/gcp-gail/objectives.yaml` and `content/gcp-gail/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gail/course/chapters/<id>.en.md`, no `.fr.md`):

- `31-limitations-prompting` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.2.1, 3.2.2, 3.2.3
- `32-grounding-sampling` — objectives: 3.3.1, 3.3.2, 3.3.3, 3.3.4
- `41-implementation-strategy` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5
- `42-secure-ai` — objectives: 4.2.1, 4.2.2, 4.2.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gail 31-limitations-prompting 32-grounding-sampling 41-implementation-strategy 42-secure-ai`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gail.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gail/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

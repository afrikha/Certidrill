# Task C-gcp-gwa-4 — role COURSE, certification GCP-GWA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gwa.md`, `content/gcp-gwa/objectives.yaml` and `content/gcp-gwa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gwa/course/chapters/<id>.en.md`, no `.fr.md`):

- `27-gemini-appsheet` — objectives: 2.6.1, 2.6.2, 2.6.3, 2.6.4, 2.7.1, 2.7.2
- `31-vault` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5, 3.1.6, 3.1.7
- `32-dlp` — objectives: 3.2.1, 3.2.2, 3.2.3, 3.2.4
- `33-trust-rules-classification` — objectives: 3.3.1, 3.3.2, 3.3.3, 3.5.1, 3.5.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gwa 27-gemini-appsheet 31-vault 32-dlp 33-trust-rules-classification`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-gcp-gwa-3 — role COURSE, certification GCP-GWA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gwa.md`, `content/gcp-gwa/objectives.yaml` and `content/gcp-gwa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gwa/course/chapters/<id>.en.md`, no `.fr.md`):

- `23-drive-sharing` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.6, 2.2.9
- `24-drive-settings` — objectives: 2.2.5, 2.2.7, 2.2.8, 2.2.10, 2.2.11
- `25-calendar` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5, 2.3.6, 2.3.7, 2.3.8
- `26-meet-chat` — objectives: 2.4.1, 2.4.2, 2.4.3, 2.5.1, 2.5.2, 2.5.3, 2.5.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gwa 23-drive-sharing 24-drive-settings 25-calendar 26-meet-chat`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

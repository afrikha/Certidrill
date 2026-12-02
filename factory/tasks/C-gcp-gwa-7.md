# Task C-gcp-gwa-7 — role COURSE, certification GCP-GWA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gwa.md`, `content/gcp-gwa/objectives.yaml` and `content/gcp-gwa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gwa/course/chapters/<id>.en.md`, no `.fr.md`):

- `63-troubleshoot-drive-meet` — objectives: 6.2.8, 6.2.9, 6.2.10, 6.2.11, 6.2.12, 6.2.13
- `64-reports` — objectives: 6.3.1, 6.3.2, 6.3.3, 6.3.4
- `65-support-resources` — objectives: 6.4.1, 6.4.2, 6.4.3, 6.4.4, 6.4.5, 6.4.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gwa 63-troubleshoot-drive-meet 64-reports 65-support-resources`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

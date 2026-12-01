# Task C-gcp-gwa-6 — role COURSE, certification GCP-GWA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gwa.md`, `content/gcp-gwa/objectives.yaml` and `content/gcp-gwa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gwa/course/chapters/<id>.en.md`, no `.fr.md`):

- `51-mobile-devices` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.1.4
- `52-chrome-browsers` — objectives: 5.2.1, 5.2.2, 5.2.3
- `61-diagnosing-issues` — objectives: 6.1.1, 6.1.2, 6.1.3, 6.1.4
- `62-troubleshoot-mail-calendar` — objectives: 6.2.1, 6.2.2, 6.2.3, 6.2.4, 6.2.5, 6.2.6, 6.2.7

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gwa 51-mobile-devices 52-chrome-browsers 61-diagnosing-issues 62-troubleshoot-mail-calendar`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

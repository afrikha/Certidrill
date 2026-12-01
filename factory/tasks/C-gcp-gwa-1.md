# Task C-gcp-gwa-1 — role COURSE, certification GCP-GWA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-gwa.md`, `content/gcp-gwa/objectives.yaml` and `content/gcp-gwa/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-gwa/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-gwa.md)
- `11-user-provisioning` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6
- `12-user-accounts` — objectives: 1.1.7, 1.1.8, 1.1.9, 1.1.10, 1.1.11
- `13-org-units-domains` — objectives: 1.2.1, 1.2.2, 1.4.1, 1.4.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-gwa 00-getting-started 11-user-provisioning 12-user-accounts 13-org-units-domains`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-gwa.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-gwa/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

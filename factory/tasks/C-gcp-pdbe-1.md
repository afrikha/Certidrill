# Task C-gcp-pdbe-1 — role COURSE, certification GCP-PDBE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pdbe.md`, `content/gcp-pdbe/objectives.yaml` and `content/gcp-pdbe/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pdbe/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-pdbe.md)
- `11-capacity-availability` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.2.1, 1.2.2
- `12-connectivity-security` — objectives: 1.3.1, 1.3.2, 1.3.3
- `13-choosing-databases` — objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.5, 1.4.6, 1.4.7, 1.4.8

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pdbe 00-getting-started 11-capacity-availability 12-connectivity-security 13-choosing-databases`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pdbe.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pdbe/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

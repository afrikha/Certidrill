# Task C-gcp-pde-1 — role COURSE, certification GCP-PDE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pde.md`, `content/gcp-pde/objectives.yaml` and `content/gcp-pde/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pde/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/gcp-pde.md)
- `11-security-compliance` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6, 1.1.7
- `12-reliability-fidelity` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4, 1.2.5
- `13-portability-migrations` — objectives: 1.3.1, 1.3.2, 1.3.3, 1.4.1, 1.4.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pde 00-getting-started 11-security-compliance 12-reliability-fidelity 13-portability-migrations`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pde.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pde/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

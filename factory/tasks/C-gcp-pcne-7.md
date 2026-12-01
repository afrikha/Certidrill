# Task C-gcp-pcne-7 — role COURSE, certification GCP-PCNE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcne.md`, `content/gcp-pcne/objectives.yaml` and `content/gcp-pcne/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcne/course/chapters/<id>.en.md`, no `.fr.md`):

- `64-cloud-nat-swp` — objectives: 6.3.1, 6.3.2, 6.3.3
- `65-network-appliances` — objectives: 6.4.1, 6.4.2, 6.4.3, 6.4.4, 6.4.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcne 64-cloud-nat-swp 65-network-appliances`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

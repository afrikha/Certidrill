# Task C-gcp-pcne-2 — role COURSE, certification GCP-PCNE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcne.md`, `content/gcp-pcne/objectives.yaml` and `content/gcp-pcne/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcne/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-hybrid-access-dns` — objectives: 1.3.5, 1.3.6, 1.3.7, 1.3.8, 1.3.9
- `15-gke-network-design` — objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.5, 1.4.6, 1.4.7
- `21-vpc-configuration` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 2.1.6, 2.1.7
- `22-vpc-routing` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5, 2.2.6, 2.2.7

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcne 14-hybrid-access-dns 15-gke-network-design 21-vpc-configuration 22-vpc-routing`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

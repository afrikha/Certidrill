# Task C-gcp-pcne-4 — role COURSE, certification GCP-PCNE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcne.md`, `content/gcp-pcne/objectives.yaml` and `content/gcp-pcne/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcne/course/chapters/<id>.en.md`, no `.fr.md`):

- `32-cloud-cdn` — objectives: 3.2.1, 3.2.2, 3.2.3
- `33-cloud-dns` — objectives: 3.3.1, 3.3.2, 3.3.3, 3.3.4, 3.3.5, 3.3.6, 3.3.7, 3.3.8
- `41-cloud-interconnect` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5
- `42-ipsec-vpn` — objectives: 4.2.1, 4.2.2, 4.2.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcne 32-cloud-cdn 33-cloud-dns 41-cloud-interconnect 42-ipsec-vpn`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-gcp-pcne-3 — role COURSE, certification GCP-PCNE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcne.md`, `content/gcp-pcne/objectives.yaml` and `content/gcp-pcne/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcne/course/chapters/<id>.en.md`, no `.fr.md`):

- `23-ncc-vpc` — objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5
- `24-gke-cluster-access` — objectives: 2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5
- `25-gke-pod-networking` — objectives: 2.4.6, 2.4.7, 2.4.8, 2.4.9, 2.4.10, 2.4.11
- `31-load-balancing` — objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcne 23-ncc-vpc 24-gke-cluster-access 25-gke-pod-networking 31-load-balancing`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-gcp-pcne-6 — role COURSE, certification GCP-PCNE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-GCP.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/gcp-pcne.md`, `content/gcp-pcne/objectives.yaml` and `content/gcp-pcne/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/gcp-pcne/course/chapters/<id>.en.md`, no `.fr.md`):

- `53-network-intelligence-center` — objectives: 5.3.1, 5.3.2, 5.3.3, 5.3.4, 5.3.5, 5.3.6
- `61-cloud-armor` — objectives: 6.1.1, 6.1.2, 6.1.3, 6.1.4, 6.1.5, 6.1.6
- `62-firewall-strategy` — objectives: 6.2.1, 6.2.2, 6.2.3, 6.2.5, 6.2.10
- `63-firewall-rules` — objectives: 6.2.4, 6.2.6, 6.2.7, 6.2.8, 6.2.9

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts gcp-pcne 53-network-intelligence-center 61-cloud-armor 62-firewall-strategy 63-firewall-rules`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Product names and Preview/deprecated products: last bullet of `factory/profiles/gcp-pcne.md`. Verify facts on the official documentation with WebFetch (today is 2026-11-30); before writing questions, grep the stems already in `content/gcp-pcne/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

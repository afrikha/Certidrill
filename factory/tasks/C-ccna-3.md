# Task C-ccna-3 — role COURSE, certification CCNA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna.md`, `content/ccna/objectives.yaml` and `content/ccna/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna/course/chapters/<id>.en.md`, no `.fr.md`):

- `22-edge-ports` — objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5
- `23-discovery-troubleshooting` — objectives: 2.3.1, 2.4.1
- `24-rapid-pvst` — objectives: 2.5.1, 2.5.2, 2.5.3, 2.5.4
- `31-routing-table` — objectives: 3.1.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna 22-edge-ports 23-discovery-troubleshooting 24-rapid-pvst 31-routing-table`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) with WebFetch (today is 2026-12-07); before writing questions, grep the stems already in `content/ccna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

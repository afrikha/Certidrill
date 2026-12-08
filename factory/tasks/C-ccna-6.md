# Task C-ccna-6 — role COURSE, certification CCNA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna.md`, `content/ccna/objectives.yaml` and `content/ccna/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna/course/chapters/<id>.en.md`, no `.fr.md`):

- `46-layer2-security` — objectives: 4.7.1, 4.7.2, 4.7.3, 4.7.4, 4.7.5
- `51-ai-operations` — objectives: 5.1.1, 5.2.1
- `52-management-automation` — objectives: 5.3.1, 5.5.1
- `53-snmp-syslog` — objectives: 5.4.1, 5.6.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna 46-layer2-security 51-ai-operations 52-management-automation 53-snmp-syslog`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) with WebFetch (today is 2026-12-07); before writing questions, grep the stems already in `content/ccna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

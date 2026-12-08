# Task C-ccna-2 — role COURSE, certification CCNA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna.md`, `content/ccna/objectives.yaml` and `content/ccna/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-wireless-principles` — objectives: 1.5.1, 1.5.2, 1.5.3, 1.5.4
- `15-client-connectivity` — objectives: 1.6.1
- `16-dhcpv4` — objectives: 1.7.1
- `21-trunks-etherchannel` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna 14-wireless-principles 15-client-connectivity 16-dhcpv4 21-trunks-etherchannel`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) with WebFetch (today is 2026-12-07); before writing questions, grep the stems already in `content/ccna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-ccna-5 — role COURSE, certification CCNA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna.md`, `content/ccna/objectives.yaml` and `content/ccna/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna/course/chapters/<id>.en.md`, no `.fr.md`):

- `42-nat-pat` — objectives: 4.3.1
- `43-dns` — objectives: 4.4.1
- `44-ipsec-vpn` — objectives: 4.5.1
- `45-acls` — objectives: 4.6.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna 42-nat-pat 43-dns 44-ipsec-vpn 45-acls`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) with WebFetch (today is 2026-12-07); before writing questions, grep the stems already in `content/ccna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

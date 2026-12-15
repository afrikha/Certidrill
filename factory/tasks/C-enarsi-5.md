# Task C-enarsi-5 — role COURSE, certification ENARSI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/enarsi.md`, `content/enarsi/objectives.yaml` and `content/enarsi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/enarsi/course/chapters/<id>.en.md`, no `.fr.md`):

- `34-ipv6-first-hop-security` — objectives: 3.4.1
- `41-device-management` — objectives: 4.1.1, 4.1.2, 4.1.3
- `42-snmp-logging` — objectives: 4.2.1, 4.3.1
- `43-dhcp` — objectives: 4.4.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts enarsi 34-ipv6-first-hop-security 41-device-management 42-snmp-logging 43-dhcp`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/enarsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/enarsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-enarsi-4 — role COURSE, certification ENARSI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/enarsi.md`, `content/enarsi/objectives.yaml` and `content/enarsi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/enarsi/course/chapters/<id>.en.md`, no `.fr.md`):

- `23-dmvpn-ipsec-spoke-to-spoke` — objectives: 2.3.3, 2.3.4, 2.3.5
- `31-aaa` — objectives: 3.1.1
- `32-acls-ipv6-filters-urpf` — objectives: 3.2.1, 3.2.2, 3.2.3
- `33-copp` — objectives: 3.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts enarsi 23-dmvpn-ipsec-spoke-to-spoke 31-aaa 32-acls-ipv6-filters-urpf 33-copp`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/enarsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/enarsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

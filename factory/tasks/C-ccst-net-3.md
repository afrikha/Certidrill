# Task C-ccst-net-3 — role COURSE, certification CCST-NET (entry)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccst-net.md`, `content/ccst-net/objectives.yaml` and `content/ccst-net/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/ccst-net/course/chapters/<id>.en.md` and `.fr.md`):

- `32-endpoints-connectivity` — objectives: 3.3.1, 3.4.1
- `41-device-hardware` — objectives: 4.1.1, 4.2.1, 4.3.1
- `42-routing-switching` — objectives: 4.4.1, 4.5.1
- `51-troubleshooting` — objectives: 5.1.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccst-net 32-endpoints-connectivity 41-device-hardware 42-routing-switching 51-troubleshooting`

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccst-net.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-net/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

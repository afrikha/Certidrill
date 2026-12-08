# Task C-ccst-net-4 — role COURSE, certification CCST-NET (entry)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccst-net.md`, `content/ccst-net/objectives.yaml` and `content/ccst-net/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/ccst-net/course/chapters/<id>.en.md` and `.fr.md`):

- `52-capture-diagnostics` — objectives: 5.2.1, 5.3.1
- `53-device-access-show` — objectives: 5.4.1, 5.5.1
- `61-security-concepts` — objectives: 6.1.1, 6.2.1
- `62-wireless-security` — objectives: 6.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccst-net 52-capture-diagnostics 53-device-access-show 61-security-concepts 62-wireless-security`

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccst-net.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-net/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

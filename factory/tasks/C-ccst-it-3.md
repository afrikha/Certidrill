# Task C-ccst-it-3 — role COURSE, certification CCST-IT (entry)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccst-it.md`, `content/ccst-it/objectives.yaml` and `content/ccst-it/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/ccst-it/course/chapters/<id>.en.md` and `.fr.md`):

- `33-network-connectivity` — objectives: 3.3.1, 3.3.2, 3.3.3, 3.3.4, 3.3.5, 3.3.6, 3.3.7, 3.3.8, 3.3.9
- `41-windows` — objectives: 4.1.1, 4.1.2, 4.1.3, 4.1.4, 4.1.5, 4.1.6, 4.1.7, 4.1.8, 4.1.9
- `42-macos` — objectives: 4.2.1, 4.2.2, 4.2.3, 4.2.4, 4.2.5, 4.2.6, 4.2.7, 4.2.8, 4.2.9
- `43-mobile-cloud-apps` — objectives: 4.3.1, 4.3.2, 4.4.1, 4.4.2, 4.4.3, 4.5.1, 4.5.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccst-it 33-network-connectivity 41-windows 42-macos 43-mobile-cloud-apps`

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccst-it.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-it/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

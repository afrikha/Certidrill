# Task C-ccst-cyber-5 — role COURSE, certification CCST-CYBER (entry)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccst-cyber.md`, `content/ccst-cyber/objectives.yaml` and `content/ccst-cyber/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/ccst-cyber/course/chapters/<id>.en.md` and `.fr.md`):

- `53-incident-response` — objectives: 5.3.1, 5.3.2, 5.4.1, 5.4.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccst-cyber 53-incident-response`

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccst-cyber.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-cyber/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

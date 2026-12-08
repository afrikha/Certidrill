# Task C-ccst-it-4 — role COURSE, certification CCST-IT (entry)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccst-it.md`, `content/ccst-it/objectives.yaml` and `content/ccst-it/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/ccst-it/course/chapters/<id>.en.md` and `.fr.md`):

- `51-threats` — objectives: 5.1.1, 5.1.2, 5.1.3, 5.2.1, 5.2.2, 5.3.1
- `61-job-tools` — objectives: 6.1.1, 6.2.1, 6.2.2, 6.2.3, 6.2.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccst-it 51-threats 61-job-tools`

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccst-it.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-it/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

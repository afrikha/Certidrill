# Task C-ccst-it-1 — role COURSE, certification CCST-IT (entry)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccst-it.md`, `content/ccst-it/objectives.yaml` and `content/ccst-it/course/course.yaml` (chapter titles).

Write these chapters, each in English and French (`content/ccst-it/course/chapters/<id>.en.md` and `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/ccst-it.md)
- `11-help-desk-process` — objectives: 1.1.1, 1.2.1, 1.2.2, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.3.6, 1.3.7, 1.3.8
- `21-safety-device-info` — objectives: 2.1.1, 2.2.1, 2.2.2, 2.2.3
- `22-ports-cables` — objectives: 2.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccst-it 00-getting-started 11-help-desk-process 21-safety-device-info 22-ports-cables`

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccst-it.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccst-it/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

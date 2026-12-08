# Task C-ccna-cyber-7 — role COURSE, certification CCNA-CYBER (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna-cyber.md`, `content/ccna-cyber/objectives.yaml` and `content/ccna-cyber/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna-cyber/course/chapters/<id>.en.md`, no `.fr.md`):

- `55-profiling-protected-data` — objectives: 5.7.1, 5.7.2, 5.7.3, 5.7.4, 5.8.1, 5.8.2, 5.8.3, 5.8.4, 5.8.5, 5.9.1, 5.9.2, 5.9.3, 5.9.4
- `56-intrusion-models-soc-metrics` — objectives: 5.10.1, 5.11.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna-cyber 55-profiling-protected-data 56-intrusion-models-soc-metrics`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccna-cyber.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccna-cyber/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

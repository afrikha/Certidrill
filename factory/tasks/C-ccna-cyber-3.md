# Task C-ccna-cyber-3 — role COURSE, certification CCNA-CYBER (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna-cyber.md`, `content/ccna-cyber/objectives.yaml` and `content/ccna-cyber/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna-cyber/course/chapters/<id>.en.md`, no `.fr.md`):

- `23-network-web-social-attacks` — objectives: 2.5.1, 2.6.1, 2.7.1
- `24-endpoint-attacks-evasion` — objectives: 2.8.1, 2.9.1
- `25-certificates-pki` — objectives: 2.10.1, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.11.5
- `31-endpoint-protection` — objectives: 3.1.1, 3.1.2, 3.1.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna-cyber 23-network-web-social-attacks 24-endpoint-attacks-evasion 25-certificates-pki 31-endpoint-protection`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccna-cyber.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccna-cyber/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

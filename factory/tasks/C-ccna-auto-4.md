# Task C-ccna-auto-4 — role COURSE, certification CCNA-AUTO (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna-auto.md`, `content/ccna-auto/objectives.yaml` and `content/ccna-auto/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna-auto/course/chapters/<id>.en.md`, no `.fr.md`):

- `41-deployment-models` — objectives: 4.1.1, 4.2.1, 4.3.1, 4.3.2, 4.3.3, 4.9.1
- `42-devops-cicd-unit-tests` — objectives: 4.4.1, 4.5.1, 4.12.1
- `43-docker-bash` — objectives: 4.6.1, 4.7.1, 4.11.1
- `44-application-security` — objectives: 4.8.1, 4.10.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna-auto 41-deployment-models 42-devops-cicd-unit-tests 43-docker-bash 44-application-security`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccna-auto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccna-auto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

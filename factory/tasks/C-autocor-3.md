# Task C-autocor-3 — role COURSE, certification AUTOCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/autocor.md`, `content/autocor/objectives.yaml` and `content/autocor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/autocor/course/chapters/<id>.en.md`, no `.fr.md`):

- `22-gitlab-pipeline` — objectives: 2.3.1
- `23-pipeline-failures` — objectives: 2.2.1
- `24-cml-simulation` — objectives: 2.4.1
- `25-docker-compose` — objectives: 2.5.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts autocor 22-gitlab-pipeline 23-pipeline-failures 24-cml-simulation 25-docker-compose`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/autocor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/autocor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

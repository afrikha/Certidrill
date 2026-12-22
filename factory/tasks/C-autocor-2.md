# Task C-autocor-2 — role COURSE, certification AUTOCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/autocor.md`, `content/autocor/objectives.yaml` and `content/autocor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/autocor/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-python-configuration` — objectives: 1.4.1
- `15-automation-approach` — objectives: 1.5.1
- `16-rest-api-consumption` — objectives: 1.6.1
- `21-git-operations` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts autocor 14-python-configuration 15-automation-approach 16-rest-api-consumption 21-git-operations`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/autocor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/autocor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

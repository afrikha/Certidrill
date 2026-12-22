# Task C-autocor-5 — role COURSE, certification AUTOCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/autocor.md`, `content/autocor/objectives.yaml` and `content/autocor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/autocor/course/chapters/<id>.en.md`, no `.fr.md`):

- `33-pyats-change-validation` — objectives: 3.4.1
- `34-tls-certificates` — objectives: 3.5.1
- `35-secure-coding` — objectives: 3.6.1
- `41-ai-assisted-development` — objectives: 4.1.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts autocor 33-pyats-change-validation 34-tls-certificates 35-secure-coding 41-ai-assisted-development`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/autocor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/autocor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

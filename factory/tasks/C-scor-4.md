# Task C-scor-4 — role COURSE, certification SCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/scor.md`, `content/scor/objectives.yaml` and `content/scor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/scor/course/chapters/<id>.en.md`, no `.fr.md`):

- `26-ftd-vpn` — objectives: 2.9.1, 2.10.1
- `31-cloud-models-frameworks` — objectives: 3.1.1, 3.2.1, 3.3.1
- `32-cloud-workload-security` — objectives: 3.4.1, 3.6.1
- `33-splunk-cloud-logging` — objectives: 3.5.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts scor 26-ftd-vpn 31-cloud-models-frameworks 32-cloud-workload-security 33-splunk-cloud-logging`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/scor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/scor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

**Defensive content only** (factory/BRIEF-CISCO.md, CCNA Cybersecurity rule, applied to SCOR): attacks, exploits and exfiltration techniques are explained so they can be recognized and stopped; no exploit code, working payloads or evasion instructions. Python, API and Splunk exhibits stay short and use documented calls only.

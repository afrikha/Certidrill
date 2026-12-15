# Task C-scor-7 — role COURSE, certification SCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/scor.md`, `content/scor/objectives.yaml` and `content/scor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/scor/course/chapters/<id>.en.md`, no `.fr.md`):

- `61-identity-compliance-duo` — objectives: 6.1.1, 6.2.1, 6.7.1
- `62-ise-dot1x-mab-coa` — objectives: 6.3.1, 6.4.1
- `63-exfiltration` — objectives: 6.5.1
- `64-xdr-siem-soar-splunk` — objectives: 6.6.1, 6.8.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts scor 61-identity-compliance-duo 62-ise-dot1x-mab-coa 63-exfiltration 64-xdr-siem-soar-splunk`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/scor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/scor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

**Defensive content only** (factory/BRIEF-CISCO.md, CCNA Cybersecurity rule, applied to SCOR): attacks, exploits and exfiltration techniques are explained so they can be recognized and stopped; no exploit code, working payloads or evasion instructions. Python, API and Splunk exhibits stay short and use documented calls only.

# Task C-dccor-7 — role COURSE, certification DCCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dccor.md`, `content/dccor/objectives.yaml` and `content/dccor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dccor/course/chapters/<id>.en.md`, no `.fr.md`):

- `44-poap-nexus-dashboard-intersight-powershell` — objectives: 4.2.3, 4.2.4, 4.2.5, 4.2.7
- `45-ai-networking` — objectives: 4.3.1
- `51-aaa-rbac` — objectives: 5.1.1, 5.2.1, 5.3.1
- `52-aci-contracts-microsegmentation` — objectives: 5.1.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dccor 44-poap-nexus-dashboard-intersight-powershell 45-ai-networking 51-aaa-rbac 52-aci-contracts-microsegmentation`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

NX-OS commands in ```` ```text ```` blocks with the device prompt (`N9K-1(config-if)#`); every command, keyword, feature name and default value checked on the Cisco Nexus 9000 NX-OS configuration guide or command reference for the release the profile names.

Current names and retired products: last bullet of `factory/profiles/dccor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/dccor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

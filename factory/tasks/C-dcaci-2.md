# Task C-dcaci-2 — role COURSE, certification DCACI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dcaci.md`, `content/dcaci/objectives.yaml` and `content/dcaci/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dcaci/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-tenant-application-profile-vrf` — objectives: 1.6.1, 1.6.2, 1.6.3
- `15-bridge-domain-epg` — objectives: 1.6.4, 1.6.5
- `16-contracts` — objectives: 1.6.6
- `17-endpoint-security-groups` — objectives: 1.6.7

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dcaci 14-tenant-application-profile-vrf 15-bridge-domain-epg 16-contracts 17-endpoint-security-groups`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Cisco ACI is configured on the APIC: describe GUI paths in prose (menu path in bold), REST payloads in ```` ```json ```` or ```` ```xml ```` blocks with real class names, and use the switch or APIC CLI only for `show`, `moquery` and `acidiag` commands in ```` ```text ```` blocks; every menu path, option, default value, class and command checked on the Cisco APIC guides for the release the profile names. No APIC CLI configuration mode (removed in 6.1(2)).

Current names and retired products: last bullet of `factory/profiles/dcaci.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcaci/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

Your private scratch folder: `/tmp/claude-0/s/941968283309/scratchpad/<task id>`. The 6.2(x) guides are split into one page per procedure: fetch and cite the sub-page. Read the "Points for the writers" of `factory/reports/A-dcaci.md` first. No git, no sub-agents, no model identifier in any file.

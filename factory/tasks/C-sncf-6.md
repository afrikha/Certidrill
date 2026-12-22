# Task C-sncf-6 — role COURSE, certification SNCF (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/sncf.md`, `content/sncf/objectives.yaml` and `content/sncf/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/sncf/course/chapters/<id>.en.md`, no `.fr.md`):

- `32-packet-capture-packet-tracer` — objectives: 3.3.1, 3.3.2
- `33-engine-debug-system-support-trace` — objectives: 3.3.3, 3.3.4
- `34-dashboards-reports-events` — objectives: 3.2.1, 3.4.1
- `35-device-management-tools` — objectives: 3.5.1, 3.5.2, 3.5.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts sncf 32-packet-capture-packet-tracer 33-engine-debug-system-support-trace 34-dashboards-reports-events 35-device-management-tools`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Threat Defense is configured in the Management Center: describe the steps in prose (option names in bold; menu paths only as a help, they changed in 10.0), and use the Threat Defense CLI only for `show`, `packet-tracer`, `capture` and `system support` commands in ```` ```text ```` blocks with the device prompt; every option, action, default value, limit and command checked on the Cisco 10.x guides or the Threat Defense command reference.

Current names and retired products: last bullet of `factory/profiles/sncf.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/sncf/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

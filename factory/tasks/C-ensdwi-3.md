# Task C-ensdwi-3 — role COURSE, certification ENSDWI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ensdwi.md`, `content/ensdwi/objectives.yaml` and `content/ensdwi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ensdwi/course/chapters/<id>.en.md`, no `.fr.md`):

- `32-data-plane-tloc-extension` — objectives: 3.2.1, 3.2.2, 3.2.3
- `33-omp-tlocs` — objectives: 3.3.1, 3.4.1
- `34-templates-service-routing` — objectives: 3.5.1, 3.5.2, 3.5.3, 3.5.4
- `35-multicast` — objectives: 3.6.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ensdwi 32-data-plane-tloc-extension 33-omp-tlocs 34-templates-service-routing 35-multicast`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ensdwi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/ensdwi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

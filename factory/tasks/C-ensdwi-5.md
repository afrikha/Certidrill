# Task C-ensdwi-5 — role COURSE, certification ENSDWI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ensdwi.md`, `content/ensdwi/objectives.yaml` and `content/ensdwi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ensdwi/course/chapters/<id>.en.md`, no `.fr.md`):

- `44-application-aware-routing` — objectives: 4.4.1
- `45-direct-internet-access` — objectives: 4.5.1
- `51-service-insertion-cloud-security` — objectives: 5.1.1, 5.3.1, 5.3.2
- `52-security-features` — objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5, 5.2.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ensdwi 44-application-aware-routing 45-direct-internet-access 51-service-insertion-cloud-security 52-security-features`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ensdwi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/ensdwi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

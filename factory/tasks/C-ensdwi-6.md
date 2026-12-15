# Task C-ensdwi-6 — role COURSE, certification ENSDWI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ensdwi.md`, `content/ensdwi/objectives.yaml` and `content/ensdwi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ensdwi/course/chapters/<id>.en.md`, no `.fr.md`):

- `53-qos` — objectives: 5.4.1, 5.4.2, 5.4.3, 5.4.4, 5.4.5, 5.4.6
- `54-appqoe` — objectives: 5.5.1, 5.5.2, 5.5.3, 5.5.4, 5.5.5, 5.5.6
- `61-authentication-monitoring-troubleshooting` — objectives: 6.1.1, 6.2.1
- `62-rest-api-software-images` — objectives: 6.3.1, 6.4.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ensdwi 53-qos 54-appqoe 61-authentication-monitoring-troubleshooting 62-rest-api-software-images`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ensdwi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/ensdwi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

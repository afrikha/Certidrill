# Task C-encor-7 — role COURSE, certification ENCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/encor.md`, `content/encor/objectives.yaml` and `content/encor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/encor/course/chapters/<id>.en.md`, no `.fr.md`):

- `53-rest-api-security` — objectives: 5.3.1
- `54-security-design` — objectives: 5.4.1, 5.4.2, 5.4.3, 5.4.4
- `61-python` — objectives: 6.1.1
- `62-json-yang` — objectives: 6.2.1, 6.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts encor 53-rest-api-security 54-security-design 61-python 62-json-yang`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/encor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/encor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

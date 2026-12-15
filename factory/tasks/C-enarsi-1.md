# Task C-enarsi-1 — role COURSE, certification ENARSI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/enarsi.md`, `content/enarsi/objectives.yaml` and `content/enarsi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/enarsi/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/enarsi.md)
- `11-administrative-distance-redistribution` — objectives: 1.1.1, 1.4.1
- `12-route-maps-loop-prevention-summarization` — objectives: 1.2.1, 1.3.1, 1.5.1
- `13-pbr-vrf-lite-bfd` — objectives: 1.6.1, 1.7.1, 1.8.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts enarsi 00-getting-started 11-administrative-distance-redistribution 12-route-maps-loop-prevention-summarization 13-pbr-vrf-lite-bfd`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/enarsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/enarsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

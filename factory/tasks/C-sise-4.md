# Task C-sise-4 — role COURSE, certification SISE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/sise.md`, `content/sise/objectives.yaml` and `content/sise/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/sise/course/chapters/<id>.en.md`, no `.fr.md`):

- `33-sponsor-guest-portals` — objectives: 3.3.1
- `41-profiler-services` — objectives: 4.1.1
- `42-profiler-probes` — objectives: 4.2.1
- `43-coa-endpoint-identity` — objectives: 4.3.1, 4.4.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts sise 33-sponsor-guest-portals 41-profiler-services 42-profiler-probes 43-coa-endpoint-identity`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/sise.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/sise/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

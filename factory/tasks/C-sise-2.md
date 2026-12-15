# Task C-sise-2 — role COURSE, certification SISE (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/sise.md`, `content/sise/objectives.yaml` and `content/sise/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/sise/course/chapters/<id>.en.md`, no `.fr.md`):

- `22-pki-mfa-local-stores` — objectives: 2.2.3, 2.2.4, 2.2.5
- `23-wireless-dot1x` — objectives: 2.3.1
- `24-wired-ibns2-host-modes` — objectives: 2.4.4
- `25-deployment-modes-mab` — objectives: 2.4.1, 2.4.2, 2.4.3, 2.5.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts sise 22-pki-mfa-local-stores 23-wireless-dot1x 24-wired-ibns2-host-modes 25-deployment-modes-mab`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/sise.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-15); before writing questions, grep the stems already in `content/sise/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

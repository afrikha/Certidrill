# Task C-ccna-auto-2 — role COURSE, certification CCNA-AUTO (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna-auto.md`, `content/ccna-auto/objectives.yaml` and `content/ccna-auto/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna-auto/course/chapters/<id>.en.md`, no `.fr.md`):

- `21-rest-requests-responses` — objectives: 2.1.1, 2.6.1, 2.8.1
- `22-response-codes-authentication` — objectives: 2.4.1, 2.5.1, 2.7.1
- `23-python-requests-webhooks` — objectives: 2.2.1, 2.3.1, 2.9.1
- `31-sdks-devnet-resources` — objectives: 3.1.1, 3.7.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna-auto 21-rest-requests-responses 22-response-codes-authentication 23-python-requests-webhooks 31-sdks-devnet-resources`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/ccna-auto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/ccna-auto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

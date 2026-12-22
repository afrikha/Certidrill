# Task C-autocor-6 — role COURSE, certification AUTOCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/autocor.md`, `content/autocor/objectives.yaml` and `content/autocor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/autocor/course/chapters/<id>.en.md`, no `.fr.md`):

- `42-ai-security-risks` — objectives: 4.2.1
- `43-fastmcp-server` — objectives: 4.3.1
- `44-conversational-agent` — objectives: 4.4.1
- `45-evaluating-ai-recommendations` — objectives: 4.5.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts autocor 42-ai-security-risks 43-fastmcp-server 44-conversational-agent 45-evaluating-ai-recommendations`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/autocor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/autocor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

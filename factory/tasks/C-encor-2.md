# Task C-encor-2 — role COURSE, certification ENCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/encor.md`, `content/encor/objectives.yaml` and `content/encor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/encor/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-qos` — objectives: 1.4.1
- `21-virtualization-lisp-vxlan` — objectives: 2.1.1, 2.1.2, 2.1.3, 2.3.1, 2.3.2
- `22-vrf-lite` — objectives: 2.2.1
- `23-gre-ipsec` — objectives: 2.2.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts encor 14-qos 21-virtualization-lisp-vxlan 22-vrf-lite 23-gre-ipsec`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/encor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-08); before writing questions, grep the stems already in `content/encor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

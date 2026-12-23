# Task C-cbrcor-3 — role COURSE, certification CBRCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/cbrcor.md`, `content/cbrcor/objectives.yaml` and `content/cbrcor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/cbrcor/course/chapters/<id>.en.md`, no `.fr.md`):

- `23-hardening-patching-services` — objectives: 2.5.1, 2.6.1, 2.7.1
- `24-segmentation-network-controls` — objectives: 2.8.1, 2.9.1
- `25-devsecops` — objectives: 2.10.1
- `26-data-loss-prevention` — objectives: 2.13.1, 2.14.1, 2.14.2, 2.14.3, 2.14.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts cbrcor 23-hardening-patching-services 24-segmentation-network-controls 25-devsecops 26-data-loss-prevention`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Show evidence as a real analyst sees it, in ```` ```text ```` blocks (log lines, events, tool output, rules, requests), only in layouts and with fields, options and event numbers seen on the tool's documentation; then say what it proves, what it does not prove and what to do next. Every step order, definition and default value checked on the standard or documentation it comes from.

**Defensive content only** (see the profile): recognize, investigate, preserve, contain, harden, automate, report. No working malicious code or complete payload, no method to attack, evade detection or destroy evidence, no way to exploit a named vulnerability, no real sample or live malicious address; invented hosts, users and hashes, documentation address ranges, `example.com` / `.net` / `.org`.

Current names and retired products: last bullet of `factory/profiles/cbrcor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/cbrcor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

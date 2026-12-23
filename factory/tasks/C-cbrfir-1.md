# Task C-cbrfir-1 — role COURSE, certification CBRFIR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/cbrfir.md`, `content/cbrfir/objectives.yaml` and `content/cbrfir/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/cbrfir/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/cbrfir.md)
- `11-root-cause-evidence` — objectives: 1.1.1
- `12-network-device-forensics` — objectives: 1.2.1
- `13-antiforensic-ttps` — objectives: 1.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts cbrfir 00-getting-started 11-root-cause-evidence 12-network-device-forensics 13-antiforensic-ttps`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Show evidence as a real analyst sees it, in ```` ```text ```` blocks (log lines, events, tool output, rules, requests), only in layouts and with fields, options and event numbers seen on the tool's documentation; then say what it proves, what it does not prove and what to do next. Every step order, definition and default value checked on the standard or documentation it comes from.

**Defensive content only** (see the profile): recognize, investigate, preserve, contain, harden, automate, report. No working malicious code or complete payload, no method to attack, evade detection or destroy evidence, no way to exploit a named vulnerability, no real sample or live malicious address; invented hosts, users and hashes, documentation address ranges, `example.com` / `.net` / `.org`.

Current names and retired products: last bullet of `factory/profiles/cbrfir.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/cbrfir/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

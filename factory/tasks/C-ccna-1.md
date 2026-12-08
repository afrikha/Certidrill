# Task C-ccna-1 — role COURSE, certification CCNA (associate)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ccna.md`, `content/ccna/objectives.yaml` and `content/ccna/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ccna/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/ccna.md)
- `11-interfaces-virtualization` — objectives: 1.1.1, 1.2.1
- `12-ipv4-addressing` — objectives: 1.3.1
- `13-ipv6-addressing` — objectives: 1.4.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ccna 00-getting-started 11-interfaces-virtualization 12-ipv4-addressing 13-ipv6-addressing`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

IOS XE commands in ```` ```text ```` blocks with the device prompt; every command, keyword and default value checked on the Cisco command reference or configuration guide.

Current names and retired products: last bullet of `factory/profiles/ccna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) with WebFetch (today is 2026-12-07); before writing questions, grep the stems already in `content/ccna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

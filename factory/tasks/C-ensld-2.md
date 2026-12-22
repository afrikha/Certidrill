# Task C-ensld-2 — role COURSE, certification ENSLD (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ensld.md`, `content/ensld/objectives.yaml` and `content/ensld/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ensld/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-ospf-design` — objectives: 1.4.1
- `15-bgp-policy-path-preference` — objectives: 1.5.1, 1.5.2, 1.5.3
- `16-bgp-scaling-load-sharing` — objectives: 1.5.4, 1.5.5
- `17-ipv6-migration` — objectives: 1.6.1, 1.6.2, 1.6.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ensld 14-ospf-design 15-bgp-policy-path-preference 16-bgp-scaling-load-sharing 17-ipv6-migration`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

This is a design course: for each technology say which requirement it meets, its limits, its cost and its failure modes, with a decision table and one worked example (requirements, options, choice, why the others fail). Use IOS XE extracts in ```` ```text ```` blocks only when a few lines make a design point; every command, limit, timer and default value checked on the Cisco configuration guide or design guide.

Current names and retired products: last bullet of `factory/profiles/ensld.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/ensld/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

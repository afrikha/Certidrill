# Task C-dcid-1 — role COURSE, certification DCID (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dcid.md`, `content/dcid/objectives.yaml` and `content/dcid/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dcid/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/dcid.md)
- `11-ai-concepts-hardware` — objectives: 1.1.1, 1.1.2, 1.1.3
- `12-ai-network-needs-sustainability` — objectives: 1.1.4, 1.1.5
- `13-rdma-rocev2-infiniband-ethernet` — objectives: 1.2.1, 1.2.2, 1.2.3, 1.2.4

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dcid 00-getting-started 11-ai-concepts-hardware 12-ai-network-needs-sustainability 13-rdma-rocev2-infiniband-ethernet`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

This is a data center design course: for each option say which requirement it meets, its limits, its cost in links, ports or operations and its failure modes, with a decision table and one worked example (requirements, options, choice, why the others fail a stated requirement). Use NX-OS, API or tool extracts in ```` ```text ```` or ```` ```json ```` blocks only when a few lines make a design point; every command, limit, timer and default value checked on the Cisco guide.

Read `factory/reports/A-dcid.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-27.md` (quotes marked [WF] or [WS]: check them on the page). DCCOR, DCACI and DCNAUTO teach how the functions work and how to configure them, DCAI teaches AI infrastructure, ENSLD campus and WAN design (grep `content/{dccor,dcaci,dcnauto,dcai,ensld}/`): stay on the choice, the sizing and its reason, and do not copy their text or their questions. A stem states the requirements; the right answer meets all of them, and each wrong one fails a requirement that the stem states, not a preference. A calculation has every figure in the stem or exhibit and one possible reading; redo it before you save. Models, port counts and speeds are given when they decide, never to be remembered. UCS: use the UCS Manager and UCS Central words of the exam topics (service profile, templates, global and local policies) and give the Intersight equivalent; never propose UCS 6400 fabric interconnects, B-Series, HyperFlex or FCIP for a new design. No vendor performance claim as a fact. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcid.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/dcid/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

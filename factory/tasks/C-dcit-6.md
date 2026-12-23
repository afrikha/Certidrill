# Task C-dcit-6 — role COURSE, certification DCIT (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dcit.md`, `content/dcit/objectives.yaml` and `content/dcit/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dcit/course/chapters/<id>.en.md`, no `.fr.md`):

- `34-zoning-device-alias-cfs` — objectives: 3.2.2, 3.2.3, 3.2.4
- `41-eem-scheduler-shells` — objectives: 4.1.1, 4.1.2, 4.2.1
- `42-rest-json-xml-python` — objectives: 4.2.2, 4.2.3, 4.2.4
- `43-ansible-terraform` — objectives: 4.2.5, 4.2.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dcit 34-zoning-device-alias-cfs 41-eem-scheduler-shells 42-rest-json-xml-python 43-ansible-terraform`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

This is a troubleshooting course: each section gives the normal state in two or three sentences, then a table symptom / evidence / cause / fix, and at least one worked case that goes from the symptom to the proof. Every command, field, state, message and default value checked on the Cisco guide or technical note.

Read `factory/reports/A-dcit.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-26.md` (quotes marked [WF] or [WS]: check them on the page). DCCOR, DCACI, DCNAUTO and DCAI teach how the functions work and how to configure them (grep `content/{dccor,dcaci,dcnauto,dcai}/`): start from a symptom, and do not copy their text or their questions. The evidence decides: a line of the output, fault, log, configuration or API answer proves the right cause and excludes each wrong one, and every value of an exhibit agrees with the others. Field names, states, messages and error codes are the ones that the documentation prints: if no page shows an output, describe the finding in prose. NX-OS, MDS and APIC show commands in ```` ```text ```` blocks with the device prompt (`N9K-1#`, `MDS-1#`, `Leaf101#`); APIC, UCS Manager, Intersight and Nexus Dashboard are described in prose with option names in bold, without a menu path that decides. UCS: use the UCS Manager words of the exam topics and give the Intersight Managed Mode equivalent; a question says which mode the domain uses when the answer depends on it. Hardware pairs come with the deciding compatibility fact in the stem. No FCoE, no FEX. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcit.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/dcit/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

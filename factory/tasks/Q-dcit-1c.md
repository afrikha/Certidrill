# Task Q-dcit-1c — role QUESTIONS, certification DCIT, domain `network`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/dcit.md`.

Write **60 standalone questions** (no case study, no series) in `content/dcit/questions/network/`, id prefix **`dcit-1c-`**:

- `1.4.2`: 13 questions
- `1.4.3`: 10 questions
- `1.4.4`: 13 questions
- `1.4.5`: 12 questions
- `1.4.6`: 12 questions

Type mix for the batch (approximate): single 44, multi 10, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `dcit-1a-`, `dcit-1b-` (other objectives).
Check: `CERT=dcit npx tsx factory/validate.ts --prefix dcit-1c-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-dcit.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-26.md` (quotes marked [WF] or [WS]: check them on the page). DCCOR, DCACI, DCNAUTO and DCAI teach how the functions work and how to configure them (grep `content/{dccor,dcaci,dcnauto,dcai}/`): start from a symptom, and do not copy their text or their questions. The evidence decides: a line of the output, fault, log, configuration or API answer proves the right cause and excludes each wrong one, and every value of an exhibit agrees with the others. Field names, states, messages and error codes are the ones that the documentation prints: if no page shows an output, describe the finding in prose. NX-OS, MDS and APIC show commands in ```` ```text ```` blocks with the device prompt (`N9K-1#`, `MDS-1#`, `Leaf101#`); APIC, UCS Manager, Intersight and Nexus Dashboard are described in prose with option names in bold, without a menu path that decides. UCS: use the UCS Manager words of the exam topics and give the Intersight Managed Mode equivalent; a question says which mode the domain uses when the answer depends on it. Hardware pairs come with the deciding compatibility fact in the stem. No FCoE, no FEX. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcit.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/dcit/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

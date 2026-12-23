# Task Q-dcid-1a — role QUESTIONS, certification DCID, domain `network`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/dcid.md`.

Write **50 standalone questions** (no case study, no series) in `content/dcid/questions/network/`, id prefix **`dcid-1a-`**:

- `1.1.1`: 5 questions
- `1.1.2`: 7 questions
- `1.1.3`: 7 questions
- `1.1.4`: 9 questions
- `1.1.5`: 4 questions
- `1.2.1`: 10 questions
- `1.2.2`: 8 questions

Type mix for the batch (approximate): single 36, multi 8, dragdrop 3, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `dcid-1b-`, `dcid-1c-`, `dcid-1d-`, `dcid-1e-` (other objectives).
Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-1a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-dcid.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-27.md` (quotes marked [WF] or [WS]: check them on the page). DCCOR, DCACI and DCNAUTO teach how the functions work and how to configure them, DCAI teaches AI infrastructure, ENSLD campus and WAN design (grep `content/{dccor,dcaci,dcnauto,dcai,ensld}/`): stay on the choice, the sizing and its reason, and do not copy their text or their questions. A stem states the requirements; the right answer meets all of them, and each wrong one fails a requirement that the stem states, not a preference. A calculation has every figure in the stem or exhibit and one possible reading; redo it before you save. Models, port counts and speeds are given when they decide, never to be remembered. UCS: use the UCS Manager and UCS Central words of the exam topics (service profile, templates, global and local policies) and give the Intersight equivalent; never propose UCS 6400 fabric interconnects, B-Series, HyperFlex or FCIP for a new design. No vendor performance claim as a fact. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcid.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/dcid/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

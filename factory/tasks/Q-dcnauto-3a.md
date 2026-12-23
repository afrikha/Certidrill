# Task Q-dcnauto-3a — role QUESTIONS, certification DCNAUTO, domain `programmability`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/dcnauto.md`.

Write **54 standalone questions** (no case study, no series) in `content/dcnauto/questions/programmability/`, id prefix **`dcnauto-3a-`**:

- `3.1.1`: 31 questions
- `3.2.1`: 23 questions

Type mix for the batch (approximate): single 39, multi 9, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `dcnauto-3b-`, `dcnauto-3c-`, `dcnauto-3d-` (other objectives).
Check: `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-3a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-dcnauto.md` (facts checked, pages that contradict themselves, sources) and the names and versions of `factory/reports/R-cisco-20.md` first. AUTOCOR, ENAUTO, DCCOR and DCACI already teach some of these subjects on other platforms (grep `content/{autocor,enauto,dccor,dcaci}/`): stay on NX-OS, Nexus Dashboard and ACI, and do not copy their text or their questions. Run every Python script, Jinja2 template and shell command that can run without a device, in your scratch folder, and paste the real output; check playbooks and HCL against the module or resource page. The Terraform Registry only renders with JavaScript: read it with the pre-installed Chromium (Playwright), or read the provider documentation on github.com/CiscoDevNet. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcnauto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcnauto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

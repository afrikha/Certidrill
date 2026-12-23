# Task Q-ssca-1b — role QUESTIONS, certification SSCA, domain `concepts`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/ssca.md`.

Write **35 standalone questions** (no case study, no series) in `content/ssca/questions/concepts/`, id prefix **`ssca-1b-`**:

- `1.3.3`: 4 questions
- `1.3.4`: 5 questions
- `1.4.1`: 5 questions
- `1.4.2`: 3 questions
- `1.4.3`: 4 questions
- `1.5.1`: 6 questions
- `1.6.1`: 8 questions

Type mix for the batch (approximate): single 25, multi 6, dragdrop 2, ordering 1.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `ssca-1a-` (other objectives).
Check: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-1b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-ssca.md` first (facts checked, doubts, which chapter owns a shared subject) and the names and versions of `factory/reports/R-cisco-22.md` (quotes marked [WF] or [WS]: check them on the page). SCOR and SISE teach the basics of cloud security, SSE, Duo, certificates and posture (grep `content/{scor,sise}/`): go to the configuration of each function, and do not copy their text or their questions. Secure Access, Duo, Secure Workload, XDR and Splunk are configured in a GUI: describe the steps in prose with option names in bold, without depending on a menu path, a licence name or a product version; show settings, rules, logs and reports as small tables with documented fields only. Defensive content only: no working phishing or exploit material. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/ssca.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/ssca/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

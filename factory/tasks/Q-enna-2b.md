# Task Q-enna-2b — role QUESTIONS, certification ENNA, domain `collection`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/enna.md`.

Write **42 standalone questions** (no case study, no series) in `content/enna/questions/collection/`, id prefix **`enna-2b-`**:

- `2.3.1`: 18 questions
- `2.3.2`: 13 questions
- `2.3.3`: 11 questions

Type mix for the batch (approximate): single 31, multi 7, dragdrop 3, ordering 1.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `enna-2a-`, `enna-2c-`, `enna-2d-` (other objectives).
Check: `CERT=enna npx tsx factory/validate.ts --prefix enna-2b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-enna.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions and retired items of `factory/reports/R-cisco-24.md`. ENCOR, ENSDWI and ENAUTO teach IP SLA, NetFlow, SD-WAN monitoring and platform APIs (grep `content/{encor,ensdwi,enauto}/`): stay on network assurance, and do not copy their text or their questions. ThousandEyes and the other platforms are configured in a GUI: describe the steps in prose with option names in bold, without depending on a menu path, a price, a licence or a unit consumption; show test results, path visualizations, waterfalls, alert rules and dashboards as small tables with documented fields only, and IOS XE commands in ```` ```text ```` blocks with the device prompt where a topic needs them. A diagnosis must follow from the data shown: every metric that decides is in the stem or exhibit, and the figures agree with each other (loss, latency, jitter, phases of a waterfall, number of agents and rounds). Never write that a ThousandEyes test supports digest authentication or that ThousandEyes raises an alert on syslog. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/enna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/enna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

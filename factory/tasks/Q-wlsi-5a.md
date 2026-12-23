# Task Q-wlsi-5a — role QUESTIONS, certification WLSI, domain `advlocation`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/wlsi.md`.

Write **37 standalone questions** (no case study, no series) in `content/wlsi/questions/advlocation/`, id prefix **`wlsi-5a-`**:

- `5.1.1`: 6 questions
- `5.1.2`: 4 questions
- `5.1.3`: 4 questions
- `5.1.4`: 6 questions
- `5.1.5`: 8 questions
- `5.2.1`: 9 questions

Type mix for the batch (approximate): single 27, multi 6, dragdrop 3, ordering 1.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `wlsi-5b-` (other objectives).
Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-5a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-wlsi.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-29.md` (quotes marked [WF], [WS], [LM] or [TOC]: check them on the page). WLCOR, written in the same wave, is the core exam (see `content/wlcor/course/course.yaml` and its plan for what it owns); SISE teaches ISE, ENCOR teaches QoS, multicast and CoPP on switches (grep `content/{wlcor,sise,encor}/`): go to the implementation on a wireless network, and do not copy their text or their questions. The controller is a Catalyst 9800 with IOS XE (17.18 syntax, in ```` ```text ```` blocks with the prompt `WLC-1#`). Many support notes and most pages of Cisco's learning matrix are AireOS: take the principle, never the command or the screen. ISE, Catalyst Center, CMX and Cisco Spaces are described in prose with option names in bold, without a menu path that decides. A question says the switching mode, the authentication mode and the platform when the answer depends on them, and gives the mapping table when a QoS value decides. Presence, captive portals and social sign-in are taught on Cisco Spaces, never on CMX. No licence tier, no pair of releases, no 9800 CoPP command that no Cisco page gives. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/wlsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/wlsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

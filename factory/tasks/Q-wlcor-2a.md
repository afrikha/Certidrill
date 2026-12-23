# Task Q-wlcor-2a — role QUESTIONS, certification WLCOR, domain `standards`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/wlcor.md`.

Write **60 standalone questions** (no case study, no series) in `content/wlcor/questions/standards/`, id prefix **`wlcor-2a-`**:

- `2.1.1`: 9 questions
- `2.1.2`: 8 questions
- `2.1.3`: 7 questions
- `2.2.1`: 12 questions
- `2.2.2`: 11 questions
- `2.2.3`: 13 questions

Type mix for the batch (approximate): single 44, multi 10, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `wlcor-2b-` (other objectives).
Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-2a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-wlcor.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-28.md` (quotes marked [WF], [WS] or [TOC]: check them on the page). CCNA teaches the basics of Wi-Fi, SISE teaches 802.1X and the guest portals of ISE, ENCOR and ENAUTO teach Python, NETCONF and platform APIs (grep `content/{ccna,sise,encor,enauto}/`): stay on the wireless side, and do not copy their text or their questions. Name the platform in each question: a Catalyst 9800 with IOS XE (17.18 syntax, in ```` ```text ```` blocks with the prompt `WLC-1#`) or the Meraki dashboard (prose, option names in bold, without a menu path that decides). RF calculations: every value is in the stem or exhibit, one possible reading, recomputed with a short script. A regulatory limit always comes with its country, band and class of access point. The model of a controller or access point, a recommended release, a licence or a price never decides. No AireOS, no Prime Infrastructure, no embedded controller on access points. Never ask which feature is called AI Analytics or AI Operations. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/wlcor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/wlcor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

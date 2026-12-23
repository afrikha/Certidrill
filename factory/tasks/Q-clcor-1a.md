# Task Q-clcor-1a — role QUESTIONS, certification CLCOR, domain `design`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/clcor.md`.

Write **59 standalone questions** (no case study, no series) in `content/clcor/questions/design/`, id prefix **`clcor-1a-`**:

- `1.1.1`: 7 questions
- `1.1.2`: 6 questions
- `1.1.3`: 9 questions
- `1.1.4`: 7 questions
- `1.1.5`: 8 questions
- `1.1.6`: 6 questions
- `1.1.7`: 7 questions
- `1.1.8`: 9 questions

Type mix for the batch (approximate): single 43, multi 10, dragdrop 4, ordering 2.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `clcor-1b-`, `clcor-1c-` (other objectives).
Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-1a-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-clcor.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-30.md` (quotes marked [WS], [LM], [TOC] or [S]: check them on the page). The reader has the CCNA level in networking and has never seen telephony: a term of telephony is defined where it first appears (chapter 11 owns the general vocabulary). CCNA teaches DHCP, DNS, NTP and voice VLANs, ENCOR teaches QoS, CCNA Automation REST and webhooks (grep `content/{ccna,encor,ccna-auto}/`): stay on what collaboration adds, and do not copy their text or their questions. Each question names its world: on premises (Cisco Unified Communications Manager 15, written Unified CM; Unity Connection 15; IOS XE gateway or CUBE) or cloud (Webex Calling, Control Hub). Administration pages are described in prose with option names in bold, without a menu path that decides; IOS XE extracts, SIP messages and SDP go in ```` ```text ```` blocks, with example.com names, documentation addresses and fictitious numbers (for example +1 555 0100 to 0199). A question on digit analysis lists every pattern, its partition and the CSS that decide, with one possible reading. A rule on ties between partitions, on two objects that Cisco doesn't document, or on an old design guide needs a page that opens today; otherwise leave it out. A calculation of bandwidth, erlangs or cluster size has every figure in the stem or exhibit; redo it with a short script. No SRST, Skinny, Jabber or H.323; MGCP in one sentence at most. No Webex limit, licence, price, phone model, sizing figure to remember, or date of the client authentication change in certificates. Toll fraud on Webex Calling is outgoing permissions, digit patterns and authorization codes, not spam indication. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/clcor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/clcor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

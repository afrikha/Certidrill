# Task Q-clhct-6b — role QUESTIONS, certification CLHCT, domain `security`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/clhct.md`.

Write **32 standalone questions** (no case study, no series) in `content/clhct/questions/security/`, id prefix **`clhct-6b-`**:

- `6.2.2`: 7 questions
- `6.2.3`: 4 questions
- `6.2.4`: 4 questions
- `6.2.5`: 3 questions
- `6.3.1`: 14 questions

Type mix for the batch (approximate): single 23, multi 5, dragdrop 2, ordering 1.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `clhct-6a-` (other objectives).
Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-6b-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Read `factory/reports/A-clhct.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-31.md` (quotes marked [WS], [LM] or [TOC]: check them on the page). CLCOR, written in the same wave, is the core exam (see `content/clcor/course/course.yaml` and its chapters 41 to 43 and 51 to 58 for what it owns); CCNA Automation teaches REST and webhooks, SSCA teaches SAML and SCIM (grep `content/{clcor,ccna-auto,ssca}/`): start where they stop, and do not copy their text or their questions. Control Hub and the portals are described in prose with option names in bold, without a menu path that decides: these pages change every month. Local Gateway extracts (IOS XE 17.18 syntax, only commands seen on the Webex or CUBE guide), SIP messages, API requests and JSON go in fenced blocks (```` ```text ````, ```` ```http ````, ```` ```json ````, ```` ```javascript ```` for macros), with example.com names, documentation addresses, fictitious numbers (for example +1 555 0100 to 0199) and `<token>` in place of any credential. A troubleshooting question gives the evidence that decides (setting, status, call record, message, figure with its threshold) and has one possible cause. An API request is written only as the current developer page shows it (method, path, required fields, scopes): the request tables need a browser that walks the shadow DOM (Playwright is installed); if you can't read a field, don't use it. No limit, licence, price, language list or release date of a Webex function decides. AI functions: what they do and what an administrator controls. No Expressway mobile and remote access, Jabber, Meeting Server, Video Mesh, Dedicated Instance, H.323, Unified SRST (one sentence of contrast), AXL or UDS. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/clhct.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/clhct/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

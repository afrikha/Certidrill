# Task C-clhct-1 — role COURSE, certification CLHCT (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/clhct.md`, `content/clhct/objectives.yaml` and `content/clhct/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/clhct/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/clhct.md)
- `11-sso-saml` — objectives: 1.1.1
- `12-directory-synchronization` — objectives: 1.2.1
- `13-hybrid-calendar` — objectives: 1.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts clhct 00-getting-started 11-sso-saml 12-directory-synchronization 13-hybrid-calendar`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-clhct.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-31.md` (quotes marked [WS], [LM] or [TOC]: check them on the page). CLCOR, written in the same wave, is the core exam (see `content/clcor/course/course.yaml` and its chapters 41 to 43 and 51 to 58 for what it owns); CCNA Automation teaches REST and webhooks, SSCA teaches SAML and SCIM (grep `content/{clcor,ccna-auto,ssca}/`): start where they stop, and do not copy their text or their questions. Control Hub and the portals are described in prose with option names in bold, without a menu path that decides: these pages change every month. Local Gateway extracts (IOS XE 17.18 syntax, only commands seen on the Webex or CUBE guide), SIP messages, API requests and JSON go in fenced blocks (```` ```text ````, ```` ```http ````, ```` ```json ````, ```` ```javascript ```` for macros), with example.com names, documentation addresses, fictitious numbers (for example +1 555 0100 to 0199) and `<token>` in place of any credential. A troubleshooting question gives the evidence that decides (setting, status, call record, message, figure with its threshold) and has one possible cause. An API request is written only as the current developer page shows it (method, path, required fields, scopes): the request tables need a browser that walks the shadow DOM (Playwright is installed); if you can't read a field, don't use it. No limit, licence, price, language list or release date of a Webex function decides. AI functions: what they do and what an administrator controls. No Expressway mobile and remote access, Jabber, Meeting Server, Video Mesh, Dedicated Instance, H.323, Unified SRST (one sentence of contrast), AXL or UDS. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/clhct.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/clhct/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

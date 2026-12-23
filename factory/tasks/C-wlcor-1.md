# Task C-wlcor-1 — role COURSE, certification WLCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/wlcor.md`, `content/wlcor/objectives.yaml` and `content/wlcor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/wlcor/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/wlcor.md)
- `11-radio-wave-propagation` — objectives: 1.1.1
- `12-rf-mathematics` — objectives: 1.3.1
- `13-signal-strength-client-devices` — objectives: 1.2.1, 1.2.3

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts wlcor 00-getting-started 11-radio-wave-propagation 12-rf-mathematics 13-signal-strength-client-devices`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-wlcor.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-28.md` (quotes marked [WF], [WS] or [TOC]: check them on the page). CCNA teaches the basics of Wi-Fi, SISE teaches 802.1X and the guest portals of ISE, ENCOR and ENAUTO teach Python, NETCONF and platform APIs (grep `content/{ccna,sise,encor,enauto}/`): stay on the wireless side, and do not copy their text or their questions. Name the platform in each question: a Catalyst 9800 with IOS XE (17.18 syntax, in ```` ```text ```` blocks with the prompt `WLC-1#`) or the Meraki dashboard (prose, option names in bold, without a menu path that decides). RF calculations: every value is in the stem or exhibit, one possible reading, recomputed with a short script. A regulatory limit always comes with its country, band and class of access point. The model of a controller or access point, a recommended release, a licence or a price never decides. No AireOS, no Prime Infrastructure, no embedded controller on access points. Never ask which feature is called AI Analytics or AI Operations. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/wlcor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/wlcor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

# Task C-wlsi-1 — role COURSE, certification WLSI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/wlsi.md`, `content/wlsi/objectives.yaml` and `content/wlsi/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/wlsi/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/wlsi.md)
- `11-switching-operating-modes` — objectives: 1.1.1
- `12-site-tags-roaming-image-upgrade` — objectives: 1.2.1, 1.2.4
- `13-fault-tolerance-split-tunneling` — objectives: 1.2.2

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts wlsi 00-getting-started 11-switching-operating-modes 12-site-tags-roaming-image-upgrade 13-fault-tolerance-split-tunneling`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-wlsi.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-29.md` (quotes marked [WF], [WS], [LM] or [TOC]: check them on the page). WLCOR, written in the same wave, is the core exam (see `content/wlcor/course/course.yaml` and its plan for what it owns); SISE teaches ISE, ENCOR teaches QoS, multicast and CoPP on switches (grep `content/{wlcor,sise,encor}/`): go to the implementation on a wireless network, and do not copy their text or their questions. The controller is a Catalyst 9800 with IOS XE (17.18 syntax, in ```` ```text ```` blocks with the prompt `WLC-1#`). Many support notes and most pages of Cisco's learning matrix are AireOS: take the principle, never the command or the screen. ISE, Catalyst Center, CMX and Cisco Spaces are described in prose with option names in bold, without a menu path that decides. A question says the switching mode, the authentication mode and the platform when the answer depends on them, and gives the mapping table when a QoS value decides. Presence, captive portals and social sign-in are taught on Cisco Spaces, never on CMX. No licence tier, no pair of releases, no 9800 CoPP command that no Cisco page gives. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/wlsi.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/wlsi/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

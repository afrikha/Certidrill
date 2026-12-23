# Task C-clcor-1 — role COURSE, certification CLCOR (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/clcor.md`, `content/clcor/objectives.yaml` and `content/clcor/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/clcor/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/clcor.md)
- `11-telephony-deployment-offerings` — objectives: 1.1.1
- `12-codecs-bandwidth-sizing` — objectives: 1.1.4, 1.1.3, 1.1.2
- `13-availability-recovery-upgrade` — objectives: 1.1.5, 1.1.6, 1.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts clcor 00-getting-started 11-telephony-deployment-offerings 12-codecs-bandwidth-sizing 13-availability-recovery-upgrade`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-clcor.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions, retired products and guide list of `factory/reports/R-cisco-30.md` (quotes marked [WS], [LM], [TOC] or [S]: check them on the page). The reader has the CCNA level in networking and has never seen telephony: a term of telephony is defined where it first appears (chapter 11 owns the general vocabulary). CCNA teaches DHCP, DNS, NTP and voice VLANs, ENCOR teaches QoS, CCNA Automation REST and webhooks (grep `content/{ccna,encor,ccna-auto}/`): stay on what collaboration adds, and do not copy their text or their questions. Each question names its world: on premises (Cisco Unified Communications Manager 15, written Unified CM; Unity Connection 15; IOS XE gateway or CUBE) or cloud (Webex Calling, Control Hub). Administration pages are described in prose with option names in bold, without a menu path that decides; IOS XE extracts, SIP messages and SDP go in ```` ```text ```` blocks, with example.com names, documentation addresses and fictitious numbers (for example +1 555 0100 to 0199). A question on digit analysis lists every pattern, its partition and the CSS that decide, with one possible reading. A rule on ties between partitions, on two objects that Cisco doesn't document, or on an old design guide needs a page that opens today; otherwise leave it out. A calculation of bandwidth, erlangs or cluster size has every figure in the stem or exhibit; redo it with a short script. No SRST, Skinny, Jabber or H.323; MGCP in one sentence at most. No Webex limit, licence, price, phone model, sizing figure to remember, or date of the client authentication change in certificates. Toll fraud on Webex Calling is outgoing permissions, digit patterns and authorization codes, not spam indication. If a site refuses access, don't work around it: use another accepted source and note it. 

Current names and retired products: last bullet of `factory/profiles/clcor.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-23); before writing questions, grep the stems already in `content/clcor/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

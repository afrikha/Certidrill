# Task C-enna-1 — role COURSE, certification ENNA (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/enna.md`, `content/enna/objectives.yaml` and `content/enna/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/enna/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/enna.md)
- `11-agent-types-placement` — objectives: 1.1.1, 1.2.1
- `12-active-passive-monitoring-baselines` — objectives: 1.3.1, 1.6.1
- `13-wan-insights` — objectives: 1.4.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts enna 00-getting-started 11-agent-types-placement 12-active-passive-monitoring-baselines 13-wan-insights`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Read `factory/reports/A-enna.md` first (facts checked, doubts, which chapter owns a shared subject) and the names, versions and retired items of `factory/reports/R-cisco-24.md`. ENCOR, ENSDWI and ENAUTO teach IP SLA, NetFlow, SD-WAN monitoring and platform APIs (grep `content/{encor,ensdwi,enauto}/`): stay on network assurance, and do not copy their text or their questions. ThousandEyes and the other platforms are configured in a GUI: describe the steps in prose with option names in bold, without depending on a menu path, a price, a licence or a unit consumption; show test results, path visualizations, waterfalls, alert rules and dashboards as small tables with documented fields only, and IOS XE commands in ```` ```text ```` blocks with the device prompt where a topic needs them. A diagnosis must follow from the data shown: every metric that decides is in the stem or exhibit, and the figures agree with each other (loss, latency, jitter, phases of a waterfall, number of agents and rounds). Never write that a ThousandEyes test supports digest authentication or that ThousandEyes raises an alert on syslog. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/enna.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/enna/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

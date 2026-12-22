# Task C-dcai-1 — role COURSE, certification DCAI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dcai.md`, `content/dcai/objectives.yaml` and `content/dcai/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dcai/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/dcai.md)
- `11-ai-workload-types` — objectives: 1.1.1, 1.1.2, 1.1.3, 1.1.4
- `12-lifecycle-use-cases-infrastructure-types` — objectives: 1.2.1, 1.3.1, 1.4.1, 1.4.2, 1.4.3, 1.4.4
- `13-network-storage-components` — objectives: 1.5.1, 1.5.6

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dcai 00-getting-started 11-ai-workload-types 12-lifecycle-use-cases-infrastructure-types 13-network-storage-components`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-dcai.md` first (facts checked, pages that disagree, points for the writers) and the names and versions of `factory/reports/R-cisco-21.md`. DCCOR already teaches the basics of AI networking, UCS and Intersight (grep `RoCE`, `Intersight` in `content/dccor/`): go further, and do not copy its text or its questions. Recompute every throughput, capacity, power and PUE figure with a short script (bits and bytes, decimal and binary units), and give in the stem or exhibit every figure that decides. The Intersight Help Center only renders with JavaScript, in the shadow DOM: read it with the pre-installed Chromium (Playwright). If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcai.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcai/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

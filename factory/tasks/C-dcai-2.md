# Task C-dcai-2 — role COURSE, certification DCAI (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dcai.md`, `content/dcai/objectives.yaml` and `content/dcai/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dcai/course/chapters/<id>.en.md`, no `.fr.md`):

- `14-compute-gpus-nvlink` — objectives: 1.5.2
- `15-containers-orchestration-monitoring` — objectives: 1.5.3, 1.5.4, 1.5.5
- `16-cisco-ai-solutions` — objectives: 1.6.1, 1.6.2, 1.6.3
- `21-network-bandwidth-latency` — objectives: 2.1.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dcai 14-compute-gpus-nvlink 15-containers-orchestration-monitoring 16-cisco-ai-solutions 21-network-bandwidth-latency`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Read `factory/reports/A-dcai.md` first (facts checked, pages that disagree, points for the writers) and the names and versions of `factory/reports/R-cisco-21.md`. DCCOR already teaches the basics of AI networking, UCS and Intersight (grep `RoCE`, `Intersight` in `content/dccor/`): go further, and do not copy its text or its questions. Recompute every throughput, capacity, power and PUE figure with a short script (bits and bytes, decimal and binary units), and give in the stem or exhibit every figure that decides. The Intersight Help Center only renders with JavaScript, in the shadow DOM: read it with the pre-installed Chromium (Playwright). If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcai.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcai/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

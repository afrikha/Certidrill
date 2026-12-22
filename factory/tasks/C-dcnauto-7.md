# Task C-dcnauto-7 — role COURSE, certification DCNAUTO (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/dcnauto.md`, `content/dcnauto/objectives.yaml` and `content/dcnauto/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/dcnauto/course/chapters/<id>.en.md`, no `.fr.md`):

- `45-health-data-python` — objectives: 4.6.1
- `46-linux-container-networking` — objectives: 4.7.1
- `51-ai-assisted-code-risks` — objectives: 5.1.1, 5.2.1
- `52-ai-agents-integration` — objectives: 5.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts dcnauto 45-health-data-python 46-linux-container-networking 51-ai-assisted-code-risks 52-ai-agents-integration`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

NX-OS commands in ```` ```text ```` blocks with the device prompt (`N9K-1(config-if)#`); every command, keyword, feature name and default value checked on the Cisco Nexus 9000 NX-OS configuration guide or command reference for the release the profile names.

Read `factory/reports/A-dcnauto.md` (facts checked, pages that contradict themselves, sources) and the names and versions of `factory/reports/R-cisco-20.md` first. AUTOCOR, ENAUTO, DCCOR and DCACI already teach some of these subjects on other platforms (grep `content/{autocor,enauto,dccor,dcaci}/`): stay on NX-OS, Nexus Dashboard and ACI, and do not copy their text or their questions. Run every Python script, Jinja2 template and shell command that can run without a device, in your scratch folder, and paste the real output; check playbooks and HCL against the module or resource page. The Terraform Registry only renders with JavaScript: read it with the pre-installed Chromium (Playwright), or read the provider documentation on github.com/CiscoDevNet. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/dcnauto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/dcnauto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

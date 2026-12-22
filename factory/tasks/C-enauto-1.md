# Task C-enauto-1 — role COURSE, certification ENAUTO (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/enauto.md`, `content/enauto/objectives.yaml` and `content/enauto/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/enauto/course/chapters/<id>.en.md`, no `.fr.md`):

- `00-getting-started` — objectives: (none: exam format, how to read questions, confusing pairs, study plan — model: content/az-900/course/chapters/00-getting-started.*, adapted to this exam using factory/profiles/enauto.md)
- `11-yang-models-netconf-restconf` — objectives: 1.1.1, 1.2.1, 1.5.1
- `12-json-xml-payloads` — objectives: 1.3.1, 1.4.1
- `21-netmiko` — objectives: 2.1.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts enauto 00-getting-started 11-yang-models-netconf-restconf 12-json-xml-payloads 21-netmiko`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Every command, option, API call and default value (IOS XE, Windows, macOS, Linux, Python, Ansible, security tools…) checked on its official documentation.

Current names and retired products: last bullet of `factory/profiles/enauto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/enauto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

**Sources for this exam (orchestrator, 2026-12-22).** This session has no access to the GitHub repositories of `catalystcenter-ansible`, `ansible-ise`, the `catalystwan` collections and pyang: do not fetch or cite them, by any route (no raw files, no copies). Use instead:
- Catalyst Center with Ansible: the versioned pages `https://docs.ansible.com/ansible/11/collections/cisco/dnac/` (modules of `cisco.dnac`) and the Catalyst Center API pages. Say once, where it matters, that `cisco.dnac` is deprecated in favour of `cisco.catalystcenter`; do not state option names of `cisco.catalystcenter` modules that you could not read, and make no answer depend on which of the two collections is installed. ISE: `https://docs.ansible.com/ansible/11/collections/cisco/ise/`. Meraki: `https://docs.ansible.com/projects/ansible/latest/collections/cisco/meraki/`. SD-WAN Manager: its REST API (`ansible.builtin.uri`).
- Catalyst Center with Python: `https://catalystcentersdk.readthedocs.io/en/latest/`. Netmiko: `https://ktbyers.github.io/netmiko/`. Jinja: `https://jinja.palletsprojects.com/`. ThousandEyes: `https://docs.thousandeyes.com/` and developer.cisco.com.
- pyang trees: RFC 8340 and the `pyang` package from PyPI (install it in your scratch folder with `pip install --target`), run on published YANG models; YANG Suite: developer.cisco.com and www.cisco.com pages.
- XML and Jinja code blocks use `text` fences (the validator accepts neither `xml` nor `jinja`).
Your private scratch folder: `/tmp/claude-0/s/941968283309/scratchpad/<task id>`. No git, no sub-agents, no model identifier in any file.

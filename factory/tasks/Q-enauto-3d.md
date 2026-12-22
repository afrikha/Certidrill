# Task Q-enauto-3d — role QUESTIONS, certification ENAUTO, domain `controller`

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role QUESTIONS) and `factory/profiles/enauto.md`.

Write **34 standalone questions** (no case study, no series) in `content/enauto/questions/controller/`, id prefix **`enauto-3d-`**:

- `3.4.1`: 34 questions

Type mix for the batch (approximate): single 25, multi 6, dragdrop 2, ordering 1.
Difficulty mix: easy 25 %, medium 50 %, hard 25 %.
Other batches of this domain, written at the same time: `enauto-3a-`, `enauto-3b-`, `enauto-3c-`, `enauto-3e-`, `enauto-3f-` (other objectives).
Check: `CERT=enauto npx tsx factory/validate.ts --prefix enauto-3d-` → `0 problem(s)`.

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Types: `single` (4 options), `multi` ("Choose two."/"Choose three.", 5 options for two answers, 6 for three), `dragdrop` (matching) and `ordering`, all scored all or nothing: no per-element scoring NOTE. Model files for `dragdrop` and `ordering`: grep `type: dragdrop` / `type: ordering` in `content/aif-c01/questions/` (format only). Use exhibits (```` ```text ```` blocks: `show` output, configuration, logs, command or tool output, code) in about a third of the questions where the topic allows, as BRIEF-CISCO rule 5–6 says.

Current names and retired products: last bullet of `factory/profiles/enauto.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/enauto/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).

**Sources for this exam (orchestrator, 2026-12-22).** This session has no access to the GitHub repositories of `catalystcenter-ansible`, `ansible-ise`, the `catalystwan` collections and pyang: do not fetch or cite them, by any route (no raw files, no copies). Use instead:
- Catalyst Center with Ansible: the versioned pages `https://docs.ansible.com/ansible/11/collections/cisco/dnac/` (modules of `cisco.dnac`) and the Catalyst Center API pages. Say once, where it matters, that `cisco.dnac` is deprecated in favour of `cisco.catalystcenter`; do not state option names of `cisco.catalystcenter` modules that you could not read, and make no answer depend on which of the two collections is installed. ISE: `https://docs.ansible.com/ansible/11/collections/cisco/ise/`. Meraki: `https://docs.ansible.com/projects/ansible/latest/collections/cisco/meraki/`. SD-WAN Manager: its REST API (`ansible.builtin.uri`).
- Catalyst Center with Python: `https://catalystcentersdk.readthedocs.io/en/latest/`. Netmiko: `https://ktbyers.github.io/netmiko/`. Jinja: `https://jinja.palletsprojects.com/`. ThousandEyes: `https://docs.thousandeyes.com/` and developer.cisco.com.
- pyang trees: RFC 8340 and the `pyang` package from PyPI (install it in your scratch folder with `pip install --target`), run on published YANG models; YANG Suite: developer.cisco.com and www.cisco.com pages.
- XML and Jinja code blocks use `text` fences (the validator accepts neither `xml` nor `jinja`).
Your private scratch folder: `/tmp/claude-0/s/941968283309/scratchpad/<task id>`. No git, no sub-agents, no model identifier in any file.

**Exhibit format.** Put every fenced block (`show` output, configuration, payload, code, log, table of settings) in the `exhibits:` field, never inside `stem`, as every other Cisco certification does: `exhibits:` after `stem`, a list of `{ id, title: { en: … }, body: | }` whose body holds the fenced block (model: `content/ensdwi/questions/`, grep `^exhibits:`). The stem refers to it ("The exhibit shows…"). Multi stems end with "(Choose two.)" or "(Choose three.)" in parentheses.

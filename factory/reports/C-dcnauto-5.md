# C-dcnauto-5 — course chapters 34, 35, 36, 37 (300-635 DCNAUTO v2.0), English only

Date: 2026-12-22. Files in `content/dcnauto/course/chapters/`: `34-python-nx-os.en.md` (3.3.2), `35-nexus-dashboard-templates-policies.en.md` (3.4.1), `36-nexus-dashboard-template-construction.en.md` (3.5.1), `37-nx-api.en.md` (3.6.1). About 1,870 to 2,060 words each (`wc -w`, code included).

Check: `npx tsx factory/check-cert.ts dcnauto 34-… 35-… 36-… 37-…` → referential OK, 0 course problems in these chapters.

## Sources read

- NX-OS Programmability Guide 10.6(x): `m-python-api.html`, `m-bash.html`, `m-nx-api-cli.html`, `m-nx-api-rest.html`, `m-nx-api-developer-sandbox.html`; Python API chapter of the 9.3(x) guide.
- Nexus Dashboard 4.3.1 (`…/dcn/nd/4x/articles-431/`): `managing-template-library-lan.html`, `working-with-configuration-policies-for-lan-ipfm-fabrics.html`, `configuration-compliance.html`.
- github.com/CiscoDevNet: `ansible-dcnm` (template and policy modules, test payloads: real header of a POLICY / DEVICE / TEMPLATE_CLI template), `terraform-provider-nxos` (`dme.md`, `bridge_domain.md`).
- pubhub.devnetcloud.com DME reference 10.6(3), class `l2:BD` (path `sys/bd/bd-[fabEncap]`).

## Access

- **developer.cisco.com `/docs/…` pages answered with the DevNet home page** (NX-API REST SDK guide 10.6(x), Open NX-OS, Nexus Dashboard API). Not worked around. For NX-API REST, the login, the query options, the `sys/bd` payload and DELETE come only from **web search extracts** of those pages (10.6(x), some 7.x). To reopen before writing questions on them; `query-target-filter` with a class prefix is the least certain.

## What was run, and what was not

- The four longer Python scripts (`port_check.py`, `loopbacks.py`, NX-API CLI client, NX-API REST client) were run in the scratch folder, **with a stub of the `cli` and `nxos` modules and a local mock HTTP server**, not on a switch. This proves the syntax and the logic, not the device's answers. The mock was written from the documented formats.
- The two-line output in chapter 34 is the real output with the stub data. The resolved configuration in chapter 36 comes from a small renderer I wrote from the documented syntax, **not from Nexus Dashboard**. The template itself was never validated in the product.
- The short VRF snippet and the scheduler job were not run. The VRF snippet is the guide's Python 2 example rewritten for Python 3. The curl command was only syntax-checked.

## Doubts and contradictions

1. **No Python policy template code in chapter 36.** Cisco shows it only as images, and no accepted source with the text was found. The chapter explains what Python content does, without code. Do not write a question with Jython function names.
2. **Annotations**: the template article says they are "available for POAP only", but its examples are LAN fabric fields. Said in chapter 36; no question should depend on it.
3. **NX-API default state**: the guide says both enabled (HTTPS) and disabled. Chapter 37 only shows `feature nxapi`.
4. **Chunked output**: XML only in one passage, JSON in another (C-dccor-6). Format not stated in chapter 37.
5. **NX-API command timeout**: "fixed" in one passage, changed with `system server session cmd-timeout` in another. Chapter 37 gives 5 minutes and the command.
6. **TLS command**: the page writes both `nxapi ssl-protocols` and `nxapi ssl protocols`. Not quoted.
7. **Single `ROW_` returned as an object**: seen in DevNet examples (search extract), not stated by the guide.
8. **Policy priority**: 1 to 1000, but 1 to 2000 in the Dynamic Load Balancing procedure. Chapter 35 gives 1 to 1000.
9. **Template In-Use Override**: the article's steps are ambiguous on which position of the check box allows the edit. Chapter 35 names the setting, not the position.
10. **Python policy deletion** (child policies with a negative configuration): the 4.3.1 page describes it for policy groups only; chapter 35 says the same.
11. `switch_freeform` in 4.3.1 comes from a search extract of the fabric settings pages.
12. Inferences, not quotes: a BGP policy with priority 40 failing before `feature bgp` at 50; an `if` nested in a `foreach` in the chapter 36 template.
13. `cisco.dcnm` is named once (chapter 36), not used in code, as the profile asks.

# Q-dcnauto-3c — 42 questions, 300-635 DCNAUTO v2.0, domain `programmability` (English only)

Date: 2026-12-22. Files: `content/dcnauto/questions/programmability/dcnauto-3c-*.yaml`.

- 3.3.2: 22 questions (17 single, 4 multi, 1 dragdrop). 3.4.1: 20 questions (14 single, 3 multi, 2 dragdrop, 1 ordering).
- Total: single 31, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 22 medium, 10 hard.
- Check: `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-3c-` → `42 files, 0 problem(s)`.
- The correct option is strictly the longest in 5 of the 31 `single` questions.

## Sources read

- NX-OS Programmability Guide 10.6(x): `m-python-api.html`, `m-bash.html`, `m-guest-shell.html`.
- Nexus Dashboard 4.3.1 articles: configuration policies, template library, configuration compliance.
- All were read with WebFetch, which answers with summaries and short quotes. Page titles come from these answers, or from questions already in the bank.
- No site refused access.

## What was run, and what was not

- The scripts of the exhibits and the corrected lines were run with Python 3.13, with stubs of the `cli` and `cisco.vrf` modules and invented data, not on a switch. The script with two transfers (`py-mu-two-transfers-vrf`), the script with the connection before `set_global_vrf()` (`py-vrf-after-connection`) and the corrected Python 2 script were not run, because they need a server.
- Two error messages are shortened in the stems: Python 3.13 adds `, not 'str'` to "string indices must be integers", and a suggestion to "'module' object is not callable".
- The scheduler values follow the guide's example (`repeat 0:0:4` = every 4 minutes) and were not tried on a switch.

## Doubts

1. `py-single-row-object`: Cisco's guide does not say that a single `ROW_` can come back as an object. The question shows the data in its exhibit and does not ask it as a rule. The keys of `show vlan brief` come from search extracts, and are also shown.
2. `py-volatile-reload`: the Python page accepts bootflash and volatile. That volatile is empty after a reload was not reread on a page.
3. `nd-role-template-author`: the article describes `network-operator` and `network-stager` only. That `network-admin` has more rights than needed is general knowledge.
4. `nd-italic-policy`: the article says that policies in italics cannot be edited. Changing the setting of the interface that generated the policy follows chapter 35, not a quote. The stem states how the policy was created.
5. `nd-group-different-values`: "one policy per switch when the values differ" is deduced from "shared values" in a group.
6. The Python page does not advise against the Python of Bash; this advice is on the Bash page, which `py-not-from-bash` cites first.
7. `dccor` has questions on some of the same functions (`clid()`, `set_global_vrf()`, `sys.argv`); the situations and the decisions here are different.

## Avoided on purpose

Range of priorities for Dynamic Load Balancing, position of the Template In-Use Override check box, state of template creation by default, annotations, Python template code, child policies of a deleted Python group, EEM (out of scope in the profile).

## Chapter to complete / correct

- `35-nexus-dashboard-templates-policies`: "Someone changes, on the switch, a line that the intent defines" is right. It could add that strict compliance is supported only on Data Center VXLAN EVPN and Routed (BGP) fabrics, and that the 24-hour interval can be set from 30 to 3600 minutes. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- `34-python-nx-os`: nothing to correct.

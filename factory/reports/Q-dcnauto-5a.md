# Q-dcnauto-5a — 23 questions on 5.1.1 AI-assisted code development (2026-12-22)

16 single, 4 multi, 2 dragdrop, 1 ordering; difficulty 6 / 11 / 6. Correct answer longest in 4 of 16 `single`. English only. Security risks (5.2.1) and agents (5.3.1) are left to `dcnauto-5b-`.

## How the questions were checked

- Run with ansible-core 2.22.1, `cisco.nxos` 14.1.0 and ansible-lint 26.11.1, against a simulated NX-API server (no switch): the unsupported option `save`, the missing module `nxos_vlan` (long and short names), `nxos_vlans` with `state: present`, the lint result on the wrong VLAN, and the commands of `nxos_interfaces` with `replaced` (`description to-Spine201`, `no mtu 9216`).
- Run with Terraform 1.17.3 and `CiscoDevNet/aci` 2.22 against a simulated APIC: the plan of `plan-summary-error` (extract shortened, only spaces and lines removed) and the effect of `ignore_changes = all` on a drift of `arp_flooding` and on a new value in the code.
- Run with pytest: `peer_ok()` and `bgp_ok()`, with each additional test of the options.
- Not run on a device: the OSPF, telemetry, `vsh` and APIC POST examples. They rest on the Cisco guides, read through a page summariser.

## Doubts

- `replaced-drops-mtu`: the example of the module page for `replaced` sends `mtu 1500`; release 14.1.0 sent `no mtu 9216` in the test. The answer says only that the MTU returns to its default value.
- `legacy-api-draft`: rests on the Nexus Dashboard 4.3.1 release notes (legacy controller APIs and tenant-associated VXLAN fabrics). The stem gives the limit. developer.cisco.com answered the Nexus Dashboard API pages with its home page, so they are not cited.
- `lint-passed-wrong-vlan`: the lint page describes the `args` rule. ansible-lint also passed the task with the unsupported option `save`; no question depends on this observation.
- `stale-runbook-retrieval`, `sixty-configurations-to-yaml`, `repository-ready-for-agent`: good practice deduced from the OWASP pages, not a Cisco statement. The stems give the constraint that decides.
- `apic-post-warning`: the guide says that other properties are left unchanged. It says nothing on child objects, so no option mentions them.

## Chapter to complete / correct

`content/dcnauto/course/chapters/51-ai-assisted-code-risks.en.md`:

- Section "Give the context the model doesn't have", sentence "It reduces errors, it doesn't remove them.": add that the base must be reviewed and labeled by platform and release, because contradictory or old documents give wrong answers: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- Table "Where AI helps", row "Unit tests and test data": add the remedy, asked here in three questions: expected results from a person, data captured on a switch, cases derived from the requirement: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html
- Not in the chapter, asked here: a "fix" that only hides the symptom, such as `ignore_changes = all`: https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle
- Not in the chapter, asked here: the `network` command of IOS under `router ospf`, refused by NX-OS, as an example of mixed platforms: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html

## Access

No site refused access. One guessed www.cisco.com address answered 404.

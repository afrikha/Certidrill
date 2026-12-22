# QZ-dcnauto-27-troubleshooting-ansible-terraform — 10 questions (2.5.1), 2026-12-22

Check: `npx tsx factory/check-quiz.ts dcnauto 27-troubleshooting-ansible-terraform` → 0 problem(s), 0 warning(s).
Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. The correct option is the longest in 2 of 6 `single` questions (27-02 and 27-05).

## How the facts were checked

- docs.ansible.com, opened today: modules `aci_tenant`, `nxos_config`, `nxos_vlans`, connection `httpapi`, NXOS platform options, network FAQ, playbooks, check mode, `ansible-inventory`. developer.hashicorp.com: tutorial on `apply`, tutorial on dependencies, `depends_on`, `removed` block, `state rm`, import. github.com/CiscoDevNet: index of `terraform-provider-nxos`.
- Run in the scratch folder with ansible-core 2.22.1, `cisco.nxos` 14.1.0, `cisco.aci` 3.0.0, Terraform 1.17.3 and `CiscoDevNet/nxos` 0.24.2 against simulated NX-API servers. **No Cisco device**: messages and recaps are real tool output, the answers of the "switch" are simulated.
- Run: both messages of 27-01 and 27-02; the trunk line `110,111,112` against `110-112`, with `nxos_config` (changed) and `nxos_l2_interfaces` (ok) (27-05); partial apply with one closed port, then `2 to add` (27-06); `replaced`, `overridden`, and `overridden` with `--check` against an unlisted VLAN 99, and Terraform `No changes` (27-08); the five messages, one fault at a time (27-09).
- Not run: the pair of outputs of 27-10 as one scenario (each message was obtained separately), the OSPF error of 27-03 on a real switch, `removed` and state restore (27-07), `overridden` with `--diff` alone (27-08, option b; the check mode page gives the rule).

## Doubts

- 27-05: the running configuration in the exhibit shows the range `110-112`. That NX-OS rewrites a list of consecutive VLANs in this way was not checked on a Cisco page; the exhibit gives the line, so the answer doesn't depend on it.
- 27-08: the page of `nxos_vlans` says that `replaced` works on the "specified vlan" and doesn't say in words that other VLANs stay; the run confirms it. The page doesn't mention check mode.
- 27-06: with `connection refused`, the provider retried for more than a minute before the error. The exhibit leaves out these lines.
- With the default deletion policy, destroying `nxos_bridge_domain` deleted only the declared VLANs in a run: an undeclared VLAN stayed. This differs from the BGP example of the "Deletion Policy" guide. No question depends on it.

No site refused access. www.cisco.com was not used.

## Chapter to complete / correct

- **27-troubleshooting-ansible-terraform**, section `ansible-idempotence`, table row "`ok`, extra objects remain | `merged` used where `replaced` or `overridden` was meant". Correct it: for objects that are not in the list, only `overridden` removes them; `replaced` rewrites the listed objects only (used in 27-08). Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html
- **27-troubleshooting-ansible-terraform**, section `terraform-dependencies`, sentence "Typical symptom: the first `apply` fails because a parent object or a feature is missing, and the second one succeeds." Add that Terraform doesn't roll back: what was created is in the state, and the next plan contains only the rest (used in 27-06). Source: https://developer.hashicorp.com/terraform/tutorials/cli/apply
- **27-troubleshooting-ansible-terraform**, section `ansible-idempotence`, table row "Abbreviated lines, a line the switch rewrites or does not display": add an example, such as `110,111,112` displayed as `110-112` (used in 27-05). Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_config_module.html
- **27-troubleshooting-ansible-terraform**, section `terraform-state-drift`, "`removed` block or `terraform state rm`": give the argument `lifecycle { destroy = false }` (with `true`, the object is destroyed), and prefer the block, which is visible in the plan. Source: https://developer.hashicorp.com/terraform/language/state/remove
- **25-terraform-nx-os**, section `ownership`, table row "`delete` (default) | Deletes the managed objects, including configuration below them that Terraform never declared": add that on `nxos_bridge_domain` an undeclared VLAN is not "below" a declared one, after a check on a real switch. Source: https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/guides/deletion_policy.md
- The corrections 1, 5 and 6 of `factory/reports/Q-dcnauto-2d.md` for this chapter are still open.

No error found in the mock-exam questions of 2.5.1.

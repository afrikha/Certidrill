# Q-dcnauto-2c — 44 questions (2.3.2: 22, 2.4.1: 22)

Check: `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-2c-` → `44 files, 0 problem(s)`.
Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 21 medium, 12 hard. 22 questions have an exhibit. The correct option is the longest one in 10 of the 32 `single` questions; positions a, b, c, d: 8 each.

## How the examples were checked

- Tools: `cisco.aci` 3.0.0, `cisco.dcnm` 3.14.0 (documentation only), Terraform 1.17.3, `CiscoDevNet/nxos` 0.24.2, installed by C-dcnauto-3. Its simulated APIC and NX-API REST servers were copied to the private scratch folder. **No Cisco device was available**: the tool output is real, the answers of the "device" are simulated.
- Run for `aci`: login, GET, POST, GET sequence; `sent` with one property; signature with password present (no login request); query with and without a name, empty `current`; paths of vPC and single port bindings; `scope: [public, shared]`; `aci_rest` without `method`; removed list entry (`changed=0`); VLAN pool block and domain relation.
- Run for `nxos`: `for_each` on a tuple, missing `device` (three instances, all requests on the first switch), `nxos[each.key]` refused, plan counts, removed map entry, ASN replacement, renamed resource with and without `moved`, `selected_devices` against `managed`, import with undeclared VLAN and with an empty `id`, retain handover, `nxos_save_config` resource and action.
- Not run: `cisco.dcnm` and `cisco.nd` tasks (documentation of the modules on github.com/CiscoDevNet), second run of `aci_rest` with `status: created` (the module page only says "idempotency issues"; the stem states the failure).

## Doubts

1. **`selected_devices` and the plan**: with `selected_devices = ["N9K-1"]`, Terraform 1.17.3 still printed "will be updated in-place" for `N9K-2` and counted it in the summary, but no change was sent to `N9K-2`, and its state kept the old value. The guide says "skipped during plan and apply". `dcnauto-2c-tn-selected-overrides-managed` therefore asks which switches receive the VRF, not what the plan shows.
2. `dcnauto-2c-ac-dcnm-policy-duplicates` rests on the module documentation (`create_additional_policy` defaults to true, "even if an identical policy already exists"); the seven duplicates were not reproduced.
3. `dcnauto-2c-tn-bgp-asn-replacement` rests on the provider guide "Deletion Policy" and a real plan; the destroy on a real switch was not observed.
4. The `aci` HTTPAPI page of docs.ansible.com doesn't describe the variables. The questions cite the collection's `docs/optimizing.md` on GitHub, whose page title shows the branch `develop`.

No question on: default state of NX-API, arguments of `nxos_vpc`, `nxos_vpc_interface` or `nxos_igmp_snooping`, misspelled keys in an `nxos` map, check mode of `aci_rest`, out-of-sync status in Nexus Dashboard (no page opened).

## Chapter to complete / correct

- **25-terraform-nx-os**, section `provider`, sentence "For a staged change, set `managed = false` on a device, or list only some names in `selected_devices`: the others are skipped and their state is frozen." Complete it: `selected_devices` takes precedence and the `managed` flags are then ignored. Source: https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/guides/manage_multiple_devices.md. Optionally add that the plan can still list the skipped devices (seen in a run, see doubt 1).
- **25-terraform-nx-os**, section `provider`: add that a resource without `device` goes to the first entry of `devices` if `url` is absent. Source: https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/index.md
- **25-terraform-nx-os**: `moved` after a rename isn't taught (the question explains it). Source: https://developer.hashicorp.com/terraform/language/moved
- **24-ansible-controllers**, section `nexus-dashboard`: add `create_additional_policy` (`dcnm_policy`, default true) and `is_l2only` without `vrf_name` (`dcnm_network`). Sources: https://github.com/CiscoDevNet/ansible-dcnm/blob/main/docs/cisco.dcnm.dcnm_policy_module.rst and https://github.com/CiscoDevNet/ansible-dcnm/blob/main/docs/cisco.dcnm.dcnm_network_module.rst
- **24-ansible-controllers**, section `apic-playbook`: the VLAN pool tasks (`aci_vlan_pool_encap_block`, `aci_domain_to_vlan_pool`) are only mentioned as a prerequisite. Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/aci/aci_vlan_pool_encap_block_module.html

No site refused access. www.cisco.com was not used.

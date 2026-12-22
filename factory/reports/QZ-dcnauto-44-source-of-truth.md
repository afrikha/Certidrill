# QZ-dcnauto-44-source-of-truth — chapter quiz (2026-12-22)

10 questions, objective 4.5.1, English only, all draft: 6 single, 2 dragdrop, 1 multi, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 44-source-of-truth`: 0 problem, 0 warning. The correct option is the longest in 1 of the 6 `single` questions (state names, tie).

## Run, in the scratch folder

- 44-03: the script against a local mock of the NetBox API with 72 VLANs and pages of 50. The two output lines are real.
- 44-06: `netbox.netbox.nb_inventory` 3.24.0 with ansible-core 2.22.1 against the same mock, which applies the filters `site`, `status` and `has_primary_ip`. `--list-hosts` returns Leaf101, Leaf104 and Spine101.
- 44-09: the code of `cisco.nxos.nxos_vlans` 14.1.0 called in Python with the data of the exhibit. `replaced` gives `no vn-segment` for VLAN 10; `merged` leaves it; `overridden` adds `no vlan 77` (and `no vlan 1`).
- No real NetBox, Nexus Dashboard or switch.

## Read

Nexus Dashboard 4.3.1 configuration compliance, NetBox (introduction, REST API, webhooks), Ansible (`nxos_vlans`, `nb_inventory`, network resource modules). All through a page summariser. No site refused access.

## Doubts

- **44-09**: that `replaced` removes an attribute missing from the list comes from the general definition of the state and from the code of the collection. The module page has no example with `mapped_vni`.
- **44-10**: the page doesn't list every type of change that the reconciliation accepts. The stem says that the change of Eth1/12 "was reconciled", so the answer doesn't depend on it.
- **44-07** and **44-08**: reasoning from the principles of the chapter (one owner, stop when the source is unavailable). The deciding constraints are in the stems.

## Chapter to complete / correct

- `44-source-of-truth`, section `render-deploy`, sentence "An empty answer from the API (a wrong filter, a renamed group, a token without the right permissions) becomes "remove everything"." and the end of `key-points` "so protect it against an empty answer": already reported by `Q-dcnauto-4b.md`, still in the chapter today. No question of this quiz depends on it. Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html
- Same section, table row "`replaced` | It stays: only the VLANs in the data are corrected": add that `replaced` also removes, from a listed VLAN, the attributes that the data doesn't contain (for example a VNI), whereas `merged` leaves them. Used by 44-09. Source: https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
- Mock-exam questions of 4.5.1: no error found.

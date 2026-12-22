# Q-dcaci-4a — questions report (2026-12-22)

46 questions, domain `integrations`, prefix `dcaci-4a-`: 23 on 4.1.1 (`vds-*`) and 23 on 4.1.2 (`ntx-*`).

- Types: 33 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 24 medium, 11 hard.
- Exhibits: in the `exhibits:` field only (`json` payloads, `text` settings and outputs).

## Sources

- Cisco ACI Virtualization Guide 6.2(x), chapters Virtual Machine Networking, VMware VDS Integration, Managing Uplinks, Custom EPG Name, REST API tasks; tech notes 218032 and 214111; "Cisco ACI and Nutanix AHV Integration" (revised 2026-09-11).
- The cited pages were fetched with WebFetch, which returns summaries. The wording of the facts was checked in the full text of the Virtualization Guide and Nutanix PDFs saved by the course task C-dcaci-4.

## Exhibits

- `show vlan extended` follows the layout of tech note 214111, and the "APIC Owner" table that of 218032, with other names. The long controller names of the original are shortened.
- JSON payloads are conversions of the Cisco XML examples and were not posted to an APIC. The other `text` exhibits are lists of settings, not device output.

## Doubts and points for review

1. **`ntx-dhcp-default-address`**: Cisco says that Nutanix takes "the highest" address of the subnet. The answer reads this as the highest usable address (.62 in a /26). The broadcast address is not offered as an option.
2. **`ntx-cluster-name-mismatch`** and **`vds-datacenter-name`**: Cisco states that the names must match, but does not describe the exact symptom of a mismatch. The symptoms (no inventory, no VDS) are deduced.
3. **`ntx-duplicate-vlan`**: the rule is documented. The behavior of the APIC when both EPGs are given the same VLAN is not, so the stem only says that the subnet cannot be created.
4. **`ntx-bond-mac-pinning`**: the policy group for each bond type is documented; the intermittent loss caused by a vPC is deduced.
5. **`vds-elag-epg-association`**: the relation to the LAG is documented for each EPG; the loss of traffic for an EPG without it is deduced.
6. **`vds-forged-transmits`**: the default (disabled) and the APIC ownership are in the 6.2(x) guide. The guide gives the definition of a forged transmit only for trunk port groups.
7. **Avoided**: the default format of the Nutanix subnet name and the category delimiters (contradictory or release-dependent), what a Read Only Nutanix domain does with an EPG association, resolution immediacy by release, and whether the APIC overwrites changes made in vCenter (the guide says both).
8. Immediacy appears only as context or as a distractor, because 4.2.1 belongs to batch 4b.
9. Tech note 225849, listed as a source by C-dcaci-4, returned 404 today and is not cited.

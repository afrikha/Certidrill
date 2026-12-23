# Q-dcit-2b — QUESTIONS, DCIT (300-615 v1.2), domain compute, English only (2026-12-23)

56 questions in `content/dcit/questions/compute/`, prefix `dcit-2b-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-2b-`: 0 problem.

| | Count |
|---|---|
| Objectives | 2.2.3: 19; 2.2.4: 14; 2.3.1: 23 |
| Types | single 41, multi 9, dragdrop 4, ordering 2 |
| Difficulty | easy 14, medium 29, hard 13 |
| Questions with an exhibit | 29 (the task asked for about a third) |
| Correct answer = longest option (single) | 9 of 41 |
| Position of the correct answer (single) | a 11, b 10, c 11, d 9 |

## Pages read (extracts)

- UCS Manager 6.0 guides: Storage (SAN ports and port channels, named VSANs, zoning, SAN pin groups, WWN pools), Server Management (server boot, server pools), Network (LAN connectivity, LAN ports, network-related policies, CLI chapters on disjoint Layer 2 and LAN connectivity).
- Faults reference 4.3 (SEM faults), SAN boot chapter of the UCS Manager troubleshooting guide, Ethernet Switching Modes white paper, Intersight storage best practices, MDS 9.x Fabric guide (FLOGI).
- Notes 115764, 222553, 218130, 221059, 221487, 221638, 217561, 217804, 220610, 200519.
- Intersight help (rendered with Playwright, the pages need JavaScript): server policies, domain policies, IMM configuration, troubleshooting, fabric interconnects.

Each www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent.

## Doubts

1. **Exhibits**: none is a capture. Tables are summaries written for the question. Command outputs use the layouts printed in the notes, with other values; outputs marked "extract" are shortened.
2. **Fault codes**: the reference read is the 4.3 one. No 6.x edition was read.
3. **`san-login-vanishes-masking`**: rests on one note (221638, with a bug ID, CSCwh56134). The two states 15 seconds apart are built from its text ("a few seconds").
4. **`boot-actual-order-differs`**: the advice to reboot the server comes from the troubleshooting guide, an older page (2019).
5. **`boot-policy-change-reboots-all`**: the servers have a Cisco VIC, because with another adapter a change of the SAN devices restarts the server even when the option is cleared.
6. **`path-static-mac-not-a-proof`**: the static entry on a Veth that is down is visible in the output of note 217561; the note doesn't comment on it. The deciding fact is the reason `ENM Source Pin Fail`, which it explains.
7. **`path-return-on-wrong-uplink`**: the RPF rule is in the white paper; the static entry on the upstream switch is a scenario of this batch.
8. **`path-multicast-without-querier`**: the guide gives the default values and the role of the querier. The stem supplies the expiry of the memberships.
9. **Titles** of the storage, server and network guide chapters follow the pattern of the page titles; two or three were not read in the HTML title itself.
10. **`san-wwpn-block-deleted`** is marked easy; it can be medium for a candidate without UCS practice.

Points avoided: FI 6652 with IFM 9108-100G, I/O modules with 6.0, VLAN 1 on uplinks, upper limit 4078 or 4079, the "Warning" advice of F0283, multicast between servers, Prot State after a failover, lowest boot LUN, result of an Interface Name without a vHBA, NPV state strings, restart after a change of the FC mode as the deciding fact.

## Overlaps to know

- `dcit-2a-` and `dcit-2c-` were compared: no common decision. `path-dd-fault-segment` (F0209) and `dcit-2c-vic-dd-adapter-faults` share one fault message. `path-evacuation-left-on` starts from the output of the worked case of chapter 25, section `path`, and adds the proof that decides.
- `san-zone-member-not-logged-in` is close to `dcit-3b-zone-host-not-logged-in`: there the host is missing from the name server, here the array port has no asterisk in the active zone set. To compare in the correction pass.
- `san-order-login-to-lun` (checks up to the LUN) and `dcit-3a-nv-order-login-path` (events of a login) differ.

## Chapter to complete / correct

- `25-server-to-fabric`, section `path`. Sentence: "If the MAC address is learned on the Veth in the right VLAN, the driver, the I/O module and the Veth are good: continue with the uplink." To correct: the output of a Cisco note shows a `static` entry on a Veth that is down with `ENM Source Pin Fail`. Check the state of the Veth first. Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/intersight/217561-troubleshoot-imm-network-on-ucs-domain-w.html
- `25-server-to-fabric`, section `pinning`. Not in the chapter: Intersight refuses the deployment when the VLANs of a vNIC are not all on one uplink or port channel, whatever the state of the ports. Source: https://intersight.com/help/saas/troubleshooting
- `25-server-to-fabric`, section `pinning`. Not in the chapter: a port assigned to a VLAN is removed from all the other VLANs; a VLAN without any assigned port returns to all the uplinks; both fabric interconnects must be configured at the same time. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/6-0/b_cli_ucsm_network_management_guide_6_0/m_cli_upstream_disjoint_l2_networks_6-0.html
- `25-server-to-fabric`, section `pinning`. Not in the chapter: F0277 with "ENM source pinning failed", on an appliance port whose VLAN is missing in the LAN Cloud. Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Faults-Error-Msgs/4-3/b_cisco_ucs_faults_and_error_messages_reference-4-3/m_sem-faults_4-3.html and https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html
- `25-server-to-fabric`, section `failover`. Sentence: "Either it has two vNICs, one on each fabric, and its operating system does the teaming." Add the supported modes (ESXi: originating port ID or source MAC hash, not IP hash; Linux: modes 1, 5, 6, and 2 with `vlan+srcmac`; no LACP) and the symptom: MAC flapping, learning disabled in an ACI bridge domain. Source: https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-b-series-blade-servers/200519-UCS-B-series-Teaming-Bonding-Options-wi.html
- `25-server-to-fabric`, section `failover`. Sentence: "In IMM, it is refused for a domain where a chassis has links to one FI only, unless you force it: that chassis would lose everything." Add the states in which the evacuation isn't possible: peer disconnected, firmware upgrade in progress, domain profile being deployed. Source: https://intersight.com/help/saas/features/fabric_interconnects/operate
- `24-ucs-storage-boot`, section `vhba-vsan`. Row "The VSAN is in error disabled state | F0797, VSAN 4079 | Reserved ID | Use another VSAN ID". To complete: F0797 also covers a port assigned to a VSAN of the restricted range. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Faults-Error-Msgs/4-3/b_cisco_ucs_faults_and_error_messages_reference-4-3/m_sem-faults_4-3.html
- `24-ucs-storage-boot`, section `vhba-vsan`. Row "The VSAN is not operational (UCS Manager) | F0796, VSAN ID from 3840 to 4078". Add the range 3040 to 4078 in FC switch mode. The 6.0 guide gives 3840 to 4079 for end-host mode. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-named-vsans.html
- `24-ucs-storage-boot`, section `vhba-vsan`. Row "One vHBA is absent from the table | The others are present | vHBA down, or its VSAN is not on the uplinks". Add two causes: without trunking, the uplink and the vHBA must be in the same VSAN (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html); an initiator without a masked LUN logs out after a few seconds (https://www.cisco.com/c/en/us/support/docs/switches/nexus-5596t-switch/221638-configure-zoning-manually-for-servers-in.html).
- `24-ucs-storage-boot`, section `vhba-vsan`. Not in the chapter: the upstream port channel needs the channel mode active, a SAN port channel has at most four uplink ports (6.0 guide), and the vHBAs must be reset to use a repaired uplink. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html
- `24-ucs-storage-boot`, section `storage-target`. Not in the chapter: `clear-unmanaged-fc-zone-all` on each VSAN after the external switches are disconnected. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-fibre-channel-zoning.html
- `24-ucs-storage-boot`, section `boot-policy`. Row "The server boots from its local disk | The **Actual Boot Order** has the disk first | ... | Put SAN first; check the LUN if it is already first". Add: if the configured order is right and the actual one is not, reboot the server (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ts/guide/UCSTroubleshooting/UCSTroubleshooting_chapter_0110.html). Also missing: in UEFI mode a device without a UEFI-aware operating system isn't displayed in **Actual Boot Order**, and the boot loader information doesn't follow a profile that moves to another server (https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_guide_6_0/m-server-boot.html).

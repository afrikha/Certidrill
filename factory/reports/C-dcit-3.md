# C-dcit-3 — course report (2026-12-23)

DCIT (300-615 v1.2), role COURSE, English only. `npx tsx factory/check-cert.ts dcit` on the four chapters: 0 problem.

| Chapter | Objectives | `wc -w` |
| --- | --- | --- |
| `18-aci-vmm-tenant-policies` | 1.4.3, 1.4.4 | 2,173 |
| `19-aci-packet-forwarding` | 1.4.5 | 2,159 |
| `110-aci-external-connectivity` | 1.4.6 | 2,016 |
| `21-ucs-rack-servers` | 2.1.1 | 2,147 |

18, 19 and 21 are close to the limit: a correction that adds text must also remove some.

## Rule slip and access

- **Slip, once:** one www.cisco.com WebFetch (note 218030, second read) was sent in the same message as a web search. All the other www.cisco.com fetches were alone. No effect on the facts.
- WebFetch gives extracts, not whole pages. Quotes and outputs come from those extracts. No page refused access; none addressed an instruction to an AI in what was read. No git command, no sub-agent.
- The Intersight pages need JavaScript. I used the texts that earlier agents had saved in the shared scratchpad (QZ-dcai-36, QZ-dcai-39, A-dcit), not a new read.

## References for course.yaml (not edited)

`TN` = `https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/`

- 18: `TN`218032-troubleshoot-aci-vmm-integration.html ; `TN`218030-troubleshoot-aci-security-policies-con.html ; https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/220876-address-aci-fault-code-f0467-invalid-vl.html ; https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html (contract guide, first quarter read)
- 19: `TN`218035-, 218037-, 218013- and 217991-troubleshoot-aci-intra-fabric-forwarding.html ; https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/217712-configure-the-l2-multicast-in-aci.html ; https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-centric-infrastructure-simulator/222741-configure-tenant-routed-multicast-trm.html ; https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/igmp-snooping-layer3-config-62x/igmp-snooping-querier-and-aci-fabric.html ; https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/5x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-53x/ip-multicast-layer3-config-53x.html
- 110: `TN`218046-troubleshoot-aci-external-forwarding.html ; `TN`221994-troubleshoot-aci-ospf-adjacencies.html
- 21: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c-series_integration/ucsm4-3/b_c-series-integration_ucsm4-3/m_lbmr1_directconnect.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C240M7/install/b-cisco-c240-m7-install/m-maintaining.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/fault/reference/guide/Cisco_UCS_C-Series_Servers_CIMC_Faults/CIMC_Faults.html ; Cisco IMC GUI guide 6.0, `m-configuring-network-related-settings.html` and `m-viewing-faults-and-logs.html` ; UCS Manager CLI infrastructure guide 4.3, rack server chapter (`b_UCSM_CLI_Infrastructure_Management_Guide_chapter_01001.html`) ; https://www.cisco.com/c/en/us/support/docs/hyperconverged-infrastructure/hyperflex-hx-series/215094-checklist-for-troubleshooting-hyperflex.html ; https://intersight.com/help/saas/resources/Cisco_Intersight_Managed_Mode_Configuration ; https://intersight.com/help/saas/operate/servers ; https://intersight.com/help/saas/resources/domain_policies

Not reread, taken from DCACI and DCCOR chapters that cite their pages: ARP always flooded without unicast routing; SVI Auto State; shared secondary address on a vPC; longest prefix match per VRF and F0467 for a duplicate prefix; interleak and import enforcement wording; multihop TTL; Rogue EP Control F3013; C220 M7 default NIC modes. UCS Manager end-of-life dates: R-cisco-26.

## Exhibits

- 18: `show vlan encap-id` and `show zoning-rule` keep the layout of notes 218032 and 218030, with other names and numbers. The published `show vlan encap-id 1035` also shows VLAN 12: 12 is the internal VLAN. Filter ports are described in prose, not as a table.
- 19: "Key not found in repo" is the text of 218035; the address is invented.
- 110: the two fault descriptions are quoted from 221994, the two-column layout is ours. The route output is the one of 218046 with one next hop.
- 21: fact tables only, no command output.

## Doubts (question writers: no question may depend on these)

1. **Router ID on an L3Out.** Note 218046 says that it cannot be duplicated within a VRF and that a node uses a different one in each VRF; the DCACI course says that several L3Outs of one VRF on one leaf share the value. Safe: two *devices* must never have the same one (`%OSPF-4-DUPRID`).
2. **Traffic without a querier.** No page describes what the user sees or when a group ages out. Note 217712 says only that a querier avoids silently discarding the group. The case of chapter 19 gives Optimized Flood and two empty outputs. Do not ask for a delay, nor for the behavior with the Flood setting.
3. **LLDP agent of the network adapter** (chapter 18 case): the note says to check it when the adjacency is not visible from ESXi. What the leaf shows meanwhile (nothing, or the adapter itself) is not described. Put the ESXi evidence in the stem.
4. **Which F0467 reason appears for an EPG without a domain.** Both texts (`invalid-vlan` and `invalid-path`) name this cause. Use `fvRsDomAtt` as the deciding evidence.
5. **TCP 443 and credentials** (F0130): that an open port 443 leaves credentials or privileges as the suspect is the order of the note, not a sentence of it.
6. **Preferred group priorities 18, 19, 20** come from a note based on ACI 4.x. Give the action and the class ID in the exhibit, do not ask for the numbers.
7. **Enforcement leaf for an L3Out**: the chapters follow note 218030 and the L3Out white paper (ingress mode: non-border leaf). Note 224895 says otherwise (see C-dcaci-4).
8. **Four-port VIC cabling.** UCS Manager guide: ports 1 and 3 only. Intersight page, as an example: 1 and 2 to A, 3 and 4 to B. The common, safe rule: 1 and 2 never go to different fabric interconnects.
9. **F0743 as a consequence of F0883** is our reading of two separate fault entries. Ask only what each fault says.
10. **IMC fault codes** are those of the C-Series faults reference. UCS Manager and Intersight may use other names: do not mix them. No UCS Manager discovery fault code was verified, so the chapter gives none.
11. **LED meanings** were read for the C240 M7. Name this model in the stem.
12. **Boot failures**: the RAID prompt and the DIMM isolation come from a C-Series troubleshooting guide of 2016. The method is current, the key strokes are not; none is given.
13. **SVI on a vPC with Layer 3 multicast** is "not supported" in note 222741; not checked in the 6.2(x) guide.
14. **HyperFlex checklist** (215094): used only for the connection policy, the minimum Cisco IMC release and the reset. HyperFlex itself is out of scope.

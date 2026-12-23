# FIX-dcit-course-1: correction pass, DCIT chapters 11 to 19 and 110, with their quizzes (2026-12-23)

10 chapters corrected, 1 quiz stem completed, no bank question changed. Each chapter has between 2,191 and 2,199 words. `npx tsx factory/check-cert.ts dcit`: 0 problem. `npx tsx factory/check-quiz.ts dcit`: 0 problem, 0 warning. `npm run -s content:validate -- --cert dcit`: 0 problem, 0 warning.

## Files changed (`content/dcit/course/chapters/`)

Short names: **N9K** = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration ; **UNI** = N9K/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide ; **IF** = N9K/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x ; **MC** = N9K/multicast/cisco-nexus-9000-series-nx-os-multicast-routing-configuration-guide-106x ; **TN** = https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic ; **L2** = https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x

- `11-method-ospf.en.md`: `OSPF-4-SELF_LSA` (https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/102x/system-messages/n9k-syslog-routing-10-2-2-f.html); equal interface MTUs don't exclude an MTU problem in the path (https://www.cisco.com/c/en/us/support/docs/switches/nexus-7000-series-switches/116422-technote-ospf-00.html); OSPFv3 security, interface over area over process (UNI/m-n9k-configuring-ospfv3-93x.html).
- `12-mp-bgp.en.md`: next-hop worked case rewritten, the unresolved path is seen on SPINE-1 and the prefix is absent on LEAF-1 (https://www.rfc-editor.org/rfc/rfc4271.txt, 9.1.2); symptom of a missing `route-reflector-client` corrected (https://www.rfc-editor.org/rfc/rfc4456.txt, section 6); `maximum-prefix` options (https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html); `bestpath as-path multipath-relax` (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/102x/configuration/Unicast-routing/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide-release-102x/m-n9k-configuring-advanced-bgp-102x.html). Idle row: "no address family" and "no router ID" removed. The BGP guide says that the session isn't established in these cases, but in the part read it doesn't name the state (UNI/configuring-bgp.html).
- `13-pim-fhrp.en.md`: by default the VRRP **primary**, not the "owner", drops packets addressed to the virtual IP; `track` value of VRRP (UNI/m_configuring_vrrp.html); hello addresses and group ranges of HSRP versions 1 and 2, Listen state on a vPC pair (UNI/m_configuring_hsrp.html); `HSRP_ENGINE-4-DUPADDR` (https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/system-messages/n9k-syslogs-10-6-1-f.html); `ip mroute`, `spt-threshold infinity`, PIM through a vPC (MC/m-configuring-pim-and-pimm6.html); `ip igmp access-group` (https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/105x/configuration/multicast/cisco-nexus-9000-series-nx-os-multicast-routing-configuration-guide-105x/m_configuring_igmp.html).
- `14-rapid-pvst-lacp.en.md`: LACP state bits, 0x3d recomputed (https://www.cisco.com/c/en/us/support/docs/lan-switching/link-aggregation-control-protocol-lacp-8023ad/221051-troubleshoot-link-aggregation-control-pr.html); `lacp port-priority`, graceful convergence, port channel shut down before the change, more compatibility parameters (IF/m_configuring_port_channels_93x.html); PVST simulation disabled, loop guard on a port channel (N9K/layer-2-switching/cisco-nexus-9000-series-nx-os-layer-2-switching-configuration-guide-106x/m-configuring-stp-extensions.html).
- `15-vpc.en.md`: dual-active detection status by release, `auto-recovery` off by default and its two cases, `track` object, orphan ports on a port channel (IF/m_configuring_vpcs_9x.html); `delay restore` without a default, value read in `show vpc` (https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/218333-understand-and-configure-nexus-9000-vpc.html); native VLAN and `lag-id` as type 1 (https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/nx-os-software/217989-troubleshoot-vpc-inconsistency-issues-on.html); OSPF in EXSTART over a vPC, `peer-switch` with non-vPC VLANs (https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/nx-os-software/217274-understand-virtual-port-channel-vpc-en.html).
- `16-vxlan-evpn.en.md`: next hop unchanged on an eBGP spine, no routing adjacency on anycast gateway SVIs (N9K/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_bgp_evpn.html); the automatic route target contains the VNI (format read in the 10.3(x) edition of this chapter).
- `17-aci-discovery-access-policies.en.md`: F0454 is a risk at the next upgrade (https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/m-pre-upgrade-checklists.html); worked case Leaf103 (TN/218031-troubleshoot-aci-fabric-discovery-init.html); Multi-Pod discovery and `podId` (TN/218038-troubleshoot-aci-fabric-discovery-mult.html); limits of Port Local (L2/epgs-62x/endpoint-groups.html); Enforce Domain Validation can't be cleared (https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/221206-understand-aci-enforce-domain-validation.html).
- `18-aci-vmm-tenant-policies.en.md`: scope Application Profile, exported contract, inheritance, wrong class ID, intra-EPG isolation, full policy CAM, consumer VRF, hits without replies (https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html ; TN/218030-troubleshoot-aci-security-policies-con.html).
- `19-aci-packet-forwarding.en.md`: Optimized Flood no longer described by multicast router ports; "flushes the endpoints" removed (L2/bridging-62x/bridge-domain-subnets.html); effect of a missing querier, table and worked case (https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/217712-configure-the-l2-multicast-in-aci.html); triggers of ARP gleaning (https://www.cisco.com/c/en/us/support/docs/technical-details/222179-understand-arp-flooding-and-arp-gleaning.html); source VRF on the receiver leaves (https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-centric-infrastructure-simulator/222741-configure-tenant-routed-multicast-trm.html).
- `110-aci-external-connectivity.en.md`: Disable Connected Check, BGP from the primary address only, NSSA option, route tag of transit routes, shared L3Out scopes, class 1, exception of 0.0.0.0/0 (https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html ; TN/218046-troubleshoot-aci-external-forwarding.html); F0467 with the reason `prefix-entry-already-in-use` confirmed (pre-upgrade checklists, link under chapter 17).
- `content/dcit/quizzes/13-pim-fhrp.yaml`, question 10: the stem now gives the rule on which the answer rests, that an ACL on an SVI also filters the packets for the switch itself. Answer unchanged.

## Orchestrator notes, settled

- Chapter 12, next hop and `route-reflector-client`: both rewritten. `dcit-1a-bgp-next-hop-reflector` already agreed with the new text.
- Chapter 13, VRRP owner: corrected.
- Chapter 15, dual-active status: 1 on the secondary belongs to releases before NX-OS 10.5(5); since then 1 is a dual-active state and 2 is normal. No question uses it. Delay restore: no default given. Auto-recovery: off by default.
- Chapter 16, 2,200 words: enough, no symptom dropped.
- Chapter 17, F0467 and the deployed VLAN: the chapter keeps "check with `show vlan`".
- Chapter 19, Optimized Flood: corrected. Enforce Subnet Check isn't presented there, so the condition asked for by FIX-dcit-bank-network has no place.
- `FIX-dcit-bank-network.md` was read at the end of the work; its two chapter remarks are settled (PIM through a vPC is in chapters 13 and 15).

## Removed to stay under 2,200 words

- Chapter 13: `show ip pim config-sanity` and `policy statistics`, exam tip on the defaults of HSRP and VRRPv2 (both defaults of VRRP stay in the table), RPF neighbor column of the worked case.
- Chapter 15: row on unsupported modules, exam tip on the order of failures (kept in the key points), two key points already in the text, "the switch that becomes secondary takes its vPCs down and up again".
- Chapter 17: row on a suspended LACP port (chapter 14 has it), one key point.
- Chapter 18: ELAM as a third proof, Physical NIC Load row, `encap-already-in-use` row (chapter 17 has it), exam trap on the leader APIC (the key points keep it), two key points.

## Not confirmed / left as is

- VRRP: the same guide page says that packets for the virtual IP are dropped by the primary by default, and elsewhere that they end on the primary or the local router. The chapter follows the first statement, which is the reason given for the `secondary` option.
- `maximum-prefix`: the session that stays down without an option comes from an IOS note, not from an NX-OS page.
- MTU of a Layer 2 switch in the path: note 116422 speaks of "transmission media" and doesn't name a switch.
- `lag-id`: listed as type 1 by note 217989, without an explanation; the chapter only names it.
- Leaf103: Cisco's procedure keeps the link to the APIC. Keeping one link to a registered spine, for a leaf without an APIC, is an adaptation.
- `ip mroute` and `spt-threshold infinity`: taken from the page as read by the bank agents (Q-dcit-1a, FIX-dcit-bank-network), not opened again.
- Several pages were read as extracts, and the L3Out white paper and the BGP guide only in part. ACI notes 218030, 218031, 218038 and 218046 are based on ACI 4.x.

## Priority for the human review

1. Chapter 12, worked case on the next hop (rewritten).
2. Chapter 17, worked case Leaf103 (the link to keep).
3. Chapter 15, dual-active detection status by release.
4. Chapter 13, VRRP row on the virtual IP.
5. Chapter 19, multicast in one bridge domain.

## Access

No refusal, no instruction addressed to an AI on a page. One slip: a first read of the pre-upgrade checklists page went out in the same message as a local search command, without effect on the facts. The other www.cisco.com reads were alone in their message. No git command, no sub-agent.

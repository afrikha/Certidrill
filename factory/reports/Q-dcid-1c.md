# Q-dcid-1c: questions, DCID, domain `network`

Date: 2026-12-23. 43 files in `content/dcid/questions/network/`, prefix `dcid-1c-`, all draft, English only.
`CERT=dcid npx tsx factory/validate.ts --prefix dcid-1c-`: 43 files, 0 problem(s).

| Objective | Count | Subjects |
|---|---|---|
| 1.3.5 | 14 | domain of two switches, one large flow, array without LACP, keepalive with two supervisors, hash fields, min-links, single-port device, peer-link size, object tracking, VTEP count with fabric peering, orphan-port suspend, double-sided vPC, auto-recovery (ordering), attachment designs (dragdrop) |
| 1.4.1 | 8 | home site, identical gateway, ACI between sites (dragdrop), filter for remote host routes, summary that hides a move, live move and two firewalls, number of host routes, no host routes accepted |
| 1.4.2 | 12 | what forwards during a restart, event covered, `system switchover`, stale-path time, BFD that shares fate, helper mode disabled, planned only, enhanced ISSU, conditions, end of stale BGP routes, NSR requirements, mechanisms (dragdrop) |
| 1.4.3 | 9 | backup routed path, detection time, number of spines, more than eight OSPF paths, stub router until BGP converges, BFD over a vPC VLAN, PIC core, direct eBGP links, what BFD needs |

Types: single 32, multi 7, dragdrop 3, ordering 1. Difficulty: 11 easy, 23 medium, 9 hard. Exhibits: 18 of 43.
Right answers of the `single` questions: a 8, b 8, c 9, d 7. The right answer is the only longest option in 7 of 32.
Two drafts were replaced because `dcid-1b-` (resilient hashing) and `dcid-1d-` (HSRP and anycast gateway) already tested the same decision.

## Sources

WebFetch gives extracts, so the explanations paraphrase. Read on 2026-12-23:

- NX-OS 10.6(x) guides: vPC, port channels, BFD, OSPFv2, BGP, vPC fabric peering, EVPN multihoming.
- Papers: vPC best practices (2021), Multi-Site and service nodes, Multi-Site design, ACI Multi-Site, VXLAN EVPN design, NX-OS high availability.
- RFC 3623, 4724, 5882.

The vPC PDF can't be read by WebFetch. I read the text extracted from the copy that WebFetch stores outside the repository.

## Doubts

- The vPC best practices guide is written for Nexus 7000. The questions use only its principles (keepalive with two supervisors, order of preference for a single-attached device, backup routed path, auto-recovery sequence).
- `gr-switchover-partner-firewall` uses only `system switchover`, on which the NX-OS pages agree. No question depends on the failure of a supervisor, on BFD during a switchover, on `delay restore` values or on the platforms of fabric peering.
- `gr-leaf-must-leave-spine`: the OSPFv2 guide says that a switch without helper mode doesn't take part in a neighbor's graceful restart. That the adjacency is then dropped follows from RFC 3623 (without a helper, the normal procedure applies).
- `gr-upgrade-single-attached`: the durations come from the table of the high availability paper and are given in the exhibit.
- The BGP guide has a guideline on the default stale-path time (5 minutes). The end of the page, with the timer options, was cut in the extracts.

## Chapter to complete / correct

No sentence of chapters 14, 16 and 17 was found wrong. Facts tested by the questions and absent from the chapters:

- `14-vpc-lacp`, section `peer-link-keepalive`, after "The management network or a dedicated routed link fits; a VLAN of the peer link doesn't.": add that with two supervisors per chassis, the `mgmt0` ports are connected through a Layer 2 switch, not back to back. Source: https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf
- `14-vpc-lacp`, section `lacp-choice`, bullet "Bandwidth per flow.": add the hash fields recommended for a vPC (IP addresses, Layer 4 ports, VLAN). Same source.
- `14-vpc-lacp`, section `failures-orphans`, row "Peer link, then the primary switch": add that the secondary takes over after three missed keepalive messages. Same source.
- `16-endpoint-ip-mobility`, section `ingress`, bullet "Each site announces only the hosts that it has **learned locally**": add that the filter is optional with BGP and necessary with the other protocols. Also add the design for a provider that refuses host routes: the outside VRF is extended between the sites, so that the site is chosen before the firewall. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-multi-site-and-service-node-integration.html
- `17-layer3-redundancy-convergence`, section `graceful-restart`: add the two OSPF options (helper mode disabled, planned restarts only). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html
- `17-layer3-redundancy-convergence`, section `graceful-restart`, row or sentence on upgrades of a fixed leaf: add enhanced ISSU (control plane down for 3 to 6 seconds) against standard ISSU (90 to 120 seconds). Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/nx-os_high_availability.html
- `17-layer3-redundancy-convergence`, section `detection`: add that BFD isn't supported on a VLAN interface when a vPC carries it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/b-cisco-nexus-9000-nx-os-interfaces-configuration-guide-93x_chapter_01111.html
- Same section: a direct link also lets eBGP react at once (fast external fallover, enabled by default). Source: the BGP chapter of the same 10.6(x) unicast routing guide (`configuring-bgp.html`).

## Access

- Every `www.cisco.com` WebFetch was alone in its message. No `curl` on this site. RFCs by `curl` on `www.rfc-editor.org`.
- No refusal, no instruction to an AI found in a page, no git command, no sub-agent. Private files only in the scratch folder of the task.

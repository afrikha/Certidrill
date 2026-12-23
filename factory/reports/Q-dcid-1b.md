# Q-dcid-1b — QUESTIONS, DCID, domain `network` (2026-12-23)

46 questions in `content/dcid/questions/network/`, prefix `dcid-1b-`: 1.2.3 (7), 1.2.4 (7), 1.3.1 (9), 1.3.2 (8), 1.3.3 (7), 1.3.4 (8).
Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: easy 11, medium 23, hard 12. Exhibits: 23.
Validator: `46 files, 0 problem(s)`. The correct option is the longest (ties included, numbers too) in 11 of 33 `single` questions. Positions: a 9, b 8, c 9, d 7.

## Checks

- Calculations redone: InfiniBand switches (8 + 4), servers with RDMA (11 + 1), vPC uplinks (2 x 3), pods (45 / 10), VLANs of a transparent pair (70 + 2). Every figure is invented and given in the stem or the exhibit.
- Compared with the `dcid-1a-` questions of 1.2.1 and 1.2.2 present at the end, and with the DCAI, DCCOR and DCACI stems found by keyword on the same subjects (partial comparison). The batches 1c, 1d and 1e had no file yet: compare `mob-*` with 1.4.1 (IP mobility), `svc-*` with 1.4.4 and `conv-peer-*` with 1.3.5.
- Avoided: BFD, OSPF restart, action of ACI PBR when all nodes are down, number of border gateways, role after a dual-active state, default of `delay restore`, distance of RDMA, firewall of the operating system, performance claims of the IBTA and NVIDIA.

## Doubts

- `mob-silent-recorder`: RFC 9135 describes the gratuitous ARP and the silent host. That the hypervisor sends this frame for the machine is given as a design choice, not quoted from a product page.
- `mob-false-duplicate-teaming`: the remedy (one logical link on a vPC pair) follows from the duplicate detection text and from the vPC attachment described by the design guide. No Cisco sentence joins the two.
- `mob-aci-which-bd-floods`: the paper names application clustering as the reason for flooding. The Layer 2 multicast feed follows from the definition of BUM traffic.
- `mob-third-data-center`, `conv-peer-switch`, `conv-peer-returns-too-early`, `svc-transparent-pair-attachment`: the vPC guide (2021) was written for Nexus 7000. Only principles are used; the 3 seconds are attributed to the guide.
- `red-esi-*`: ESI multihoming (NX-OS 10.6) is later than the exam topics. The stems state the release and the platform support.
- `rdma-keep-application-change-network`: NVIDIA says that InfiniBand and RoCE share a common programming interface, and lists small differences (no subnet manager for path records, multicast joins). The stem doesn't mention them.
- `ib-count-switches`: plain leaf-spine arithmetic, not an InfiniBand sizing rule from a page.
- `svc-epbr-l2-fail-actions`: the guide says that symmetry is kept only if all the services use bypass. The question doesn't deal with symmetry.

## Chapter to complete / correct

- `18-service-insertion`, section `transparent`, after "If it stops, the subnet is cut off, unless a standby unit or a bypass function takes over": add the inline set, tap mode (analysis of copies, then blocking with the same cabling), hardware bypass (not in an EtherChannel, not in high availability) and several inline pairs in one set for asymmetric paths. Four questions use them. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/interfaces-settings-ifcs-ips.html
- Same chapter, section `redirection`, table row "Action when the devices are down": explain the three ePBR actions (forward goes to the egress interface, bypass to the next service, drop discards) and that a probe is required with a fail-action. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/epbr/cisco-nexus-9000-series-nx-os-epbr-configuration-guide/m-configuring-epbr-l2.html
- Same section: add that ACI PBR can redirect between two groups of the same bridge domain. Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html
- `15-layer2-redundancy-convergence`, section `convergence`, after "Its fast transition is a handshake between two bridges on a **point-to-point** link.": add that a half-duplex port is considered shared and falls back to 802.1D behavior, and in the row "A host port comes up" that edge ports don't generate topology changes. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/layer-2-switching/cisco-nexus-9000-series-nx-os-layer-2-switching-configuration-guide-106x/m-configuring-rapid-pvst.html
- Same chapter, section `failure-domain`, row "Storm control on the access ports": add that the port isn't shut down by default, only the excess is dropped. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m_configuring_traffic_storm_control.html
- `13-rdma-rocev2-infiniband-ethernet`, section `rdma`, after "**Less visibility for the server.** The traffic bypasses the network stack of the operating system": add that RoCE traffic isn't visible in the standard Ethernet interface counters and has its own counters. Source: https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet
- `16-endpoint-ip-mobility`, section `move-convergence`: "after repeated blocks, it freezes the entry" can be made exact: 3 locks in 24 hours for a MAC address, 5 for an IP address. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_bgp_evpn.html

## Access

- Every `www.cisco.com` page was fetched with WebFetch, alone in its message. No `curl` on that site.
- WebFetch returns extracts, and long pages were read in part: port channels, ESI, VXLAN EVPN, Multi-Site, ACI PBR, service graph and design guide (first 100,000 characters), ACI Multi-Site (first 200,000). Page titles are as WebFetch returned them.
- The vPC guide (PDF) came back unreadable from WebFetch. I read the text that A-dcid had extracted from the same file.
- RFC 7432 and 9135, infinibandta.org and networking-docs.nvidia.com were read with `curl`. The RoCE address redirects to an archived release of the same page.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.

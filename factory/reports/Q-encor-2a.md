# Q-encor-2a — ENCOR questions, domain `virtualization`, objectives 2.1.1, 2.1.2, 2.1.3, 2.2.1

55 files `content/encor/questions/virtualization/encor-2a-*.yaml`, all `draft`, English only. Validator (`CERT=encor npx tsx factory/validate.ts --prefix encor-2a-`): `55 files, 0 problem(s). Types: dragdrop=4 single=40 multi=9 ordering=2`.

- Per objective: 2.1.1 hypervisors = 12, 2.1.2 virtual machines = 12, 2.1.3 virtual switching = 12, 2.2.1 VRF = 19.
- Types: single 40, multi 9, dragdrop 4, ordering 2 (matches the target).
  - 2.1.1: single 8, multi 2, dragdrop 1, ordering 1.
  - 2.1.2: single 10, multi 1, dragdrop 1.
  - 2.1.3: single 9, multi 2, dragdrop 1.
  - 2.2.1: single 13, multi 4, dragdrop 1, ordering 1.
- Difficulty: 14 easy, 27 medium, 14 hard.
- Exhibits: 18 of 55 (2.1.1: 2, 2.1.2: 4, 2.1.3: 3, 2.2.1: 9), all of 15 lines or fewer. The command outputs (`show vrf`, `show ip route vrf`, `show running-config vrf`, `ping`, `show platform software vnic-if interface-mapping`) follow layouts seen on the fetched pages; the other exhibits are configurations, technician's notes or tickets.
- Single answers spread: a 10, b 11, c 9, d 10.

## Sources fetched (2026-12-08)

- Cisco IOS XRv 9000 Router Installation and Configuration Guide - Appendix (hypervisor types).
- Catalyst 8000V installation guide: introduction, ESXi, KVM, NFVIS, performance on ESXi and on KVM, interface mapping.
- Understand NFVIS Virtual Networks: OVS, DPDK and SR-IOV.
- Cisco Catalyst 9800-CL Wireless Controller for Cloud Deployment Guide (vSwitch facts only).
- Catalyst 9300 17.18: Configuring Multi-VRF CE; Configuring GRE Tunnel IP Source and Destination VRF Membership (`ip route vrf`); Configuring MPLS Layer 3 VPN (RD formats, `show ip cef vrf`).
- MPLS: Layer 3 VPNs Configuration Guide, IOS XE 3S: MPLS VPN VRF CLI for IPv4 and IPv6 VPNs; Multi-VRF Support.
- Configure Route Leaking with Route Replication Feature.

## Doubts (review)

- **Old guide for multiprotocol VRF facts.** The address removal by `vrf forwarding`, the address-family check, `vrf upgrade-cli` and `show vrf` come from the IOS XE 3S MPLS L3VPN guide. The IOS XE 16 and 17 versions of that page returned 404, and I found no current equivalent.
- **9800-CL guide for generic vSwitch facts** (VLAN 4095 trunk port group, promiscuous mode, Linux bridge or OVS on KVM). The questions are not about wireless, but the source is a WLC deployment guide.
- **KVM classified as type 1**, from the XRv 9000 appendix, which lists it among the supported type 1 hypervisors.
- **Not used because sources conflict or are missing:** Catalyst 8000V snapshot, suspend and DRS support (the ESXi page contradicts itself); the exact text of the error message shown when `vrf forwarding` removes an address; the `global` keyword of `ip route vrf`; `capability vrf-lite` and `maximum routes` claimed by course chapter 22; the Catalyst 9300 restrictions on VRF-aware PBR and multicast (other chapters of the same guide describe them).
- **`show vrf` with several interfaces**: the exhibit in encor-2a-vrf-showvrf-wrongvrf lists two interfaces on one line, as the Cisco sample does; I did not see how longer lists wrap.
- **encor-2a-vrf-crossed-vlans**: the statement that the VRF name is local and not carried in OSPF packets is reasoning from how VRF-lite works, not a sentence from a fetched page.
- **encor-2a-vrf-eigrp-as-missing**: the exhibit uses the classic `router eigrp 100` mode with `address-family ipv4 vrf`; the 9300 guide only states, in a note, that `autonomous-system` is required in the address family.

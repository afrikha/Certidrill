# Q-dccor-1a — questions DCCOR, domain `network`, objectives 1.1.1–1.2.1

49 files `content/dccor/questions/network/dccor-1a-*.yaml`, all `draft`, English only. Validator: `49 files, 0 problem(s). Types: single=36 dragdrop=3 multi=8 ordering=2`.

- Per objective: 1.1.1 = 6, 1.1.2 = 6, 1.1.3 = 6, 1.1.4 = 6, 1.2.1 = 25.
- Types: single 36, multi 8 (all "Choose two.", 5 options), dragdrop 3 (BGP modes, PIM RP methods, STP extensions), ordering 2 (vPC domain + peer link, LACP channel + min-links).
- Difficulty: 12 easy, 25 medium, 12 hard.
- Single answers spread: a 9, b 9, c 9, d 9.
- Exhibits: 15 questions (config exhibits, plus output exhibits for `show ip ospf interface`, `show vpc role` and `show spanning-tree mst configuration`, following the layouts in the Cisco guides).
- No existing dccor stem when the batch started; MP-BGP questions stay away from VXLAN EVPN (batch 1b).

## Sources fetched (Nexus 9000 NX-OS 10.6(x) guides)

Unicast Routing: OSPFv2, OSPFv3, BGP, Configuring HSRP, Configure VRRP, Configuring Object Tracking. Multicast Routing: Configuring PIM and PIM6, Overview, Configuring MSDP. Interfaces: Configuring Port Channels, Configuring vPCs. Layer 2 Switching: Configuring Rapid PVST+, Configuring MST, Configuring STP Extensions. VXLAN: Configuring the Underlay (for the `show ip ospf interface` P2P layout).

## Not verified on a fetched page (review)

- dccor-1a-bgp-vrf-ipv6-router-id: the guide says an IPv6 neighbor in a VRF without IPv4 interfaces does not come up and recommends a router ID per VRF; it does not say explicitly that a global `router-id` is not inherited by the VRF. The exhibit includes a global `router-id`, so the question depends on that reading.
- dccor-1a-bgp-neighbor-af: the guide says the address family must be configured under each neighbor; the stem only states "no IPv4 unicast prefixes are exchanged", not the session state.
- dccor-1a-pim-bsr-listen: the explanation of `ip pim bsr forward` (forwards without listening) is inferred from the `{listen [forward] | forward [listen]}` syntax.
- dccor-1a-nssa-asbr: type 7 to type 5 translation by the ABR is standard OSPF behavior, not quoted from the guide.
- dccor-1a-vrrp-owner-priority: the equal-priority tie-break (higher IP) is used only in an explanation.

## Deviations and doubts

- The OSPFv2 guide spells the NSSA translate keyword two ways (`translate type7` / `translate type 7`): no question uses it.
- The port-channel guide gives both 32 links and 16 links (LACP): no question uses a link count. `lacp min-links` range 1–16 is quoted from the procedure.
- The vPC guide and the port-channel guide differ on the PXE/LACP recommendation (`lacp suspend-individual` + `lacp mode delay` vs `no lacp suspend-individual`); dccor-1a-lacp-suspend-individual asks for ports in the individual state, which only `no lacp suspend-individual` provides, and delayed LACP is not an option.
- The BGP guide is contradictory on next-hop-self on route reflectors and on the router ID fallback (first interface vs highest physical address): neither point is asked; dccor-1a-bgp-router-id-change relies only on the loopback0 rule, which both passages agree on.
- No `show port-channel summary`, `show bgp summary` or `show hsrp` layout was seen on a fetched page: these cases are described in prose or with configuration exhibits.
- The `force` option: the guide does not list the allowed VLAN list among the parameters replaced by the port-channel values, so dccor-1a-lacp-force-join only claims that the port joins.
- `vpc role preempt` appears in the guide both at the exec and the configuration prompt; the option gives the command without a mode.

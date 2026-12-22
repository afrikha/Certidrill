# Q-ensdwi-3c — questions ENSDWI, domain `routers` (3.5.2, 3.5.3, 3.5.4, 3.6.1, 3.7.1)

54 standalone questions in `content/ensdwi/questions/routers/`, prefix `ensdwi-3c-`, all `status: draft`, English only.

- Per objective: 3.5.2 = 5, 3.5.3 = 5, 3.5.4 = 5, 3.6.1 = 20, 3.7.1 = 19.
- Types: single 39, multi 9, dragdrop 4, ordering 2 (as assigned).
- Difficulty: 13 easy / 28 medium / 13 hard.
- Correct option positions (single): a 8, b 10, c 11, d 10.
- Checks: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-3c-` → 54 files, 0 problem(s); `npm run content:validate -- --cert ensdwi --prefix ensdwi-3c-` → 0 problem(s), 0 warning(s).
- Every reference title was checked against the live `<title>` of the page (27 URLs, all www.cisco.com).

## Sources fetched (www.cisco.com)

- Routing Configuration Guide, Release 26.x and Later: OMP route redistribution; OSPF and OSPFv3 protocol; Configure OSPF; BGP for Cisco SD-WAN overlay networks; Configure BGP; Redistribute BGP routes and AS path information; Verify BGP redistribute route in OMP; EIGRP in IOS XE Catalyst SD-WAN devices; Configure EIGRP; Verification commands for EIGRP configuration; multicast overlay (overview, routing for IOS XE, configure, feature history, traffic flows, hub-and-spoke verification); RP selection by a PIM BSR; Configure a PIM BSR.
- Qualified Command Reference: OMP commands (`advertise`, `overlay-as`). The troubleshooting chapter is truncated by WebFetch before the multicast `show` commands.
- Cisco Catalyst SD-WAN Design Guide (OSPF, BGP, EIGRP and VRRP sections).
- Tech notes: Resolve BGP-OMP Routing Loop when BGP Routing and SoO Are Used (215992); Troubleshoot Auto-RP in Cisco SD-WAN Multicast Deployment (223043).
- Configuration Groups Reference Guide: Introduction; Using Configuration Groups; Using Configuration Groups, 20.15 and Later; Configuration Group Workflows; CLI Add-On Profile; System, Transport & Management, Service and Policy Object profiles.
- Policy Groups Configuration Guide, Release 26.x and Later: Policy groups; Add policy group; Policy group workflows; feature history; Application Priority and SLA pages.

## Exhibits (11 of 54)

All exhibits follow layouts seen on the fetched Cisco pages. Only values, prompts and addresses were changed:
- OMP configuration blocks (1a/command reference and tech note 215992 layout);
- BGP configuration (tech note 215992);
- EIGRP named-mode configuration (Configure EIGRP);
- `show eigrp address-family ipv4 vrf 1 topology` (EIGRP verification page; the Vector metric block was removed to stay within 15 lines);
- OMP route entry in detail layout (BGP verify page; loss-reason, path-id, label, type and some other lines were removed). The command line was left out on purpose: from 17.18.1a / 17.15.2, Cisco says `show sdwan omp routes <prefix>` needs `tenant` and `vpn`, and that form prints a table layout. The exhibit is titled "OMP route entry", not presented as the output of one specific command;
- `show platform software sdwan multicast remote-nodes vrf 1` (Configure a PIM BSR);
- standard ACL and VRF multicast sample configuration (Configure multicast overlay routing);
- `sdwan multicast address-family ipv4 vrf 1` with `replicator threshold` / `spt-only` (multicast and BSR pages; the two lines are combined in one address family on Edge1);
- one transport interface block with `ip pim sparse-mode`, shown as the wrong proposal.

Exhibits are below a third because 3.7.1 (19 questions) is GUI-only, and the profile says to describe GUI screens in prose. Outside 3.7.1 the share is 11 of 35. `show sdwan omp multicast-routes` and `multicast-auto-discover` are described in prose: I could not load their command-reference layout (truncated page). The vEdge tech note 215104 layout was not used.

## Doubts and decisions

1. **OSPF external routes into OMP.** The 26.x redistribution page and the Design Guide say that OSPF external routes need `advertise ospf external`. The Qualified Command Reference description of `advertise` says that OSPF external routes are advertised by default in the global OMP configuration. The questions follow the guide; the exhibit of `ensdwi-3c-ospf-advertise-external` shows the full OMP block, with no global address family.
2. **OSPF and BGP in VPN 0.** The 26.x OSPF and BGP overview pages say that the protocol can be configured "in any VRF except the transport and management VRFs". But the Configure OSPF page offers the template for the Transport & Management VPN, the Transport & Management profile lists BGP and OSPF Routing, and the Design Guide describes underlay OSPF and BGP. `ensdwi-3c-eigrp-transport-side` treats BGP, OSPF and static routes as valid in VPN 0 and EIGRP as unsupported, which Cisco states explicitly.
3. **BGP distances** (local 200 vs 20 between template and configuration group): avoided, as the pipeline note asks.
4. **DN bit, AD 252, `capability vrf-lite`, SoO, SDWAN-Down bit**: these come from the Design Guide, which marks them as IOS XE (251 on vEdge); the 26.x routing pages do not mention them.
5. **"Two IOS XE devices at one site must both be replicators."** This appears only on the PIM BSR page, so the question (`ensdwi-3c-mcast-bsr-dual-replicator`) is set in a BSR design.
6. **The unicast route requirement for multicast** comes from the hub-and-spoke traffic-flow page, which says it applies to hub-spoke, full mesh and dual border, and from the Auto-RP tech note (root cause and workaround).
7. **Data policy and multicast.** Cisco only says "data policies don't match multicast; use default-action accept". `ensdwi-3c-mcast-data-policy-default` infers that a drop default action blocks multicast.
8. **Policy groups.** Some chapter-36 statements could not be confirmed on the fetched 26.x pages, so no question depends on them: custom applications not supported, no switching back from the advanced layout, VPN names versus CLI-template VPN IDs. The statements used were confirmed: push to all associated devices and the Controllers for Application Priority & SLA versus selected devices for NGFW/DNS/SIG, dissociation not removing the policy, the configuration-group prerequisite, and tag rules from 26.1.1 / 26.1.1.1.
9. **Configuration group facts.** The `is-vmanaged disable` step for a Catalyst 8000V, one tag rule per group, one group per device, template xor group, and "TLOC extension recommended" for dual-router sites come from the Configuration Groups guide pages listed above. That guide has no release number in its URL (updated December 2026).
10. **Overlap with other batches.** `ensdwi-1a-omp-advertise-bgp` already tests "add `advertise bgp`". My BGP questions test other decisions: `redistribute omp`, the SoO send-community, `propagate-aspath`, and the reading of the OMP route. 3b's `omp-ad-local-bgp` (iBGP wins over OMP) contrasts with `ensdwi-3c-ospf-ad-252` (DN-bit route at 252 loses to OMP).

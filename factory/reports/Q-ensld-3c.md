# Q-ensld-3c — QUESTIONS, ENSLD (300-420 v1.1), domain `wan`, English only

44 questions in `content/ensld/questions/wan/`, prefix `ensld-3c-`: 3.4.1 = 19 (`ar-`), 3.5.1 = 25 (`de-`). Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard. 14 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems.

## Sources (read 2026-12-22)
- Cisco Catalyst SD-WAN Design Guide, read in parts; 26.x guides: control components redundancy, OMP route redistribution, OMP graceful restart, multicast overlay, per-tunnel QoS, forwarding and QoS, on-demand tunnels (mechanism, restrictions), Multi-Region Fabric basics, pairwise keys, segmentation, FEC, NAT DIA, service insertion, TLOC extension, Plug and Play workflow, on-site bootstrap; 17.x guide: disaster recovery.
- All pages were read through WebFetch, whose answers are extracts made by a small model, not the full text.
- Process: some pages were requested several at a time in one step (four parts of the design guide, then six guides), not one by one as the rules ask. No page refused access.
- Reference titles are those already used in the ENSDWI bank for the same URLs; WebFetch confirmed most of them, sometimes in a shortened form.

## Doubts
- The design guide covers Manager 20.6 and below, with some later notes. The defaults that come from it (graceful restart 12 h, key lifetime 24 h, poll interval 10 min x 6, 4 ms between cluster members, two Controllers per TLOC) appear in exhibits, stems or explanations. Several aren't repeated on the 26.x pages read.
- OMP and EIGRP: the route redistribution page lists EIGRP as explicit, while the extract of the route advertisements page says that IGP routes are advertised by default. `ar-bgp-lan-both-directions` therefore uses BGP only, on which both pages agree.
- Plug and Play: DHCP isn't strictly required (the workflow page describes automatic address detection), while chapter 34 says "needs DHCP". The questions say "obtains an address automatically" and rely on the missing Internet access.
- Pairwise keys: the page shows an example with the feature enabled and doesn't state the default. The default of one key per TLOC comes from the design guide.
- Not used, as asked: maximum anti-replay window, OMP hold timer value.

## Points for review (deduced, not written by Cisco in this form)
- `de-spoke-to-spoke-dropped`: follows chapter 35 and the rule that an OMP route needs a reachable TLOC.
- `de-vrrp-tracking`: the design guide says to track on the primary router only and prefers a prefix list; the case "both routers lose the prefixes" is deduced.
- `de-controller-capacity`, `de-tunnel-count-restrict`, `de-order-topology-tunnels`, `de-hub-horizontal-scaling`: calculations; the platform limits (1,000 and 3,000 tunnels, 60 %) are invented and given in the exhibits.
- `ar-brownout-timers`: the minimum of 120 hellos per average is a requirement of the scenario, in line with the lowest poll interval that the guide recommends (120 s).
- `ar-pairwise-keys`: that a compromised router exposes traffic between other sites follows from the shared key per TLOC.
- `ensld-3a-` already has a migration ordering question and a data center placement question (3.1.6): this batch has no migration question, to avoid a duplicate.
- Similar decisions exist in the ENSDWI bank (Manager disaster recovery, Manager connection on LTE, symmetric NAT), with other scenarios.

## Chapter to complete
- 34: Manager connection preference (0 = never on this interface); worst-case detection = poll interval x multiplier (6 by default); routers with different site IDs at one site build tunnels to each other; BGP and EIGRP must be added to OMP explicitly; Plug and Play without DHCP.
- 35: overlay multicast is IPv4 only, and the RP may be outside the fabric; FEC sends one parity packet per four packets and recovers one loss; a TLOC in a tunnel group also builds tunnels to TLOCs without a group; on-demand tunnels need a specific backup route from the hub (a summary isn't enough) and don't work with pairwise keys (the last three points aren't tested).

# QZ-dccor-15-packet-flow — end-of-chapter quiz, dccor, chapter 15-packet-flow

File: `content/dccor/quizzes/15-packet-flow.yaml`. 10 questions, objective 1.5.1, English only, all `status: draft`.

- Positions 1–5: difficulty 1, 1, 2, 2, 2 (single, single, multi, single, single).
- Positions 6–10: difficulty 3 (single with a configuration exhibit, dragdrop, ordering, multi, multi "Choose three").
- Check: `npx tsx factory/check-quiz.ts dccor 15-packet-flow` gives 0 problem(s), 0 warning(s), before and after the candidate reread.

## Not in the mock exam

All 25 bank questions of 1.5.1 (`dccor-1c-pf-*`) were read, along with the related 1.3.1 questions (`dccor-1a-vpc-*`, `dccor-1b-*` on ingress replication, the vPC VTEP, ARP suppression and the L3VNI). The quiz tests other decisions:

1. FTAG trees for ACI multi-destination traffic.
2. A bridged hop inside a VLAN that has an SVI.
3. Which ports IGMP snooping forwards a group to.
4. The (*,G) RPF interface (toward the RP) versus the (S,G) one.
5. The ACI distributed gateway after a vMotion.
6. A missing `member vni ... associate-vrf` on one leaf.
7. Which lookup each device performs, bridged and routed.
8. Spine proxy with a COOP hit, then remote endpoint learning on both sides.
9. ARP with ARP Flooding disabled: unicast toward a known target, and gleaning for a silent host in the same subnet.
10. Ingress replication flood list with a vPC anycast VTEP and a leaf without the VNI.

Peer-link failure, orphan suspend, peer-gateway, symmetric IRB encapsulation, ARP gleaning for routed traffic and Hardware Proxy drops are already in the bank, so the quiz leaves them out.

## Sources fetched (2026-12-15)

- ACI Fundamentals 6.1(x), Forwarding Within the ACI Fabric: FTAG, spine proxy hit and miss, egress learning, return packet, L3 VNID, distributed gateway.
- APIC Layer 2 Networking 6.1(x): Cisco ACI Forwarding, and Bridging (BD settings).
- ACI Fabric Endpoint Learning white paper: ARP with flooding disabled, gleaning "even if the target IP and the source IP are in the same subnet", timers.
- NX-OS 10.6(x) guides:
  - Layer 2 Switching;
  - IGMP Snooping;
  - PIM and PIM6;
  - vPCs;
  - VXLAN: Overview, Configure VXLAN, Configure VXLAN BGP EVPN.
- RFC 1812, 4541, 7432, 7761, 8365 and 9135.

## Doubts and inferred points

- **Q10.** No fetched page says in so many words that a vPC VTEP pair advertises its route type 3 with the shared secondary address. The answer rests on:
  - the Configure VXLAN page: "The secondary IP address is used for all VXLAN traffic that includes multicast and unicast encapsulated traffic" and "must be same on both vPC peers";
  - the chapter: remote VTEPs see one next hop;
  - RFC 7432 and 8365: the IMET route, whose originating router's IP is the NVE's address.

  The stem rules out advertise-pip. The same page notes that the secondary address has no effect when the new NVE anycast interface is configured; the stem uses the secondary address model only.
- **Q3.** The NX-OS IGMP snooping page does not say in so many words that group traffic is also sent to multicast router ports. The rule comes from RFC 4541 §2.1.2 ("must also be forwarded on router ports"), and router ports learned from queries from §2.1.1. The page says only that snooping "tracks which ports are attached to multicast-capable routers".
- **Q7.** The egress IP lookup in the VRF for a packet received in the L3VNI comes from RFC 9135 (§5.5), not from an NX-OS page. The NX-OS VXLAN guide configures the L3VNI but does not describe the symmetric data path; the same choice was made in Q-dccor-1c.
- **Q2.** The TTL rule is cited from RFC 1812. WebFetch returned only its introduction ("removes the Link Layer header ..., modifies the IP header, and replaces the Link Layer header") and section 2.3, not section 5.3.1.
- **Q8.** The ACI Fundamentals page states the egress learning and the return packet populating both sides. That the reply goes straight to leaf 101 without the spine proxy is the consequence the page draws ("a return packet populates the forwarding table on both sides of the flow").

## Possible problems in the chapter (for FIX-dccor-course)

- **vPC section.** The chapter says "A single-attached (orphan) device on the secondary loses connectivity unless its port is set with `vpc orphan-ports suspend`". This is misleading. The vPC 10.6 guide describes `vpc orphan-ports suspend` as making the secondary suspend that orphan port together with its vPC ports, which helps a device that has another (standby) link to the primary. A truly single-attached device is not saved by suspending its only port. Bank question dccor-1a-vpc-orphan-suspend uses the command correctly, with an active/standby firewall.
- **vPC section.** The chapter does not mention that, after a peer-link failure, the secondary also brings down the VLAN interfaces of the vPC VLANs ("the system brings down associated VLAN interfaces on the secondary vPC peer device", vPC 10.6 guide). No quiz answer depends on it.
- **ACI bridge domains.** The ACI Fundamentals 6.1 page says that "Layer 2 unknown unicast flooding is enabled by default within the BD". C-dccor-2 noted that it found no default for L2 Unknown Unicast. This may be worth adding to chapter 15 or 16 after a check on the 6.2 GUI, since bank questions do not rely on a default.
- **Spelling.** Bank question dccor-1a-vpc-orphan-suspend writes `vpc orphan-port suspend` (singular). The 10.6 guide example is `switch(config-if)# vpc orphan-ports suspend`, as in chapter 15. For FIX-dccor-bank-network.

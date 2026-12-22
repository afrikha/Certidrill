# QZ-dcaci-33-l3out-profiles-routing — end-of-chapter quiz, DCACI chapter 33

File: `content/dcaci/quizzes/33-l3out-profiles-routing.yaml`, 10 questions `dcaci-qz-33-01` to `-10`, objective 3.2.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 33-l3out-profiles-routing` → 0 problem(s), 0 warning(s).

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | The AS number of BGP L3Outs comes from the BGP Route Reflector settings |
| 2 | 1 | single | Two OSPF areas need two L3Outs |
| 3 | 2 | single | A port that is already an EPG trunk needs an SVI |
| 4 | 2 | multi (2 of 5) | Static route that must go away while the port stays up: BFD or IP SLA, not Auto State |
| 5 | 2 | single | Calculated OSPF cost (reference 40,000 Mbps) and equal-cost paths |
| 6 | 3 | dragdrop | Negotiated BGP hold time, before and after a change of the timers policy |
| 7 | 3 | ordering | Five sources of one prefix, by administrative distance |
| 8 | 3 | single | vPC with static routing: same secondary address on both sides |
| 9 | 3 | multi (2 of 5) | Plan audit: EIGRP limit per VRF and leaf, Encap Scope VRF across two VRFs |
| 10 | 3 | multi (3 of 6) | eBGP between loopbacks: place of the peer profile, loopback different from the router ID |

## Mock-exam overlap

The 34 bank questions of 3.2.1 and the stems of 3.2.2 were read. The closest ones, with the difference:

- 4 and `static-route-stays-after-failure`, `track-address-behind-next-hop`: here the port stays up, so Auto State is a wrong answer.
- 7 and `next-hop-preference`: here the preference of 0 is one trap in a comparison of five protocols.
- 8 and `firewall-next-hop-on-vpc`: the bank asks for the next hop; the quiz asks for the error in the ACI addresses.
- 9 and `router-id-audit`, `eigrp-l3out-facts`, `two-protocols-one-svi`: same kind of table as the first, other rules; Encap Scope is tested between two VRFs.
- 10 and `ebgp-loopback-requirements`: the quiz gives two complete configurations with a loopback that is not the router ID.

## Sources downloaded on 2026-12-22 (with curl)

- ACI Fabric L3Out White Paper; ACI Design Guide (L3Out sections); tech note 218046.
- APIC Layer 3 Networking Configuration Guide 6.2(x), sub-pages: BGP, OSPF, EIGRP, IP SLA, SVI auto state, SVI encapsulation scope and its guidelines, L3Out connection types, L3Out wizard.
- RFC 4271 (hold time).

## Doubtful points avoided

- BFD on a loopback BGP session (chapter 33 is out of date): question 6 says that BFD is not used, and question 10 does not mention it.
- IP SLA for static routes in a vPC topology (not supported): question 4 uses a single port, not a vPC.
- Not used: EIGRP and MTU, the subinterface MTU, the overlap of the router ID with an interface subnet, stub areas.

## Not confirmed

- Question 9, `New-5`: the documents say that Encap Scope VRF shares a VLAN between L3Outs **of the same VRF**. The refusal for two different VRFs on one leaf is deduced from this rule. The exhibit gives the VLAN scope Global, because the effect of a port-local scope on L3Out SVIs was not checked.
- Question 8: the effect of two different secondary addresses is deduced from the rule of the Design Guide (same secondary address on both vPC peers).
- Question 7: the full sequence is deduced from the documented default distances (eBGP 20, OSPF 110, EIGRP external 170, iBGP 200).
- The exhibits are tables and excerpts written for the questions. They do not come from a live fabric.

## Chapter 33, points to check (not edited)

- The two corrections listed in `FIX-dcaci-bank-external.md` (multihop BFD, IP SLA on a vPC) were still not applied when the quiz was written.
- "Logical interface profile": the chapter does not say that a port used as a trunk by EPGs cannot be a routed interface or subinterface. It is only implied by the table (SVI, "the same port shared with EPG VLANs"). A sentence would help for question 3. Source: L3Out White Paper, "Logical Interface Profile details".
- "BGP", keepalive and hold: the chapter could say that a change of the timers takes effect only at the next session (L3Out White Paper, "BGP timer policy"). Question 6 relies on it.
- "OSPF": the chapter says that a cleared Originate Summary LSA sends a default route. The white paper adds that no default route is created if the area has no type 3 LSA in the first place.

No error was found in the bank questions of 3.2.1.

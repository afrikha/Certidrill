# QZ-dccor-11-ospf-mp-bgp — end-of-chapter quiz, dccor chapter 11 (OSPFv2, OSPFv3, MP-BGP)

File: `content/dccor/quizzes/11-ospf-mp-bgp.yaml`, 10 questions `dccor-qz-11-01` to `-10`, English only, all `draft`.
Check (2026-12-15): `npx tsx factory/check-quiz.ts dccor 11-ospf-mp-bgp` → 1 quiz file, 0 problem(s), 0 warning(s), run after the final reread. The first run hit a YAML error in `content/dccor/questions/security/dccor-5a-macsec-*.yaml`, which another agent was still writing (`@REF` placeholders). I did not touch those files. The next run passed.

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.1.1 | 1 | single | `no router ospf` leaves the interface `ip router ospf` lines (b) |
| 2 | 1.1.2 | 1 | single | BGP default keepalive/hold 60/180 (d) |
| 3 | 1.1.1 | 2 | single | MTU mismatch: raise the spine to 9216, not mtu-ignore or 1500 (a) |
| 4 | 1.1.1 | 2 | single | `area 0.0.0.10 range` on the ABR vs summary-address / wrong area / no-advertise (c) |
| 5 | 1.1.2 | 2 | single | `redistribute direct route-map` under the BGP address family (c) |
| 6 | 1.1.1 | 3 | dragdrop | OSPFv3 command modes: router vs `address-family ipv6 unicast` vs interface (reuse) |
| 7 | 1.1.2 | 3 | ordering | TCP 179 → OPEN with MP capability AFI 25/SAFI 70 → KEEPALIVE → UPDATE with MP_REACH_NLRI |
| 8 | 1.1.1 | 3 | multi (2 of 5) | Adjacency exhibit: passive interface + hello mismatch; instance tags, cost and MTU are distractors |
| 9 | 1.1.1 | 3 | single | Parallel unnumbered links → Layer 3 port channel with `ip unnumbered` (d) |
| 10 | 1.1.2 | 3 | multi (2 of 5) | eBGP spines with one AS per leaf: `retain route-target all` + next-hop unchanged, no `disable-peer-as-check` |

Every exhibit is a configuration (Q8 shows both switches side by side, Q10 a spine), so there is no command-output exhibit.

## Mock-exam overlap

I read the 12 bank questions for 1.1.1 and 1.1.2 (`dccor-1a-*`). I also read the 1.3.1 questions on the same chapter material: `dccor-1b-ebgp-spine-commands`, `-evpn-send-community`, `-ibgp-spine-rr` and `-underlay-ospf-p2p`. None of their decisions is repeated. Q10 uses the same three spine commands as `dccor-1b-ebgp-spine-commands`, but with a different deciding fact: each leaf has its own AS, so `disable-peer-as-check` becomes wrong and the answer has two items, not three. A reviewer who sees this as too close could replace Q10.

## Sources fetched (2026-12-15)

- NX-OS 10.6(x) Unicast Routing guide, chapters OSPFv2, OSPFv3 and BGP (each page downloaded in full, because WebFetch truncates them).
- NX-OS 10.6(x) VXLAN guide: Configuring the Underlay, and Configure VXLAN BGP EVPN.
- RFC 2328 (§10.5 hello checks, §10.6 MTU in DD packets), RFC 4271 (port 179, OPEN then KEEPALIVE, the UPDATE NLRI field carries IPv4 only), RFC 4760 (MP_REACH_NLRI, capability code 1) and RFC 7432 (AFI 25 / SAFI 70, carried in MP_REACH_NLRI).

## Doubts and inferences

- **Q8, hello mismatch.** The NX-OS OSPFv2 guide says only that neighbors "compare information in the Hello packet to determine if the routers have compatible configurations". The rule that HelloInterval and RouterDeadInterval must match comes from RFC 2328 §10.5, which is cited.
- **Q8, instance tags.** The guide says "the instance tag can be any string". That the tag is not carried in OSPF packets, so UNDERLAY and FABRIC can peer, follows from the RFC 2328 packet formats and from the chapter. No Cisco page says it in one sentence.
- **Q8, passive interface.** The explanation cites the guide's wording: the command suppresses routing updates, and passive interfaces form no adjacencies.
- **Q3.** The stem says the neighbor never reaches FULL. It does not name the ExStart state: no Cisco page I fetched names ExStart for an MTU mismatch. Behaviour sources: the NX-OS default of no adjacency on an MTU mismatch, and RFC 2328 §10.6.
- **Q5, wrong modes (options a and d).** The explanations say that Cisco's procedure configures redistribution in `config-router-af`. They do not claim that NX-OS rejects the command in the other modes, because I did not see the error message.
- **Q6, OSPFv3 guide oddities.** The guide also shows `area ... default-cost` and `area ... filter-list` under `config-router-af`, and once spells the default route keyword `default-information-originate` (hyphenated) in a `config-router-af` example. The quiz avoids both.
- **Chapter 11 (not edited).** It says that "summaries, redistribution, default route, filter lists" go under the OSPFv3 address family, which matches the guide. Its OSPFv3 table could also mention `area default-cost` in the address family (for FIX-dccor-course, minor). No error found in the chapter for the facts this quiz uses.
- **Q10.** That `disable-peer-as-check` is not needed with one AS per leaf is inferred from Cisco's wording: it is required "when all leafs are using the same AS but the spines have a different AS". The option's explanation also justifies it with the AS path.
- **Logged contradictions.** No correct answer depends on any of the contradictions logged in `factory/cisco5-pipeline.md`: next-hop-self on route reflectors, the router ID fallback, automatic route targets with eBGP, `feature vn-segment`, Anycast-RP, or the VRF IPv6 router ID.

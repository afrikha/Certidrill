# Q-ensld-2a — QUESTIONS, ENSLD (300-420 v1.1), domain `campus`, English only

60 questions in `content/ensld/questions/campus/`, prefix `ensld-2a-`: 2.1.1 to 2.1.4 = 9 each, 2.2.1 to 2.2.3 = 8 each. Types: single 44, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 29 medium, 16 hard. 20 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems. No other question existed in `campus/` when the batch was written: overlap with `ensld-2b-` and `ensld-2c-` to be checked in review.

## Sources (read 2026-12-22)
- PDF text extracted locally: Campus Network for High Availability Design Guide (2008), vPC best practices guide (2021), relevant parts only.
- WebFetch extracts (made by a small model, long pages partly read): StackWise Virtual 17.15 guide and white paper; Campus LAN and WLAN design guide (first half); routed access guide; HSRP (Catalyst 9500 17.12, IOS XE 17.x), VRRPv3 and GLBP (Catalyst 9300 17.15); NSF/SSO and stack management (Catalyst 9300 17.15); OSPF NSR and BGP NSR (IOS XE 17.x); BFD (Catalyst 9500 17.12); MST, optional STP features, UDLD (Catalyst 9300); STP (Catalyst 9500 17.16); RSTP and REP tech notes; RFC 3623, 4724, 5880, 5882.
- Process: many www.cisco.com pages were requested several at a time in the same step, not one by one as the rules ask. No page refused access.

## Doubts
- `nsr-provider-refuses`: the BGP NSR page is written for a provider edge router and its customers. The question applies the same principle to an enterprise border router.
- `lf-closet-chain-black-hole`, `fc-order-designs`, `fc-keep-distribution-link`, `nsf-where-to-spend`: they rest on the 2008 design guide and the routed access guide. No more recent figures were found.
- Cisco's 9300 guide says that an NSF-aware device can't help two restarting neighbors at the same time; RFC 3623 allows it. Not tested.
- Precedence between BGP graceful restart and NSR: the IOS XE page mentions a change of preference and a `prefer` keyword, while chapter 21 says that graceful restart takes precedence. Not tested; to check in FIX.
- HSRP with SSO: the Catalyst guide says "not supported", the IOS XE 17.x guide describes SSO-aware HSRP. Not tested.
- MST instances: 64 or 65 according to the page. The questions give 64 as a fact of the scenario and don't depend on it.

## Points for review
- Scenario figures are invented and stated in the stems: 600 ms and 3 s switchovers, 700 ms OSPF reroute, measured outages, virtual port totals.
- `fc-shared-link-type`: the output follows the layout already used in the ENCOR and CCNA banks; its values are invented (100 Mbps half duplex, cost 19).
- `bfd-asymmetric-detection` and `ospf-helper-exit` follow the RFCs, not a Cisco page.

## Chapter to complete
- 21: BFD timer negotiation (the slower rate applies, the peer's multiplier is used: RFC 5880) and BFD for IBGP over an IGP that already uses BFD (RFC 5882, 10.2); BFD with static routes; events that end OSPF graceful restart other than a topology change (expiry of the grace period, RFC 3623); order of the OSPF NSF steps; uplinks placed on stack members other than the active switch.
- 22: UDLD normal mode doesn't detect one-way traffic on correctly connected fibers, aggressive mode does; a shared (half-duplex) link; removal of the Layer 2 link between distribution switches makes an access switch a transit switch.

# FIX-enarsi-course-1 — correction pass, ENARSI course part 1 (chapters 00, 11-16 and quizzes 11-16)

Scope (Decisions, cisco4-pipeline.md): chapters 00, 11, 12, 13, 14, 15, 16 and quizzes 11-16. Inputs read: the Decisions section, the enarsi Runs rows and the Review / FIX notes of `factory/cisco4-pipeline.md`; C-enarsi-1 and C-enarsi-2; Q-enarsi-1a to 1d; QZ-enarsi-11 to 16; and FIX-enarsi-bank-layer3, -vpn, -security and -services (none of them has a remark on chapters 00 or 11-16). Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No file was created or deleted, and no bank question was changed: no chapter fix below makes one wrong.

Checks (2026-12-15):
- `npm run -s content:validate -- --cert enarsi`: 684 files, 0 problem(s), 0 warning(s); course 0 problems; quizzes 0 problems, 0 warnings.
- `npx tsx factory/check-cert.ts enarsi` (whole course and my chapters): 0 problems.
- `npx tsx factory/check-quiz.ts enarsi`: 0 problem(s), 0 warning(s).

Prose words after the fixes: 11 = 1,969; 12 = 2,028; 13 = 1,975; 14 = 1,841; 15 = 1,829; 16 = 1,762.

## Changed files

- `11-administrative-distance-redistribution.en.md`, seed-metric table, `subnets` keyword (note from QZ-enarsi-11).
  - Both sources are confirmed. The Catalyst 9300 IOS XE 16.9 command reference (`redistribute (IP)`) says "Irrespective of whether the subnets keyword is configured or not, the subnets functionality is enabled by default". Tech note 8606 says that without the keyword OSPF redistributes only major networks that are not subnetted.
  - The chapter now states both and tells the reader to type `subnets`, so no answer depends on the release.
  - Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/16-9/command_reference/b_169_9300_cr/unicast_routing_commands.html and https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8606-redist.html
- `12-route-maps-loop-prevention-summarization.en.md`, five changes:
  1. **Prefix list.** The row `ge 24 le 24` is replaced by `ge 24` (from /24 to /32). The rule `length < ge < le <= 32` is added, and the key point is updated. A ge = le entry is not confirmed by Cisco (QZ-enarsi-19 note); the BGP command reference confirms "If only the ge value is specified, the range is ... to a full 32-bit length". Source: https://www.cisco.com/en/US/docs/ios/iproute_bgp/command/reference/irg_bgp2.html
  2. **EIGRP `auto-summary` default.** Settled as disabled on current releases, in the classic exam form. The command reference history records "The default behavior was changed to disabled" in 15.0(1)M, 12.2(33)SRE and 12.2(33)SXI4. The default-configuration table of the Catalyst 9300 17.15 guide says "Auto summary: Disabled". The generic IOS XE 17.x EIGRP guide, which still says "enabled by default", is mentioned as outdated text. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-a1.html and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9300_cg/configuring_eigrp.html
  3. **Floating summary.** The chapter now states both sources:
     - The IOS XE 17 EIGRP guide shows `ip summary-address eigrp 100 0.0.0.0 0.0.0.0 250` in classic mode, and a distance after the mask under `af-interface` in named mode (its example: `summary-address 192.168.0.0 255.255.0.0 95`).
     - The command reference says the admin-distance argument was removed in IOS XE Release 3.2S and points to `summary-metric`.
     - Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-i1.html
  4. **Troubleshooting row "discard route removed".** "or add a static route to Null0 for the summary range" is added, because quiz 12 Q9 (answer c) relies on it.
  5. **Key point on `ge`.** It now says that `ge 24` alone runs from /24 to /32.
- `13-pbr-vrf-lite-bfd.en.md`: a paragraph after the PBR decision table (QZ-enarsi-13 note).
  - The table follows the IOS XE 17 router PBR guide: the entry applies "if all of the match clauses are met", and after a deny "no further route maps ... will be examined".
  - The Catalyst 9300 17.18 guide describes a "logical or" across match commands, and a deny decision that moves to the next sequence. The paragraph says the platform decides in that case.
  - The 9300 restrictions already in the chapter were rechecked and are unchanged.
  - The BFD defaults were also rechecked and are unchanged: `bfd slow-timers` 1000 ms (range 1000-30000), interval 50-999, multiplier 3-50, echo enabled by default. They are on the protocol-independent command reference A-R.
  - Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr.html, https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/rtng/b_1718_rtng_9300_cg/protocol_independent_features.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_pi/command/iri-cr-book/iri-cr-a1.html
- `14-eigrp-neighbors-stubs.en.md`, three changes:
  1. **Secondary addresses.** "EIGRP never peers over secondary addresses" is replaced by what tech note 118974 says: hellos and all other packets are sourced from the primary address, and they are accepted if the source falls in the primary or one of the secondary subnets. The key point is updated. Source: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/118974-technote-eigrp-00.html
  2. **Leak map.** One sentence is added on the dual-homed stub. The IOS XE 17 stub guide says that routes learned from distribution device 1 are not advertised to distribution device 2, and that a leak map "identifies routes that would have been suppressed". Together these make quiz 14 Q10 (leak map passing only the default route) follow from Cisco text. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html
  3. **Named-mode IPv6 interfaces.** The statement that the IPv6 address family "runs on every IPv6 interface, automatically" is softened in the table, the exam trap and the key point (unconfirmed per QZ-enarsi-14). The chapter now says only what Cisco documents: there is no `network` statement (the named-mode example has none), `shutdown` under `af-interface` disables the address family on the interface, and `passive-interface` stops the adjacency. No quiz or bank answer depends on the automatic enabling. Source: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/200156-Configure-EIGRP-Named-Mode.html
- `15-eigrp-path-selection.en.md`, three changes:
  1. **Exam tip on 1.9.3.** "Raise the delay on the primary path" is removed. The tip now says to lower the neighbor's reported distance (for example a lower delay on the neighbor's own path), and explains why raising the primary metric is not reliable: RFC 7868 defines the FD as "the lowest distance to the destination since the last time the route went from ACTIVE to PASSIVE state".
  2. **Active timer.** It is now sourced to RFC 7868 ("Cisco implements this as 3 minutes", SIA-query at half, three SIA-replies) and to the `Active Timer: 3 min` line of `show eigrp protocols`. The chapter now names the command reference's contradictory "disabled by default" and tells the reader to rely on the exhibit. The key point is updated.
  3. **`maximum-paths` row.** It now cites tech note 16406: "EIGRP puts up to four routes of equal cost in the routing table".
  - Sources: https://www.rfc-editor.org/rfc/rfc7868.html and https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html
- `16-ospf-neighbors.en.md`: a paragraph on the OSPFv3 router ID (QZ-enarsi-16 note).
  - RFC 5340 says router IDs stay 32 bits and "can no longer be assigned as (IPv6) addresses".
  - On a router with no IPv4 address, configure `router-id`. Cisco pages disagree on what happens without one: the IOS XE 17 OSPFv3 page does not cover it. No answer depends on it.
  - Sources: https://www.rfc-editor.org/rfc/rfc5340.html and https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-ospfv3-xe.html
- `content/enarsi/quizzes/15-eigrp-path-selection.yaml`, Q3 (`enarsi-qz-15-03`).
  - The answer (four next hops) depends on the default of four equal-cost paths. The explanation now sources it to tech note 16406.
  - The EIGRP command reference S-V reference, which has no `maximum-paths` entry, is replaced by that tech note.
  - The answer is unchanged. Source: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/16406-eigrp-toc.html

## Checked, no change

- **Chapter 00:** exam facts match R-cisco-7: 90 minutes, results within 48 hours, 3 years, the specialist certification name, English and Japanese.
- **Chapter 11, EIGRP summary AD:** the AD table keeps 5 for the EIGRP summary. The `ip summary-address eigrp` command reference gives 5 and "the default administrative distance metric for EIGRP is 90" in the same Command Default section. The AD tech note and the IOS XE 17 guide ("null 0 interface with an administrative distance of 5") settle it at 5.
- **Chapter 11, distance syntax:** `distance bgp` and `distance ospf {external | inter-area | intra-area}` were already confirmed by FIX-enarsi-bank-layer3.
- **Chapter 11, IPv4 connected networks:** the rule that connected networks come along with redistribution is confirmed by the 8606 Router B example.
- **Quizzes 11, 12, 13, 14 and 16:** no answer depends on a fact changed above. Every quiz 11 configuration types `subnets`. Quiz 12 uses no ge = le entry and no floating summary. Quiz 13 Q8 is a router case.

## Not confirmed / left as is

- **IPv6 `include-connected` default (ch11):**
  - The keyword and the tech note 112100 example were seen by C-enarsi-1. The rule "not the default in IPv6" is confirmed only by community posts; the `redistribute (IPv6)` reference page was not reachable.
  - Left as is: it is a classic exam point and no answer contradicts it.
- **`summary-metric` exact syntax:** the command reference entry is truncated on fetch (also in the S-V book). The chapter names the command without syntax.
- **Leak map (ch14, quiz 14 Q10):** no fetched Cisco example leaks a learned default route. The behaviour follows from the two Cisco sentences quoted above.
- **Named-mode IPv6 on all interfaces:** this is stated only in Cisco Community posts, so it was removed as a rule (see above).
- **OSPFv3 router ID on an IPv6-only router:** this is contradictory (see the pipeline note). The chapter now says to configure `router-id` and that Cisco pages disagree.
- **VRF leaking (ch13):** "the return traffic also needs a route in the global table toward the VRF's subnets" has no fetched Cisco command example (QZ-enarsi-13). It is left as a routing consequence, because no answer depends on it.
- **Local PBR TCP limit (QZ-enarsi-13 suggestion):** the router guide limits it to a device that has no RIB or FIB entry for the remote host. It is not added: no quiz or bank question relies on it, and the chapter is near its length limit.
- **`timers active-time` "disabled by default":** taken from C-enarsi-2's reading of the command reference (S-V); the fetch of that entry is truncated today. The chapter states the conflict and gives no default of its own.

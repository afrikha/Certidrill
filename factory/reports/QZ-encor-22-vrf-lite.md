# QZ-encor-22-vrf-lite — end-of-chapter quiz, ENCOR chapter 22 (VRF-lite)

File: `content/encor/quizzes/22-vrf-lite.yaml`. There are 10 questions, all on objective 2.2.1, in English only, with status draft. `npx tsx factory/check-quiz.ts encor 22-vrf-lite` reports 0 problems and 0 warnings, both before and after the candidate reread.

- Types: 7 single, 1 multi (position 4), 1 ordering (position 6), 1 dragdrop (position 7). Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Each question tests something the 19 mock-exam questions on 2.2.1 do not:
  - Q1: route targets without BGP.
  - Q2: `vrf definition` vs `ip vrf` for a dual-stack VRF.
  - Q3: one OSPF process per VRF.
  - Q4: an address reused on a transit link plus a VLAN tag for each VRF.
  - Q5: editing a VRF in the mode it was created in.
  - Q6: the hop-by-hop path of a packet.
  - Q7: which routing table each route goes into (an OSPF process without `vrf`).
  - Q8: subinterface number vs dot1Q tag.
  - Q9: `maximum routes` with a threshold vs `warning-only`.
  - Q10: `capability vrf-lite`.
- Exhibits: Q7 and Q8 show configurations. Q10 is a `show ip ospf` output in the layout of the sample on the Cisco page "OSPF Support for Multi-VRF on CE Routers", with values adapted to process 20: Domain ID 0.0.0.20 and 1 normal area. The Domain ID value comes from the pattern of the sample (process 12 shows 0.0.0.12), not from a stated rule.

## Sources fetched (2026-12-08)

- Catalyst 9500 17.13 "Configuring VRF-lite":
  - the TCAM is shared and `maximum routes` is the recommended limit;
  - a packet with no match in its VRF table is dropped;
  - route targets act only when BGP runs;
  - overlapping addresses are allowed;
  - `capability vrf-lite` for OSPF between PE and CE.
- IOS XE 17.x "Multi-VRF Support": a route target "works only if BGP is running", `capability vrf-lite`, and examples with one OSPF process per VRF.
- IOS XE 17.x "OSPF Support for Multi-VRF on CE Routers": the PE checks, and the "Connected to MPLS VPN Superbackbone" line, which is absent once `capability vrf-lite` is configured.
- IOS XE 3S "MPLS VPN VRF CLI for IPv4 and IPv6 VPNs":
  - a VRF can be edited only in the mode it was created in;
  - a VRF cannot be converted back to single-protocol;
  - an interface belongs to one VRF, and IPv4 and IPv6 cannot use different VRFs on one interface;
  - `vrf forwarding` removes the interface's addresses;
  - the address family must be active before an address is configured.
- MPLS Command Reference (mp-m1), "maximum routes": the syntax, `warning-only` (logs but keeps accepting routes), the warn-threshold form (stops adding routes at the limit), the config-vrf-af mode, and the examples `maximum routes 1000 80` and `maximum routes 1000 warning-only`.
- Catalyst 9300 17.18 "Configuring Multi-VRF CE": read, not cited.

## Doubts and unverified points

- **Q10.** No fetched page names the DN bit or the LSA types. The page only says that the PE checks "can be turned off to allow for correct population of the VRF routing table". The symptom in the stem (prefixes in the OSPF database but not in the VRF table) is an inference from that sentence plus the standard PE behaviour. The explanation stays at the level of the page.
- **Q9.** The `maximum routes` facts come from the classic IOS MPLS command reference (an ios-xml book that also covers IOS XE). I found no IOS XE 17 command-reference page for it. The Catalyst 9300 17.18 guide lists a default "VRF maximum routes" value (8000 or 12000), while the command reference says no limit is set by default. No question depends on the default.
- **Q3 and Q7.** No fetched page says word for word that one OSPF process serves only the interfaces of its own VRF. This rests on `router ospf process-id vrf vrf-name` ("specifies a VPN forwarding table"), on the Cisco examples with one process per VRF, and on chapter 22.
- **Q8.** That subinterface numbers are local to each router is basic 802.1Q knowledge, not taken from a fetched page.
- **Q2 option d.** That `ipv6 enable` on an interface needs the IPv6 address family active in the VRF is an inference from the 3S sentence about addresses. That sentence names addresses, not `ipv6 enable`.

## Chapter remarks (no edit made)

- **Exam trap and symptom table.** Chapter 22 says that a routing process or static route configured without `vrf` "lands in the global table". For OSPF this holds only when the global process has global interfaces to learn over. A global process whose `network` statement matches only VRF interfaces forms no adjacency and installs nothing. Q7 tests exactly that case, and the explanation says so. FIX-course could make the wording more precise.
- **Address family on Catalyst switches.** The chapter says `address-family ipv4` must be configured to use IPv4 in a `vrf definition` VRF. The Catalyst 9500 17.13 IPv6 procedure says the address family is "(Optional) IPv4 by default. Configuration MUST for IPv6", and its IPv4 procedure has no address-family step. The two may differ between platforms. No quiz question depends on it.

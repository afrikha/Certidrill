# QZ-enarsi-21-mpls-l3vpn — report

File: `content/enarsi/quizzes/21-mpls-l3vpn.yaml`, 10 questions (`enarsi-qz-21-01` to `-10`), English only. `npx tsx factory/check-quiz.ts enarsi 21-mpls-l3vpn`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.1.1 | 1 | single | LSPs are unidirectional: the replies use the LSP of the other FEC |
| 2 | 2.2.1 | 1 | single | A VPNv4 prefix is an 8-byte RD plus a 4-byte IPv4 prefix (12 bytes); the RT is not part of it, even when it has the same value |
| 3 | 2.1.1 | 2 | single | LDP binds labels only to prefixes in the routing table: a loopback left out of OSPF gets no LFIB entry |
| 4 | 2.2.1 | 2 | single | A VRF route is not in the global table (`% Network not in table`); use `show ip route vrf` |
| 5 | 2.1.1 | 2 | single | The default LDP router ID is the highest loopback; an unadvertised management loopback breaks the session; fix with `mpls ldp router-id Loopback0 force` on the peer |
| 6 | 2.1.1 | 3 | single | Two parallel links = one session with two hello adjacencies; it stays up while one adjacency remains (no session protection needed) |
| 7 | 2.1.1 | 3 | multi (2 of 5) | ECMP LFIB: one local label advertised to every peer, one outgoing label per downstream neighbor |
| 8 | 2.2.1 | 3 | multi (2 of 5) | Reading `show bgp vpnv4 unicast all` with several RDs: received copy under the sender's RD, imported copy under the `default for vrf` RD; overlapping prefixes; import by RT, not RD |
| 9 | 2.2.1 | 3 | dragdrop | Label stack on each link of PE1-P1-P2-PE2-CE2 from three LFIB entries and the VPN label (outgoing vs local label, swap, PHP, implicit null never on the wire) |
| 10 | 2.2.1 | 3 | multi (2 of 5) | LSP failure from a /24 loopback that OSPF advertises as /32: `No Label` on P1 strips the whole stack, the VPN label is lost; a /32 mask fixes it |

## How it differs from the mock exam (92 questions on 2.1.1 and 2.2.1 read)

- Q3 and `enarsi-2a-no-label-interface` both end with a missing label, but there the cause is a link without `mpls ip` (`No Label`). Here no entry exists at all because the prefix is not in the routing table.
- Q5 and `enarsi-2a-multi-no-session-causes` both show a discovered peer with no session. The mock question asks for causes (loopback not in the IGP, password). Q5 asks why the default router-ID selection picked an unadvertised loopback, and for the fix on the peer while that loopback stays out of OSPF. `enarsi-2a-router-id-no-force` and `-multi-router-id-force` test what `force` does, not this diagnosis.
- Q6 differs from `enarsi-2a-transport-address-parallel` (transport-address mismatch on parallel links) and `enarsi-2a-session-protection` (single link, session lost). It tests whether the session survives the loss of one of several hello adjacencies.
- Q7 is not `enarsi-2a-label-local-significance` (same label value on two routers) nor `enarsi-2a-lfib-next-hop-binding` (one next hop). It tests ECMP, where one local label maps to two outgoing labels.
- Q8 differs from `enarsi-2b-import-any-rt` (which VRFs import, from configurations) and `enarsi-2b-rd-collision-overlap` (same RD behind an RR). It is about reading the multi-RD VPNv4 table.
- Q9 extends `enarsi-2b-label-stack-from-outputs` (what PE1 pushes) to every link, with a second P router. Only the first link repeats that decision; the swap at P1, PHP at P2 and the PE2-CE2 link are new.
- Q10 has no mock counterpart: the binding/route mask mismatch and the loss of the VPN label at a `No Label` entry.

## Facts and sources (all fetched on 2026-12-15)

- Labels bound by the downstream LSR for packets from Ru to Rd, local significance: RFC 3031 §3.1, §3.2, §3.4.
- LDP assigns labels to the routes the IGP chose; default router ID (largest loopback, otherwise largest operational interface address); a router ID the IGP cannot advertise is unusable; `force` behaviour; active role; platform-wide label space: "MPLS Configuration Guide, Cisco IOS XE 17.x - MPLS Label Distribution Protocol". `mpls ldp router-id [vrf] interface [force]`, `mpls ldp neighbor [vrf] ip-addr targeted [ldp | tdp]`, `mpls ldp explicit-null`: MPLS command reference (mp-m2).
- One session for several links that share a label space; the session ends when its last hello adjacency is deleted: RFC 5036 §2.5.5.
- VPN-IPv4 address = 12 bytes (8-byte RD + 4-byte IPv4): RFC 4364 §4.1.
- `show mpls forwarding-table [network {mask | length}]` syntax, `No Label` / `Pop Label` / `[V]` meanings, entries with several outgoing lines: MPLS command reference (mp-s2). `show mpls ldp discovery` layout: same page.
- `show bgp vpnv4 unicast all` with several RD sections, one marked `default for vrf`, and imported routes listed again under it; `show mpls ldp bindings` and `show mpls forwarding-table` layouts on IOS XE; `% Network not in table`: tech note 220921 "Verify MPLS Layer 3 VPN Forwarding".
- Separate routing and CEF tables per VRF, `show ip route vrf`: IOS XE 17 L3VPN configuration guide (MPLS Virtual Private Networks).
- Q10 scenario, untagged entry sending packets without any label and losing the VPN label, and the /32 mask fix: tech note 23565 "Troubleshooting LSP Failure in MPLS VPN". The command reference says "untagged" was renamed "No Label".

## Doubts and notes for FIX

- Tech note 23565 (Q10) dates from 2008 (IOS 12.0(21)ST, TDP output). Releases since 15.0 also install a local /32 (`L`) route for the loopback. I found no Cisco page that says whether LDP binds a label to that local route. Recent Cisco Community threads report the same `No Label` symptom with a /24 loopback, so the behaviour appears unchanged, but no current Cisco document confirms it. Q10 gives the LIB state as a stated fact in the stem ("PE2's LIB holds a local binding for 10.255.3.0/24 and none for 10.255.3.3/32"), so the answer follows from the stem even if a platform behaves differently. The second fix in the tech note (`ip ospf network point-to-point` on the loopback) is not offered because chapter 21 does not teach it.
- No Cisco page says in words that an LDP LSP is unidirectional (Q1). The fact rests on RFC 3031 (downstream-assigned bindings for packets from Ru to Rd), and RFC 7110 also describes LSPs as unidirectional. Chapter 21 states it.
- Q8 relies on the IOS XE output shape seen in 220921, where a received route appears under its own RD and again under the RD of the VRF that imported it. No Cisco text describes this display in words.
- Q6: no Cisco IOS XE page states the "last adjacency" rule. It comes from RFC 5036, and the LDP guide's targeted-hello paragraph ("both the link and targeted Hellos maintain the LDP session") is consistent with it.
- The two Cisco defaults logged as contradictory for this chapter (LDP session-protection duration, VPN label allocation mode) are not used by any question.
- I found no error in chapter 21 for the points used here. The chapter's `No Label` row ("the label is removed and the packet leaves as IP") would be clearer as "the whole label stack is removed", which is what tech note 23565 shows. That matters for VPN traffic.

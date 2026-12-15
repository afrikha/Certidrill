# QZ-enarsi-18-bgp-neighbors-route-reflectors — report

Quiz `content/enarsi/quizzes/18-bgp-neighbors-route-reflectors.yaml`: 10 questions (`enarsi-qz-18-01` to `-10`), English only.
Objectives: 1.11.1 (Q1, Q5), 1.11.2 (Q2, Q4, Q6, Q7, Q9), 1.11.4 (Q3, Q8, Q10). Types: 6 single, 3 multi, 1 dragdrop; positions 6-10: single, multi, dragdrop, multi, multi.
`npx tsx factory/check-quiz.ts enarsi 18-bgp-neighbors-route-reflectors`: 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Not repeated from the mock exam
The 12 mock questions on 1.11.1/1.11.2/1.11.4 (multihop over a default route, iBGP update-source, IPv6 not activated, IPv4 AF statements, IPv6-only router ID, asplain regex, VRF-lite neighbor placement, session-state ordering, RR non-client to non-client, RR design statements, RR reflection matrix, ORIGINATOR_ID for the originator's own route) were read first; the quiz tests other decisions: IPv6 BGP table command, hold-time negotiation, full-mesh vs RR session count, `remove-private-as all replace-as` placement, VRF-aware verification command, ttl-security vs ebgp-multihop, soft in on R1 vs soft out on the peer, attribute-to-behaviour matching, AS_TRANS/AS4_PATH across a 2-byte-only speaker, RR best-path-only reflection with an unreachable next hop and `next-hop-self` on an RR. A planned `%TCP-6-BADAUTH` question was dropped: the bank's `enarsi-2a-md5-invalid-digest` (LDP) already tests "Invalid MD5 digest = different passwords".

## Sources fetched (2026-12-15)
BGP Command Reference chapters A-B, C-I, M-N, O-show bgp, show ip-Z; IOS XE 17.x "Configuring a Basic BGP Network", "BGP Support for 4-byte ASN", "IPv6 Routing: Multiprotocol BGP Extensions for IPv6"; Catalyst 9300 17.14 "Configuring BGP"; tech notes 26634 (BGP case studies) and 19345 (routes not advertised); RFC 4271, 4456, 6793, 6996.
Only one exhibit shows output-like content (Q5, a running-configuration extract); no `show` output exhibit was used. A `show ip bgp <prefix>` exhibit with an unreachable next hop was considered for Q10, but no fetched Cisco page shows the "(inaccessible)" marker, so Q10 states the facts in prose.

## Doubts and points not relied on
- `ttl-security` (Q6): the command reference says the router accepts only packets whose TTL is at least the computed value (hops 2 -> TTL 253 or more) and that ttl-security alone enables multihop eBGP, but also that it "has no effect on outgoing IP packets"; the quiz says nothing about the TTL R1/R4 send.
- AS_TRANS (Q9): Cisco says 23456 cannot be configured on a 4-byte-capable IOS/IOS XE CLI; the question's `remote-as 23456` is on a legacy 2-byte-only speaker, as RFC 6793 section 3/4.2.1 implies (AS_TRANS in the OPEN "My Autonomous System" field). The option explanation states the IOS XE restriction.
- Q7 option b (outbound soft reset on the peer applies the local new inbound policy) comes from the Basic BGP guide ("after changing inbound policy you must do an inbound reset on the local router or an outbound reset on the peer router") and the `clear ... soft` usage guidelines; chapter 18 does not say it explicitly, but its route-refresh table lets a careful reader deduce it.
- Not used because unverified on a fetched page: `show bgp ipv6 unicast summary` and `show ipv6 route bgp` (absent from the 2019 command reference chapters fetched; both are used by the chapter and a mock question), `show bgp vpnv4 unicast vrf` (chapter form; the quiz uses the referenced `show ip bgp vpnv4 vrf CUST-A summary`).

## Chapter 18 / Cisco documentation issues (for FIX-course)
- Already logged: the asdot example `1.169031` is invalid (low part must be 0-65535).
- `neighbor remove-private-as` command reference gives the private range as 64512 to 65535; RFC 6996 and the IOS XE 4-byte ASN guide give 64512 to 65534 (65535 reserved). The chapter follows the RFC; no question depends on 65535.
- Chapter trap "after `no bgp default ipv4-unicast`, a neighbor you forget to activate reaches Established": not confirmed on any fetched page (a neighbor activated in no address family may not open a session at all). It holds when the neighbor is active in another family; consider rewording to "a neighbor not activated in a family exchanges no prefix in that family". No question depends on it.
- Chapter table row "A neighbor defined by an IPv6 address: not activated under IPv4 unicast" was not confirmed on a fetched page; no quiz question depends on it.
- The IOS XE 17 Basic BGP guide describes the Connect and Active states differently from RFC 4271 (Connect = "detects that a peer is trying to establish a TCP session"); the chapter's "Active = TCP never completes" matches common usage; no quiz answer depends on state definitions.
- Minor: the chapter says `remove-private-as` drops private ASNs in mixed paths "since IOS XE 3.1S"; the command reference dates that behaviour from 15.1(2)T and lists XE 3.1S as the integration release. Harmless.

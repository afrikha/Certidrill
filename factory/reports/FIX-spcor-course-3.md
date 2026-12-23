# FIX-spcor-course, part 3 — chapters 31 to 37 and their quizzes (2026-12-23)

Seven chapters changed, two quizzes changed (31: titles only; 32: two questions), no bank question changed. `check-cert.ts spcor`: 0 problem. `check-quiz.ts spcor`: 43 files, 0 problem, 0 warning. `content:validate -- --cert spcor`: 0 problem, 0 warning. Everything stays `status: draft`.

Words (`wc -w`): 31 = 2199, 32 = 2198, 33 = 2200, 34 = 2196, 35 = 2124, 36 = 2182, 37 = 2154. To stay under 2,200, some sentences of 31, 32, 33 and 34 were shortened or removed.

Short names: XRM = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/ ; CR = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/ ; XEM = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/ ; XRS = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/ ; RFC n = https://www.rfc-editor.org/rfc/rfcn.txt

## Corrections

- `32-unified-mpls-oam`, the running fault: LDP was missing on the link P3–PE2, and the chapter said that the basic LSP ping fails with `B`. P3 is the penultimate router: the request can still arrive there, because it leaves P3 without a label in normal operation too. The fault is now on the link P2–P3, and P2 answers `B`. A new paragraph gives the limit of the basic test and `force-explicit-null` (IOS XR). CR mpls-oam-commands.html, RFC 8029 (4.2), XEM m_mp-em-lsp-ping-atom.html
- `32`, "`mpls oam`, also on the routers that must answer": the second half is removed, no page read confirms it. CR mpls-oam-commands.html
- `quizzes/32-unified-mpls-oam`, 09: same fault. P2 replies `B` instead of P3; options b, c, e and the explanations follow. The correct answers (a, b, f) don't change. Same sources.
- `quizzes/32-unified-mpls-oam`, 02: the correct option said "The label path from PE1 to PE2 is complete", which a successful ping doesn't prove at the last label hop. It now says "The transport label of PE1 leads to PE2". Same sources.

## Additions (tested by the bank or a quiz, or classic)

- `31-ldp`: explicit null; hello hold time (RFC 5036, 3.5.2); router ID on IOS XR, written "a loopback address" as FIX-spcor-bank-mplssr asks; `show mpls ldp backoff`; delay after a restart of the LDP process: CR mpls-label-distribution-protocol-commands.html. One session is enough for a link: XRM implementing-mpls-ldp.html. Synchronization at both ends: RFC 5443. Interface excluded from the autoconfiguration: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-autoconfig.html . Graceful restart, tunnel interfaces and targeted sessions on IOS XE: XEM m_mp-ldp-igp-synch.html . `clear mpls ldp neighbor` after a move: XEM m_mp-ldp-sessn-prot.html . Holddown is global, in milliseconds: page read by FIX-spcor-bank-mplssr, not opened again, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/mpls/command/mp-cr-book/mp-m2.html
- `32-unified-mpls-oam`: access routers without labels (community, tag, routes refused by the other router): https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/118846-config-mpls-00.html . `reply mode router-alert`, no test of the VPN, size of the sweep with its labels (last point read by FIX-spcor-bank-mplssr): XEM m_mp-em-lsp-ping-atom.html . A lower MRU in the trace: RFC 8029.
- `33-traffic-engineering-frr`: loose hops, soft preemption, automatic bandwidth and path protection: XRM implementing-mpls-te.html . Metric without a TE metric: RFC 5305 (3.7). Autoroute with several tunnels: RFC 3906 (XEM m_mp-te-enhance-xe.html, read by FIX-spcor-bank-mplssr, not opened again). NNHOP preferred, RSVP hellos: XEM m_mp-te-frr-node-prot-0.html . Next hop that is the tail, headend in another area: RFC 4090. Node protection by an LFA, with the figures of the example (25 against 15 + 10): RFC 5286 (3.2).
- `34-segment-routing`: algorithm 1, same SRGB in an anycast group, one adjacency SID for parallel links: RFC 8402 (3.1.1, 3.3.1, 3.4.1). Block used for the second label of a list; explicit null; what crosses the IS-IS levels: RFC 8667 (2.1.1, 2.1.2, 3).
- `35-sr-policies-pce`: validity of an explicit list: RFC 9256 (5.1). Per-flow steering: XRS configure-sr-te-policies.html and RFC 9256 (8.6). Capabilities, and delegation that can't be revoked for a policy created by the PCE: RFC 8231, RFC 8281 (4, 6). The key point on delegation follows.
- `36-ti-lfa-flexible-algorithm`: no valid definition; traffic of an algorithm without a path is dropped: RFC 9350 (5.3, 14.1).
- `37-srv6`: source check on each router: RFC 8754 (5.1).

## Quizzes

- `31-ldp`: three reference titles completed (" - Cisco").
- The questions of quizzes 33 to 37 were read: the deductions listed in the QZ reports have their rule or evidence in the stem. No change.

## Not confirmed / left as is

- `32`, `next-hop-self all` on IOS XE: seen only in search extracts of the BGP command reference; the pages opened don't show it. Chapter unchanged.
- `33`, "a reservation isn't a policer": the only sources found are Cisco Community posts; the command reference is silent. Statement unchanged.
- `33`, which RSVP message reserves: the chapter follows RFC 3209 (Resv); the Cisco guide says that Path reserves. No question added.
- `31`, default duration of session protection on IOS XR: unlimited in the guide, 24 hours in the command reference. The chapter gives no default for IOS XR.
- `31`, on a LAN one missing session doesn't raise the metric: deduced from "at least one LDP session is up and running on the link"; no Cisco page describes the LAN.
- `31`, IS-IS on IOS XE: the page presents the holddown as mandatory. Not added.
- `32`, title of the note 119191: only its heading was seen, so it stays without " - Cisco".
- `34`, one adjacency SID for parallel links, and `36`, dropped traffic: RFC only; the IOS XR pages don't say it.
- `37`, gateway not supported on IOS XE: confirmed, https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_srv6.html
- www.cisco.com was read through WebFetch, which returns extracts and not the full text. No output was captured on a router.

## Priority for the human review

1. `32`, sections `why-lsp-ping` and `lsp-ping`, and quiz 32, questions 02 and 09: the fault moved, and the paragraph on the last label hop.
2. `32`, paragraph "Access routers without labels".
3. `31`, sentence on the LAN.
4. `33`, node protection by an LFA, soft preemption and path protection.
5. `35`, sentence on the delegation of a policy created by the PCE.

## Access and rules

- Each WebFetch of www.cisco.com was the only call of its message. No `curl` on that site. No refusal, and no instruction addressed to an AI seen in the pages.
- No git command, no sub-agent, no page saved in the repository. Private folder: the edit scripts only.

# FIX-spri-course-4 — correction pass, course chapters 41 to 49 and their quizzes

Date: 2026-12-23. 9 chapters corrected or completed, 3 quizzes changed. No chapter statement was found wrong; four were imprecise (41 filter level, 42 `next-hop-self` on IOS XE, 43 backup tunnel and error message). Chapters stay at 2,200 words or less (`wc -w`), `status: draft` unchanged. No bank question was changed: no correction makes one wrong.

Prefixes: `XRM/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/ , `XRS/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/ , `CR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/ , `XEM/` = https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/

## Changed files: chapters

- `41-ldp-lsp-faults`: label filters are under `address-family ipv4`; the other names of the command reference and `label advertise disable`; `clear mpls ldp neighbor` after a wider acceptance filter; no LDP on a loopback, targeted hellos on `tunnel-te`; `duration` of session protection. Sources: `XRM/implementing-mpls-ldp.html`, `CR/mpls-label-distribution-protocol-commands.html`
- `42-unified-mpls-bgp-free-core`: on IOS XE, `next-hop-self` without `all` doesn't change the reflected routes, and an outbound route map with `set ip next-hop` is the other way; new row in the BGP-free fault table (BGP next hop outside the list of labeled loopbacks, quiz question 09). Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-int-features-0.html , https://www.rfc-editor.org/rfc/rfc4271.txt (section 5.1.3, as read for the quiz)
- `43-rsvp-te-tunnels`: backup tunnel (not through the protected interface, no `fast-reroute` on it); scope of `autoroute metric`; forwarding adjacency (no `autoroute announce` on IOS XE, IS-IS on IOS XR); the message `Explicit path has unknown address` is attributed to IOS XE. Sources: `CR/mpls-traffic-engineering-commands.html`, `XEM/m_mp-te-fwd-adjacency.html`, `XRM/implementing-mpls-te.html`, `XEM/m_mp-te-path-prot-0.html`, https://www.rfc-editor.org/rfc/rfc3906.txt (section 4)
- `44-sr-extensions-srgb-srlb`: manual adjacency SIDs on point-to-point interfaces; BGP peer SID (`egress-engineering`, `peer-node-sid index` from the SRLB); flags P, E, R (NP in OSPF) of a SID announced into another area or level. Sources: `XRS/configure-sr-for-is-is-protocol.html`, `XRS/configure-sr-for-bgp.html`, https://www.rfc-editor.org/rfc/rfc8665.txt (section 5), https://www.rfc-editor.org/rfc/rfc8667.txt (sections 2.1.1.2 and 2.1.1.3)
- `45-ti-lfa-ldp-migration`: command of microloop avoidance on IOS XR; one mapping server for each IS-IS instance. The example corrected earlier (destination R5) follows RFC 9855, section 7.1, and is unchanged. Sources: `XRS/configure-sr-microloop-avoidance.html`, `XRS/configure-sr-mapping-server.html`
- `46-sr-policies-steering`: `path-invalidation drop` acts only when no candidate path is valid. Source: `XRS/configure-sr-te-policies.html` (characters 200,000 to 300,000)
- `47-pce-srlg-tree-sid`: `state-sync` on both SR-PCEs, `timers delegation-timeout` (60 seconds), answer of the PCE to `maximum-sid-depth`, `Instantiation` on both sides; a few sentences shortened to keep the length. Sources: `XRS/configure-sr-tree-sid.html` (from character 100,000), `XRS/configure-sr-te-policies.html` (100,000 to 200,000), https://www.rfc-editor.org/rfc/rfc8281.txt (section 4.1)
- `48-srv6-control-data-plane`: a packet with segments left to an interface address is discarded; filter on the SID block at the edge. Source: https://www.rfc-editor.org/rfc/rfc8754.txt (sections 4.3.2 and 5.1)
- `49-micro-sid-flex-algo-gateway`: `prefix-metric`; `203.0.113.0/24` without `le` is an exact match. Sources: `XRS/enabling-sr-flexible-algorithm.html`, https://www.rfc-editor.org/rfc/rfc9350.txt (section 13.1), https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html (read for the quiz, not opened again)

## Changed files: quizzes

Answers unchanged.

- `41-ldp-lsp-faults`, question 07: meaning of `Q` in the stem. Source: legend cited in the QZ report, `CR/mpls-oam-commands.html` (not opened again)
- `42-unified-mpls-bgp-free-core`, question 09: the rule "`next-hop-self` announces the source address of the session" is in the stem. Source: RFC 4271, section 5.1.3
- `43-rsvp-te-tunnels`, question 06: RFC 5305 named in the explanation, and as reference in place of the IOS XE page (https://www.rfc-editor.org/rfc/rfc5305.txt). Question 07: the text of the IOS XE message, wrong for IOS XR routers, is replaced with its meaning. Source: `XEM/m_mp-te-path-prot-0.html`
- Quizzes 44 to 49: the other deductions listed in the QZ reports already have their rule or their evidence in the stem.

## Doubts of the bank report that are settled

- `pce-state-sync-one-way`: the Tree SID chapter says that `state-sync` on one PCE only synchronizes in one direction.
- `te-path-not-valid-causes`: the message `PCALC::No path to destination`, with `Path:not valid` and `Shortest Unconstrained Path Info`, is on `XEM/m_mp-te-shared-risk.html`.

## Not confirmed / left as is

- `next-hop-self all` on IOS XE: seen only in search extracts of the BGP command reference, again; the command isn't in the parts of the three reference pages that could be read. The chapter keeps it next to the documented route map. No quiz or bank question uses it.
- Session protection without `duration`: unlimited in the guide, 24 hours in the command reference. The chapter gives no default.
- Forwarding adjacency on IOS XR: the restriction names IS-IS, while the prerequisites of the same page also name OSPF. The chapter says that the guide names IS-IS.
- `Unlabelled`: the current reference writes "Unlabeled"; the spelling of the course is kept, as in the bank.
- LFA and TI-LFA tiebreaker index, several colors on IOS XR, strict disjointness command: nothing added.
- The WebFetch tool returns extracts, not whole pages.

## Priority for the human review

- Chapter 42, table of the BGP-free core and IOS XE column (`next-hop-self all`).
- Chapter 44, new paragraphs on the flags and on the BGP peer SID.
- Quiz 43, question 07.

## Checks

- `npx tsx factory/check-cert.ts spri`: 0 problem. `npx tsx factory/check-quiz.ts spri`: 0 problem, 0 warning. `content:validate -- --cert spri`: 0 problem, 0 warning.

## Access and rules

- **One slip**: the second WebFetch of the LDP command reference (www.cisco.com) was sent in the same message as a local shell command (`grep`). The other www.cisco.com fetches were alone in their message.
- No `curl` to www.cisco.com, no refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository (RFC texts in the private folder).

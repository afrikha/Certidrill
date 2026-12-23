# Q-spcor-2e — questions, SPCOR, domain `networking`

Date: 2026-12-23. 54 questions in `content/spcor/questions/networking/`, prefix `spcor-2e-`, English only, all `draft`.

| Objective | 2.5.2 | 2.6.1 | 2.6.2 |
|---|---|---|---|
| Questions | 12 | 21 | 21 |

- Types: single 39, multi 9, dragdrop 4, ordering 2. Difficulty: 15 easy, 25 medium, 14 hard. 33 questions have an exhibit (more than a third: most of the batch is about faults).
- Right answers of the `single` questions: a 10, b 9, c 11, d 9. The right answer is the longest option in 8 of 39.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-2e-` → `54 files, 0 problem(s)`; `content:validate` → 0 warnings.
- Compared with the batches 2a, 2b, 2c, 2d (complete) and 2f (by file name). Several drafts were dropped because 2a to 2d already test them (OSPFv3 instance ID, address family mismatch in IS-IS, overload bit, `aggregate-address` without option, OSPF types into BGP, mask of `network`, local preference in the wrong direction).

## Close to another question (compare at the review)

- `nbr-bgp-which-one-is-policy` / `2c-nbr-xr-summary-established`: same output; here the decision is `0!` against a session fault.
- `nbr-isis-interface-level` / `2a-area-circuit-type-between-borders`: same command, opposite situation.
- `adv-isis-suppressed-loopback` / `2a-adv-loopback-no-family`: same symptom, other cause.
- `adv-ospf-three-usable-lsas` / `2b-adv-external-lsa-no-path`: the second is one of the six cases of the first.
- `adv-next-hop-two-repairs` / `2d-attr-next-hop-self-place`: the first also accepts the link in the IGP.
- `nbr-bgp-connected-check-not-enough` (IOS XE) / `2c-nbr-xr-two-links-ttl-one` and `2c-nbr-multihop-value` (IOS XR).
- `nbr-ospf-mtu-value-on-xr` / `spri-1a-cmp-interface-mtu-xe-xr`: same rule, other values.

## Figures recomputed

- MTU: IP MTU 9100 on IOS XE = `mtu 9114` on IOS XR; 9086 − 14 = 9072; 9118 − 14 = 9104.
- 203.0.113.200 is in 203.0.113.128/25. 10.41.0.9 is in 10.41.0.0/24.
- Feedback loop: 5 plus the distance to R2 against 60.

## Sources (read 2026-12-23)

www.cisco.com through WebFetch, which returns extracts: check a sentence before quoting it.

- IOS XE 17.x guide: protocol-independent features (whole page), BGP route-map continue, IS-IS route tags (whole page). IOS XE 26: connecting to a service provider (first 100,000 characters).
- Tech notes: 49111, 223145, 19345, 218027, 217744, 5242, 13699, 13684, 13689, 7112, 23862, 200293, 119399, 116350.
- ASR 9000 26.x guide: BGP (0 to 200,000), OSPF (0 to 200,000), IS-IS and routing policy (first 100,000). ASR 9000 BGP command reference (cut before `ebgp-multihop`). NCS 5000 IS-IS command reference (whole). XR 12000 4.1 IS-IS reference: layout of the outputs only, not used as a reference.
- RFC 1195, 1997, 2328, 4271, 4456, 5305, 5340, 8212: downloaded with `curl` from rfc-editor.org and searched in part.

## Doubts and choices

- **Exhibits are composed**, not captured on a router. Where no output was seen, the evidence is a table of facts.
- `rm-no-redistribute-two-protocols`: the IOS XE guide gives the BGP example with the same words, and says that IS-IS removes the entire command. The question uses static routes for both.
- `rm-continue-last-value`: the last entry matches everything, so the question doesn't depend on the sentence about the implicit deny after `continue`.
- `nbr-isis-key-for-one-level`: the reference says that both levels are configured when no level is given. The result (level 2 only) is deduced from it and from the rule that the hello authentication must match. The stem says that the segment is broadcast, with separate hellos.
- `nbr-isis-ping-proves-little`: the two faults are deduced from the encapsulation of IS-IS and from the padding. The stem asks which faults are compatible with the facts.
- `nbr-ospf-unicast-filtered`: broadcast network with two routers, as in note 13684. On a point-to-point network, RFC 2328 sends these packets to 224.0.0.5: don't change the network type of the stem.
- `adv-new-peer-gets-everything` and `adv-customer-becomes-transit`: no sentence of the pages read says in these words that IOS XE sends everything without a policy. The stem of the first one gives the symptom.
- `adv-find-the-breaking-router`: the next hop is a second loopback, so that the sessions can be up while the next hop is missing on the reflector.
- `adv-order-feedback-loop`: the stem says that external routes are redistributed too, because the default types of `redistribute ospf` into IS-IS on IOS XE are a doubt of C-spcor-4.
- `adv-isis-large-lsp-lost`: values of note 119399 (`lsp-mtu 1400`, fragment of 1,490 bytes).
- Page titles: checked on the page for most tech notes; the others are the titles already used in the ENARSI and SPRI banks.
- Not tested, as the pipeline notes ask: which end shows EXSTART or EXCHANGE, the BGP state as the only evidence, `Not advertised to any peer` as the only evidence, `set tag` toward IS-IS on IOS XR, the default of `mtu-ignore`, TTL security, a next hop resolved by a default route.

## Chapter to complete / correct

| Chapter | Sentence or section | Proposal | Source |
|---|---|---|---|
| 211, `ospf-missing` | "If this address is on a link outside OSPF, put the link in OSPF, as a passive interface if necessary." | To check: no page read confirms this repair, and the condition under which an ASBR writes a forwarding address wasn't read. A safer sentence: make the subnet of the forwarding address known by an intra-area or inter-area route (for example, not hidden by a range). | https://www.rfc-editor.org/rfc/rfc2328.txt (16.4) and https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7112-26.html |
| 211, `ospf-missing` | (addition) | FULL neighbors with different network types: `Adv Router is not-reachable`, no route. An inbound distribute list hides the route on one router and leaves the LSA. | https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/7112-26.html |
| 211, `ospf-missing` | (addition) | An external route that flaps, with `DUP_RTRID2`: two ASBRs with the same router ID in different areas. | https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/23862-duplicate-router-id-ospf.html |
| 26, `route-maps-igp` | (addition) | On IOS XE, an IS-IS tag needs `metric-style wide`, and a summary loses the tag unless `summary-address` has `tag`. `redistribute isis ip level-2 into level-1 route-map` leaks by tag. | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-fscpc-0.html |
| 26, `route-maps-igp` | (addition) | `no redistribute static route-map X` removes only the route map in BGP and OSPF, and the entire command in IS-IS. | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html |
| 26, `compared` | "Stops, unless the entry has `continue`" | Add: the `set` actions run at the end; the last absolute value wins, and additive values accumulate. | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-route-map-continue.html |
| 210, `isis` | "a large link-state packet will be lost later" | Optional: `lsp-mtu` on every router when the MTU of the circuit can't be changed. | https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/119399-technote-isis-00.html |

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on that site. No refusal (401, 403, 429), and no instruction addressed to an AI in the extracts.
- No git, no sub-agent, no page saved in the repository (RFC texts in the private folder).

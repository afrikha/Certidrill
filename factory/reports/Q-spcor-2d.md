# Q-spcor-2d — questions, SPCOR, domain `networking` (2026-12-23)

61 questions in `content/spcor/questions/networking/`, prefix `spcor-2d-`, all `draft`, English only.

- Per objective: 2.4.5 12, 2.4.6 10, 2.4.7 9, 2.4.8 9, 2.5.1 21.
- Types: single 45, multi 10, dragdrop 4, ordering 2 (task: 44 / 10 / 4 / 2 for 61 questions, approximate). Difficulty: 16 easy, 32 medium, 13 hard. 30 questions have an exhibit, 15 lines at most.
- Right answers of the `single` questions: a 11, b 11, c 12, d 11. The right answer is the longest option, ties included, in 15 of 45.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-2d-` gives `61 files, 0 problem(s)`.

## Sources read

Pages of www.cisco.com were read with WebFetch, which returns extracts and summaries, so the sentences weren't compared word for word with the pages.

- IOS XR: routing guide 26.x of the ASR 9000, chapters routing policy, BGP and IS-IS; BGP command references (ASR 9000, first commands; NCS 5500, `bgp redistribute-internal`; XR 12000 5.1, `redistribute`, `default-information originate`, `next-hop-self`); RPL command references (ASR 9000, summary tables; XR 12000 5.1); IS-IS commands of the NCS 5000 (`propagate level`, `redistribute`); Cisco 8000 page on community advertisements; BGP PIC chapter of the NCS 5500 (7.9.x); tech note 217097.
- IOS XE and IOS: additional paths and BGP PIC chapters (IOS XE 26); tech notes 5242 (OSPF into BGP), 13753 (best path), 26634 (case studies); BGP command reference, commands A to B and M to N, in part (not cited).
- RFC 1997, 4271, 7911 (text from rfc-editor.org).

## Doubts

1. **Old command reference (IOS XR 5.1)**: the only page read that describes `as-path unique-length`, `as-path is-local`, `as-path originates-from`, `community is-empty`, `community matches-every`, `delete community in / not in / all`, `set med igp-cost` (outbound only), and the values of `set metric-type` for IS-IS. The 26.x guide or the current ASR 9000 reference names several of them, without the details. Questions: `rpl-prepended-path-too-long`, `rpl-origin-as-of-route`, `rpl-announce-own-routes-only`, `rpl-routes-without-community`, `rpl-every-community-required`, `rpl-remove-internal-marks`, `rpl-med-follows-igp`, `rpl-ospf-policy-for-isis`, `rpl-dd-attach-points`.
2. **`redis-static-default-ignored`**: `default-information originate` under `router bgp` also comes from the 5.1 reference only.
3. **`attr-third-party-next-hop`**: RFC 4271 says "can use"; the Cisco case study describes the same behavior on a multiaccess network. The stem says that nothing changes the next hop. To read first in the human review.
4. **`redis-as-path-lost`**: the result (local copy, weight 32768, origin `?`) follows from the best path rules and the origin codes; no Cisco page read shows this exact table. The exhibit gives the evidence.
5. **`pic-backup-pe-silent`**: the reason comes from the basic BGP rules (only the best path is announced, no iBGP route to an iBGP neighbor). The PIC page describes the same design and its remedy, without this detail.
6. **`pic-two-pes-loop`** rests on a restriction of the IOS XE page (traffic can loop until the TTL expires), read as a summary.
7. **`redis-core-without-bgp-routes`**, **`redis-full-table-into-igp`**: the two designs and the risk come from the course; the cited pages support the injection rule and the warning only.
8. **Page titles** of the two IOS XR BGP command references (XR 12000 5.1 and NCS 5500) were taken from search results and from the index page of the book, not read in full on the page.
9. **Exhibits**: no command was run on a router. `pic-read-backup-path` follows the layout of chapter 29 and adds the policy as a last line; the BGP table of `redis-as-path-lost` follows the usual IOS layout.

## Overlap

Compared with the `spcor-2a-`, `spcor-2b-` and `spcor-2c-` files present at the end. No `spcor-2e-` or `spcor-2f-` file existed: compare them with `redis-*` and `rpl-*`. Nearest neighbors: `spcor-2c-adv-xr-conditional-default` (BGP) and `rpl-ospf-default-on-condition` (OSPF); `spcor-2b-bp-confederation-length` and `attr-count-path-length`. SPRI tests near subjects (`spri-3a-`, `spri-3c-`, `spri-1d-`): the scenarios are different, but `pic-where-to-install` and `spri-1d-pic-border-link-next-hop-self` use the same fact.

## Chapter to complete / correct

- `27-bgp-attributes-path-selection`, section "What travels with a prefix", sentence "An eBGP neighbor changes it to its own address.": add that on a shared network the router can keep the address of a third router (RFC 4271, section 5.1.3). Source: https://www.rfc-editor.org/rfc/rfc4271.txt
- `27-bgp-attributes-path-selection`, section "Communities", table that starts with "`no-export` | Doesn't announce the route outside the AS": add `local-AS` (not outside the member AS of a confederation) and that a confederation counts as one AS for `no-export`. Source: https://www.rfc-editor.org/rfc/rfc1997.txt
- `27-bgp-attributes-path-selection`, table line "4 | Shortest AS path": add that an AS set counts as 1. Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `28-bgp-advertisement-redistribution`, sentence "To change it | `match internal`, for example | `match internal external 1 external 2`": add that on IOS XE a new `match` option is added to the existing ones. Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html
- `29-additional-paths-pic`, sentence "it protects against one failure. If both exits are lost, there is nothing left to install.": add that two PE routers that protect each other can send the packets back and forth when the customer router fails, and name best external for a backup PE that prefers the path of the other PE. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html
- `26-route-policies-route-maps`, section "The rules that decide the result": add a short table of conditions (`matches-any`, `matches-every`, `is-empty`, `as-path originates-from`, `neighbor-is`, `passes-through`, `is-local`, `length`, `unique-length`), and the actions `delete community in` and `set med igp-cost`. Source: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r5-1/routing/command/reference/b_routing_cr51xxr12k/b_routing_cr51xxr12k_chapter_01000.html
- `26-route-policies-route-maps`, table "Place on IOS XR": add OSPF `default-information originate` with `rib-has-route`, and `propagate level 2 into level 1 route-policy` for the line "IS-IS, between levels". Sources: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html and https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html
- `26-route-policies-route-maps`, sentence "After a change of policy for a BGP neighbor, IOS XR evaluates the routes again by itself.": the 26.x guide adds a condition (route refresh negotiated, or soft reconfiguration configured). To check on the page: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on www.cisco.com. No refusal (401, 403, 429).
- No instruction addressed to an AI in the extracts. No git command, no sub-agent, no page saved in the repository; the course was not edited.

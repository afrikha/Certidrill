# FIX-spri-bank-policy — correction pass, SPRI bank, domain `policy` (2026-12-23)

171 questions reread (lots 3a, 3b, 3c, 3d). 18 questions corrected in their text, exhibit or sources, 46 others changed only in the titles of their references. `CERT=spri npx tsx factory/validate.ts --prefix spri-3`: 171 files, 0 problem. `content:validate -- --cert spri`: 0 problem, 0 warning.

Short names of the sources:

- RPL guide: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- RPL 5.1: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r5-1/routing/command/reference/b_routing_cr51xxr12k/b_routing_cr51xxr12k_chapter_01000.html

## Changed files

Errors:

- `spri-3d-steer-med-by-neighbor-group`: the stem said three paths, the exhibit has four. The answer used the router ID "with no best path option": between external paths, IOS XR keeps the current best path unless `bgp bestpath compare-routerid` is configured. The command is now in the stem. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `spri-3d-filt-xe-redistribute-map-removed`: the effect of `no redistribute static route-map …` isn't on the page cited. The page describes the removal of the route map alone (`no route-map`), which leaves the redistribution active: the question now uses this case, and option b was replaced. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp4.html
- `spri-3c-isis-leak-mask-length`: the answer was `eq 32`, which the documented rule seems to exclude (IPv4 minimum length less than 32). Same fault, now with /24 networks and `eq 24`. RPL guide.

Deciding fact confirmed or written in the stem:

- `spri-3a-prefix-list-and-route-map`: one policy in each direction is now a fact of the stem; no page read states it. RPL guide.
- `spri-3b-type-level-1`: exhibit with the documented values, and the stem now describes the areas instead of naming the level. RPL 5.1.
- `spri-3b-type-local-bgp`, `spri-3b-type-keep-e1`, `spri-3b-type-keyword-and-policy`: meaning of the value in the stem. The last one no longer says which filter runs first. RPL 5.1.
- `spri-3b-type-internal-and-e1`: the stem says that all the route types reach the policy. RPL 5.1.
- `spri-3b-regex-to-native-exact`: explanation, "each written once" was wrong for a repeated second number; it now says what `exact` compares. RPL 5.1.
- `spri-3c-and-condition-side-effect`: `pass` added to the first child. "`pass` returns true" is written in the guide; for a `set` alone, only an example shows it. RPL guide.
- `spri-3c-isis-exit-metrics`: rule of the total metric in the stem. No new source; totals recomputed.
- `spri-3d-filt-xe-received-only`: explanation of option a, based on the path shown and on the rule that a looped path isn't installed. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html
- `spri-3d-filt-same-set-other-content`: the two sets are shown as configuration, not as a `show rpl prefix-set` output whose layout wasn't read. RPL guide.

Sources replaced:

- `spri-3c-xe-list-and-or`: the page that states both the AND in a statement and the OR between statements replaces the SD-WAN reference. https://www.cisco.com/en/US/docs/ios/iproute_bgp/command/reference/irg_bgp2.html
- `spri-3c-weight-stays-local`: two pages that say that the weight is local. RPL 5.1 and https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html

Close pairs, one question rewritten:

- `spri-3d-ospf-distribute-list-transit` (same decision as `spri-3c-isis-distribute-list-hole`): now asks for two repairs. https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_010.html
- `spri-3d-filt-received-against-accepted` (same decision as `spri-3b-prefix-set-missing-subnets`): now a test on the origin AS, with `and`, `or` and parentheses. RPL guide.

Titles of references only: all the `spri-3d-*` files not named above, and `spri-3b-acl-or-policy-ospf`, `spri-3b-tag-two-attach-points`, `spri-3c-isis-leak-normal-signs`. One title for each address in the domain, without the final "- Cisco"; RFC titles as in the other domains. The complete titles of the three Cisco 8000 BGP pages were read on the pages:

- https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html
- https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-neighbor-and-session-configuration/c-soft-reconfiguration.html
- https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/routing-policy-enforcement.html

## Doubts settled without a change

- Q-3a: a policy without a statement is valid and drops everything; parameters, modular policies and nested `if` are in the RPL guide.
- Q-3b: `set tag` for BGP only at `table-policy` (RPL 5.1; the attach point table of the RPL guide agrees); values of `route-type is` (RPL 5.1); dotted tags, with route maps that redistribute into OSPF (https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-en-rou-tags.html); access list and policy exclusive in the OSPF `distribute-list` (NCS 5500 reference above).
- Q-3c, Q-3d: `path-type` and `igp-cost` outbound only, destination only at the OSPF area and IS-IS leaking points, no NSSA type at the IS-IS redistribution, tag test at the OSPF `distribute-list` (RPL guide); `distance ospf external` and the default distances (NCS 5500 reference).
- `spri-3d-filt-xe-exist-map-inverted` and `spri-1b-xe-conditional-advertisement`: both kept. The first corrects the keyword, the second a tracked prefix that a second neighbor also sends.
- `spri-3b-prefix-set-sixteen-nets` and the new `spri-3c-isis-leak-mask-length` both use `eq 24`: the first is a calculation of the block, the second a fault in a leaking policy.

Recomputed by script: the prefix ranges, AS path expressions, IS-IS totals, tags and AS numbers of the questions concerned, and the four conditions of `spri-3d-filt-received-against-accepted`. The other results were reread by hand. The correct answer is the longest option (ties included) in 33 of 125 `single` questions.

## Not confirmed / left as is

- `eq 32` in an IPv4 prefix set: no Cisco page with this form was found in two searches. No question of the domain uses it now.
- Values of `route-type is`: read in the 5.1 reference only; the entry of the NCS 5500 reference was cut.
- `spri-3b-type-keep-e1`, `spri-3d-ospf-bgp-default-metric`: the OSPF defaults (type 2, metric 20, 1 for BGP) come from the 4.0 reference, not opened again. The metrics of the second one are in its exhibit.
- `default-information originate` without a policy (Q-3c, doubt 4): the two pages differ on the need for a default route. Both questions give a static default route.
- The title of the RPL 5.1 page wasn't shown by the tool; the title in use was kept.

## Priority for the human review

- `spri-3d-filt-xe-received-only`: the place of `(received-only)` in the output comes from general knowledge; the page read gives the meaning only.
- `spri-3b-set-reference-count`: output composed on the layout of the command reference.
- `spri-3d-steer-med-by-neighbor-group`: rebuilt around `bgp bestpath compare-routerid`; the combination of the documented rules is worked out by hand.

## Chapter to complete / correct

- `37-bgp-filtering-steering` (optional): the choice between external paths on IOS XR keeps the current best path; the router ID counts only with `bgp bestpath compare-routerid`. Source: the Cisco 8000 BGP command reference above. The page "How BGP path selection works" gives the router ID step without this condition.
- `13-is-is-multilevel-faults`, code line `10.0.0.0/24 eq 32`: same doubt as the one already reported for chapter 36.
- Outside this scope, same form `eq 32`: `spri-1a-isis-leak-set-too-exact`, quiz 13 of spri, chapter and quiz 21 of spcor.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` to www.cisco.com. No refusal.
- WebFetch returns extracts, so sentences weren't compared with the full pages. The text of the webinar PDF was read from the copy that WebFetch saved.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.

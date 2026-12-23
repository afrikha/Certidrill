# C-spri-6 — chapters 31 to 34 (2026-12-23)

## Files
- `content/spri/course/chapters/31-rpl-route-maps-compared.en.md` (3.1.1)
- `content/spri/course/chapters/32-rpl-operations-semantics.en.md` (3.2.1, 3.2.2)
- `content/spri/course/chapters/33-sets-hierarchical-policies.en.md` (3.2.4, 3.2.10)
- `content/spri/course/chapters/34-prefixes-tags-route-types.en.md` (3.2.5, 3.2.6, 3.2.7, 3.2.8)
- 2,000 to 2,100 words each (`wc -w`). check-cert: referential OK, 0 problem for the four chapters.

## Sources opened (WebFetch returns extracts chosen by a tool: check a sentence before quoting it)
`XRR/`, `XEI/` as in R-cisco-33 §3.4; `C/` = `https://www.cisco.com/c/en/us/`.
- `XRR/implementing-routing-policy.html`, whole page in several reads: RPL, sets, dispositions, attach points, hierarchical conditions. **The end that A-spri had not reached is read.**
- `C/td/docs/iosxr/ncs5xx/routing/711x/b-routing-cg-711x-ncs540/implementing-routing-policy.html`: clearer table of BGP attributes by attach point.
- `C/td/docs/iosxr/cisco8000/routing/cumulative/command/reference/b-routing-cr-cisco8000/m-rpl-commands-1.html`: RPL commands, `show rpl … uses`, `references`, `attachpoints`, states.
- `C/td/docs/routers/xr12000/software/xr12k_r5-1/routing/command/reference/b_routing_cr51xxr12k/b_routing_cr51xxr12k_chapter_01000.html` (old): the only entry found for `route-type is`, also `set tag`, `set metric-type`, `show rpl route-policy`.
- `C/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_010.html`: OSPF `distribute-list`.
- `C/td/docs/routers/xr12000/software/xr12k_r4-0/routing/command/reference/rr40xr12kbook_chapter4.html` (old): `redistribute (OSPF)`, policy first, then keywords.
- `C/dam/en_us/training-events/le31/le46/cln/pdf/webinar_slides/RPL-Webinar-Slides-CLN.pdf`: Cisco webinar, the only official comparison found of route maps and RPL (translation method, mixed prefix lists, "ticket"). The examples of chapter 31 are ours.
- `XEI/m_irg-route-map-continue.html`; `C/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html` (IOS XE `match` and `set`); `…/m_ire-en-rou-tags.html` (tag lists); `C/support/docs/ip/border-gateway-protocol-bgp/13750-22.html` (ACLs and prefix lists on a BGP neighbor); `C/support/docs/ios-nx-os-software/ios-xe-17/223145-best-practices-for-route-map.html`; `C/support/docs/ios-nx-os-software/ios-xr-software/IOS-XR-Best-Practices/IOSXR-Deployment-BestPractices.html`.
- RFC 2328 (external route tag), RFC 5130 (IS-IS administrative tags).

## Facts useful for the question writers
- `done` in a child called by `apply` ends the parent too. In a child used as a condition (`if apply X`), it ends the child only: true after a `pass` or a change, false otherwise. `drop` refuses the route in both cases.
- `if apply A and apply B`: the changes of the child that is true stay even when the whole condition is false (merged policy of the guide).
- `tag` and `route-type` are matched at BGP `network` and `redistribute`, not at a BGP neighbor; `path-type` at the neighbor, `out` only. A drop at the dampening attach point means "not dampened".

## Doubts (no question may depend on them)
1. **`tag in` and tag sets**: a command table names `tag in` ("against tag-set"), no page read shows the syntax; the OSPF `distribute-list` page says that `in` isn't supported for tags. The course teaches `eq`, `is`, `ge`, `le` only.
2. **Values of `route-type is`**: the full list comes from a 5.1 command reference. The current guide also names `ospf-nssa-type-1` and `ospf-nssa-type-2` (not matched at IS-IS redistribution), so newer releases may have more values, perhaps for OSPF inter-area. Give the documented meaning in the stem, and don't ask "no value exists for…".
3. **Prefix set entries with `ge` below the mask length** (`10.0.7.2/32 ge 16 le 24`, `0.0.0.0/30 ge 0 le 32`): the explanations of the guide are hard to reconcile. Left out.
4. **Entries with a wildcard mask in a prefix set**: described without an example, and the guide says that a bit 1 means "do not match". The course reads it as "ignored", as in an ACL. Principle only, no syntax question.
5. **Wildcard on set names** (`destination in prefix-set*`): the names of the sets in the guide's example don't begin with that text. Left out. The wildcard of `apply` is clear.
6. **`set tag` at the IS-IS redistribution**: not in the IS-IS table of the 26.x guide. At OSPF `redistribute` and `default-information originate`, it is.
7. **`set ospf cost` or `set ospf-metric`**: the 26.x guide's example has the first, its table, the NCS 540 guide and the command reference the second. The course uses `ospf-metric`.
8. **Strict comparisons**: the webinar slide lists `neq`, `gt`, the tables only `is`, `eq`, `ge`, `le`. Don't use them, don't say that they don't exist.
9. **OSPF `distribute-list in` on IOS XR**: one guide lists destination and metric only, the 26.x guide and the command reference also list the tag. The course follows the last two.
10. **Default types redistributed from OSPF without `match`**: read for OSPF into OSPF on IOS XR only (nothing is filtered). Not checked for BGP or IS-IS as the target.
11. **IOS XR `ipv4 prefix-list`** exists; one guide describes it as used in "route maps", with a choice of the most specific match. Don't ask where it is used.
12. **When the refusal appears** (at the line or at the commit) isn't stated clearly: the course says "refused when it is attached".
13. **IOS XE with a route map that names a missing list**: not checked, not in the course.

## Judgement of the author
- The method to follow a route, the order inside a parent, the "which structure" table, the symptom tables and all the examples. Results were worked out by hand from the documented rules.
- "An IS-IS tag needs wide metrics" is derived from RFC 5130: the tag is a sub-TLV of TLVs 135, 235, 236 and 237.
- `show rpl` outputs use the layout of the samples with our names. The place of the sets in the `detail` output is supposed.

## Chapter to complete / correct
None known. `references: []` in `course.yaml` for 31 to 34: the first, second and third pages above, plus `13750-22.html` for 34, are the best candidates.

## Access and rules
- **Two slips**: the fetch of `m_irg-route-map-continue.html` went with a web search in the same message, and one fetch of the RPL chapter went with a `curl` to rfc-editor.org. Every other www.cisco.com fetch was alone. No `curl` on www.cisco.com; the webinar PDF was read from the copy that WebFetch had saved.
- No refusal. No instruction addressed to an AI in the extracts. No page saved in the repository. No git, no sub-agent, `course.yaml` not edited.

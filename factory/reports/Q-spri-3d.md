# Q-spri-3d — questions for 3.3.2, 3.4.1, 3.4.2 (2026-12-23)

49 questions in `content/spri/questions/policy/`, prefix `spri-3d-`. `CERT=spri npx tsx factory/validate.ts --prefix spri-3d-`: 0 problem(s).

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 3.3.2 | 15 | 11 | 2 | 1 | 1 |
| 3.4.1 | 19 | 14 | 3 | 1 | 1 |
| 3.4.2 | 15 | 11 | 3 | 1 | 0 |

- Difficulty: 12 easy, 26 medium, 11 hard. 31 questions have an exhibit.
- The correct answer is the longest option (ties included) in 10 of the 36 `single` questions; correct positions a 7, b 9, c 10, d 10.
- `shuffle: false` on one question only (`steer-minimum-prepend`, numbers in ascending order).

## Sources read

- IOS XR: routing guide 26.x (routing policy, OSPF, BGP); Cisco 8000 BGP pages (soft reconfiguration, communities, routing policy enforcement, table policy, aggregate contributors, path selection); command references BGP and RPL (Cisco 8000), OSPF (NCS 5500; XR 12000 4.0 for `redistribute`, `route-policy`, `range` and the LSA outputs).
- IOS XE: BGP 4 (17.x), OSPF command reference A, OSPF inbound filtering with a route map.
- Tech notes 13753, 13762, 28784, 13750, 217097. RFC 2328, 4271, 8642 (`curl`).

## Overlaps avoided

Compared with the questions of `spri-3a-`, `spri-3b-`, `spri-3c-`, `spri-1a-` to `spri-1d-` present at that time. Drafts on a `done` above a bogon filter, `rib-has-route`, table policy, `no-export` kept by IOS XR, missing MED, prepending beaten by local preference and `soft out` were replaced. Close neighbors that remain, with another decision: `filt-xe-exist-map-inverted` and `spri-1b-xe-conditional-advertisement`; `steer-longest-match-outbound` and `spri-1b-leftover-more-specific`; `ospf-area-policy-tag-refused` and `spri-3a-tag-test-attach-point`. Batches still being written were not all visible.

## Doubts

1. **Exhibits** are composed by hand: outputs use fields seen on Cisco pages (external and summary LSA, attach points) or in the course chapters (BGP entry). The rest are tables of facts. Nothing was captured on a router. The place of `(received-only)` in the IOS XE output of `filt-xe-received-only` comes from general knowledge of the format; tech note 13753 gives the meaning.
2. **`show rpl prefix-set NAME`** (`filt-same-set-other-content`): the output repeats the configured set; its exact layout was not read on a page.
3. **OSPF command names on IOS XR** (`distance ospf external`, `distribute-list route-policy … in`) come from the NCS 5500 reference. The OSPF chapter of the 26.x guide doesn't describe them in the parts read.
4. **`filt-xe-redistribute-map-removed`** rests on the IOS XE BGP guide: if only the route map is removed, the redistribution continues without a filter. The guide's example uses another source protocol; the question uses static routes.
5. The RFC titles and the short titles of the Cisco 8000 pages should be checked by the reference pass.

## Chapter to complete / correct

None. Optional addition to `37-bgp-filtering-steering`, not present today: the IOS XE conditional advertisement (`advertise-map` with `exist-map` or `non-exist-map`) and the `received-only` mark, tested by two questions. Sources: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp4.html and https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html. Also `36-igp-route-manipulation`: name the command for "a change of distance is needed", `distance ospf external 200`. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_010.html.

## Access and rules

- **One slip on www.cisco.com**: two WebFetch calls (second part of the IOS XR BGP chapter, tech note 217097) were sent in the same message. Every other www.cisco.com WebFetch was alone in its message. No `curl` to www.cisco.com.
- No refusal (401, 403, 429). Several long references are cut by the tool before their last commands; other official pages were used.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository (RFC texts are in the private folder).

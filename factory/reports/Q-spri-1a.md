# Q-spri-1a — questions, SPRI, domain `unicast`

Date: 2026-12-23. 62 questions in `content/spri/questions/unicast/`, prefix `spri-1a-`, English only, all `draft`.

| Objective | 1.1.1 | 1.2.1 | 1.2.2 | 1.3.1 | 1.3.2 | 1.4.1 |
|---|---|---|---|---|---|---|
| Questions | 14 | 11 | 9 | 12 | 10 | 6 |

- Types: single 46, multi 10, dragdrop 4, ordering 2. Difficulty: 14 easy, 33 medium, 15 hard. 28 questions have an exhibit.
- Right answers of the `single` questions: a 10, b 13, c 12, d 11. The right answer is the longest option in 13 of 46.
- Check: `CERT=spri npx tsx factory/validate.ts --prefix spri-1a-` → `62 files, 0 problem(s)`. `content:validate` also gives 0 warnings.

## Figures recomputed

- OSPF costs with a reference of 400000 Mbps: 40 (direct) against 4 + 4 = 8. IS-IS: 10 against 20.
- MTU: 9000 + 14 = 9014. Type 3 LSA on an ABR: 20 + 30 = 50. OSPF range: 9 + 30 = 39. IS-IS summary: 10 + 15 = 25.
- Two ranges: 15 against 40, and 35 against 10. The other designs give 10 or 6 routes, or lose the best exit.
- Default exit: 15 + 70 = 85, best path 25 + 20 = 45. Exit after a summary: 20 + 5 = 25 against 10 + 20 = 30, real path 20 + 50 = 70.
- Blocks: 2001:db8:10:28::/61; 10.10.40.0/21, /22 and 10.10.44.0/22; 10.77.0.0/19; 10.1.16.0/20; 10.1.32.0/20 and 2001:db8:1:20::/60; 10.3.32.0/20; 10.9.0.0/18.
- iBGP sessions: 30 x 29 / 2 = 435, 3 x 45 = 135.

## Sources

Cisco pages read with WebFetch, RFCs with `curl` from rfc-editor.org. WebFetch returns extracts, not whole pages.

- The smallest metric, the default level and the discard entry of `summary-prefix` on IOS XR come from the IS-IS command reference for the XR 12000, release 4.1. It is old, but the newer pages read did not show these details. The IOS XE guide confirms the smallest metric.
- The largest cost for an OSPF range comes from RFC 2328, section 12.4.3. The stem names the RFC when it decides.
- The preference of a level 2 route over a leaked route, and the down bit, come from RFC 5302. No Cisco page read states the order for IOS XR.

## Doubts and choices

- **Exhibits are composed**, not captured on a router. The formats follow the fields seen on Cisco pages and in the course chapters. The `show route ospf` lines of IOS XR were not seen on a page by this task.
- `spri-1a-isis-permanent-attached-bit` uses `attached-bit send always-set`, given in the exhibit. It doesn't ask which spelling is right (doubt of C-spri-1).
- `spri-1a-ospf-one-prefix-hidden-multi`: the policy direction (`in` or `out`) is not tested. The stem describes the effect.
- `spri-1a-isis-ipv6-single-against-multi`: the mode of the IOS XE routers is in the stem, because the default is a doubt of C-spri-1.
- `spri-1a-cmp-maintenance-only-path`: the stem says that the OSPF routers treat 65535 as usable, because RFC 6987 describes two behaviors.
- `spri-1a-isum-hides-pe-loopback`: the exact-match rule of LDP is in the stem (RFC 5283 describes it).
- `spri-1a-isum-summary-into-area-multi` joins two documented commands (`propagate`, `summary-prefix ... level 1`). No page read shows them together.
- Not tested, as asked by the pipeline notes: discard route of an OSPF range on IOS XR, default cost of `area range` on IOS XE, number of areas of an IS-IS router.

## Chapter to complete / correct

- None is wrong for these objectives.
- Optional addition to `12-ospf-multiarea-faults`, section `area-types`: "When no ABR of an NSSA is set to translate always, the reachable ABR with the highest router ID translates the type 7 LSAs." Source: https://www.rfc-editor.org/rfc/rfc3101.txt, section 3.1.
- Optional addition to the same section: "With `nssa no-summary`, the default route of the ABR is a type 3 LSA, preferred to a type 7 default." Source: same RFC, section 1.3.
- Optional addition to `11-ospf-is-is-compared`: the overload bit against the OSPF maximum metric. Source: https://www.rfc-editor.org/rfc/rfc6987.txt, section 4.

## Access and rules

- **Two slips on www.cisco.com, both mine, although the rule was in my instructions.** (1) The second part of the NCS 5000 IS-IS reference was fetched in the same message as a shell command that read local RFC files. (2) The OSPF database tech note (7112-26) was fetched in the same message as an empty `echo`. Every other www.cisco.com WebFetch was alone.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed.
- No git command, no sub-agent, no page saved in the repository. RFC texts and the generator scripts are in the private scratch folder.

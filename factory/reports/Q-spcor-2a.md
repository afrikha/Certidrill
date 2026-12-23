# Q-spcor-2a — questions, SPCOR, domain `networking` (IS-IS)

Date: 2026-12-23. 50 questions in `content/spcor/questions/networking/`, prefix `spcor-2a-`, English only, all `draft`.

| Objective | 2.1.1 | 2.1.2 | 2.1.3 | 2.1.4 |
|---|---|---|---|---|
| Questions | 14 | 14 | 11 | 11 |

- Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 25 medium, 12 hard. 21 questions have an exhibit.
- Right answers of the `single` questions: a 8, b 11, c 9, d 9. The right answer is the longest option in 5 of 37.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-2a-` → `50 files, 0 problem(s)`. `content:validate` gives 0 warnings.

## Rule slip

**One.** The WebFetch of the XR 12000 IS-IS command reference at offset 100000 was sent in the same message as a local shell command (a `grep` in the RFC texts). The task forbids it. Every other www.cisco.com WebFetch was alone in its message, and there was no `curl` on that site.

## Figures recomputed

- Loopback 10.255.1.14 → 010.255.001.014 → 0102.5500.1014. `49.0100.0000.0021.00` = 8 bytes; `0100.0000.0021.00` = 7 bytes.
- 10.10.36.0/24 to .43.0/24 → 10.10.36.0/22 (36 to 39) and 10.10.40.0/22 (40 to 43). 10.10.32.0/21 = 32 to 39.
- Multitopology: IPv4 15 against 20 and 60; IPv6 20 + 20 = 40, against 100 and 20 + 5 + 50 = 75.
- One-sided metric: 100 against 20 from R1, 10 against 20 from R2. Path through R2: 20 against 15, 20, 25. Passive loopback: 15 + 20 + 0 = 35.

## Sources (read 2026-12-23)

- With WebFetch, which returns extracts: IOS XR IS-IS guide (ASR 9000, 26.x, two parts), NCS 5000 IS-IS command reference (two parts), XR 12000 reference release 4.1 (three parts, old), IOS XE 17.x pages (overview, customizing, multitopology, IPv6), IOS IS-IS command reference A to I and L to V (first 100,000 characters of the second).
- RFC 1195, 5120, 5302, 5305 and 5308 downloaded with `curl` from rfc-editor.org and read in part.
- Page titles: WebFetch gave the module title of the IOS XE pages; the book name in front of it follows the form of the other batches. For "IPv6 Routing: IS-IS Support for IPv6", the book name is assumed. Check these titles in the FIX pass.

## Doubts and choices

- **Exhibits are composed**, not captured on a router. `Metric (L1/L2)`, `Circuit Type`, `IS-Extended` and `MT (IPv6 Unicast) IS-Extended` are labels seen in the release 4.1 reference; the spacing isn't guaranteed.
- `met-two-styles-one-router`: the state is given as facts. The marks of `show isis topology` for an unreachable router weren't confirmed, so no output is shown.
- `adv-route-type-order`: the order comes from RFC 5302, named in the stem. No Cisco page read gives it for IOS XR.
- `area-two-nets-neighbors`, `area-order-rename`, `area-backbone-through-level-1`: they rest on RFC 1195. The Cisco overview confirms the use of several area addresses, the common area at level 1 and the continuous backbone.
- `topo-spf-count`: Cisco says one calculation per topology. The multiplication by level comes from the separate databases of the levels (chapter 22).
- `adv-summary-one-border`: the longest match is general routing behavior. The page read gives only the summary command.
- `adv-xe-leak-metric-style`: rests on one sentence of the IOS command reference ("You must also specify the metric-style wide command").
- `met-cost-to-passive-loopback`: the metric 0 of a passive interface on IOS XE is in the stem.
- Not tested, as asked: number of areas of a router, effect of a duplicate system ID, default topology mode of IOS XE without its configuration, the keyword of `summary-prefix ... level` alone, metrics above 63 in transition style.
- Subjects close to SPRI (`spri-1a-`): route leaking for LDP, order of the route types, circuit type, wide and narrow styles. The situations and the decisions differ.

## Chapter to complete / correct

No sentence found wrong. Optional additions, tested by the bank:

- `22-is-is-metrics-topologies`, section `two-modes`, after "it checks the hellos and refuses a neighbor whose families differ": add that `no adjacency-check`, in the IPv6 address family, stops this check during a migration. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-route-isis-xe.html
- `22-is-is-metrics-topologies`, section `metric-basics`: add that a passive interface has the metric 0 on IOS XE. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irs-netd-0.html
- `21-is-is-areas-routes`, section `between-levels`, sentence "its type decides before its metric": name RFC 5302, section 3.2. Source: https://www.rfc-editor.org/rfc/rfc5302.txt

## Access

- No refusal (401, 403, 429). No instruction addressed to an AI noticed in the extracts.
- No git command, no sub-agent, no page saved in the repository. RFC texts and generator scripts are in the private scratch folder.

# Q-spcor-2b — questions, SPCOR, domain `networking`

Date: 2026-12-23. 62 questions in `content/spcor/questions/networking/`, prefix `spcor-2b-`, English only, all `draft`.

| Objective | 2.2.1 | 2.2.2 | 2.2.3 | 2.2.4 | 2.3.1 |
|---|---|---|---|---|---|
| Questions | 12 | 11 | 14 | 8 | 17 |

- Types: single 46, multi 10, dragdrop 4, ordering 2. Difficulty: 14 easy, 33 medium, 15 hard. 29 questions have an exhibit (15 lines at most).
- Right answers of the `single` questions: a 8, b 16, c 10, d 12. The right answer is the longest option, ties included, in 14 of 46.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-2b-` → `62 files, 0 problem(s)`. `content:validate` gives 0 warnings.

## Compared with the other batches

- `spcor-2a-` (IS-IS) and `spcor-2c-` (BGP) were present and compared. No file of `2d`, `2e` or `2f` was there, so OSPF faults (2.6.1, 2.6.2) in those batches must be compared with this one: key identifier, passive interface, OSPFv3 instance ID, external LSA without a path to the ASBR.
- Three drafts were replaced because `spcor-2c-` tests the same decision: longest match before local preference, announcement with multipath, and `bgp bestpath med always`.

## Figures recomputed

- Adjacencies on a segment of seven routers: 6 + 5 = 11. Dead interval: 4 x 5 = 20.
- External type 1: 100 + 40 = 140. Range: highest cost 81, then 61. Default route of a stub area: 5 + 10 = 15 and 12 + 1 = 13.
- Blocks: 28 networks need a /19; free from 10.20.128.0. 2001:db8:30:40:: to 5f:: = 32 networks = /59. Area 520 = 0.0.2.8 (0.0.5.20 = 1300, 0.0.52.0 = 13312, 0.5.2.0 = 328192).
- Forgotten reference: R1 14 and 44, R4 11 and 5. Smallest proportional reference: 400000 (costs 40, 4, 1). Equal cost: 40 - 15 = 25.
- Every best path was followed step by step, by neighboring AS for IOS XR.

## Sources

- www.cisco.com, with WebFetch, which returns extracts: IOS XR guides "Implementing OSPF" and "Implementing BGP" (26.x; the second one from character 0 to 200,000), OSPF commands (ASR 9000, NCS 5500, XR 12000 release 4.0), OSPFv3 commands (NCS 5500), IOS OSPF command reference (A and I parts), tech notes 13753, 16046, 6208, 13703 and 13685, IOS XE OSPFv3 chapter, Cisco 8000 page on OSPF areas.
- RFC 2328, 3101, 4271, 4456, 5185, 5340, with `curl` from www.rfc-editor.org.

## Doubts

- **Exhibits are composed**, not captured on a router. The formats of `show ospf neighbor`, `show ospf interface`, `show route ospf` and `show bgp` are those of chapters 23, 24, 27 and 211; the lines of `show ospf border-routers` follow a question of SPRI and the fields described in the 4.0 reference.
- `range` with the highest cost, `redistribute` and the border router output on IOS XR come from the release 4.0 reference. The current reference is cut by WebFetch before these commands. The stem of `adv-range-cost-event` gives the rule.
- `adj-mask-after-type-change` rests on RFC 2328, section 10.5, named in the stem. No Cisco page read describes it.
- `adj-key-chain-comparison`: the rule on the key identifier comes from RFC 2328, appendix D. The IOS XE line `ip ospf authentication key-chain` comes from chapter 23.
- `area-one-link-two-areas`: the command comes from the IOS XR reference, the reason (intra-area path preferred) from RFC 5185 and RFC 2328.
- `summary-address` in `adv-dd-summary-command` was seen in tech note 6208 only, and it isn't on the two pages that this question cites.
- Titles of some pages come from the extracts or from other questions of the repository: check them in the correction pass.
- Not tested, as asked: default of `mtu-ignore`, `max-metric` with NSR or NSF, discard route of a range on IOS XR, cost of a range on IOS XE, wordings of `bestpath-compare`.

## Chapter to complete / correct

- None is wrong for these objectives.
- Optional addition to `24-ospf-areas-routes`, section `area-types`: "On an ABR that also redistributes, `nssa no-redistribution` keeps its redistributed routes out of the NSSA." Source: https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/6208-nssa.html. Tested by `area-nssa-local-asbr-abr`.
- Optional addition to the same chapter, section `areas`: "`multi-area-interface` adds an existing point-to-point link to a second area." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/ospf-commands.html. Tested by `area-one-link-two-areas`.
- Optional addition to `27-bgp-attributes-path-selection`, section `algorithm`: "Confederation segments don't count in the length of the AS path." Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html. Tested by `bp-confederation-length`.

## Access and rules

- **One slip on www.cisco.com, mine, although the rule was in my instructions**: the two parts of the NCS 5500 OSPFv3 command reference were fetched by two WebFetch calls in the same message. Every other www.cisco.com WebFetch was alone in its message.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No `curl` on www.cisco.com.
- No git command, no sub-agent, no page saved in the repository. RFC texts and the generator scripts are in the private scratch folder.

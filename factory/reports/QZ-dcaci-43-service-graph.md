# QZ-dcaci-43-service-graph — quiz report (2026-12-22)

10 questions on 4.3.1: 6 single, 1 multi, 1 ordering, 2 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Check: `npx tsx factory/check-quiz.ts dcaci 43-service-graph` → 0 problem(s), 0 warning(s).

## How the facts were checked

The six Cisco pages of the chapter were read with WebFetch, which returns extracts and paraphrases, not the raw pages. A direct download with curl was refused by www.cisco.com (403). Nothing was run on a fabric. The reference titles are those already used in the bank for the same pages.

| Question | Decision | Basis |
| --- | --- | --- |
| 01 | Fabric side only | 6.2(x) guide, logical device |
| 02 | Go-through needs two bridge domains | Service graph white paper |
| 03 | `any` as contract name | 6.2(x) guide, device selection; PBR white paper, reuse of a graph |
| 04 | Intra-EPG contract with a graph not usable between EPGs | 6.2(x) guide, PBR |
| 05 | One-arm: same cluster interface on both connectors | PBR white paper, example with one cluster interface |
| 06 | Path of a redirected packet | PBR white paper, tech note 224936 |
| 07 | L1/L2 PBR bridge domain settings | 6.2(x) guide, PBR |
| 08 | Redirect missing on the return direction | PBR white paper; see below |
| 09 | Health groups and minimum threshold | PBR white paper; see below |
| 10 | Actions in a graph with PBR and non-PBR nodes | PBR white paper, Table 9 |

## Points for the reviewer

- **08**: the exhibits are constructed. The columns come from tech note 224936, but the output with a redirect in one direction only and the firewall log were not found on a Cisco page. They are deduced from the rule that a stateful device must see both directions. The page extracts did not show the zoning rules of a one-direction redirect.
- **09**: Cisco says that a node with one address down in its health group is not used for PBR. That such a node also lowers the percentage in both policies is a deduction (the chapter says that both addresses are considered down). It matters only at 09:25, where the availability stays above the minimum with either way of counting. At 09:35, both addresses of FW2 and FW4 are down, and no value is on a threshold.
- **09**: closest bank question is `dcaci-4b-sg-threshold-not-recovered` (recovery between minimum and maximum). The quiz has no recovery event.
- **10**: closest to Table 9 of the white paper (three nodes), with other class IDs. The option "L3 Destination (VIP)" of the device selection policy is needed for this design. The stem only says that all policies are correct.
- **05**: Cisco shows this configuration in an example and does not state it as a general rule.

## Doubtful points avoided

- Maximum number of function nodes, class of the relation to the redirect policy, "contract not provided and consumed" as cause of a missing instance.
- Default hashing and the 5-tuple option of 6.2(3): no answer depends on them.

## Chapter 43, points to check (not edited)

- The option "L3 Destination (VIP)" is missing. It is needed when a PBR node is combined with a load balancer that is not a PBR node. Source: PBR white paper.
- If no threshold is enabled and all destinations are down, the traffic is dropped. The chapter only describes the case with a threshold. Source: PBR white paper.
- The threshold percentage takes the weights of the destinations into account. Source: PBR white paper.
- The two gaps listed for chapter 43 in `FIX-dcaci-bank-integrations.md` are still open.

No error was found in the chapter or in the bank questions of 4.3.1 for the points used here.

# QZ-dccor-45-ai-networking — report

Quiz `content/dccor/quizzes/45-ai-networking.yaml`: 10 questions, all objective 4.3.1 and all `status: draft`. Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dccor 45-ai-networking` reports 0 problems and 0 warnings. Run twice, before and after the candidate reread.

## How the quiz avoids the 55 mock-exam questions of 4.3.1

The bank already covers nearly every fact in the chapter, so each quiz question tests a decision the bank does not:

| Question | What it tests |
| --- | --- |
| Q1 | The xON threshold ends a pause. |
| Q2 | ECN is end to end, PFC is hop by hop. |
| Q3 | Order of the RoCEv2 headers. |
| Q4 | Rail-optimized path and its latency for traffic between two rails. |
| Q5 | Nexus Dashboard fabric type for a multitenant AI fabric. |
| Q6 | Matching each congestion requirement to a mechanism. |
| Q7 | Strict priority with `bandwidth remaining`, and WRED marking at each queue depth. |
| Q8 | Decoding the ToS byte in hex (DSCP and ECN). |
| Q9 | The network-qos policy is not attached under `system qos`. |
| Q10 | CNPs are classified into the no-drop class instead of strict-priority qos-group 7. |

## Contradictory points avoided

These are the contradictory points logged in the pipeline. No answer depends on them:

- the number of no-drop classes;
- WRED on a no-drop queue;
- DSCP 24 vs 26 for RoCEv2.

UDP 4791 appears in Q3 as a label on the UDP header. It is confirmed on the Addressing the Challenges of AI/ML Infrastructure white paper ("the Layer 4 destination port is always the same (4791)"), as the orchestrator decided.

## Doubts and inferences, to check on review

- **Q10 (inference).** The CVD states that CNPs (DSCP 48) go to qos-group 7 and the strict-priority queue, but it does not say why. The explanation, that CNPs sharing q3 are delayed behind data and can be paused, is an inference from how DCQCN and PFC work. The correct answer rests on the documented CVD classification.
- **Q9 (default policy).** The answer rests on two documented facts: a network-qos policy "is applied globally on a system" under `system qos`, and the no-drop class is defined by `pause pfc-cos` in that policy. No fetched page says what `default-nq-policy` contains. The question does not depend on it, because it only states that AI-NQ is not applied.
- **Q5 (fabric type names).** The Nexus Dashboard 4.3.1 page names the type "AI VXLAN EVPN" in its type table and "AI Data Center VXLAN EVPN" elsewhere. The quiz uses the table name in the option and gives both names in the explanation.
- **Q5 (tenant separation).** The page does not say whether AI Routed supports VRF-based separation. The answer rests on the blueprint's recommendation of MP-BGP EVPN VXLAN for multitenant AI networks, and the stem quotes that recommendation as the deciding constraint.
- **Q3 (header names).** No fetched Cisco page names the InfiniBand Base Transport Header. The quiz says "InfiniBand transport header", which follows the blueprint wording ("IB transport"). The Addressing paper states that RoCEv2 has no dedicated header, which is used for a distractor.
- **Q7 (marking between thresholds).** The blueprint describes marking between the thresholds as the drop-probability percentage of the outgoing packets, while the chapter says the share rises toward that probability. Q7 only says that "some" packets are marked, so it is correct under either reading.

## Chapter and bank

- **Chapter (DLB gains).** The 37.5% and 18.6% gains for per-packet and flowlet DLB were not found on the Addressing paper, which gives "up to 17%" for AllReduce and ReduceScatter. The figures may come from another Cisco page (not checked), and no quiz question uses them.
- **Chapter (headroom).** The blueprint names headroom only in a figure caption. The headroom and MTU facts come from the CVD and the network-QoS guide ("MTU is used only for buffer carving when no-drop classes are configured"), which agree with the chapter.
- **Chapter (no-drop limit).** The 10.6 network-QoS page says "NX-OS does not allow more than 2 no-drop classes per policy-map", while the PFC page says up to three. This confirms the contradiction already logged. The chapter handles it ("keep to one or two").
- **Bank.** No mock-exam question was found wrong in the parts reread.

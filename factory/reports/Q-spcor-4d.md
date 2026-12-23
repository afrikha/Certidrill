# Q-spcor-4d — QUESTIONS, SPCOR (350-501 v1.1), domain `services` (2026-12-23)

52 questions in `content/spcor/questions/services/`, prefix `spcor-4d-`. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-4d-`: `52 files, 0 problem(s)`.

- Objectives: 4.4.2 12, 4.5.1 18, 4.5.2 22.
- Types: single 37, multi 9, dragdrop 4, ordering 2 (the four counts of the task add up to 53, so there is one single less). Difficulty: 13 easy, 26 medium, 13 hard. 20 questions have an exhibit.
- Right answers of the singles: a 9, b 10, c 9, d 9. The right answer is the longest option in 8 of 37, ties included (3 without ties).
- Compared, by stem, with the ENCOR QoS and multicast questions and the SPRI multicast questions, and, by file name, with the SPCOR questions present before writing (1a to 3d, 4a, 4b). Batch 4c was being written at the same time (VPN questions only, no multicast yet): compare its PIM questions for the querier, the designated router and SSM.

## Sources (read 2026-12-23)

www.cisco.com pages were read with WebFetch, which returns extracts and paraphrases, not the full text. The addresses are in the `references`.

- IOS XR: ASR 9000 QoS guide 26.x (classification, congestion management, congestion avoidance, hierarchical QoS), QoS deployment scenarios 7.11.x, QoS command reference (classification, congestion management), IGMP command reference.
- IOS XE: QoS guide 17.x (MQC, policing, WRED, scheduling), MPLS DiffServ tunneling modes, Customizing IGMP, MLD. Tech note 19645 (policing and shaping).
- RFC text downloaded, relevant sections searched: 2236, 2597, 2698, 2710, 9776, 9777.

Exhibits are written for the questions, with calculated counters; nothing was run on a router. Labels of the IOS XR outputs come from the command reference samples and chapter 49. WRED values on IOS XE are shown as tables of facts, not as command output.

## Doubts, to read first in the human review

1. `igmp-group-limit`: the reference says that the local groups count in the maximum. The number of local groups (three) is given by the exhibit; the calculation (at least 11) is mine.
2. `igmp-querier-changes`: the page says that a timeout below twice the query interval makes routers take the role without good reason. The case with two different intervals is reasoned from it.
3. `cls-empty-class-removed`: the guide says that a class without an action is removed without a warning. That the packets then go to the next class is general MQC behavior.
4. `cls-two-negative-lines`: logic of `match-any` applied to two `match not` lines; no Cisco page shows this exact case.
5. `mark-drop-level-inside-router`: the QoS group is excluded because the syntax of `random-detect` on IOS XR lists cos, default, discard-class, dscp, exp and precedence, but no QoS group.
6. `pol-parent-drops-conforming`: `child-conform-aware` accepts single-rate, two-color policers only, and the sum of the child rates must stay within the parent rate. The exhibit respects both (10 + 80, parent 100).
7. `pol-xe-child-then-parent`: the page states the order (child, then parent). The rates are calculated for constant streams.
8. `cls-p-router-dscp`: no Cisco sentence read says that `match dscp` never matches a labeled packet; the counters in the stem give the fact.
9. `wred-average-after-burst`: the formula is in the stem. The present depth stays below the queue limit.
10. Titles of the Cisco pages come from WebFetch, without the product suffix in brackets.

Left out on purpose, because the pages disagree: the effect of a `deny` entry in an access list used by an IOS XR class map (ignored on one line, refused at commit on another), the default burst, the default actions on IOS XR.

## Chapter to complete / correct

Nothing false found. Optional additions, already tested by this batch:

- Chapter `49-qos-services`, section `mqc-structure`, after "What matches nothing goes to `class-default`": on IOS XR, a class without an action is removed from the policy without a warning; a policy on a main interface and on its subinterface in the same direction isn't supported; a change of an attached policy resets its statistics. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/qos/configuration/b-qos-cg-asr9k-26xx/config-mod-qos-service-packet-classification.html
- Same chapter, section `policing`: `police rate percent` refers to the rate of the parent in a child policy, and to the link in a policy with one level. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/qos/command/reference/b-qos-cr-asr9k/Congestion_Management_Commands.html . `child-conform-aware` in a parent policer. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/qos/configuration/b-qos-cg-asr9k-26xx/config-hierarchical-mod-qos.html . Order child, then parent on IOS XE. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-policing.html
- Same chapter, section `congestion-avoidance`: the queue limit as a choice between drops and delay, and tail drops with a low average depth. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-queue_management_and_congestion_avoidance.html
- Same chapter, section `qos-counters`: `show policy-map targets`. Source: the command reference above.
- Chapter `46-igmp-mld`, section `configuration`: `maximum groups-per-interface` (local groups count), `robustness-count`, `query-max-response-time`, `query-timeout` on IOS XR. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/m-igmp.html . Extended access list for a pair (S,G) on IOS XE. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/m_imc_customizing_igmp-0.html
- Same chapter, section `igmpv3-filters`, table of mixed versions: a recent IGMPv1 member makes the router ignore the leave messages of this group. Source: https://www.rfc-editor.org/rfc/rfc2236 (section 5)

## Rules and access

- Every www.cisco.com WebFetch was alone in its message. No `curl` on that site. Two web searches limited to `www.cisco.com` were sent together, without a WebFetch.
- No refusal (401, 403, 429), and no instruction addressed to an AI noticed in the extracts. No git, no sub-agent, no page saved in the repository.

# QZ-ensld-42-shaping-policing-queuing — report

File: `content/ensld/quizzes/42-shaping-policing-queuing.yaml`. 10 questions, English only: 4.2.2 (03, 10), 4.2.3 (02, 06, 07), 4.2.4 (01, 04, 05, 08, 09).
Types: 7 single, 1 ordering (07), 1 multi (08), 1 dragdrop (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 42-shaping-policing-queuing`: 0 problem(s), 0 warning(s). The figures of 06, 08 and 10 were recomputed with Python, and the single solution of 09 was confirmed by testing all the mappings to the four contract values.

## Overlap with the mock exam

The 27 bank questions on 4.2.2, 4.2.3 and 4.2.4 were read first, with the stems and options of 4.1.1 and 4.2.1 and `ensld-4b-prio-provider-class`. The nearest pairs:

- 03 and `4a-hub-shape-per-site`: the bank adds missing shapers for the branches. Here they exist, and one has the rate of the old contract.
- 06 and `4a-two-rate-result`: the bank asks for the AF42 rate behind one policer. 06 adds three policers and asks what the shared queue drops.
- 07 and `4a-match-provider-class`: the bank asks for the final design (class and admission limit). 07 asks for the order of a change without loss.
- 08 and the two `one-template-many-rates` questions: the use of percentages is in the bank; here it only eliminates two options.
- 09 and `4b-prio-provider-class`: the bank places one class in the contract. 09 maps five applications, with a rule on UDP and TCP.
- 10 and `4a-hub-shape-per-site`, `4a-explicit-priority-policer`: 10 combines an oversubscribed hub (two levels of shapers) with the limit that always acts.

## Sources (fetched 2026-12-22)

- WebFetch returns extracts made by a small model, not the full text. Never more than one www.cisco.com call per message, but three of these messages also contained a call to www.rfc-editor.org or another RFC page. No page refused access.
- The EasyQoS guide (PDF, December 2017) was fetched with WebFetch, and the saved copy was read as text with `pdftotext`: parts on the 33 % rule and on the service provider profiles. It describes a retired tool and is cited for principles only.
- Read: tech note 19645; IOS XE 17.x scheduling, hierarchical scheduling (PDF) and queue limits/WRED; RFC 2475, 2597, 2698, 4594 (first part), 5127.

## Doubts

- 06: the exact drops of WRED depend on its thresholds. The stem gives "drops AF32 before AF31" and constant UDP rates, so that the arithmetic holds.
- 07: no Cisco page read describes this procedure. The order is deduced from the two rules in the stem.
- 09: the rule "video doesn't share a class with TCP" is given in the stem. No source read states it for provider classes (see point 5 below).
- 10: the hierarchical scheduling guide shows three levels (its example: interface shaper, VLAN shapers, queues) and says that three is the maximum. Its use for one class per branch is a transposition.
- 08 and 10: the scheduling guide says that a conditional limit acts "only if congestion exists at the parent". "During congestion" in the questions has this meaning.
- All scenario figures are invented and given in the exhibits. CS3 and CS5 aren't used, because RFC 4594 and Cisco disagree.

## Chapter to complete / correct

Chapter `42-shaping-policing-queuing`. No wrong statement found; five additions:

1. Section `subrate-shaping`, sentence: "Shape **per destination site** at the hub: a class per site, or per-tunnel QoS on DMVPN and SD-WAN." Complete it: when the sites add up to more than the hub's own service, the hub also needs a shaper at its own rate above the site shapers (question 10). IOS XE supports three levels at most. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.pdf
2. Section `provider-mapping`, sentence: "If the provider rewrites the DSCP, the far site must reclassify on input." Complete it: this also applies when the company itself rewrites the DSCP on output (rule 1), because the packets arrive with the provider's values (question 5). Source: https://www.rfc-editor.org/rfc/rfc5127.txt (the original class must be restored on exit).
3. Section `provider-mapping`, sentence: "If the provider's real-time class is 20 % of the rate, cap your priority class at 20 % as well." Complete it with the order of a contract change: a class that shrinks is reduced on the routers first (admission, then policer), a class that grows is raised at the provider first (question 7). Source for the policer that always acts: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
4. Section `queuing-design`, sentence: "Several DSCP values share a queue, so group them by behavior: elastic with elastic, real time with real time." Correct; add its source: https://www.rfc-editor.org/rfc/rfc5127.txt
5. Section `provider-mapping`, sentence: "In a shared provider class, video over UDP doesn't slow down after a loss, while TCP does." Add a source or present it as reasoning. The EasyQoS 4-class profile sends all its video classes as AF31 and transactional data as AF21, which agrees with it but doesn't explain it: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Dec2017/APIC-EM-EasyQoS-DesignGuide-Dec2017.pdf

The points listed for this chapter in `Q-ensld-4a.md` and `Q-ensld-4b.md` (depth of a shaper's queue, burst size and round-trip time, overhead example, fair queuing inside a class) are still open. No error noticed in the bank questions read; their facts were not checked again one by one.

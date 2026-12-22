# QZ-ensld-52-telemetry-grpc-gnmi — report

File: `content/ensld/quizzes/52-telemetry-grpc-gnmi.yaml`. 10 questions, English only.
Objectives: 5.3.1 (01, 04, 08, 09), 5.3.2 (03, 07, 10), 5.4.1 (02, 05, 06).
Types: 7 single, 1 multi (06), 1 dragdrop (07), 1 ordering (08). Difficulty: 1, 1, 1, 2, 2, then 3 for 06 to 10. Correct letters of the singles: c, a, d, b, c, a, d.
`npx tsx factory/check-quiz.ts ensld 52-telemetry-grpc-gnmi`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 23 bank questions on the three objectives were read first (stems, exhibits, options, answers). Nearest pairs:

- 04 and `oc-stale-state`: the bank repairs a missed on-change update; here a lost periodic sample needs no repair.
- 05 and `rpc-layer-error`: "gNMI carries only OpenConfig models" is a wrong option in the bank; here the choice of a native model is the decision.
- 06 and `rpc-set-one-transaction`, `rpc-dd-interfaces`: the bank uses the rollback of one `Set`, and matches NETCONF to the confirmed commit; here the candidate finds what gNMI lacks in an approved procedure.
- 07 and `oc-collector-returns`, `rpc-multi-certificates`: same themes, but the quiz goes from a symptom to a design fault.
- 09 and `pe-collector-rate`, `pe-slow-link-budget`: the bank chooses a period; here two of four data sets must change, one of them in policy.
- 10 and `oc-dd-policy`: the bank chooses the two subscriptions for one state; here the number per switch is calculated.

No question depends on YANG Patch or on the gNMI encodings of IOS XE.

## Sources (read 2026-12-22)

- WebFetch (extracts made by a small model): IOS XE 17.18.x Programmability guide, telemetry chapter (first 100,000 of 126,527 characters) and gNMI chapter; model-driven telemetry white paper (first 100,000 of 110,271); gNMI specification; gNMI commit confirmed extension; RFC 8641; RFC 6241.
- The relevant sections of RFC 8641, RFC 6241 (8.4.1) and the gNMI specification were also read in the full text (plain text files of rfc-editor.org and the public OpenConfig repository).
- www.cisco.com: 5 WebFetch calls, never two in the same message. Three of these messages also held a WebFetch to another host or a local command. No refusal.

## Doubts

- 10: the two Cisco sources disagree. The guide says "Subscriptions use only one receiver, even if more than one receiver is configured"; the white paper says "Configured subscriptions can be used to stream data to more than one receiver". The exhibit therefore gives the rule, so the answer doesn't depend on a release.
- 10: a periodic copy every 2 seconds would meet the delay and the correction with one subscription. The limit "an unchanged state is sent at most once every 5 minutes" excludes it.
- 02: that gRPC generates client and server code from protocol buffers comes from the chapter and from the sentence on `gnmi.proto` in the IOS XE guide. grpc.io isn't an accepted host.
- 04: a sample discarded by the collector is a fact of the stem. That the counter is cumulative is general knowledge; none of the pages read says it.
- 05: the stem says that the switches accept native models through gNMI. The IOS XE guide shows this only indirectly (path prefixes by YANG module name).
- 06: the base specification contains no lock, candidate or confirmation; this is an absence, found by a text search.
- 07: findings A and C are deduced from the chapter. The white paper supports B (a dial-in subscription must be started again after a reload), RFC 8641 supports D.
- 08: the order is deduced from the constraints of the stem. No Cisco procedure describes it.
- 09 and 10: the figures are invented. Checked: 100 + 800 + 20 + 300 = 1,220; 200; 250; 433; 9 x 2 = 18.

## Chapter to complete / correct

Chapter `52-telemetry-grpc-gnmi`. No error found that affects a question. Points to complete:

1. Section `collection-design`, "On IOS XE a configured subscription sends to one receiver, even if several are listed.": correct according to the 17.18.x guide, which adds that the first valid receiver is used. Add this precision and the source, because the white paper says the opposite. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html and https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/model-driven-telemetry-wp.html
2. Section `periodic`, "A lost sample is replaced by the next one, and silence is a signal": add that a counter is cumulative, so the difference across the gap still contains the traffic (question 04). No source found in this pass.
3. Section `on-change`, "The standard defines a *dampening period* that groups rapid changes.": add that the value sent at the end of the period is the current one, and that it is sent even if the object has returned to its original value, which shows the instability. Source: https://www.rfc-editor.org/rfc/rfc8641.html, section 3.3
4. Section `on-change`, "\"No update\" means \"no change\" or \"the subscription is dead\"": add that the standard requires the publisher to report a suspended subscription or an incomplete update. The ambiguity remains for a receiver that has lost its connection or dropped an update itself. Source: https://www.rfc-editor.org/rfc/rfc8641.html, section 3.4
5. Section `gnmi`, "The base specification has no lock and no candidate.": add that it has no automatic return either, and that the extension gives a rollback after 10 minutes by default (question 06). Source: https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-commit-confirmed.md

No error noticed in the bank questions of these objectives; their facts weren't checked again.

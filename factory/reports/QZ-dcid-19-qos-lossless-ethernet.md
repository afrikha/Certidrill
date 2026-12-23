# QZ-dcid-19-qos-lossless-ethernet: quiz report (2026-12-23)

`content/dcid/quizzes/19-qos-lossless-ethernet.yaml`: 10 questions, all on 1.5.1. Types: single 7, multi 1, dragdrop 1, ordering 1. The correct option is the longest in 1 of 7 `single` questions; right answers a 1, b 2, c 2, d 2.
Check: `check-quiz.ts dcid 19-qos-lossless-ethernet`: 0 problem, 0 warning. Calculations of positions 9 and 10 redone.

## Sources (read on 2026-12-23)

AI/ML networking blueprint, NX-OS 10.6(x) PFC chapter (twice), RoCE storage over VXLAN paper: WebFetch, extracts and not the full text, each call alone in its message. IEEE 802.1Qbb and 802.1Qaz pages and RFC 3168: `curl`. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Position 3: no Cisco sentence forbids RoCEv2 over a WAN. The stem says that the WAN has neither PFC nor ECN and can drop packets; that TCP suits the copy is general knowledge, as in the chapter.
- Position 5: the blueprint describes the spread of the pauses hop by hop. That flows to other ports are blocked follows from a pause per priority (chapter, section `combine`).
- Position 6: the 100 m threshold is given in the stem; the MTU rule is the sentence of the RoCE paper ("MTU must match the RoCEv2 traffic MTU for proper generation of pause frames").
- Position 8: the PFC chapter gives two criteria for a stuck queue (interval exceeded, and shutdown multiplier x poll interval). The question speaks only of "the watchdog interval". Automatic restore is stated in the stem; nothing depends on its default or on the default state of the watchdog.
- Position 9: invented values, all in the exhibit; the model (full rate until the queue stops growing) is stated there.
- Position 10: invented figures; the base of the percentages is stated in the stem.
- Not used, as the notes ask: number of no-drop classes accepted by a switch, default state of the watchdog, distance limit without another reason.

## Mock-exam questions

No error seen in the 15 questions of 1.5.1. Neighbours, with another decision: position 6 and `dcid-1a-rv-one-hop-missing`; position 9 and `dcid-1a-rv-threshold-plan`; position 10 and `dcid-1d-qos-ets-shares`.

## Chapter to complete / correct

- `19-qos-lossless-ethernet`, section `failure-modes`, sentence "The watchdog breaks the lossless promise for one queue to save the others.": add that the queue is restored when a restore interval passes without pause frames, and that the port stays up (tested by position 8). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- Same chapter, section `three-tools`: AFD isn't mentioned (already reported by Q-dcid-1d).

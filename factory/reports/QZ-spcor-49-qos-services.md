# QZ-spcor-49-qos-services — end-of-chapter quiz, SPCOR, chapter 49

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/49-qos-services.yaml`: 4.5.1 (01, 02, 04, 07, 09), 4.5.2 (03, 05, 06, 08, 10). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 49-qos-services` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: d, b, a, c, c. The right answer is never the only longest option (ties in 03, 04 and 06, where the options have the same form).
- Compared with the 40 bank questions of 4.5.1 and 4.5.2 and with the quiz of chapter 15. Nearest neighbors: `spcor-4d-cls-xe-map-copied-to-xr` (the opposite fault: here IOS XE, answer `match-any`), `spcor-4d-pol-three-packets-buckets` (order of the buckets; 07 adds the classes and the actions of a policy), `spcor-4d-cls-egress-exp-gone` (09 asks for the order of the events).

## Rule slip

**Once**, a www.cisco.com WebFetch wasn't alone in its message: the IOS XE page "Applying QoS Features Using the MQC" went out with a local `grep` of the bank's reference titles. The page wasn't fetched again. All the other www.cisco.com fetches of this chapter were alone.

## Calculations to check again

- 03: 40 + 15 = 55. 05: average of 25 ms against each pair of thresholds.
- 06: (100 - 10) x 60 % = 54 and x 40 % = 36; both classes ask for more (80 and 50).
- 07: AF31, 1,500 bytes: 4,000 and 1,000 = exceed; 1,200 and 700 = violate.
- 08: 14,000 / 70,000 = 1/5; the rates and the bytes agree over 8 seconds; 10 + 56 + 34 = 100 Mb/s.

## Sources (read 2026-12-23, extracts by WebFetch)

ASR 9000 QoS guide 26.x (classification, congestion management, congestion avoidance, hierarchical QoS), ASR 9000 QoS command reference (classification, congestion management), IOS XE 17.x "Applying QoS Features Using the MQC", RFC 2698 (text).

## Doubts

- 06: the order (VOICE first, then a share of the rest) is in the stem, because the extract of the guide doesn't say in one sentence how `bandwidth remaining` relates to the priority class.
- 08: the exhibit is a shortened extract with calculated counters. Labels come from the sample of the command reference and from chapter 49.
- 09: `match qos-group` at the output and "not transmitted" are on the Cisco pages; the complete order of the events is reasoned from them.
- 10: the change of order of a flow split over two queues is general behavior (RFC 2597), not a sentence of the Cisco pages read.

## Chapter to complete / correct

- None found wrong. The extract of the IOS XR classification guide read today doesn't state the default without a keyword (`match-any`, table of the section `mqc-structure`); no question of this quiz rests on it. Page: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/qos/configuration/b-qos-cg-asr9k-26xx/config-mod-qos-service-packet-classification.html

## Access

No `curl` on www.cisco.com, no refusal, no instruction addressed to an AI noticed. No git, no sub-agent, no page saved in the repository.

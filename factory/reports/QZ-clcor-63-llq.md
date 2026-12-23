# QZ-clcor-63-llq — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/63-llq.yaml`: 10 questions, all 6.4.1. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of 7 `single` questions.

## Sources read (2026-12-23)

`www.cisco.com` with WebFetch, which returns extracts: check the wording before quoting.

- IOS XE 17.x: "QoS Scheduling" (characters 0 to 100,000 of 113,653: conditional and permanent limits, `priority` alone refused with `bandwidth`, sharing of the free bandwidth, Layer 2 header counted); "Applying QoS Features Using the MQC" (first class that matches, several values on one line, queueing at the output only); "QoS Hierachical Scheduling" (spelled this way on the page: child policy in a class with a shaper, one shaper for each destination).
- Note 10105, "Troubleshooting Output Drops with Priority Queueing"; Preferred Architecture 14, "Bandwidth Management" (read for chapter 62).

## Doubts and choices

- **match-all by default** (03): the MQC page doesn't name the default. The chapter and `clcor-6c-llq-video-class-match-all` state it, with the command reference (`A_through_C.html`), which I didn't open today.
- **`b/w exceed drops`** (06, 07): note 10105 doesn't contain this name. The counter is used as in the chapter and in the mock exam. The offered and drop rates alone are enough to answer.
- **One shaper for each branch** (10): the hierarchical guide shows classes with their own shaper and child policy. The answer describes the principle; no configuration was entered on a router. That the provider drops without looking at the marking is a fact of the exhibit.
- **AF31 of CUBE** (03, 07): always written in the question.
- **Outputs** (06, 07, 10) are simplified and written for the questions. All sums were redone by script (04: 1496 kbps; 06: 1744 kbps and 7.5 calls; 10: 2180 + 3488 = 5668 kbps).
- Closest mock-exam questions: `clcor-6c-llq-always-on-policer` and `clcor-6c-llq-shaper-in-bits` (09 asks for the change that meets two requirements), `clcor-6c-llq-dd-evidence-correction` (07 matches a recent change, not a correction), `clcor-6c-llq-provider-drops` (10 already has a shaper, but at the wrong level), `clcor-6c-tb-order-soft-client-path` (08 stays inside one router).

## Access

- Every www.cisco.com fetch was alone in its message, no `curl` on that site. No refusal, no git, no sub-agent, no instruction addressed to an AI, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. To complete:

- **63-llq**, section `service-policy`, "The other end needs the same work.": add that a head office with several branches needs one shaper for each branch, at the rate of this branch. A single shaper at the rate of the head office leaves the drops to the provider (question 10). Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.html
- **63-llq**, section `policy-map`, "`bandwidth` is a minimum, not a maximum: a class can use more when the others are quiet.": add that the rate of `priority` isn't lost either when there are few calls (question 05). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html

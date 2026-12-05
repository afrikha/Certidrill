# QZ-dop-c02-53-troubleshooting — report

File: `content/dop-c02/quizzes/53-troubleshooting.yaml` (10 questions; 5.3.1 ×1, 5.3.2 ×1, 5.3.3 ×1, 5.3.4 ×4, 5.3.5 ×3; positions 9–10 `multi`). Check: 0 problem(s), 0 warning(s).

## Chapter out of date or to review
- **Systems Manager Explorer is being deprecated**: the Explorer page states "The Explorer page will be deprecated on December 31, 2026", with Resource Data Sync moving to OpsCenter. The chapter (5.3.2 section) presents Explorer as a current summary tool; it should mention the deprecation and not offer Explorer as an answer. Mock questions using Explorer as a correct answer (none found in the 5.3.x summaries, but worth a grep across the bank) should be checked.
- **CodePipeline stage conditions**: the fetched page lists onSuccess results ROLLBACK and FAIL, but its own onSuccess CloudWatchAlarm example uses FAIL, and its post-deployment monitoring-with-rollback example uses an Entry condition with a wait time. The chapter says "an onSuccess condition with a CloudWatchAlarm rule can roll back"; Q9 relies on this (onSuccess + CloudWatchAlarm + ROLLBACK). Worth a second look by a reviewer.
- CloudTrail event history: the page doesn't say in which Region global-service events (IAM) appear; no question relies on it.

## Doubts / unverified
- Q10: ECS service `healthCheckGracePeriodSeconds` behavior (scheduler ignores ELB health checks during the period) is from knowledge; the alarm page and the circuit-breaker interaction are verified.
- Q4 option a: "a trail doesn't bring back past events" is inferred from the page ("for an ongoing record... create a trail"), not stated verbatim.
- Q5: with a curated image, privileged mode alone is enough; the page also shows starting dockerd in the install phase for custom images (mentioned in the explanation).
- Q8 option d: resource import being impossible while in UPDATE_ROLLBACK_FAILED follows from "a stack in this state can't be updated" (import is an update-type change set operation).

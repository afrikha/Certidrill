# QZ-kcna-13-scheduling — report

Quiz: `content/kcna/quizzes/13-scheduling.yaml` (10 `single`). `npx tsx factory/check-quiz.ts kcna 13-scheduling` → 0 problem(s), 0 warning(s).

## Objectives covered

1.3.2 (q1, q7), 1.3.4 (q2, q6), 1.3.3 (q3, q8), 1.3.1 (q4, q9), 1.3.5 (q5, q10). The bank already has about 60 questions on 1.3.x; the quiz tests decisions it lacks: CPU limit throttling, `NoSchedule` on running Pods, `NotIn` vs `DoesNotExist`, which setting acts only in scoring, the `DoNotSchedule` default of `whenUnsatisfiable`, the tolerate-everything toleration, Burstable trap with equal memory values but no CPU limit, preferred anti-affinity with more replicas than nodes, reading a `FailedScheduling` message, and `nominatedNodeName` after preemption.

## Pages fetched (kubernetes.io, 2026-12-05)

Resource Management for Pods and Containers, Taints and Tolerations, Assigning Pods to Nodes, Kubernetes Scheduler, Pod Topology Spread Constraints, Pod Quality of Service Classes, Pod Priority and Preemption.

## Doubts and unverified facts

- q3: the operator table says `NotIn` matches when "the label value is not contained in the supplied set"; that a node without the label also satisfies `NotIn` is standard label-selector semantics but is not spelled out on the fetched page.
- q6: the page states that an empty key with `Exists` matches all keys and values and that an empty effect matches all effects (stated for a keyed toleration). The combination "no key, no effect = tolerate everything" follows from both sentences.
- q9: the `FailedScheduling` text is written in the real format but is not copied from a page; exact wording varies by version.
- q8: the scoring outcome "at least one node hosts two replicas" is certain (5 Pods, 3 nodes, nothing filtered); the exact distribution is not asserted.

## Chapter issues (13-scheduling.en.md)

- Pod QoS: the fetched page now also defines QoS with Pod-level resources (beta since v1.34, enabled by default). The chapter's QoS table speaks only of containers; still correct for the usual case, but incomplete for v1.37.
- Topology spread table: `whenUnsatisfiable` is shown without its default; the page says `DoNotSchedule` is the default. Worth adding "(default)".
- Taints section: the chapter says the node controller adds `not-ready`/`unreachable` taints and that Pods tolerate them for 300 s; consistent with the docs. Nothing out of date found.

No mock-exam question found wrong.

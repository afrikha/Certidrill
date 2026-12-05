# QZ-kcna-11-core-concepts — report

Quiz: `content/kcna/quizzes/11-core-concepts.yaml` (10 `single`). `npx tsx factory/check-quiz.ts kcna 11-core-concepts` → 0 problem(s), 0 warning(s).

## Objectives covered

1.1.1 (q1, q10), 1.1.5 (q2), 1.1.6 (q3, q7), 1.1.4 (q4, q9), 1.1.3 (q5), 1.1.7 (q6), 1.1.2 (q8). The bank already covers almost every recall fact of the chapter (about 75 questions on 1.1.x); the quiz tests decisions the bank doesn't: cloud-controller-manager service controller, name uniqueness per namespace, base64 vs encryption, Job `completions`/`parallelism`, relabeling a ReplicaSet Pod, ValidatingAdmissionPolicy vs CRD/controller, missing required Secret, kubelet-local probes during a control-plane partition, sidecar + regular init container ordering, scheduler down with a `nodeName` Pod.

## Pages fetched (kubernetes.io, 2026-12-05)

Cloud Controller Manager, Namespaces, Secrets, Jobs, ReplicaSet, Deployments, Validating Admission Policy, Pod Lifecycle, Sidecar Containers, Assigning Pods to Nodes.

## Doubts and unverified facts

- q8: the Pod Lifecycle page says probes are run by the kubelet and that restarts happen in the same Pod on the same node; it doesn't state explicitly "even when the node is cut off from the control plane". The conclusion is an inference from the kubelet acting locally (well-established behavior).
- q10 and q6 use facts that the chapter doesn't teach (`nodeName` bypassing the scheduler, ValidatingAdmissionPolicy by name). Both are in the study guide (1.3.x scheduling, admission in the chapter's extension-point table "Admission webhooks and policies") and in the fetched docs.
- q7 distractor a: no doc sentence describes what an optional missing Secret volume looks like inside the container; the explanation stays general ("closer to the optional behavior").

## Chapter issues (11-core-concepts.en.md)

- Secrets section: correct, but it doesn't say that a Pod referencing a missing non-optional Secret doesn't start, nor that `subPath` mounts of Secrets/ConfigMaps don't receive updates (the fetched Secrets page states both). The sentence "Mounted files are updated when the object changes" could add "except `subPath` mounts".
- Nothing found out of date. Sidecar "stable since v1.33" confirmed.

No mock-exam question found wrong.

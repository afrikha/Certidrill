# QZ-kcna-32-debugging — report

File: `content/kcna/quizzes/32-debugging.yaml` (10 `single`, objectives 3.2.1–3.2.5). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
kubernetes.io: Deployments, Ephemeral Containers, Debug Running Pods, kubectl exec, kubectl logs, Use Port Forwarding to Access Applications in a Cluster, Configure a Pod to Use a ConfigMap, Resource Management for Pods and Containers.

## Doubts / not verified verbatim
- Q5 (apply after `rollout undo`): the claim that client-side `kubectl apply` sets every field of the file that differs from the live object comes from the declarative-management docs, not fetched; the Deployments page is cited. The chapter says the same ("the next apply repeats the error").
- Q6: that `port-forward pod/...` reaches a Pod that fails readiness (no use of Service endpoints) is reasoning from how port-forward targets one Pod; the port-forward page does not say it in words.
- Q8: the page states that an optional, missing ConfigMap gives an empty mounted volume; the `CrashLoopBackOff` that follows is inferred from the stated application behaviour.

## Chapter gaps / issues (not edited)
- 3.2.1: the chapter shows `kubectl logs deployment/web` without saying it reads a single Pod; `--all-pods` (documented in the kubectl logs reference) is missing from the flag table. Q7 tests it.
- 3.2.2: the chapter does not mention the `kubectl.kubernetes.io/default-container` annotation that decides which container `exec`/`logs` use without `-c` (Q9).
- No mock-exam question found wrong.
- Overlap notes: Q10 (stalled rollout 8 old / 5 new with maxSurge 3, maxUnavailable 2) is a different decision from `kcna-3a-rolling-defaults-rounding` (limits 13 / 8 with default percentages), but the numbers are similar.

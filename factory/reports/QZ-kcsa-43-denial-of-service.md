# QZ-kcsa-43-denial-of-service — report

File: `content/kcsa/quizzes/43-denial-of-service.yaml` (10 `single` questions; check: 0 problem(s), 0 warning(s)).

## Verification (fetched 2026-12-05)
- Resource Management for Pods and Containers: CPU limits throttle, memory limits OOM-kill (reactively).
- Secrets: 1 MiB limit, to avoid exhausting API server and kubelet memory.
- Resource Quotas: 403 Forbidden; quota changes do not affect existing resources; `services.nodeports` counts node ports of `NodePort` **and** `LoadBalancer` Services; LimitRange to force defaults; `count/<resource>` syntax.
- Dynamic Admission Control: `timeoutSeconds` 1–30 s, default 10 s; `failurePolicy` default `Fail`.
- API Priority and Fairness: stable since v1.29; long-running requests (exec, log tailing) not subject to APF; APF applies to watch; with APF the two inflight flags are summed and divided among priority levels; `ByUser`/`ByNamespace` distinguishers, shuffle sharding; 429 on reject; `exempt` for `system:masters`; `catch-all` small share, no queuing.

## Doubts
- q9: provider DDoS protection and WAF are from the chapter (no kubernetes.io page covers them); references support the in-cluster parts (memory limits, NetworkPolicy limits).
- q5: `matchPolicy` and `sideEffects` distractor descriptions are from knowledge of the webhook API, not quoted in the fetched excerpt.

## Chapter / mock exam
- Chapter is accurate. Possible precision: `services.nodeports: "0"` also blocks `LoadBalancer` Services that allocate node ports (chapter says it restricts NodePort and LoadBalancer creation, which matches).
- No error found in the 4.3.x mock-exam questions.

# QZ-kcsa-53-observability

File: `content/kcsa/quizzes/53-observability.yaml` (10 `single`; 5.3.1 ×3, 5.3.2 ×3, 5.3.3 ×4). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-05): falco.org/docs/, Event Sources | Falco, Kernel Events | Falco, Collector | OpenTelemetry, Overview | Prometheus, Metrics For Kubernetes System Components, Cloud Native Security and Kubernetes.

Several observability decisions are already in the bank under other objectives and were avoided: Falco alert-only (6b), Falco syscall source (6b), Falco k8saudit for cluster-admin bindings (3c), audit 403 reconnaissance (3c), off-cluster tamper-proof audit storage (6a), audit rule order and Secrets at Metadata (3c and quiz 21).

## Chapter issues
- Falco drivers: the Kernel Events page now lists only the modern eBPF probe (default, embedded in Falco) and the kernel module. The legacy eBPF probe is no longer listed. The chapter matches this, since it mentions only the two.
- Nothing found wrong in the chapter.

## Doubts
- Q10 uses an illustrative Falco alert line (rule text and fields simplified, not a verbatim default rule output).
- Q9 explanation: "non-resource URLs can only be granted by a ClusterRole" comes from RBAC knowledge. The fetched metrics page shows the ClusterRole example but does not state the Role limitation explicitly.
- Q4, Q6 and Q8 (log integrity) rely on the chapter plus the Kubernetes page's general guidance ("logs both tamper-proof and confidential", integrity of the observability chain). No CNCF project page states those specific controls.

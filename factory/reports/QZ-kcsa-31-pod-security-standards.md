# QZ-kcsa-31-pod-security-standards — report

Quiz: `content/kcsa/quizzes/31-pod-security-standards.yaml` (10 `single`, ids kcsa-qz-31-01..10). Check: 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (q1), 3.1.2 (q2, q8), 3.1.3 (q3, q4, q7, q9, q10), 3.1.4 (q5, q6). Mock-exam decisions avoided (profile names, empty Pod levels, cumulative levels, NET_ADMIN, hostPID, hostPort, hostPath read-only, drop ALL missing, nfs under Restricted as sole issue, seccomp with kubelet default, runAsUser 0, choose Baseline for root images, CNI, payments, sandboxed, separate namespace).

## Verified (Pod Security Standards page, fetched 2026-12-05)
- Baseline capability allowlist; SELinux types (container_t, container_init_t, container_kvm_t, container_engine_t) and forbidden custom user/role; safe sysctl list (now includes `net.ipv4.tcp_slow_start_after_idle` and `net.ipv4.tcp_notsent_lowat` since 1.37); host probes/lifecycle hooks `host` field forbidden since v1.34; hostPath forbidden.
- Restricted: volume types list (includes `ephemeral`); allowPrivilegeEscalation on containers, init and ephemeral containers; runAsNonRoot container fields may be unset only when Pod-level is true; seccomp container fields may be unset if Pod level set and vice versa; drop ALL, add only NET_BIND_SERVICE; Localhost accepted.
- Enforcement decoupled from definition (PSA, Kubewarden, Kyverno, OPA Gatekeeper).

## Doubts
- q4 relies on "a container `runAsNonRoot: false` overrides the Pod-level true and fails" — follows from the allowed value `true` for the container fields; not stated in a separate sentence.

## Chapter / mock-exam issues
- Chapter is correct. Possible additions: Restricted container-level `runAsNonRoot: false` fails even when the Pod level is true; the two sysctls added to the safe list in v1.37.

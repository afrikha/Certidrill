# QZ-kcna-22-security — report

File: `content/kcna/quizzes/22-security.yaml` (10 `single`, ids `kcna-qz-22-01`..`10`). Check: 0 problem(s), 0 warning(s).

Coverage: 2.2.1 (q3, q6), 2.2.2 (q1, q7), 2.2.3 (q4, q10), 2.2.4 (q2, q8), 2.2.5 (q5), 2.2.6 (q9). Distinct from the bank (which already covers 401/403/admission stages, Distribute phase, RoleBinding→ClusterRole scope, `view`, `list` = read Secrets, Kyverno/Gatekeeper/VAP identification, SBOM).

## Verified (pages fetched 2026-12-05)
- Using RBAC Authorization: a RoleBinding references a Role of its own namespace or a ClusterRole; subjects can be ServiceAccounts of another namespace; `edit` allows accessing Secrets and running Pods as any ServiceAccount of the namespace; `resourceNames` restricts `get` (q1, q5, q7, q10).
- Pod Security Standards: Privileged is purposely open; Restricted requires `allowPrivilegeEscalation: false`, `runAsNonRoot`, seccomp `RuntimeDefault`/`Localhost`, drop `ALL`; `readOnlyRootFilesystem` is not required (q2, q8).
- Service Accounts: bound tokens are invalidated immediately when the Pod is deleted (q4).
- Pod Security Admission: exemptions must be explicitly configured (usernames, runtime classes, namespaces) (q6).
- Cloud Native Security and Kubernetes: Runtime phase includes Pod Security Standards and encryption at rest for API objects; Distribute includes scanning (q3, q9).

## Doubts / not verified
- q6: the PSA page doesn't say in RBAC terms that roles don't bypass admission; the answer follows from exemptions being explicit and from the request path.
- q7: the stem says a cluster administrator applies the binding, because creating a RoleBinding to a missing Role may be refused for a non-admin by RBAC escalation checks (not verified).
- q9: the cloud native security page says "scan for known vulnerabilities" and "subscribe to alerts", not literally "rescan deployed images"; the explanation derives it.

## Chapter issues (`22-security.en.md`)
- The security-layers table puts "RBAC ... audit logs" under Runtime; the fetched page speaks of authorization and observability/log integrity but never names RBAC or audit logging. Not wrong, but not the page's wording.
- The chapter's RBAC section doesn't mention `resourceNames` or that `edit` grants Secret access (the docs warn about it); both would support the least-privilege objective.

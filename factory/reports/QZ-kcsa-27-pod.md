# QZ-kcsa-27-pod — report

Quiz: `content/kcsa/quizzes/27-pod.yaml`, 10 `single` questions (2.7.1 ×3, 2.7.2 ×4, 2.7.3 ×3). Check: 0 problem(s), 0 warning(s).

## Verified (kubernetes.io pages fetched 2026-12-05)
- Configure a Security Context: `runAsGroup` omitted → primary GID 0; `allowPrivilegeEscalation` defaults to true, cannot be false with `privileged` or `CAP_SYS_ADMIN`; capabilities written without `CAP_`; container settings override Pod settings.
- seccomp tutorial: no profile → `Unconfined` unless the kubelet's `seccompDefault` / `--seccomp-default` is enabled.
- Pod Security Standards: Baseline host namespaces, privileged, capability allow-list (includes `NET_BIND_SERVICE`), hostPath forbidden; Privileged profile for system/infrastructure workloads.
- Volume Types (hostPath now lives on `/docs/reference/storage/volume-types/`, not on the Volumes concept page): hostPath, read-only or read-write, can expose kubelet credentials or the runtime socket.
- Managing Service Accounts: no way to revoke individual tokens; deleting the Pod expires its bound tokens; TokenRequest default lifespan 1 hour.
- RBAC Good Practices: creating workloads grants the API access of any ServiceAccount in the namespace; Pod automount value overrides the ServiceAccount.
- Network Policies: hostNetwork Pods usually treated as node traffic.

## Chapter issues (not edited)
- Token table: "Lifetime: time-limited (1 hour default)". For the **auto-mounted** token, `--service-account-extend-token-expiration` (default true) extends the expiry up to 1 year (min(1 year, max expiration)); only explicit projections keep the requested `expirationSeconds`. Worth a nuance.
- Rotation "older than 80 % of its lifetime or older than 24 hours" and "minimum 10 minutes" were not found on the pages fetched (likely on the projected volumes page); not used in the quiz.
- Risky settings: "Baseline forbids all of them" — for `hostPort`, Baseline allows undefined/0 or a known list (the list is not supported by built-in PSA). Minor.

## Doubts
- Q2 (hostNetwork reaches services on the node's 127.0.0.1) rests on Linux network-namespace semantics, consistent with the chapter; not stated verbatim on a fetched page.
- Mock-exam questions of 2.7.x: none found wrong.

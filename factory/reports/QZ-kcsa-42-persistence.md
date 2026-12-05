# QZ-kcsa-42-persistence — report

File: `content/kcsa/quizzes/42-persistence.yaml` (10 `single` questions; check: 0 problem(s), 0 warning(s)).

## Verification (kubernetes.io, fetched 2026-12-05)
- Static Pods: managed by the kubelet, mirror Pod, name suffixed with the hostname, cannot reference ServiceAccounts/ConfigMaps/Secrets, not controllable from the API server.
- Secrets: `kubernetes.io/service-account-token` is legacy, long-lived and non-expiring; TokenRequest recommended.
- RBAC Good Practices: `serviceaccounts/token` create, CSR approval with `kubernetes.io/kube-apiserver-client`, webhook configuration control, `system:masters` bypasses RBAC and cannot be revoked by removing bindings.
- Authenticating: "Kubernetes 1.37 does not support certificate revocation"; organization fields map to groups; static tokens last indefinitely.
- Images: digests immutable, tags movable; Owners and Dependents: ReplicaSet owns Pods.
- Security context: `readOnlyRootFilesystem`, `allowPrivilegeEscalation` (default true).

## Doubts
- q6: the fetched Owners and Dependents excerpt shows the ReplicaSet → Pod example only; "a Deployment owns the ReplicaSet" is standard but was not quoted. The option says "such as a Deployment" to stay general.
- q7: cosign signature verification is from the chapter (Sigstore docs not fetched to save the budget); the digest part is verified.
- q10: after the `backup-agent` binding is removed, the certificate still authenticates with `system:authenticated` rights until it expires; the question treats this as removing the access path the attacker kept (cluster-admin).

## Chapter / mock exam
- No error found in the chapter or in the 4.2.x mock-exam questions.

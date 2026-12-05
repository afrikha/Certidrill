# QZ-kcsa-21-api-server — report

File: `content/kcsa/quizzes/21-api-server.yaml` (10 `single`; objectives 2.1.1 ×3, 2.1.2 ×1, 2.1.3 ×6). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Controlling Access to the Kubernetes API; Authorization; Admission Control in Kubernetes; Encrypting Confidential Data at Rest; Auditing; Pod Security Standards.

## Mock-exam overlap avoided
Bank covers exposure, anonymous health-only, PodSecurity disabled, AlwaysAllow first, stage order, audit without policy, privileged check stage, NodeRestriction default, anonymous 403, encryption flag, mutating before validating, port 6443, reads bypass admission, RBAC Forbidden stage, invalid token 401. Quiz tests: etcd writer, `identity` provider, first-decision authorizer chain, `identity` listed first, `insecure-skip-tls-verify`, rewriting existing Secrets, PodSecurity "Forbidden" seen as admission, KMS v2 choice, removing the old decryption provider, first-match audit rule leaking Secret data.

## Doubts / unverified
- Chapter: "`--authorization-mode` defaults to `AlwaysAllow` when neither flag is set" is not stated on the Authorization page fetched (not used).
- Chapter: KMS v1 "deprecated"; the Encryption page says deprecated since v1.28 and does not say "disabled by default since v1.29" (profile wording); not used.
- Chapter: kube-apiserver `--profiling` default `true` not checked on the kube-apiserver reference (not used).
- Q21-07 error text is modelled on the PodSecurity message format; the exact wording may differ slightly between versions.
- 2.1.3 is tested 6 times out of 10 (each objective is covered; hard questions concentrate on encryption and audit, the chapter's main traps).

## Chapter / mock-exam issues
None found wrong against the fetched pages.

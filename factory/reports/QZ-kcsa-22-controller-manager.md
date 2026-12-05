# QZ-kcsa-22-controller-manager — report

File: `content/kcsa/quizzes/22-controller-manager.yaml` (10 `single`; objectives 2.2.1 ×4, 2.2.2 ×3, 2.2.3 ×3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: kube-controller-manager (reference); Cloud Controller Manager; Managing Service Accounts; Security Checklist; Admission Control in Kubernetes; Pod Security Standards.

## Mock-exam overlap avoided
Bank covers CCM node controller, key file protection, `--use-service-account-credentials`, bind address, uninitialized taint, CCM cloud credentials scoping, LoadBalancer creation, missing authorization kubeconfig, sa.key use, KCM role, KCM talks to API server, cluster signing key theft. Quiz tests: `default` ServiceAccount creation, profiling, route controller access, who issues projected tokens, `system:masters` credential, CSR signing, hostPath path to the key files, impact of a stolen CCM cloud credential, service controller RBAC, CertificateSubjectRestriction.

## Doubts / unverified
- Q22-10 states that `system:masters` needs no RBAC binding (superuser group); not on a page fetched in this task, but consistent with the chapter.
- Q22-07 combines this chapter with Pod Security Standards (hostPath forbidden by Baseline) and assumes Pods can tolerate the control plane taint.

## Chapter issues
- The controller table groups "ServiceAccount, token cleaner ... cleans up expired bootstrap tokens": the reference lists `token-cleaner-controller` (and `bootstrap-signer-controller`) as disabled by default (kubeadm enables them). Suggest saying so.
- CCM section: the documented example ClusterRole also grants `create` on `serviceaccounts`, `create/patch/update` on `events`, `patch` on `nodes/status` and access to `persistentvolumes`; the chapter's table lists only the three controllers' needs (acceptable, but incomplete if read as the full role).
- The chapter says `--use-service-account-credentials` must be set to `true`; the reference lists no default value (false in practice) — consistent.

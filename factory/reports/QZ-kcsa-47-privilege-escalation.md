# QZ-kcsa-47-privilege-escalation — report

File: `content/kcsa/quizzes/47-privilege-escalation.yaml` (10 `single`; objectives 4.7.1 ×5, 4.7.2 ×2, 4.7.3 ×3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Role Based Access Control Good Practices; Pod Security Standards; Pod Security Admission; Using Node Authorization; User Namespaces; Restrict a Container's Syscalls with seccomp.

## Mock-exam overlap avoided
Bank covers `bind`, `pods/exec` in `kube-system`, `impersonate`, RoleBinding update without `bind`, `allowPrivilegeEscalation` default, `hostNetwork`, privileged + APE false, `SYS_PTRACE` + `hostPID`, `default` ServiceAccount binding, Restricted init containers, userns PSA relaxation, userns node requirements. Quiz tests: `escalate`, privileged mode, NodeRestriction, `serviceaccounts/token`, `hostIPC`, PSA warn/audit vs enforce, `system:masters`, `patch` on namespaces, userns + `hostNetwork` incompatibility, deploy-only Role + powerful ServiceAccount.

## Doubts / unverified
- Q02: "access to host devices" is from the chapter; the fetched pages only say privileged Pods "disable most security mechanisms" and always run seccomp `Unconfined`. The chapter's "all Linux capabilities" was not verified and was removed from the explanation.
- Q07: rotating the client CA as remediation is general advice, not on the fetched page.
- Q09: the User Namespaces page says `hostNetwork` etc. are "not allowed" with `hostUsers: false`; the exact rejection point (API validation) was not checked; the answer says "refused".
- Chapter claim not verified: the `node-restriction.kubernetes.io/` label prefix (not on the fetched Node authorization excerpt; not used).

## Chapter / mock-exam issues
None found wrong against the fetched pages.

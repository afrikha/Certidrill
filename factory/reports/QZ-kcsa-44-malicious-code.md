# QZ-kcsa-44-malicious-code — report

File: `content/kcsa/quizzes/44-malicious-code.yaml` (10 `single`; objectives 4.4.1 ×2, 4.4.2 ×3, 4.4.3 ×5). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Pod Security Standards; Configure a Security Context for a Pod or Container; Restrict a Container's Syscalls with seccomp; Runtime Class; Securing a Cluster; Pod Security Admission; RBAC Good Practices; User Namespaces. falco.org: The Falco Project (docs home).

## Mock-exam overlap avoided
Bank covers cryptomining, initial access by RCE, running tools, `kubectl exec`, token discovery, SYS_ADMIN, SYS_MODULE, `/etc/kubernetes` and `/var/lib/kubelet` hostPath, read-only socket mount, AppArmor complain/RuntimeDefault/path profiles, seccomp Localhost, non-root port mapping. Quiz tests: shared kernel, `readOnlyRootFilesystem`, metadata endpoint, lowest level rejecting a socket mount, `emptyDir` for `/tmp` under Restricted, Falco vs admission/audit, hardened container + token → create privileged Pod, residual kernel-bug risk under Restricted, privileged ignores seccomp, sandboxed RuntimeClass vs userns/seccomp/AppArmor.

## Doubts / unverified
- Q01: "containers share the host kernel" is not quoted on a fetched page (Runtime Class only says hardware-virtualized runtimes add isolation). Standard fact, kept.
- Q10: the Runtime Class page no longer names gVisor or Kata; the option names them as examples, as the chapter does.
- Q09: the seccomp tutorial says a profile cannot be applied to a privileged container (always `Unconfined`); whether the API rejects or silently ignores the combination was not checked, so the answer only says the profile does not apply.

## Chapter / mock-exam issues
- The chapter's mitigation table does not say that seccomp (and other confinement) does not apply to `privileged: true` containers; chapter 47 says it. Worth one line in chapter 44.
- Nothing found wrong against the fetched pages.

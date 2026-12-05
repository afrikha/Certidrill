# QZ-kcsa-14-isolation — report

File: `content/kcsa/quizzes/14-isolation.yaml` (10 `single`, ids kcsa-qz-14-01..10). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
Linux kernel security constraints for Pods and containers, User Namespaces (stable since v1.36), Runtime Class, Taints and Tolerations, Multi-tenancy (kubernetes.io); katacontainers.io; gvisor.dev/docs.

## Doubts and unverified facts
- q8: the scenario has the process start as root, because capabilities added to a container that runs as a non-root UID are, as far as I know, not effective without file or ambient capabilities (and `allowPrivilegeEscalation: false` blocks file capabilities). Not verified on a fetched page, so the non-root variant was avoided.
- q9: RuntimeClass `scheduling` is documented as Beta since v1.16 on the Runtime Class page (the object itself is stable since v1.20). It is the correct answer; it is a beta, not a preview or retired feature, and has been on by default for years. Flag if beta is excluded by policy.
- q10: gVisor can use a KVM platform; the stem asks for "its own guest Linux kernel", which only Kata provides (gVisor implements a Linux-like interface and runs no Linux kernel).

## Chapter issues (not edited)
- The kubernetes.io page "Linux kernel security constraints" still calls `hostUsers: false` early-stage support, while the User Namespaces page says stable since v1.36; the chapter follows the latter (correct).
- The chapter doesn't mention that Pod Security Standards (Baseline and Restricted) skip the `runAsNonRoot`/`runAsUser` checks for Pods with `hostUsers: false` (User Namespaces page). q6 tests it; worth a sentence in `isolation-strength`.
- The chapter's RuntimeClass paragraph doesn't say that the `scheduling` node selector and tolerations are merged into the Pod at admission (intersection / union); q9 relies on it.
- No mock-exam question found wrong or out of date.

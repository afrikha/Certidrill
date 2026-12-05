# QZ-kcsa-25-container-runtime — report

File: `content/kcsa/quizzes/25-container-runtime.yaml` (10 `single`, ids kcsa-qz-25-01..10; objectives 2.5.1 ×2, 2.5.2 ×3, 2.5.3 ×5). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
kubernetes.io: Container Runtimes, Runtime Class, Pod Security Standards; gvisor.dev/docs ("What is gVisor?"); falco.org/docs ("The Falco Project").

## Doubts and unverified facts
- q5: the Runtime Class page confirms the `overhead` field but not its sub-field name; options therefore say `overhead` only (the sub-field is `podFixed`).
- q9: the statement that a RuntimeClass change doesn't restart running containers (option b explanation) is reasoned, not quoted from a fetched page. The scenario uses delete + re-create, so it doesn't depend on whether `handler` is immutable.
- q10 is a reasoning question (a parent-directory `hostPath` exposes the socket); no page states it literally. Note for reviewers: on most distributions `/var/run` is a symlink to `/run`, which is why no `/var/run` option is offered.
- q6: the Falco page doesn't mention runtime sockets; the question relies on its documented detection of privileged containers and shell execution from system calls.
- 2.5.1 is tested twice only (q1, q3); the mock bank already covers CRI client, OCI runtime, dockershim and runc patching heavily.

## Chapter issues (not edited)
- None wrong. The page confirms the default sockets, the v1-CRI requirement since v1.26 (node does not register), dockershim removal in 1.24, and that the kubelet auto-detects the cgroup driver from the runtime when the runtime supports the `RuntimeConfig` CRI RPC, which the chapter doesn't mention (its "same cgroup driver" advice stays correct).
- The chapter could add that the RuntimeClass node selector is merged with the Pod's at admission and a conflict rejects the Pod (q8).
- No mock-exam question found wrong or out of date.

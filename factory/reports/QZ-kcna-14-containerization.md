# QZ-kcna-14-containerization — report

File: `content/kcna/quizzes/14-containerization.yaml` (10 `single`, ids `kcna-qz-14-01`..`10`). Check: 0 problem(s), 0 warning(s).

Coverage: 1.4.1 (q1, q6), 1.4.2 (q2, q5, q7), 1.4.3 (q3, q9), 1.4.4 (q4, q8), 1.4.5 (q10). None reuses a mock-exam decision (bank already covers pull defaults for `latest`, tag+digest, policy set at creation, RuntimeClass handler/scheduling/overhead, gVisor vs Kata description, dockershim, cri-dockerd, crictl).

## Verified (pages fetched 2026-12-05)
- Images: digest without policy → `IfNotPresent`; `IfNotPresent` skips the pull if the image exists; policy set at creation and not updated; tags movable, digests fixed (q2, q5, q7).
- Resource Management: CPU limit → throttling, memory limit → OOM kill, enforced by the kernel through cgroups (q6).
- Ephemeral Containers: distroless images have no shell, `kubectl exec` alone is insufficient (q3).
- Runtime Class: handler, default handler when no `runtimeClassName`, overhead, scheduling (q10).
- gVisor Platform Guide: systrap is the default and works without virtualization support; KVM needs virtualization extensions. Kata Containers site: hardware virtualization, dedicated kernel (q10).
- cri-o.io: CRI-O implements the CRI, plugs in any OCI-conformant runtime, CNCF graduated (q4, q8).
- Docker Learn, image layers: a layer is a set of file changes and never changes once created (q9).

## Doubts / not quoted verbatim
- q1: the Pod Hostname page mentions the kernel `utsname` hostname per Pod, but not the words "UTS namespace". Fact is standard Linux; no better kubernetes.io page found within the fetch budget.
- q4: cri-o.io did not literally say "CRI-O pulls the image" in the extract returned; the CRI image service role is standard. crun is not named on cri-o.io (q8 relies on "any OCI-conformant runtime").
- q9: the Docker page states layers are immutable but does not explicitly say that deleting files in a later layer leaves the size unchanged; the explanation derives it.

## Chapter issues (`14-containerization.en.md`)
- q6 tests CPU throttling vs OOM kill: the chapter only says limits are "applied through cgroups". Suggest one line in the cgroups table: CPU over limit → throttled; memory over limit → OOM-killed.
- The chapter calls containerd "CNCF graduated" and CRI-O only "built for Kubernetes": cri-o.io says CRI-O is graduated too. Worth saying both are graduated to avoid a false contrast.
- "If the named RuntimeClass doesn't exist ... the Pod fails": matches the Runtime Class page (Pod enters `Failed`). Unverified doubt: the RuntimeClass admission plugin may instead reject the Pod at creation when the class doesn't exist; not tested in the quiz.
- The chapter doesn't say that `imagePullPolicy` is set at creation and not updated when the image changes (the docs and a mock question do); a one-line addition would help q7-style questions.

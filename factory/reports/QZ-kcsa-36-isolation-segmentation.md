# QZ-kcsa-36-isolation-segmentation — report

File: `content/kcsa/quizzes/36-isolation-segmentation.yaml` (10 `single`; objectives 3.6.1 ×2, 3.6.2 ×2, 3.6.3 ×2, 3.6.4 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Multi-tenancy; Taints and Tolerations; Limit Ranges; Assigning Pods to Nodes. (Using RBAC Authorization, fetched for chapter 34, is reused for Q36-06.)

## Mock-exam overlap avoided
Bank covers: `kube-public`, shared node after escape, cluster-scoped PV, `com` namespace DNS, what a namespace provides; quotas vs network, virtual control plane and data plane, namespace per team, virtual control plane for CRDs, hard tenancy definition; `requests.cpu` quota, `count/secrets`, LimitRange and existing Pods, LimitRange defaults for a quota, per-container LimitRange; `NoSchedule` repels, RuntimeClass `overhead`, `operator: Exists`, toleration admission policy, RuntimeClass `scheduling.tolerations`.
Quiz tests: default cross-namespace traffic, per-PVC storage cap, `NoExecute` eviction, cluster per tenant, `node-restriction.kubernetes.io/` labels, ClusterRoleBinding to a ServiceAccount crosses namespaces, limit/request ratio, sandbox vs seccomp/AppArmor/`hostUsers: false`, taint + toleration + node affinity, SaaS design (namespace + data plane isolation).

## Doubts / unverified
- Q36-02 and Q36-07: the fetched Limit Ranges text describes per-PVC storage limits and the request/limit ratio in prose; the field names (`type: PersistentVolumeClaim`, `maxLimitRequestRatio`) were not in the fetched excerpt, so the options avoid them.
- Q36-05 distractor (a taint + toleration does not stop a compromised, untainted node with the label from attracting the Pods) is reasoning, not a quoted statement.
- Q36-08: the Multi-tenancy page describes sandboxing (virtual machines, userspace kernels) but does not name RuntimeClass, gVisor or Kata; the RuntimeClass page was not fetched in this task. `hostUsers: false` is a distractor only (not re-verified: user namespaces are stable per the profile).

## Chapter issues
- None wrong. Multi-tenancy page wording: "hardness or softness is better understood as a broad spectrum" — the chapter's table presents soft/hard as two terms; it already says "on a spectrum", fine.
- The Multi-tenancy page notes that API Priority and Fairness is rarely relevant in SaaS unless customers call the Kubernetes API; the chapter mentions APF only in passing (fine).

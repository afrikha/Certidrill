# QZ-kcsa-23-scheduler — report

File: `content/kcsa/quizzes/23-scheduler.yaml` (10 `single`, ids kcsa-qz-23-01..10; objectives 2.3.1 ×3, 2.3.2 ×3, 2.3.3 ×4). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
kubernetes.io: kube-scheduler (flag reference), Taints and Tolerations, Assigning Pods to Nodes, Using RBAC Authorization, Security Checklist.

## Doubts and unverified facts
- q7: the exact rules of the `system:kube-scheduler` ClusterRole are not listed on the RBAC page (only "resources required by the scheduler"). The claim that it carries no `pods/exec` or `nodes/proxy` right is from general knowledge and the chapter.
- q8: "scheduler.conf in kubeadm" comes from the chapter, not from a fetched page.
- q6: the taint page suggests "a custom admission controller" to add tolerations and affinity; the answer generalises this to a validating admission policy (ValidatingAdmissionPolicy, Gatekeeper, Kyverno), as the chapter does. The Security Checklist also names the PodTolerationRestriction admission plugin, which is deliberately not an option.
- q5 remains somewhat recognisable (only option with the `node-restriction` prefix); options were lengthened to avoid a length giveaway.

## Chapter issues (not edited)
- None wrong. Possible addition: the taint page states that a Pod with `spec.nodeName` is bound even onto a node with `NoSchedule` taints, and that only `NoExecute` makes the kubelet eject it (q10). The chapter says nodeSelector/affinity are not evaluated, but not this taint nuance.
- The chapter's hardening table says that without `--authentication-kubeconfig` tokens are anonymous; it could also say that without `--authorization-kubeconfig` every non-always-allowed path is forbidden (q9).
- No mock-exam question found wrong or out of date.

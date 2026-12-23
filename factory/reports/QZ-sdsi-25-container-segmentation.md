# QZ-sdsi-25-container-segmentation — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/25-container-segmentation.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop), all on 2.2.2. Check: 0 problem, 0 warning. Single answers: b d a c b c; the right option is the longest in 2 of 6.

## Sources

Read with curl and searched by keyword: NIST SP 800-190; Kubernetes pages on network policies, multi-tenancy, pod security standards, RBAC good practices, runtime class, resource quotas. No `www.cisco.com` page was needed. No refusal, no instruction addressed to an AI.

## Doubts

- 06: a sandbox for the blog would also make the escape harder. The requirement on temporary files (SP 800-190 speaks of residual data on the host) decides for separate nodes.
- 08: the lower speed and the broken library are given in the stem.
- 09: the behavior of the Baseline level is summarized in the stem and checked on the Kubernetes page (host namespaces and hostPath volumes forbidden, non-root required by Restricted only). The explanation says that label rules "may not match" a pod on the host network, because Kubernetes calls this behavior undefined.
- 10: "the rules to reach `gateway`" covers name resolution, so the option isn't wrong for lack of a DNS rule.
- No question on connections that are already open after a policy change.

## Chapter to complete / correct

- Chapter 25, no sentence found wrong. The points of `Q-sdsi-2c.md` stay open (toleration without node selection, right to create pods, labels of a namespace, egress gateway).
- To complete, chapter 25, section `admission-runtime`, sentence "Baseline (blocks known ways to gain privileges)": give the examples host network, privileged mode and directories of the node, and say that root inside the container is refused by Restricted only. Source: https://kubernetes.io/docs/concepts/security/pod-security-standards/

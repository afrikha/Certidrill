# QZ-kcsa-13-controls — report

File: `content/kcsa/quizzes/13-controls.yaml` (10 `single`, ids kcsa-qz-13-01..10). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
Pod Security Admission, Security Checklist, Securing a Cluster, Multi-tenancy, Cloud Native Security and Kubernetes (kubernetes.io); kube-bench README (github.com/aquasecurity/kube-bench); NIST SP 800-190 page (csrc.nist.gov); Falco docs (falco.org).

## Doubts and unverified facts
- q1: the preventive/detective/corrective classification is the chapter's (and general security) vocabulary; kubernetes.io doesn't use it. "Deterrent" is used as a distractor (a real control category, absent from the chapter).
- q2: Trivy was removed as a distractor because Trivy can also produce CIS compliance reports for Kubernetes; Kyverno is used instead.
- q4: kube-bench is said to report and not fix. The README describes checks and results only; it doesn't state "no remediation" in words.
- q5: the five risk areas of NIST SP 800-190 (images, registries, orchestrators, containers, host OS) are known from the publication itself; the fetched CSRC abstract page doesn't list them.
- q7: "since v1.27, RuntimeDefault can be the default" comes from the Security Checklist; the stage of the kubelet `seccompDefault` option was not re-checked on its own page.
- q10: the explanation avoids stating that deleting a Pod invalidates its bound token (not verified this session); it rests on rotating the Secrets already read.

## Chapter issues (not edited)
- q6 (PSA `enforce` is not applied to Deployments, only to the Pods they create; `warn`/`audit` are) isn't in chapter 13. The behavior is verified on the Pod Security Admission page; a sentence in `control-types` would help.
- Secure-defaults table: "`--authorization-mode` defaults to `AlwaysAllow` when nothing is configured" not verified this session.
- No mock-exam question found wrong or out of date.

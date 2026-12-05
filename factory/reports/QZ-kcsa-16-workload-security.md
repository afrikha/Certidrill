# QZ-kcsa-16-workload-security — report

File: `content/kcsa/quizzes/16-workload-security.yaml` (10 `single`; objectives 1.6.1 ×2, 1.6.2 ×4, 1.6.3 ×4). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- kubernetes.io: Secrets; Good practices for Kubernetes Secrets; Configure a Security Context for a Pod or Container; Pod Security Standards; Security Checklist.
- community.owasp.org (owasp.org redirects there): Source Code Analysis Tools; Vulnerability Scanning Tools.

## Mock-exam overlap avoided
Bank covers ConfigMap vs Secret, protecting values after reading, runAsUser override of a vendor image, SCA, code review, Restricted gaps (readOnlyRootFilesystem), namespace isolation, limit without request, runAsGroup default, SAST limits, DAST definition, env vars not updated. Quiz tests: SAST definition, tmpfs storage, container vs Pod precedence, immutable Secret replacement, NET_BIND_SERVICE under Restricted, per-container mounts, DAST for configuration issues, `privileged` + `allowPrivilegeEscalation: false`, `list` on Secrets, missing seccomp under Restricted.

## Doubts / unverified
- Q16-08 (privileged + `allowPrivilegeEscalation: false` refused): the Security Context page says the two "cannot be set in combination"; the exact API error text was not checked. The chapter does not mention this rule; consider adding it to the securityContext table.
- Chapter: "environment variables are not updated when the Secret changes" is not stated on the Secrets page excerpt fetched (it is documented for ConfigMaps); not used in the quiz.
- The Security Checklist recommends a memory limit equal to or lower than the request; the chapter example (limit = request) is consistent, but the chapter does not state the rule.

## Chapter / mock-exam issues
None found wrong against the fetched pages.

# QZ-kcsa-24-kubelet — report

File: `content/kcsa/quizzes/24-kubelet.yaml` (10 `single`, ids kcsa-qz-24-01..10; objectives 2.4.1 ×2, 2.4.2 ×3, 2.4.3 ×1, 2.4.4 ×4). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
kubernetes.io: Kubelet authentication/authorization (incl. fine-grained authorization, stable since v1.36), Using Node Authorization, TLS bootstrapping.

## Doubts and unverified facts
- q1: the read-only port's lack of authentication/authorization is from the chapter; the fetched kubelet authn/authz page doesn't describe port 10255.
- q3: distractor `authorization.webhook.cacheAuthorizedTTL` is a real KubeletConfiguration field from memory (not on a fetched page).
- q10: "a bootstrap token stays valid until it expires or is deleted" and "the controller manager auto-approves" are from the chapter and general knowledge; the TLS bootstrapping page doesn't discuss token expiration. The answer is worded as "acts as a node" without claiming the attacker can choose any node name.
- q7 relies on "any request successfully authenticated (including an anonymous request) is then authorized" (fetched) plus default RBAC granting nothing to `system:anonymous` on `nodes/*`.

## Chapter issues (not edited)
- The chapter's path-mapping table omits `/spec/*` → `nodes/spec` and `/checkpoint/*` → `nodes/checkpoint` listed on the current page (minor).
- The chapter says NodeRestriction prevents a kubelet from deleting its Node object and from updating or removing its taints. The fetched Node authorization page doesn't mention this (the admission-controllers page was not fetched); not tested in the quiz.
- No mock-exam question found wrong or out of date.

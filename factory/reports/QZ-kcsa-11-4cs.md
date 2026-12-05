# QZ-kcsa-11-4cs — report

File: `content/kcsa/quizzes/11-4cs.yaml` (10 `single`, ids kcsa-qz-11-01..10). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
- Overview of Cloud Native Security (archived v1.28 page, read on v1-28.docs.kubernetes.io and in the source file of github.com/kubernetes/website, branch release-1.28).
- Cloud Native Security and Kubernetes (kubernetes.io): lifecycle phases, whitepaper v2 (May 2022).
- Security Checklist (kubernetes.io).

## Doubts and notes
- References: the archived page `v1-28.docs.kubernetes.io` is not an accepted reference host (check-quiz warns). The questions cite the same page through its source file on GitHub (`github.com/kubernetes/website/blob/release-1.28/content/en/docs/concepts/security/overview.md`, title "Overview of Cloud Native Security"), which is accepted. The chapter links to the v1-28 host; check whether the course validator accepts it.
- q6 (defense in depth): the "right" design is a combination of NetworkPolicy, Falco and audit logs; the distractors only duplicate or replace the admission layer. Defensible, but "defense in depth" isn't a phrase of the current kubernetes.io page (it comes from the chapter and the whitepaper).
- q4: the Cluster-layer item is named "Quality of Service and cluster resource management" in the archived page; resource quotas as a security control of the Cluster layer rely on that wording.
- q7, q10: the classification of non-root users (image USER = Container, PSA = Cluster) and of mTLS (Code) follow the chapter's boundary rules, which match the archived page.

## Chapter / mock exam
- No error found in the chapter against the pages read.
- No mock-exam question found wrong or out of date.

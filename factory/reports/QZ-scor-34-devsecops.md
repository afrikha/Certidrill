# QZ-scor-34-devsecops — report

Quiz `content/scor/quizzes/34-devsecops.yaml`: 10 questions on 3.7.1, English only. Types: 5 single (1–5), 3 multi (6, 9, 10), 1 dragdrop (7), 1 ordering (8). `npx tsx factory/check-quiz.ts scor 34-devsecops` gives 0 problems and 0 warnings.

## How it differs from the mock exam (23 questions on 3.7.1)
The mock exam already tests SAST, DAST, dependency scanning, build-argument secrets, committed secrets, digest pinning, PSA enforce/warn and Deployments, the Restricted fix, Secrets list/encryption, `sensitive` in state, the SSDF group mapping, OWASP CI/CD 3/4/1 (as singles) and 5/6/8/9 (as a dragdrop), and the IaC cheat sheet's tagging and immutability. The quiz tests other decisions:
- the shift-left principle;
- what kind of framework the SSDF is;
- IaC scanning;
- default-deny network policies versus PSA/RBAC;
- where container scanning sits in the pipeline;
- which pods the Baseline profile rejects;
- OWASP CICD-SEC-1 (through auto-merge), 2, 7 and 10;
- the order of a PSA rollout from baseline to restricted;
- remediation of a committed Terraform state (rotate the password, move to a remote encrypted backend, use write-only arguments);
- Secret exposure through pod creation, and the fact that Restricted allows secret volumes.

## Sources fetched (2026-12-15)
- kubernetes.io: Pod Security Standards (full: Baseline capability list, hostPath, Restricted volume types including `secret`), Pod Security Admission, Good practices for Kubernetes Secrets, RBAC Good Practices, Security Checklist.
- developer.hashicorp.com: Manage sensitive data and the write-only arguments page.
- csrc.nist.gov: the SSDF project page and SP 800-218. Version 1.1 is still current: the page was updated 2026-10-06, SP 800-218A is final, and no 1.2 was announced.
- owasp.github.io: CICD-SEC-1, 2, 7, 9 and 10, and the OWASP DevSecOps Guideline.
- cheatsheetseries.owasp.org: IaC cheat sheet.
- docs.gitlab.com: IaC scanning (`Jobs/SAST-IaC.gitlab-ci.yml`) and Container scanning (the image must be built and pushed first).

## Doubts and notes
- The OWASP CI/CD URLs are given as owasp.org, which redirects to owasp.github.io; this host is not in lib/vendors.ts (already logged for Q-scor-3c). The titles come from the owasp.github.io pages.
- Q8 (PSA rollout order): no accepted kubernetes.io page states this procedure. The task page `/docs/tasks/configure-pod-container/enforce-standards-namespace-labels/` is outside the allowed kubernetes.io paths. The order follows from the PSA page (a different level per mode; warn and audit admit pods and also evaluate workload resources; enforce rejects) and from the chapter ("audit and warn let you test a stricter level before enforcing it"). The PodSecurityPolicy distractor says "removed". The fetched PSS FAQ only says "deprecated" (July 2021); the removal in 1.25 comes from the chapter.
- Q5: the chapter's table lists "OS packages" under dependency scanning as well as under image scanning. To avoid ambiguity, dependency scanning is not used as a distractor in Q5. Its GitLab template path (`Jobs/Dependency-Scanning.gitlab-ci.yml`) is not shown on the fetched GitLab page, so it is not used either.
- The write-only page says Terraform sends write-only values to the provider on every operation and stores only the `_wo_version` argument in state. The chapter does not cover this version mechanism, so it was left out of the quiz. It could be added to the chapter's Terraform section.
- No chapter statement used by the quiz was found to be wrong.

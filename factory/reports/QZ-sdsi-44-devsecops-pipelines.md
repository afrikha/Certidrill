# QZ-sdsi-44-devsecops-pipelines — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/44-devsecops-pipelines.yaml`: 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), all on 4.3.1. Check: 0 problem, 0 warning. Single answers: b d a c c; the right option is the longest in 1 of 5.

## Sources

Read with curl and searched by keyword: NIST SP 800-204D; SLSA 1.2 (verifying artifacts, threats); GitLab (CI/CD YAML, pipeline execution policies, merge request pipelines, canary deployments, cloud services, push protection, continuous vulnerability scanning); Terraform `plan`; OWASP CI/CD cheat sheet; AWS Well-Architected OPS06-BP01. No `www.cisco.com` page was needed. No refusal. No instruction addressed to an AI was seen in the parts read.

## Doubts

- 05: GitLab describes the risk and the review by a member before the run; the absence of the key follows from the least privilege advice of OWASP and from the chapter.
- 06: that a return doesn't undo a data change is in the chapter. The AWS page supports only the plan for a change that can't be reverted; no page read describes the release in two steps. The two formats and what each version reads are in the stem.
- 07: the behavior without an answer is in the exhibit, no product default is asked.
- 09: no page gives this procedure. The order follows from the four conditions of the stem and from the last row of the table "Selecting the next step".
- 10: that the push is accepted with a warning, and that the list of deployed images exists, are in the exhibit.
- Close to the bank, kept: 07 and `sdsi-4b-scan-service-down` (next step for two releases); here, the design of the service.

## Chapter to complete / correct

- Chapter 44, no sentence found wrong. The points of `Q-sdsi-4b.md` stay open.
- To complete, chapter 44, row "**Automatic rollback** | Quick return without a person | Doesn't undo a data change or a leak; the old version may contain the flaw": say that the previous version must be able to read the data that the new one writes. Source on the plan for unsuccessful changes: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_mit_deploy_risks_plan_for_unsucessful_changes.html
- To complete, chapter 44, "**Fail closed**: no result, no release. [...] the scanner becomes a component that must be available.": add several instances of the verification service. No source read states it for a specific product.

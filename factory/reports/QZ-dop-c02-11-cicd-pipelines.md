# QZ-dop-c02-11-cicd-pipelines — report

File: `content/dop-c02/quizzes/11-cicd-pipelines.yaml` (10 questions, 7 single + 2 multi at positions 6 and 8; objectives 1.1.1–1.1.7 all covered). Check: `npx tsx factory/check-quiz.ts dop-c02 11-cicd-pipelines` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

- CodePipeline: cross-account pipelines, cross-Region actions, triggers (push / pull request), continuous delivery and continuous integration.
- CodeDeploy: deployment configurations, AppSpec hooks.
- CodeBuild: buildspec reference, environment variables, build phase transitions.
- Amazon ECR: image tag mutability. Secrets Manager: best practices. DevOps Guidance DL.CD.7.

## Doubts and unverified facts

- Q3: that `post_build` runs after a failed `build` phase is shown only in the phase-transition diagram (an image); the text of the fetched page confirms only that UPLOAD_ARTIFACTS is always attempted. The stem therefore states the observed behaviour, and the answer relies on `CODEBUILD_BUILD_SUCCEEDING`, which is documented.
- Q1: the fetched CodePipeline page defines continuous delivery (a person, a test or a business rule decides the final push); continuous deployment is defined on the DevOps Guidance page DL.CD.7 (no manual approval stages). The old whitepaper URL `practicing-continuous-integration-continuous-delivery/continuous-delivery-and-continuous-deployment.html` now redirects to the DevOps Guidance home page.
- Q9 (separate CodeBuild project/role for pull request builds) is a least-privilege reasoning question; no single AWS page states this exact pattern. References support the parts (least privilege on secrets, buildspec secrets-manager section).

## Chapter remarks (not edited)

- Chapter section "Configuring code, image and artifact repositories" lists "tag immutability" only. Amazon ECR now also offers `IMMUTABLE_WITH_EXCLUSION` / `MUTABLE_WITH_EXCLUSION` (tag exclusion filters with wildcards). The same ECR page still says "Tag immutability affects all tags. You cannot make some tags immutable while others aren't", which contradicts the exclusion filters documented just below it. Worth a sentence in the chapter (or chapter 13).
- Chapter section on cross-account pipelines: accurate against the fetched page (alias recognized only in the creating account, no console for cross-account resources, key in the pipeline Region).
- Chapter "Starting pipelines from version control events": the pull request event names in the documentation UI are "Opened", "Updated", "Closed (merged)"; the API values used in the chapter (`OPEN`, `UPDATED`, `CLOSED`) match the CLI example (`CLOSED`). The fetched trigger page does not itself say that default change detection is disabled once a trigger is declared (it links elsewhere); not verified.
- No mock-exam question found wrong or out of date for these objectives in what was read.

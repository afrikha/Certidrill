# QZ-dop-c02-13-artifacts — report

File: `content/dop-c02/quizzes/13-artifacts.yaml` (10 questions; multi at positions 6 (choose two) and 8 (choose three); objectives 1.3.1–1.3.6 all covered). Check: `npx tsx factory/check-quiz.ts dop-c02 13-artifacts` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

CodeArtifact packages overview (version statuses) and copy packages; CodePipeline ECRBuildAndPublish action and Lambda invoke action; Amazon ECR encryption at rest, private repository policy examples, pulling an image, tag mutability; S3 Object Lock; EC2 Image Builder Schedule and CreateInfrastructureConfiguration API references, cron expressions; CodeBuild buildspec reference.

## Doubts and unverified facts

- Q2: the ECR pull page gives the `registry/repository@digest` format but does not itself say that a digest always identifies the same image; the ECRBuildAndPublish page calls it "the sha256 digest of the image manifest". Content addressing of digests is standard OCI behaviour, not quoted from an AWS page.
- Q3: the CodeDeploy requirement that `appspec.yml` sits at the root of the bundle is stated in the stem, not verified on a CodeDeploy page in this run. `base-directory` and `discard-paths` semantics are from the buildspec reference.
- Q6: the fetched repository-policy page has a same-account pull example (`ecr:BatchGetImage`, `ecr:GetDownloadUrlForLayer`) and a cross-account push example; it says `ecr:GetAuthorizationToken` must be granted through an IAM policy. That Fargate pulls with the task execution role is from the ECS documentation (not fetched in this run; also used in the DVA-C03 quiz 33).
- Q10: the Lambda action page documents `artifactCredentials`, input artifact locations and `encryptionKey`, and its Python sample uses those credentials for the artifact bucket; it does not explain writing output artifacts in detail. The answer relies on the credentials being usable for the artifact bucket, which the sample states.

## Chapter remarks (not edited)

- Section "Creating and configuring artifact repositories", ECR table: the encryption row should also say that the customer managed key must be in the same Region as the repository (it says so) and that DSSE-KMS exists only in AWS GovCloud (US); fine as is for the exam.
- Section "Methods to create and generate artifacts": mentions the `ECRBuildAndPublish` action; worth adding that it is V2-only, needs an existing repository, has no output artifact and exposes `ECRImageDigestId` and `ECRRepositoryName` as output variables (useful for "deploy by digest").
- Section "Artifact use cases and secure management": immutability row is consistent with the ECR page (which now documents `IMMUTABLE_WITH_EXCLUSION` and `MUTABLE_WITH_EXCLUSION`). Note: the same ECR page still contains the older sentence "You cannot make some tags immutable while others aren't", which contradicts the exclusion filters; the chapter follows the newer behaviour, correctly.
- Section "Automating EC2 instance and container image builds": start conditions and time zone confirmed by the Schedule API page (default `EXPRESSION_MATCH_AND_DEPENDENCY_UPDATES_AVAILABLE`; a changed Parameter Store base image value counts as an update; IANA time zone, UTC by default). The chapter's "option to keep a failed build instance" is `terminateInstanceOnFailure` (default `true`); naming the parameter would help.
- Mock-exam questions of 1.3.x read: none found wrong or out of date.

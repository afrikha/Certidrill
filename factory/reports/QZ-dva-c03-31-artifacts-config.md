# QZ-dva-c03-31-artifacts-config — report

File: `content/dva-c03/quizzes/31-artifacts-config.yaml` (10 questions, 7 single, 3 multi; positions 6–10 have 3 multi). Check: `npx tsx factory/check-quiz.ts dva-c03 31-artifacts-config` → 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (Q1, Q6), 3.1.2 (Q2, Q7), 3.1.3 (Q3), 3.1.4 (Q4, Q8, Q10), 3.1.5 (Q5, Q9). None of the decisions of the 40 mock-exam questions of 3.1.x is reused (checked one by one: no AWS_REGION, layer structure, pip platform, sam build container, CodeArtifact npm login, immutable exclusion, pull through cache, lifecycle rules, connection PENDING, PR webhook, full clone, secrets rotation, extension 2773, SSM by path, JSON Schema validator, samconfig, stage variable alias, private API, custom domain certificate, canary, usage plan…).

## Facts verified (pages fetched on 2026-12-05)

- Lambda quotas: environment variables 4 KB in aggregate; 5 layers; 50 MB zipped direct upload; 250 MB unzipped with layers; 10 GB image.
- ECR: regional token from get-login-password valid 12 hours; IMMUTABLE returns ImageTagAlreadyExistsException; IMMUTABLE_WITH_EXCLUSION with wildcard filters; multi-architecture images are manifest lists built with `docker manifest create` / `docker manifest push`, usable in ECS task definitions.
- CodeArtifact: "Each CodeArtifact repository can only have one external connection"; recommended pattern = one repository with the external connection, added as upstream of the others; names `public:npmjs`, `public:pypi`.
- CodeBuild: GitHub App connections (CodeConnections) as account default or per-project source credential; role needs codeconnections:GetConnectionToken and GetConnection. Buildspec `env/variables` (plain text), `parameter-store`, `secrets-manager` (`secret-id:json-key:...`), `exported-variables`.
- HTTP API `$default` stage served from the base URL; automatic deployments.
- Lambda versions: code and most settings, including environment variables, immutable once published; only `$LATEST` is editable. Python context `invoked_function_arn` indicates the version or alias the caller used.
- API Gateway: API mappings (path → API stage, several APIs on one domain); `disableExecuteApiEndpoint` → 403 on the default endpoint, needs a redeployment, affects all stages.
- AppConfig Agent Lambda extension: added as a layer (ARN per platform and Region), port 2772 URL format, execution role needs appconfig:StartConfigurationSession and appconfig:GetLatestConfiguration.

## Doubts and unverified points

- Q8: that an alias has no environment variables of its own is not stated on the fetched versions page (it follows from aliases being pointers to versions, as the chapter says). The explanation relies on it.
- Q7: the explanation says a tag points to one manifest at a time (second push moves the tag). Standard registry behaviour, not quoted from a fetched page.
- Lambda page titles fetched today read "Manage Lambda Event Function versions - AWS Lambda" and "Using the Lambda context object to retrieve Python Event Function information - AWS Lambda": AWS seems to have renamed functions "Event Functions" in some titles. References use those titles as fetched; worth a check that this naming is stable.

## Chapter `31-artifacts-config.en.md` — remarks (not edited)

- AppConfig section: "cached and polled every 45 seconds by default" — not found on the fetched AppConfig extension pages (the "add" page gives no default poll interval). Unverified; check the "Configuring the AWS AppConfig Agent Lambda extension" page.
- Container images table: multi-architecture images are described only with `docker buildx --platform ...`; the ECR guide documents `docker manifest create` / `push` from existing per-architecture images. Not wrong, but the chapter could mention both (Q7 uses the documented manifest list method).
- Code repositories section: CodeBuild's own use of a CodeConnections connection (GitHub App source credential, GetConnectionToken/GetConnection permissions) is only implied ("referenced by ARN in ... CodeBuild"); Q3 tests it. A line in the chapter would help.
- "Lifecycle policy (applied within 24 hours; preview first)" and "the login token is valid 12 hours" — the 12 hours is confirmed; the 24 hours was not rechecked.
- Mock questions of 3.1.x: no error found in the ones read (stems and answers only).
